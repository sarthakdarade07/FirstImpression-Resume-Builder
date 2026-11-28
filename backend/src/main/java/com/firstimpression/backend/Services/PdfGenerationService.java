package com.firstimpression.backend.Services;

import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.net.InetAddress;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import com.firstimpression.backend.Exception.ServiceException;
import com.itextpdf.html2pdf.ConverterProperties;
import com.itextpdf.html2pdf.HtmlConverter;
import com.itextpdf.html2pdf.css.apply.ICssApplier;
import com.itextpdf.html2pdf.css.apply.ICssApplierFactory;
import com.itextpdf.html2pdf.css.apply.impl.DefaultCssApplierFactory;
import com.itextpdf.html2pdf.resolver.font.DefaultFontProvider;
import com.itextpdf.kernel.geom.PageSize;
import com.itextpdf.kernel.pdf.PdfDocument;
import com.itextpdf.kernel.pdf.PdfDocumentInfo;
import com.itextpdf.kernel.pdf.PdfWriter;
import com.itextpdf.layout.Document;
import com.itextpdf.layout.font.FontProvider;
import com.itextpdf.layout.properties.Property;
import com.itextpdf.styledxmlparser.css.media.MediaDeviceDescription;
import com.itextpdf.styledxmlparser.css.media.MediaType;
import com.itextpdf.styledxmlparser.resolver.resource.DefaultResourceRetriever;
import com.itextpdf.styledxmlparser.resolver.resource.IResourceRetriever;

import lombok.extern.slf4j.Slf4j;

@Service
@Slf4j
public class PdfGenerationService {

	private static final int MAX_HTML_LENGTH = 1_000_000;
	private static final int MAX_CSS_LENGTH = 500_000;

	private static final Pattern DANGEROUS_HTML_PATTERNS = Pattern.compile(
			"(?i)(<\\s*script\\b|javascript\\s*:|vbscript\\s*:|\\bon[a-z]+\\s*=)"
	);

	private static final Pattern DANGEROUS_CSS_PATTERNS = Pattern.compile(
			"(?i)(<\\s*script\\b|javascript\\s*:|vbscript\\s*:|expression\\s*\\(|behavior\\s*:|-moz-binding\\s*:|@import\\b)"
	);

	private static final Pattern FULL_HTML_PATTERN = Pattern.compile("(?i)<\\s*html\\b");
	private static final Pattern HEAD_CLOSE_PATTERN = Pattern.compile("(?i)</\\s*head\\s*>");
	private static final Pattern BODY_OPEN_PATTERN = Pattern.compile("(?i)<\\s*body\\b");

	/**
	 * Converts HTML (and optional CSS) into an A4 PDF byte array using iText 7 Core + pdfHTML.
	 */
	public byte[] generatePdfFromHtml(String html, String css) {
		validateInputs(html, css);
		String completeHtml = buildCompleteHtml(html, css);

		try (ByteArrayOutputStream outputStream = new ByteArrayOutputStream()) {
			PdfWriter writer = new PdfWriter(outputStream);
			PdfDocument pdfDocument = new PdfDocument(writer);
			pdfDocument.setDefaultPageSize(PageSize.A4);
			pdfDocument.setTagged();
			PdfDocumentInfo docInfo = pdfDocument.getDocumentInfo();
			docInfo.setTitle("Resume");
			docInfo.setCreator("First Impression ATS Resume Builder");

			ConverterProperties properties = new ConverterProperties();
			FontProvider fontProvider = new DefaultFontProvider(true, true, true);
			properties.setFontProvider(fontProvider);
			properties.setCharset(StandardCharsets.UTF_8.name());
			properties.setMediaDeviceDescription(new MediaDeviceDescription(MediaType.PRINT));
			properties.setResourceRetriever(createSafeResourceRetriever());
			// Workaround for iText 7.2.5 MarginsCollapseHandler NPE (DEVSIX-9266) with flex/nested blocks
			properties.setImmediateFlush(false);
			properties.setCssApplierFactory(createSafeCssApplierFactory());

			try (Document document = HtmlConverter.convertToDocument(
					new ByteArrayInputStream(completeHtml.getBytes(StandardCharsets.UTF_8)),
					pdfDocument,
					properties
			)) {
				document.setProperty(Property.COLLAPSING_MARGINS, Boolean.FALSE);
			}

			if (!pdfDocument.isClosed()) {
				pdfDocument.close();
			}

			return outputStream.toByteArray();
		} catch (IOException e) {
			log.error("Failed to generate PDF from HTML: {}", e.getMessage(), e);
			throw new ServiceException(HttpStatus.INTERNAL_SERVER_ERROR, "Failed to generate PDF document");
		}
	}

	/**
	 * Sanitizes a user-supplied filename into a safe base name without extension.
	 */
	public String sanitizeFileName(String rawFileName) {
		if (rawFileName == null || rawFileName.isBlank()) {
			return "resume";
		}
		String stripped = rawFileName.trim().replaceAll("(?i)\\.pdf$", "");
		String safe = stripped.replaceAll("[^a-zA-Z0-9._-]", "_").replaceAll("_+", "_");
		safe = safe.replaceAll("^[_\\.]+|[_\\.]+$", "");
		return safe.isEmpty() ? "resume" : safe;
	}

	private void validateInputs(String html, String css) {
		if (html == null || html.isBlank()) {
			throw new ServiceException(HttpStatus.BAD_REQUEST, "HTML content cannot be empty");
		}
		if (html.length() > MAX_HTML_LENGTH) {
			throw new ServiceException(HttpStatus.BAD_REQUEST, "HTML content exceeds maximum allowed length");
		}
		if (DANGEROUS_HTML_PATTERNS.matcher(html).find()) {
			throw new ServiceException(HttpStatus.BAD_REQUEST, "HTML contains disallowed script or event handler syntax");
		}
		if (css != null && !css.isBlank()) {
			if (css.length() > MAX_CSS_LENGTH) {
				throw new ServiceException(HttpStatus.BAD_REQUEST, "CSS content exceeds maximum allowed length");
			}
			if (DANGEROUS_CSS_PATTERNS.matcher(css).find()) {
				throw new ServiceException(HttpStatus.BAD_REQUEST, "CSS contains disallowed syntax");
			}
		}
	}

	private String buildCompleteHtml(String html, String css) {
		String basePdfCss = "@page { size: A4 portrait; margin: 0; }\n"
				+ "html, body { margin: 0; padding: 0; background-color: #ffffff; }\n";
		String combinedCss = (css != null && !css.isBlank()) ? basePdfCss + css : basePdfCss;
		String styleBlock = "<style>\n" + combinedCss + "\n</style>\n";

		if (FULL_HTML_PATTERN.matcher(html).find()) {
			if (css == null || css.isBlank()) {
				return html;
			}
			Matcher headCloseMatcher = HEAD_CLOSE_PATTERN.matcher(html);
			if (headCloseMatcher.find()) {
				return html.substring(0, headCloseMatcher.start())
						+ styleBlock
						+ html.substring(headCloseMatcher.start());
			}
			Matcher bodyOpenMatcher = BODY_OPEN_PATTERN.matcher(html);
			if (bodyOpenMatcher.find()) {
				return html.substring(0, bodyOpenMatcher.start())
						+ "<head>" + styleBlock + "</head>\n"
						+ html.substring(bodyOpenMatcher.start());
			}
			return styleBlock + html;
		}

		return "<!DOCTYPE html>\n"
				+ "<html lang=\"en\">\n"
				+ "<head>\n"
				+ "  <meta charset=\"UTF-8\" />\n"
				+ "  <title>Resume</title>\n"
				+ "  " + styleBlock
				+ "</head>\n"
				+ "<body>\n"
				+ html
				+ "\n</body>\n"
				+ "</html>";
	}

	private IResourceRetriever createSafeResourceRetriever() {
		DefaultResourceRetriever retriever = new DefaultResourceRetriever() {
			@Override
			protected boolean urlFilter(URL url) {
				if (url == null) {
					return false;
				}
				String protocol = url.getProtocol();
				if (!"https".equalsIgnoreCase(protocol) && !"http".equalsIgnoreCase(protocol)) {
					return false;
				}
				String host = url.getHost();
				if (host == null || host.isBlank()) {
					return false;
				}
				try {
					InetAddress address = InetAddress.getByName(host);
					if (address.isAnyLocalAddress()
							|| address.isLoopbackAddress()
							|| address.isLinkLocalAddress()
							|| address.isSiteLocalAddress()
							|| address.isMulticastAddress()) {
						return false;
					}
				} catch (Exception e) {
					return false;
				}
				return super.urlFilter(url);
			}
		};
		retriever.setResourceSizeByteLimit(5L * 1024 * 1024);
		return retriever;
	}

	private ICssApplierFactory createSafeCssApplierFactory() {
		DefaultCssApplierFactory defaultFactory = new DefaultCssApplierFactory();
		return element -> {
			ICssApplier applier = defaultFactory.getCssApplier(element);
			if (applier == null) {
				return null;
			}
			return (processorContext, stylesContainer, tagWorker) -> {
				applier.apply(processorContext, stylesContainer, tagWorker);
				if (tagWorker != null && tagWorker.getElementResult() != null) {
					tagWorker.getElementResult().setProperty(Property.COLLAPSING_MARGINS, Boolean.FALSE);
				}
			};
		};
	}
}
