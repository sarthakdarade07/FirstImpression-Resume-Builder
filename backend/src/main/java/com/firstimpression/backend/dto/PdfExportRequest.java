package com.firstimpression.backend.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PdfExportRequest {

	@NotBlank(message = "HTML content is required")
	private String html;

	private String css;

	private String fileName;
}
