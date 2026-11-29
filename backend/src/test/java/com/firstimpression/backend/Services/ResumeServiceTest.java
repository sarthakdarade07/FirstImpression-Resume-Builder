package com.firstimpression.backend.Services;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.List;

import org.junit.jupiter.api.Test;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.firstimpression.backend.dto.ProfileResponse;
import com.firstimpression.backend.dto.ProjectResponse;

class ResumeServiceTest {

	private final ObjectMapper objectMapper = new ObjectMapper();
	private final ResumeService resumeService = new ResumeService(
			null,
			null,
			null,
			null,
			objectMapper,
			null
	);

	@Test
	void buildTrimmedResumeJsonResolvesFrontendExperienceAndSectionAliases() throws Exception {
		String frontendResumeJson = """
				{
				  "summary": "Backend dev",
				  "experience": [
				    {
				      "id": "exp-1",
				      "role": "Junior Developer",
				      "company": "Acme Corp",
				      "description": "Built APIs",
				      "technologies": ["Java", "Spring Boot"]
				    }
				  ],
				  "projects": [
				    { "id": "p-1", "name": "Tracker", "description": "Tracks jobs" }
				  ],
				  "skills": [
				    { "category": "Backend", "items": ["Java", "Spring Boot"] }
				  ],
				  "certifications": [
				    { "id": "c-1", "name": "AWS SAA", "issuer": "Amazon" }
				  ]
				}
				""";

		String trimmedJson = resumeService.buildTrimmedResumeJson(frontendResumeJson);
		JsonNode root = objectMapper.readTree(trimmedJson);

		assertEquals("Backend dev", root.get("summary").asText());
		assertTrue(root.has("workExperiences"));
		assertEquals("exp-1", root.get("workExperiences").get(0).get("id").asText());
		assertEquals("Junior Developer", root.get("workExperiences").get(0).get("jobTitle").asText());
		assertEquals("Acme Corp", root.get("workExperiences").get(0).get("companyName").asText());
		assertEquals("Built APIs", root.get("workExperiences").get(0).get("description").asText());
		assertEquals("Java", root.get("workExperiences").get(0).get("technologies").get(0).asText());

		assertEquals("Tracker", root.get("projects").get(0).get("title").asText());
		assertEquals("Java", root.get("skills").get(0).get("title").asText());
		assertEquals("Spring Boot", root.get("skills").get(1).get("title").asText());
		assertEquals("AWS SAA", root.get("certifications").get(0).get("title").asText());
		assertEquals("Amazon", root.get("certifications").get(0).get("issuedBy").asText());
	}

	@Test
	void hydrateAiSectionsPreservesDeletionsAndRestoresMetadataFromResumeAndProfile() throws Exception {
		String originalResumeJson = """
				{
				  "experience": [
				    {
				      "id": 3,
				      "role": "Intern",
				      "company": "Aavid Software",
				      "location": "Pune",
				      "startDate": "2024",
				      "endDate": "2025"
				    }
				  ],
				  "projects": [
				    {
				      "id": 17,
				      "title": "AI Resume Builder",
				      "projectLink": "https://github.com/u/ai-resume",
				      "startDate": "2024"
				    },
				    {
				      "id": 20,
				      "title": "Cloud-Based Web Application",
				      "projectLink": "https://github.com/u/cloud-web"
				    }
				  ]
				}
				""";

		ProfileResponse profile = ProfileResponse.builder()
				.projects(List.of(
						ProjectResponse.builder()
								.id(24)
								.title("Cloud Infrastructure Monitoring Dashboard")
								.projectLink("https://github.com/u/monitor")
								.startDate("2023")
								.endDate("2024")
								.build()
				))
				.build();

		JsonNode aiNode = objectMapper.readTree("""
				{
				  "workExperiences": [
				    { "id": 3, "companyName": "Aavid Software", "jobTitle": "Java Full Stack Developer Intern" }
				  ],
				  "projects": [
				    { "id": 17, "title": "AI Resume Builder", "description": "Updated" },
				    { "id": 24, "title": "Cloud Infrastructure Monitoring Dashboard", "description": "Selected from profile" }
				  ]
				}
				""");

		JsonNode hydrated = resumeService.hydrateAiSections(aiNode, originalResumeJson, profile);

		assertEquals("Pune", hydrated.get("workExperiences").get(0).get("location").asText());
		assertEquals("2024", hydrated.get("workExperiences").get(0).get("startDate").asText());
		assertEquals(2, hydrated.get("projects").size());
		assertEquals("https://github.com/u/ai-resume", hydrated.get("projects").get(0).get("projectLink").asText());
		assertEquals("https://github.com/u/monitor", hydrated.get("projects").get(1).get("projectLink").asText());
		assertFalse(hydrated.toString().contains("Cloud-Based Web Application"));
	}

	@Test
	void buildUpdatePromptInstructsSurgicalFieldOnlyEdits() {
		String prompt = resumeService.buildUpdatePrompt("{\"summary\":\"Dev\"}", "Change jobTitle to Senior Dev");

		assertTrue(prompt.contains("Edit ONLY the specific field(s) requested by the user"));
		assertTrue(prompt.contains("send ONLY the section(s) and field(s) that were actually updated"));
		assertTrue(prompt.contains("do NOT resend unchanged sections or unchanged fields"));
		assertTrue(prompt.contains("{\"summary\":\"Dev\"}"));
		assertTrue(prompt.contains("Change jobTitle to Senior Dev"));
	}
}
