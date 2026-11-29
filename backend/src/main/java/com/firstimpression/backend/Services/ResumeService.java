package com.firstimpression.backend.Services;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ArrayNode;
import com.fasterxml.jackson.databind.node.ObjectNode;
import com.firstimpression.backend.Exception.ServiceException;
import com.firstimpression.backend.Repository.JobDescriptionRepository;
import com.firstimpression.backend.Repository.ResumeRepository;
import com.firstimpression.backend.Services.ai.GeminiClientService;
import com.firstimpression.backend.dto.ProfileResponse;
import com.firstimpression.backend.dto.ResumeCreateRequest;
import com.firstimpression.backend.dto.ResumeResponse;
import com.firstimpression.backend.dto.ResumeTailorResponse;
import com.firstimpression.backend.model.JobDescription;
import com.firstimpression.backend.model.Resume;
import com.firstimpression.backend.model.Users;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Service
@RequiredArgsConstructor
@Slf4j
public class ResumeService {

	private final ResumeRepository resumeRepository;
	private final JobDescriptionRepository jobDescriptionRepository;
	private final ProfileService profileService;
	private final GeminiClientService geminiClientService;
	private final ObjectMapper objectMapper;
	private final UsageService usageService;

	// Fields from JD JSON that actually matter for tailoring.
	// Drops: company, additionalInfo, recruiter policy, EEO statement, location, employmentType.
	private static final String[] JD_KEEP_FIELDS = { "jobTitle", "seniority", "technicalSkills", "toolsAndPlatforms",
			"softSkills", "domainKnowledge", "responsibilities", "requiredQualifications", "preferredQualifications",
			"keywords" };

	// ── Centralized field config ─────────────────────────────────────────────────
	// Single source of truth for fields (+ id) sent to AI per section, and non-AI metadata
	// fields preserved/hydrated back onto AI output items.
	private static final Map<String, String[]> AI_SECTION_FIELDS = Map.of(
		"workExperiences", new String[]{"id", "companyName", "jobTitle", "description", "technologies"},
		"projects",        new String[]{"id", "title", "description", "technologies"},
		"skills",          new String[]{"id", "title", "level"},
		"certifications",  new String[]{"id", "title", "issuedBy"}
	);

	private static final Map<String, String[]> HYDRATE_PRESERVED_FIELDS = Map.of(
		"workExperiences", new String[]{"location", "startDate", "joinDate", "endDate", "current", "highlights"},
		"projects",        new String[]{"projectLink", "link", "url", "startDate", "endDate", "highlights"},
		"certifications",  new String[]{"issueDate", "date", "expiryDate", "url", "link"},
		"skills",          new String[]{}
	);

	// Sections AI is allowed to alter (used in both tailor and update flows).
	private static final String[] ALTERABLE_SECTIONS = {"workExperiences", "projects", "skills", "certifications"};

	@Transactional(readOnly = true)
	public List<ResumeResponse> getUserResumes(Users user) {
		log.info("Fetching resumes for user: {}", user.getId());
		return resumeRepository.findByUserIdOrderByUpdatedAtDesc(user.getId()).stream().map(this::toResponse).toList();
	}

	@Transactional
	public ResumeResponse createResume(Users user, ResumeCreateRequest request) {
		log.info("Creating new resume for user: {} with template: {}", user.getId(), request.getTemplateSlug());

		String title = request.getTitle();
		if (title == null || title.isBlank()) {
			title = "My Resume (" + request.getTemplateSlug() + ")";
		}

		String dataJson = request.getResumeDataJson();
		if (dataJson == null || dataJson.isBlank()) {
			dataJson = "{}";
		}

		Resume resume = Resume.builder().user(user).templateSlug(request.getTemplateSlug()).title(title)
				.resumeDataJson(dataJson).status(1).build();

		Resume saved = resumeRepository.save(resume);
		return toResponse(saved);
	}

	@Transactional(readOnly = true)
	public ResumeResponse getResumeById(Users user, String resumeId) {
		log.info("Fetching resume: {} for user: {}", resumeId, user.getId());
		Resume resume = resumeRepository.findByIdAndUserId(resumeId, user.getId())
				.orElseThrow(() -> new ServiceException(HttpStatus.NOT_FOUND, "Resume not found with ID: " + resumeId));
		return toResponse(resume);
	}

	@Transactional
	public void deleteResume(Users user, String resumeId) {
		log.info("Deleting resume: {} for user: {}", resumeId, user.getId());
		Resume resume = resumeRepository.findByIdAndUserId(resumeId, user.getId())
				.orElseThrow(() -> new ServiceException(HttpStatus.NOT_FOUND, "Resume not found with ID: " + resumeId));
		resumeRepository.delete(resume);
	}

	@Transactional
	public ResumeResponse updateResume(Users user, String resumeId, ResumeCreateRequest request) {
		log.info("Updating resume: {} for user: {}", resumeId, user.getId());
		Resume resume = resumeRepository.findByIdAndUserId(resumeId, user.getId())
				.orElseThrow(() -> new ServiceException(HttpStatus.NOT_FOUND, "Resume not found with ID: " + resumeId));

		
		if (request.getTitle() != null && !request.getTitle().isBlank()) {
			resume.setTitle(request.getTitle());
		}
		if (request.getResumeDataJson() != null && !request.getResumeDataJson().isBlank()) {
			resume.setResumeDataJson(request.getResumeDataJson());
		}
		if (request.getTemplateSlug() != null && !request.getTemplateSlug().isBlank()) {
			resume.setTemplateSlug(request.getTemplateSlug());
		}

		Resume updated = resumeRepository.save(resume);
		return toResponse(updated);
	}
	
	
	public Map<String, Object> updateResume(Users user, String resumeId, String query) {
		return updateResume(user, resumeId, query, null);
	}

	public Map<String, Object> updateResume(Users user, String resumeId, String query, String clientResumeDataJson) {

		log.info("Inside ResumeService updating resume: {}, query: {}", resumeId, query);
 
		// 1. Validate query
		if (query == null || query.isBlank()) {
			return Map.of("message", "Query is empty");
		}
		

	    if(!usageService.queryAllowed(user))
	    	          throw new ServiceException(HttpStatus.TOO_MANY_REQUESTS, "Query Limit Exceeds.Try after 24 Hours");

		// 2. Fetch resume
		Resume resume = resumeRepository.findByIdAndUserId(resumeId, user.getId())
				.orElseThrow(() -> new ServiceException(HttpStatus.NOT_FOUND, "Resume not found with ID: " + resumeId));

		// 3. Get original complete resume JSON (prefer live unsaved client JSON from Redux)
		String originalResumeJson = (clientResumeDataJson != null && !clientResumeDataJson.isBlank())
				? clientResumeDataJson
				: resume.getResumeDataJson();

		// 4. Create trimmed JSON for AI
		String currentResumeJson = buildTrimmedResumeJson(originalResumeJson);

		// 5. Build prompt
		String prompt = buildUpdatePrompt(currentResumeJson, query);

		log.info("Inside updateResume prompt: {}", prompt);

		// 6. Call AI
		long startTime = System.currentTimeMillis();

		String geminiResponse = geminiClientService.generateContent(prompt);

		log.info("AI resume update completed in {} ms", System.currentTimeMillis() - startTime);

		log.info("Gemini response: {}", geminiResponse);

		try {

			// 7. Parse Gemini response
			JsonNode updatedSections = sanitizeAndParseJson(geminiResponse);

			// 8. Validate Gemini response
			if (!updatedSections.isObject()) {
				throw new ServiceException(HttpStatus.INTERNAL_SERVER_ERROR, "Invalid AI response: expected JSON object");
			}

			// 9. Get message from Gemini
			String message = updatedSections.get("message").asText();
			
			//if there is no update in resume just return the msg — no save, no preview
			JsonNode resumeJson = updatedSections.get("resumeJson");

			if (resumeJson == null || !resumeJson.isObject()) {
			    return Map.of("message", message);
			}

			updatedSections = hydrateAiSections(resumeJson, originalResumeJson, null);

			// Return ONLY the altered sections JSON from Gemini (hydrated with non-AI metadata)
			String updatedResumeJson = objectMapper.writeValueAsString(updatedSections);

			log.info("update resume preview built (not saved): {}", resumeId);

			return Map.of("message", message, "updatedResumeDataJson", updatedResumeJson);

		} catch (ServiceException e) {
			throw e;
		} catch (Exception e) {

			log.error("Error while updating resume JSON", e);

			throw new ServiceException(HttpStatus.INTERNAL_SERVER_ERROR, "Failed to update resume JSON", e);
		}
	}


	public ResumeTailorResponse tailorResumeToJd(Users user, String resumeId) {
		return tailorResumeToJd(user, resumeId, null);
	}

	public ResumeTailorResponse tailorResumeToJd(Users user, String resumeId, String clientResumeDataJson) {
		log.info("Tailoring resume: {} to JD for user: {}", resumeId, user.getId());

		// 1. Fetch Resume
		Resume resume = resumeRepository.findByIdAndUserId(resumeId, user.getId())
				.orElseThrow(() -> new ServiceException(HttpStatus.NOT_FOUND, "Resume not found with ID: " + resumeId));
		

	    if(!usageService.tailorAllowed(user))
	    	          throw new ServiceException(HttpStatus.TOO_MANY_REQUESTS, "Tailor Limit Exceeds.Try after 24 Hours");
 
		// 2. Fetch Job Description associated with this resumeId (or most recent for
		// user)
		JobDescription jd = jobDescriptionRepository
				.findFirstByUserIdAndResumeIdOrderByCreatedAtDesc(user.getId(), resumeId).orElseGet(() -> {
					List<JobDescription> userJds = jobDescriptionRepository
							.findByUserIdOrderByCreatedAtDesc(user.getId());
					if (userJds != null && !userJds.isEmpty()) {
						return userJds.get(0);
					}
					throw new ServiceException(HttpStatus.NOT_FOUND,
							"No Job Description found. Please upload or analyze a Job Description in the Resume Assistant first.");
				});

		// 3. Fetch Candidate's Master Profile
		ProfileResponse profile = profileService.getProfile(user);

		// 4. Build input representations (only 4 sections with master profile fields)
		String profileJson = buildTrimmedProfileJson(profile);
		String targetResumeJson = (clientResumeDataJson != null && !clientResumeDataJson.isBlank())
				? clientResumeDataJson
				: resume.getResumeDataJson();
		String currentResumeJson = buildTrimmedResumeJson(targetResumeJson);

		String rawJdJson = (jd.getJdJson() != null && !jd.getJdJson().isBlank()) ? jd.getJdJson()
				: (jd.getRawTxt() != null ? jd.getRawTxt() : "{}");
		String jdContent = buildTrimmedJdJson(rawJdJson);

		// 5. Build prompt
		String prompt = buildTailorPrompt(jdContent, profileJson, currentResumeJson);

		log.info("inside tailorResumeToJd prompt -():{}", prompt);

		// 6. Call AI
		long startTime = System.currentTimeMillis();
		String geminiResponse = geminiClientService.generateContent(prompt);
		log.info("AI resume tailoring completed in {} ms", System.currentTimeMillis() - startTime);
		log.info("inside tailorResumeToJd gemini Response-():{}", geminiResponse);

		// 7. Parse response directly
		JsonNode rootNode = sanitizeAndParseJson(geminiResponse);
		JsonNode alteredNode = rootNode.has("alteredResumeData") ? rootNode.get("alteredResumeData") : rootNode;

		List<String> gapInJdAndResume = new ArrayList<>();
		if (rootNode.has("gapInJdAndResume")) {
			if (rootNode.get("gapInJdAndResume").isArray()) {
				for (JsonNode item : rootNode.get("gapInJdAndResume")) {
					gapInJdAndResume.add(item.asText());
				}
			} else if (rootNode.get("gapInJdAndResume").isTextual()) {
				gapInJdAndResume.add(rootNode.get("gapInJdAndResume").asText());
			}
		}

		// Extract skillsNeed (unmatched skills only)
		List<String> skillsNeed = new ArrayList<>();
		JsonNode skillsNode = rootNode.has("skillsNeed") ? rootNode.get("skillsNeed") : rootNode.get("requiredSkills");
		if (skillsNode != null && skillsNode.isArray()) {
			for (JsonNode s : skillsNode) {
				skillsNeed.add(s.isTextual() ? s.asText() : s.path("skill").asText());
			}
		}

		// 8. Hydrate non-AI metadata (dates, links, locations) onto altered items without re-adding deleted items
		JsonNode hydratedAlteredNode = hydrateAiSections(alteredNode, targetResumeJson, profile);
		String alteredDataJson = hydratedAlteredNode.toString();

		// 9. Build and return response
		Object alteredDataObject = null;
		try {
			alteredDataObject = objectMapper.readValue(alteredDataJson, Object.class);
		} catch (Exception ignored) {
			alteredDataObject = alteredDataJson;
		}

		return ResumeTailorResponse.builder().resumeId(resume.getId()).title(resume.getTitle())
				.templateSlug(resume.getTemplateSlug()).alteredResumeData(alteredDataObject)
				.alteredResumeDataJson(alteredDataJson).gapInJdAndResume(gapInJdAndResume)
				.skillsNeed(skillsNeed).requiredSkills(new ArrayList<>(skillsNeed))
				.updatedAt(resume.getUpdatedAt()).build();
	}

	
	/**
	 * Strips JD JSON down to only the fields relevant for tailoring.
	 */
	private String buildTrimmedJdJson(String rawJdJson) {
		try {
			JsonNode fullJd = objectMapper.readTree(rawJdJson);
			if (!fullJd.isObject()) {
				return rawJdJson;
			}
			ObjectNode trimmed = objectMapper.createObjectNode();
			for (String field : JD_KEEP_FIELDS) {
				if (fullJd.has(field)) {
					trimmed.set(field, fullJd.get(field));
				}
			}
			return objectMapper.writeValueAsString(trimmed);
		} catch (Exception e) {
			return rawJdJson;
		}
	}

	/** Trims profile DTO to only the fields Gemini needs (uses AI_SECTION_FIELDS). */
	private String buildTrimmedProfileJson(ProfileResponse profile) {
		if (profile == null) return "{}";
		JsonNode tree = objectMapper.valueToTree(profile);
		return buildTrimmedJson(tree, AI_SECTION_FIELDS);
	}

	/** Trims stored resumeJson to only the fields Gemini needs (uses AI_SECTION_FIELDS). */
	String buildTrimmedResumeJson(String resumeJson) {
		if (resumeJson == null || resumeJson.isBlank()) return "{}";
		try {
			return buildTrimmedJson(objectMapper.readTree(resumeJson), AI_SECTION_FIELDS);
		} catch (Exception e) {
			return "{}";
		}
	}

	/**
	 * Hydrates non-AI metadata fields (dates, links, location, highlights) from originalResumeJson
	 * and profile onto each item returned by AI while preserving AI's exact list membership & order.
	 */
	JsonNode hydrateAiSections(JsonNode aiRoot, String originalResumeJson, ProfileResponse profile) {
		if (aiRoot == null || !aiRoot.isObject()) return aiRoot;

		JsonNode originalTree = null;
		if (originalResumeJson != null && !originalResumeJson.isBlank()) {
			try {
				originalTree = objectMapper.readTree(originalResumeJson);
			} catch (Exception ignored) {
			}
		}
		JsonNode profileTree = profile != null ? objectMapper.valueToTree(profile) : null;

		for (String section : ALTERABLE_SECTIONS) {
			JsonNode aiArr = resolveSectionArray(aiRoot, section);
			if (aiArr == null || !aiArr.isArray()) continue;

			List<JsonNode> pool = new ArrayList<>();
			addSectionItemsToPool(originalTree, section, pool);
			addSectionItemsToPool(profileTree, section, pool);
			if (pool.isEmpty()) continue;

			String[] preservedFields = HYDRATE_PRESERVED_FIELDS.getOrDefault(section, new String[0]);
			Set<Integer> usedIndices = new HashSet<>();

			for (JsonNode aiNode : aiArr) {
				if (!aiNode.isObject()) continue;
				ObjectNode aiObj = (ObjectNode) aiNode;
				int matchIdx = findPoolMatchIndex(section, pool, aiObj, usedIndices);
				if (matchIdx == -1) continue;

				usedIndices.add(matchIdx);
				JsonNode source = pool.get(matchIdx);
				if (!aiObj.hasNonNull("id") && source.hasNonNull("id")) {
					aiObj.set("id", source.get("id"));
				}
				for (String field : preservedFields) {
					if (!aiObj.hasNonNull(field) && source.hasNonNull(field)) {
						aiObj.set(field, source.get(field));
					}
				}
			}
		}
		return aiRoot;
	}

	private void addSectionItemsToPool(JsonNode root, String section, List<JsonNode> pool) {
		if (root == null || !root.isObject()) return;
		JsonNode arr = resolveSectionArray(root, section);
		if (arr == null || !arr.isArray()) return;
		for (JsonNode item : arr) {
			if (item != null && item.isObject()) {
				pool.add(item);
			}
		}
	}

	private int findPoolMatchIndex(String section, List<JsonNode> pool, JsonNode aiItem, Set<Integer> usedIndices) {
		String aiId = aiItem.hasNonNull("id") ? aiItem.get("id").asText() : null;
		if (aiId != null && !aiId.isBlank()) {
			for (int i = 0; i < pool.size(); i++) {
				if (usedIndices.contains(i)) continue;
				JsonNode candidate = pool.get(i);
				if (candidate.hasNonNull("id")) {
					String cid = candidate.get("id").asText();
					if (cid.equals(aiId) || cid.endsWith("-" + aiId) || aiId.endsWith("-" + cid)) {
						return i;
					}
				}
			}
		}

		String aiNatKey = buildNaturalKey(section, aiItem);
		if (!aiNatKey.isEmpty()) {
			for (int i = 0; i < pool.size(); i++) {
				if (usedIndices.contains(i)) continue;
				if (aiNatKey.equals(buildNaturalKey(section, pool.get(i)))) {
					return i;
				}
			}
		}

		if ("workExperiences".equals(section)) {
			String aiCompany = textValue(firstNonNull(aiItem, "companyName", "company", "employer"));
			if (!aiCompany.isEmpty()) {
				int found = -1;
				for (int i = 0; i < pool.size(); i++) {
					if (usedIndices.contains(i)) continue;
					String candCompany = textValue(firstNonNull(pool.get(i), "companyName", "company", "employer"));
					if (aiCompany.equals(candCompany)) {
						if (found != -1) return -1; // ambiguous
						found = i;
					}
				}
				return found;
			}
		}
		return -1;
	}

	private String buildNaturalKey(String section, JsonNode item) {
		if (item == null || !item.isObject()) return "";
		return switch (section) {
			case "workExperiences" -> {
				String company = textValue(firstNonNull(item, "companyName", "company", "employer", "organization"));
				String role = textValue(firstNonNull(item, "jobTitle", "role", "position", "title"));
				yield (!company.isEmpty() && !role.isEmpty()) ? company + "::" + role : (!company.isEmpty() ? company : role);
			}
			case "certifications" -> {
				String title = textValue(firstNonNull(item, "title", "name"));
				String issuer = textValue(firstNonNull(item, "issuedBy", "issuer", "organization"));
				yield (!title.isEmpty() && !issuer.isEmpty()) ? title + "::" + issuer : title;
			}
			default -> textValue(firstNonNull(item, "title", "name", "skill", "skillName"));
		};
	}

	private String textValue(JsonNode node) {
		return (node != null && !node.isNull()) ? node.asText("").trim().toLowerCase() : "";
	}

	/**
	 * Centralized trim: picks summary + 4 alterable sections from tree,
	 * keeping only the fields listed in sectionFields (always includes id).
	 */
	private String buildTrimmedJson(JsonNode tree, Map<String, String[]> sectionFields) {
		if (tree == null || !tree.isObject()) return "{}";
		try {
			ObjectNode trimmed = objectMapper.createObjectNode();

			// Summary — top-level summary string only
			if (tree.hasNonNull("summary") && !tree.get("summary").asText().isBlank()) {
				trimmed.set("summary", tree.get("summary"));
			}

			// 4 alterable sections — each trimmed to its allowed fields + id
			for (String section : ALTERABLE_SECTIONS) {
				JsonNode arr = resolveSectionArray(tree, section);
				if (arr != null && arr.isArray()) {
					ArrayNode out = trimSectionForAI(section, arr, sectionFields.get(section));
					if (!out.isEmpty()) trimmed.set(section, out);
				}
			}

			return objectMapper.writeValueAsString(trimmed);
		} catch (Exception e) {
			return "{}";
		}
	}

	private JsonNode resolveSectionArray(JsonNode tree, String section) {
		JsonNode primary = tree.get(section);
		if (primary != null && primary.isArray() && !primary.isEmpty()) {
			return primary;
		}
		if ("workExperiences".equals(section)) {
			for (String alias : new String[]{"experience", "experiences", "workExperience"}) {
				JsonNode alt = tree.get(alias);
				if (alt != null && alt.isArray() && !alt.isEmpty()) return alt;
			}
		} else if ("certifications".equals(section)) {
			JsonNode alt = tree.get("certificates");
			if (alt != null && alt.isArray() && !alt.isEmpty()) return alt;
		}
		return primary;
	}

	/**
	 * Picks only the specified fields (always including id) from each item in an array,
	 * resolving common frontend aliases (e.g. role -> jobTitle, company -> companyName, name -> title).
	 */
	private ArrayNode trimSectionForAI(String section, JsonNode array, String[] fields) {
		ArrayNode out = objectMapper.createArrayNode();
		if (array == null || fields == null) return out;
		for (JsonNode item : array) {
			if ("skills".equals(section)) {
				if (item.isTextual()) {
					ObjectNode obj = objectMapper.createObjectNode();
					obj.put("title", item.asText());
					out.add(obj);
					continue;
				}
				if (item.isObject() && (item.has("items") || item.has("skills"))) {
					JsonNode nested = item.has("items") ? item.get("items") : item.get("skills");
					if (nested != null && nested.isArray()) {
						for (JsonNode sub : nested) {
							if (sub.isTextual()) {
								ObjectNode obj = objectMapper.createObjectNode();
								obj.put("title", sub.asText());
								out.add(obj);
							} else if (sub.isObject()) {
								ObjectNode obj = trimItemFields(section, sub, fields);
								if (obj.size() > 0) out.add(obj);
							}
						}
					}
					continue;
				}
			}
			if (!item.isObject()) continue;
			ObjectNode obj = trimItemFields(section, item, fields);
			if (obj.size() > 0) out.add(obj);
		}
		return out;
	}

	private ObjectNode trimItemFields(String section, JsonNode item, String[] fields) {
		ObjectNode obj = objectMapper.createObjectNode();
		if (item.hasNonNull("id")) obj.set("id", item.get("id"));
		for (String f : fields) {
			if ("id".equals(f)) continue;
			JsonNode val = resolveFieldAlias(section, item, f);
			if (val != null && !val.isNull()) obj.set(f, val);
		}
		return obj;
	}

	private JsonNode resolveFieldAlias(String section, JsonNode item, String field) {
		if (item.hasNonNull(field)) return item.get(field);
		return switch (field) {
			case "jobTitle" -> firstNonNull(item, "role", "position", "title");
			case "companyName" -> firstNonNull(item, "company", "employer", "organization");
			case "title" -> firstNonNull(item, "name", "skill", "skillName");
			case "issuedBy" -> firstNonNull(item, "issuer", "organization");
			case "description" -> "workExperiences".equals(section) ? firstNonNull(item, "jobDescription") : null;
			case "level" -> "skills".equals(section) ? firstNonNull(item, "proficiency") : null;
			default -> null;
		};
	}

	private JsonNode firstNonNull(JsonNode item, String... keys) {
		for (String k : keys) {
			if (item.hasNonNull(k)) return item.get(k);
		}
		return null;
	}




	private String buildTailorPrompt(String jdContent, String profileJson, String currentResumeJson) {
		String prompt = """
				You are an expert ATS Resume Strategist and Technical Recruiter.

				TASK:
				Tailor the candidate's 4 core sections (work experiences, projects, skills, certifications) for the TARGET JOB DESCRIPTION.
				Use the Candidate's Master Profile as ground truth. Never invent experience.

				TARGET JOB REQUIREMENTS:
				%s

				CANDIDATE MASTER PROFILE (GROUND TRUTH - 4 SECTIONS):
				%s

				CURRENT RESUME (4 SECTIONS):
				%s

				            IMPORTANT: Use ONLY the Master Profile as the source of truth; never invent or add fake data, technologies, features, metrics, achievements, or responsibilities—especially in project descriptions; only improve using existing facts.

				INSTRUCTIONS:
				1. Tailor and enhance sections to align strongly with the Target Job Requirements while strictly respecting the candidate's real background.
				2. Under "alteredResumeData", output an object containing the updated sections.
				3. Under "skillsNeed", list ONLY the key skills/technologies from the Job Description that the candidate is MISSING (unmatched skills) as a simple JSON string array: ["Skill 1", "Skill 2"] (3-4 most important skills).
				4. Under "gapInJdAndResume", list identified gaps between JD and candidate background. (3-4 most important gaps)
                5. Select 4-5 most relevant projects for the job description.                
                6. Most Important: Rewrite each project description as exactly 4-5 concise ATS-focused bullet points. Prioritize relevant JD skills while using only facts from the Master Profile. Never invent technologies, features, metrics, or responsibilities.
				REQUIRED JSON SCHEMA:
				{
				  "alteredResumeData": {
				    "summary": "Tailored 3-4 sentence high-impact ATS professional summary...",
				    "workExperiences": [
				      {
				        "id": "<preserve exact id from input>",
				        "companyName": "Company",
				        "jobTitle": "Job Title",
				        "description": "Tailored ATS-optimized description",
				        "technologies": ["Tech1", "Tech2"]
				      }
				    ],
				    "projects": [
				      {
				        "id": "<preserve exact id from input>",
				        "title": "Project Title",
				        "description": "Tailored project description(4-5 concise ATS-focused points per project.)",
				        "technologies": ["Tech1", "Tech2"]
				      }
				    ],
				    "skills": [{"id": "<preserve exact id>", "title": "...", "level": "..."}],
				    "certifications": [{"id": "<preserve exact id>", "title": "...", "issuedBy": "..."}]
				  },
				  "gapInJdAndResume": ["Identified gap 1", "Identified gap 2"],
				  "skillsNeed": ["Skill1", "Skill2"]
				}
				IMPORTANT: Always include the exact "id" from the input for every item in workExperiences, projects, skills, and certifications. Never change, invent, or omit ids.
				Return ONLY valid JSON.
				"""
				.formatted(jdContent, profileJson, currentResumeJson);
		log.debug("Built tailor prompt (trimmed), length={} chars", prompt.length());
		return prompt;
	}

	String buildUpdatePrompt(String currentResumeJson, String userQuery) {
		String template = """
				You are a surgical AI Resume JSON Editor.

				CURRENT RESUME JSON:
				{CURRENT_JSON}

				USER INSTRUCTION:
				{USER_QUERY}

				TASK:
				Decide whether the user instruction requests an actual edit to the resume.

				OUTPUT FORMAT (valid JSON only, no markdown or code fences):
				1. If NO resume edit is needed (e.g., a question or unclear request), return ONLY:
				{
				  "message": "Brief explanation of why no update was made."
				}

				2. If a resume edit IS needed, return ONLY:
				{
				  "message": "Brief 1-2 line summary of the exact edit made.",
				  "resumeJson": { ...ONLY the modified top-level section(s)... }
				}

				STRICT EDITING RULES:
				1. Edit ONLY the specific field(s) requested by the user. Do NOT alter, paraphrase, reformat, or touch any other field or section.
				2. Inside "resumeJson", send ONLY the section(s) and field(s) that were actually updated — do NOT resend unchanged sections or unchanged fields:
				   - For a scalar field (e.g., "summary"): send only { "summary": "updated text" }.
				   - For a modified object inside an array ("workExperiences", "projects", "skills", "certifications"): send ONLY its identifier ("id", or "title"/"name" if no "id" exists) plus the specific field(s) that changed. Do NOT include unchanged fields (like "description", "technologies", "companyName", "issuedBy") unless the user asked to change them.
				   - Example (job title update): "resumeJson": { "workExperiences": [ { "id": 3, "jobTitle": "Senior Java Developer" } ] }
				   - Example (project description update): "resumeJson": { "projects": [ { "id": 17, "description": "Updated description..." }, { "id": 23 } ] }
				   - Example (delete project 20): "resumeJson": { "projects": [ { "id": 17 }, { "id": 23 }, { "id": 24 } ] }
				3. When updating an array section ("workExperiences", "projects", "skills", "certifications"):
				   - Include every item that should remain in that array in the desired order, using only its identifier ({"id": ...} or {"title": ...} if no "id") for unchanged sibling items.
				   - Omit an item ONLY when the user explicitly asked to remove or delete it.
				4. Do NOT invent, assume, or add unsupported facts, technologies, metrics, or sections.
				5. Keep existing key names unchanged ("summary", "workExperiences", "jobTitle", "companyName", "projects", "skills", "certifications", "issuedBy").
				6. Allowed top-level response keys are strictly "message" and (only when changed) "resumeJson".
				""";

		return template.replace("{CURRENT_JSON}", currentResumeJson != null ? currentResumeJson : "{}")
				.replace("{USER_QUERY}", userQuery != null ? userQuery : "");
	}

	private JsonNode sanitizeAndParseJson(String raw) {
		if (raw == null || raw.isBlank()) {
			throw new ServiceException(HttpStatus.INTERNAL_SERVER_ERROR, "Empty response received from AI model.");
		}

		String cleaned = raw.trim();
		if (cleaned.startsWith("```json"))
			cleaned = cleaned.substring(7);
		else if (cleaned.startsWith("```"))
			cleaned = cleaned.substring(3);
		if (cleaned.endsWith("```"))
			cleaned = cleaned.substring(0, cleaned.length() - 3);
		cleaned = cleaned.trim();

		int start = cleaned.indexOf('{');
		int end = cleaned.lastIndexOf('}');
		if (start != -1 && end > start) {
			cleaned = cleaned.substring(start, end + 1);
		}

		try {
			return objectMapper.readTree(cleaned);
		} catch (Exception primaryEx) {
			log.warn("Primary JSON parse failed ({}), attempting automatic repair...", primaryEx.getMessage());
			// Repair unclosed arrays before object close: [ \n } -> [] \n }
			String repaired = cleaned.replaceAll("(?s)\\[\\s*\\}", "[]}");
			// Repair trailing commas before object or array close
			repaired = repaired.replaceAll(",\\s*([\\}\\]])", "$1");
			try {
				return objectMapper.readTree(repaired);
			} catch (Exception secondaryEx) {
				log.error("Secondary JSON repair failed on: {}", cleaned, secondaryEx);
				throw new ServiceException(HttpStatus.INTERNAL_SERVER_ERROR,
						"AI generated response could not be parsed as valid JSON: " + primaryEx.getMessage(),
						primaryEx);
			}
		}
	}

	private ResumeResponse toResponse(Resume resume) {
		return ResumeResponse.builder().id(resume.getId()).templateSlug(resume.getTemplateSlug())
				.title(resume.getTitle()).resumeDataJson(resume.getResumeDataJson()).createdAt(resume.getCreatedAt())
				.updatedAt(resume.getUpdatedAt()).build();
	}
}
