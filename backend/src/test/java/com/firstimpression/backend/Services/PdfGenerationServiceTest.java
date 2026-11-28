package com.firstimpression.backend.Services;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.ByteArrayInputStream;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;

import org.junit.jupiter.api.Test;

import com.firstimpression.backend.Exception.ServiceException;
import com.itextpdf.kernel.pdf.PdfDocument;
import com.itextpdf.kernel.pdf.PdfReader;
import com.itextpdf.kernel.pdf.canvas.parser.PdfTextExtractor;

class PdfGenerationServiceTest {

	private final PdfGenerationService pdfGenerationService = new PdfGenerationService();

	@Test
	void generatesValidPdfFromHtmlFragmentAndCss() throws Exception {
		String html = """
				<div class="resume-viewport template-modern-sidebar">
				  <div class="resume-page template-modern-sidebar">
				    <div class="modern-columns-layout">
				      <aside class="modern-sidebar">
				        <h1 class="candidate-name">Jane Doe</h1>
				        <div class="candidate-title">Senior Software Engineer</div>
				      </aside>
				      <main class="modern-main-content">
				        <h2 class="block-section-title">Experience</h2>
				        <p class="summary-text">Built scalable Java and React systems.</p>
				      </main>
				    </div>
				  </div>
				</div>
				""";

		String css = """
				.resume-viewport { display: block; }
				.template-modern-sidebar.resume-page { width: 210mm; min-height: 297mm; margin: 0; background: #ffffff; }
				.template-modern-sidebar .modern-columns-layout { display: flex; min-height: 297mm; }
				.template-modern-sidebar .modern-sidebar { width: 32%; background-color: #0f172a; color: #f8fafc; padding: 24px; box-sizing: border-box; }
				.template-modern-sidebar .modern-main-content { width: 68%; padding: 24px; box-sizing: border-box; }
				""";

		byte[] pdfBytes = pdfGenerationService.generatePdfFromHtml(html, css);

		assertNotNull(pdfBytes);
		assertTrue(pdfBytes.length > 100);
		assertEquals("%PDF-", new String(pdfBytes, 0, 5, StandardCharsets.US_ASCII));

		try (PdfDocument pdfDoc = new PdfDocument(new PdfReader(new ByteArrayInputStream(pdfBytes)))) {
			assertEquals(1, pdfDoc.getNumberOfPages());
			String extractedText = PdfTextExtractor.getTextFromPage(pdfDoc.getFirstPage());
			assertTrue(extractedText.contains("Jane Doe"));
			assertTrue(extractedText.contains("Senior Software Engineer"));
		}
	}

	@Test
	void generatesPdfFromFullModernSidebarTemplateAndBaseCss() throws Exception {
		String baseCss = Files.readString(Path.of("../Frontend/firstimpression/src/components/templates/styles/template-base.css"))
				.split("(?i)@media\\s+screen")[0];
		String templateCss = """
				.template-modern-sidebar.resume-page,
				.template-modern-sidebar .resume-page {
				  background-color: #ffffff;
				  color: #1e293b;
				  font-family: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
				  width: 210mm;
				  min-height: 297mm;
				  margin: 0 auto;
				  box-sizing: border-box;
				}
				.template-modern-sidebar .modern-columns-layout { min-height: 297mm; display: flex; }
				.template-modern-sidebar .modern-sidebar { width: 32%; background-color: #0f172a; color: #f8fafc; padding: 32px 24px; box-sizing: border-box; }
				.template-modern-sidebar .modern-sidebar .block-section-title { color: #38bdf8; font-size: 13px; font-weight: 700; letter-spacing: 0.08em; border-bottom: 1px solid #334155; padding-bottom: 6px; margin-top: 24px; margin-bottom: 12px; }
				.template-modern-sidebar .candidate-avatar { text-align: center; margin-bottom: 16px; }
				.template-modern-sidebar .avatar-img { width: 96px; height: 96px; border-radius: 50%; border: 3px solid #38bdf8; object-fit: cover; display: inline-block; }
				.template-modern-sidebar .modern-sidebar .candidate-name { font-size: 22px; color: #ffffff; font-weight: 800; text-align: center; margin: 0 0 4px 0; }
				.template-modern-sidebar .modern-sidebar .candidate-title { font-size: 13px; color: #94a3b8; text-align: center; margin-bottom: 16px; }
				.template-modern-sidebar .modern-sidebar .candidate-contact { display: flex; flex-direction: column; gap: 8px; font-size: 11.5px; color: #cbd5e1; }
				.template-modern-sidebar .skill-group { margin-bottom: 12px; }
				.template-modern-sidebar .skill-group-name { font-size: 11px; font-weight: 600; color: #94a3b8; text-transform: uppercase; margin-bottom: 4px; }
				.template-modern-sidebar .skills-list { display: flex; flex-wrap: wrap; gap: 4px; list-style: none; padding: 0; margin: 0; }
				.template-modern-sidebar .skill-badge { background-color: #1e293b; color: #e2e8f0; font-size: 10.5px; padding: 2px 8px; border-radius: 4px; }
				.template-modern-sidebar .languages-list { list-style: none; padding: 0; margin: 0; font-size: 11.5px; color: #cbd5e1; }
				.template-modern-sidebar .languages-list li { margin-bottom: 4px; }
				.template-modern-sidebar .modern-main-content { width: 68%; padding: 36px 32px; box-sizing: border-box; }
				.template-modern-sidebar .modern-main-content .block-section-title { color: #0f172a; font-size: 15px; font-weight: 700; letter-spacing: 0.05em; border-bottom: 2px solid #e2e8f0; padding-bottom: 6px; margin-top: 20px; margin-bottom: 14px; }
				.template-modern-sidebar .modern-main-content .block-section-title:first-child { margin-top: 0; }
				.template-modern-sidebar .summary-text { font-size: 12.5px; line-height: 1.6; color: #334155; margin: 0 0 16px 0; }
				.template-modern-sidebar .timeline-item { margin-bottom: 16px; page-break-inside: avoid; }
				.template-modern-sidebar .timeline-header { display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; }
				.template-modern-sidebar .timeline-title { color: #0f172a; font-size: 13.5px; font-weight: 600; }
				.template-modern-sidebar .timeline-subtitle { color: #0284c7; font-weight: 500; }
				.template-modern-sidebar .timeline-meta { color: #64748b; font-size: 11.5px; }
				.template-modern-sidebar .timeline-description { font-size: 12px; color: #475569; margin: 4px 0 0 0; line-height: 1.5; }
				.template-modern-sidebar .timeline-highlights { margin: 6px 0 0 0; padding-left: 18px; }
				.template-modern-sidebar .timeline-highlights li { font-size: 12px; color: #334155; margin-bottom: 3px; line-height: 1.45; }
				""";

		String html = """
				<div class="resume-viewport template-modern-sidebar">
				<div class="resume-page template-modern-sidebar">
				  <div class="modern-columns-layout">
				    <aside class="modern-sidebar">
				      <div class="sidebar-header-block">
				        <h1 class="candidate-name">Alex Rivera</h1>
				        <div class="candidate-title">Senior Full Stack Engineer</div>
				        <div class="candidate-contact">
				          <span class="contact-item"><a href="mailto:alex@example.com">alex@example.com</a></span>
				          <span class="contact-item">+1 555-234-5678</span>
				        </div>
				      </div>
				      <div class="sidebar-skills-block">
				        <h2 class="block-section-title">Skills &amp; Tools</h2>
				        <div class="skills-grouped">
				          <div class="skill-group">
				            <div class="skill-group-name">Languages</div>
				            <ul class="skills-list">
				              <li class="skill-badge">Java</li>
				              <li class="skill-badge">Spring Boot</li>
				              <li class="skill-badge">React</li>
				            </ul>
				          </div>
				        </div>
				      </div>
				      <div class="sidebar-education-block">
				        <h2 class="block-section-title">Education</h2>
				        <div class="timeline-item">
				          <div class="timeline-title">B.S. in Computer Science</div>
				          <div class="timeline-subtitle">UC Berkeley</div>
				          <div class="timeline-meta">2013 - 2017</div>
				        </div>
				      </div>
				    </aside>
				    <main class="modern-main-content">
				      <section class="main-summary-block">
				        <h2 class="block-section-title">Profile Summary</h2>
				        <p class="summary-text">Results-driven Senior Full Stack Engineer with 7+ years of experience designing, scaling, and deploying distributed systems.</p>
				      </section>
				      <section class="main-experience-block">
				        <h2 class="block-section-title">Professional Experience</h2>
				        <div class="timeline-item">
				          <div class="timeline-header">
				            <div><span class="timeline-title">Lead Software Architect</span><span class="timeline-subtitle"> • Apex Cloud</span></div>
				            <div class="timeline-meta"><span class="timeline-date">2022 - Present</span></div>
				          </div>
				          <p class="timeline-description">Direct architectural roadmap.</p>
				          <ul class="timeline-highlights">
				            <li>Architected real-time event streaming pipeline.</li>
				            <li>Refactored monolith into decoupled microservices.</li>
				          </ul>
				        </div>
				        <div class="timeline-item">
				          <div class="timeline-header">
				            <div><span class="timeline-title">Senior Engineer</span><span class="timeline-subtitle"> • Nexus Labs</span></div>
				            <div class="timeline-meta"><span class="timeline-date">2019 - 2022</span></div>
				          </div>
				          <p class="timeline-description">Designed core modules.</p>
				          <ul class="timeline-highlights">
				            <li>Built high-throughput REST APIs.</li>
				          </ul>
				        </div>
				        <div class="timeline-item">
				          <div class="timeline-header">
				            <div><span class="timeline-title">Software Engineer</span><span class="timeline-subtitle"> • Catalyst</span></div>
				            <div class="timeline-meta"><span class="timeline-date">2017 - 2019</span></div>
				          </div>
				          <p class="timeline-description">Full-stack development.</p>
				        </div>
				      </section>
				    </main>
				  </div>
				</div>
				</div>
				""";

		String css = baseCss + "\n" + templateCss + "\n.resume-viewport { display: block !important; }\n.resume-page { box-shadow: none !important; margin: 0 !important; }";
		byte[] pdfBytes = pdfGenerationService.generatePdfFromHtml(html, css);
		assertNotNull(pdfBytes);
		assertEquals("%PDF-", new String(pdfBytes, 0, 5, StandardCharsets.US_ASCII));
		try (PdfDocument pdfDoc = new PdfDocument(new PdfReader(new ByteArrayInputStream(pdfBytes)))) {
			assertTrue(pdfDoc.getNumberOfPages() >= 1);
			String extractedText = PdfTextExtractor.getTextFromPage(pdfDoc.getFirstPage());
			assertTrue(extractedText.contains("Alex Rivera"));
		}
	}

	@Test
	void generatesPdfFromClassicSingleColumnTemplateAndFullModernOverflow() throws Exception {
		String baseCss = Files.readString(Path.of("../Frontend/firstimpression/src/components/templates/styles/template-base.css"))
				.split("(?i)@media\\s+screen")[0];
		String classicCss = """
				.template-classic-single-column.resume-page,
				.template-classic-single-column .resume-page {
				  background-color: #ffffff;
				  color: #111827;
				  font-family: 'Georgia', 'Cambria', 'Times New Roman', serif;
				  width: 210mm;
				  min-height: 297mm;
				  padding: 12mm 14mm;
				  box-sizing: border-box;
				  margin: 0 auto;
				}
				.template-classic-single-column .classic-body { width: 100%; }
				.template-classic-single-column .classic-header-block { text-align: center; margin-bottom: 8px; }
				.template-classic-single-column .candidate-name { font-size: 26px; font-weight: 700; color: #111827; letter-spacing: 0.04em; text-transform: uppercase; margin: 0 0 4px 0; }
				.template-classic-single-column .candidate-title { font-size: 13.5px; font-style: italic; color: #4b5563; margin-bottom: 6px; }
				.template-classic-single-column .candidate-contact { display: flex; justify-content: center; flex-wrap: wrap; gap: 8px; font-size: 11.5px; color: #374151; }
				.template-classic-single-column .classic-divider-heavy { border: none; border-top: 2px solid #111827; margin: 10px 0 14px 0; }
				.template-classic-single-column .resume-divider { border: none; border-top: 1px solid #d1d5db; margin: 12px 0 14px 0; }
				.template-classic-single-column .block-section-title { font-size: 12.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; color: #111827; border-bottom: 1px solid #111827; padding-bottom: 3px; margin-bottom: 10px; margin-top: 4px; }
				.template-classic-single-column .summary-text { font-size: 12px; line-height: 1.55; color: #374151; text-align: justify; margin: 0; }
				.template-classic-single-column .timeline-item { margin-bottom: 12px; page-break-inside: avoid; }
				.template-classic-single-column .timeline-header { display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; }
				.template-classic-single-column .timeline-title { font-size: 13px; font-weight: 700; color: #111827; }
				.template-classic-single-column .timeline-subtitle { font-size: 12.5px; font-style: italic; color: #374151; }
				.template-classic-single-column .timeline-meta { font-size: 11.5px; font-weight: 600; color: #374151; }
				.template-classic-single-column .timeline-description { font-size: 12px; color: #374151; margin: 3px 0 0 0; }
				.template-classic-single-column .timeline-highlights { margin: 4px 0 0 0; padding-left: 18px; }
				.template-classic-single-column .timeline-highlights li { font-size: 12px; color: #374151; margin-bottom: 2px; line-height: 1.45; }
				.template-classic-single-column .skill-group { font-size: 12px; color: #374151; margin-bottom: 4px; }
				""";

		StringBuilder expHtml = new StringBuilder();
		for (int i = 0; i < 8; i++) {
			expHtml.append("""
					<div class="timeline-item">
					  <div class="timeline-header">
					    <span class="timeline-title">Lead Software Architect</span>
					    <span class="timeline-subtitle"> — Apex Cloud</span>
					    <span class="timeline-meta">2022 - Present | San Francisco</span>
					  </div>
					  <p class="timeline-description">Direct architectural roadmap and execution across distributed services.</p>
					  <ul class="timeline-highlights">
					    <li>Architected real-time event streaming pipeline processing 15M+ events/day.</li>
					    <li>Refactored monolith into decoupled microservices shrinking deployment cycles.</li>
					  </ul>
					</div>
					""");
		}

		String classicHtml = """
				<div class="resume-viewport template-classic-single-column">
				<div class="resume-page template-classic-single-column">
				  <div class="classic-body">
				    <header class="classic-header-block">
				      <h1 class="candidate-name">Alex Rivera</h1>
				      <div class="candidate-title">Senior Full Stack Engineer</div>
				      <div class="candidate-contact">
				        <span class="contact-item"><a href="mailto:alex@example.com">alex@example.com</a></span>
				        <span class="contact-item">+1 555-234-5678</span>
				      </div>
				    </header>
				    <hr class="classic-divider-heavy" />
				    <section class="classic-summary-block">
				      <h2 class="block-section-title">Summary of Qualifications</h2>
				      <p class="summary-text">Results-driven Senior Full Stack Engineer.</p>
				    </section>
				    <hr class="resume-divider" />
				    <section class="classic-experience-block">
				      <h2 class="block-section-title">Professional Experience</h2>
				      """ + expHtml + """
				    </section>
				  </div>
				</div>
				</div>
				""";

		String css = baseCss + "\n" + classicCss + "\n.resume-viewport { display: block !important; }\n.resume-page { box-shadow: none !important; margin: 0 !important; }";
		byte[] pdfBytes = pdfGenerationService.generatePdfFromHtml(classicHtml, css);
		assertNotNull(pdfBytes);
		assertEquals("%PDF-", new String(pdfBytes, 0, 5, StandardCharsets.US_ASCII));
	}

	@Test
	void generatesValidPdfFromFullHtmlDocument() throws Exception {
		String fullHtml = """
				<!DOCTYPE html>
				<html>
				<head><title>Test</title></head>
				<body><h1>Full Document PDF</h1><p>Works directly.</p></body>
				</html>
				""";

		byte[] pdfBytes = pdfGenerationService.generatePdfFromHtml(fullHtml, "h1 { color: #dc2626; }");

		assertNotNull(pdfBytes);
		assertEquals("%PDF-", new String(pdfBytes, 0, 5, StandardCharsets.US_ASCII));
		try (PdfDocument pdfDoc = new PdfDocument(new PdfReader(new ByteArrayInputStream(pdfBytes)))) {
			String extractedText = PdfTextExtractor.getTextFromPage(pdfDoc.getFirstPage());
			assertTrue(extractedText.contains("Full Document PDF"));
		}
	}

	@Test
	void generatesPdfWhenFlexContainerPrecedesSiblingBlock() throws Exception {
		String html = """
				<div class="resume-viewport template-modern-sidebar">
				  <div class="resume-page template-modern-sidebar">
				    <div class="sidebar-header-block">
				      <div class="candidate-contact" style="display: flex;"><span>alex@example.com</span></div>
				      <h1 class="candidate-name">Jane Doe</h1>
				    </div>
				    <div class="timeline-item">
				      <div class="timeline-header" style="display: flex; justify-content: space-between;"></div>
				      <p class="timeline-description">Built distributed systems.</p>
				    </div>
				  </div>
				</div>
				""";

		byte[] pdfBytes = pdfGenerationService.generatePdfFromHtml(html, ".candidate-name { margin: 0; }");
		assertNotNull(pdfBytes);
		assertEquals("%PDF-", new String(pdfBytes, 0, 5, StandardCharsets.US_ASCII));
	}

	@Test
	void rejectsEmptyOrDangerousHtml() {
		assertThrows(ServiceException.class, () -> pdfGenerationService.generatePdfFromHtml("   ", null));
		assertThrows(ServiceException.class, () -> pdfGenerationService.generatePdfFromHtml("<script>alert(1)</script><p>Hi</p>", null));
	}

	@Test
	void sanitizesFileNamesSafely() {
		assertEquals("My_Resume_2026", pdfGenerationService.sanitizeFileName("My Resume 2026.pdf"));
		assertEquals("resume", pdfGenerationService.sanitizeFileName("   "));
		assertEquals("John_Doe", pdfGenerationService.sanitizeFileName("../John/Doe"));
	}
}
