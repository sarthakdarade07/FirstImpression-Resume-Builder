/**
 * Centralized Resume Schema Registry.
 * Single source of truth for section keys, field aliases, normalizers,
 * and natural-key matchers. Adding or removing a field/section here
 * automatically propagates across merger, template normalization, and editor.
 */

export const isPresent = (val) => val !== undefined && val !== null;

export const isPlainObject = (val) =>
  Boolean(val) && typeof val === "object" && !Array.isArray(val);

export const normalizeStringArray = (val) => {
  if (Array.isArray(val)) {
    return val
      .map((item) => (typeof item === "string" ? item.trim() : item))
      .filter((item) => item !== undefined && item !== null && item !== "");
  }
  if (typeof val === "string") {
    return val
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
};

export const pickNonEmptyArray = (obj, keys) => {
  if (!isPlainObject(obj)) return [];
  let firstArray = null;
  for (const key of keys) {
    if (Array.isArray(obj[key])) {
      if (obj[key].length > 0) return obj[key];
      if (!firstArray) firstArray = obj[key];
    }
  }
  return firstArray || [];
};

export const pickFirstArrayFromCandidates = (...candidates) => {
  let firstArray = null;
  for (const candidate of candidates) {
    if (Array.isArray(candidate)) {
      if (candidate.length > 0) return candidate;
      if (!firstArray) firstArray = candidate;
    }
  }
  return firstArray || [];
};

const normText = (val) => String(val || "").trim().toLowerCase();

export const PERSONAL_FIELDS = [
  { sourceKeys: ["name", "fullName"], targetKeys: ["name", "fullName"] },
  { sourceKeys: ["title", "jobTitle", "role"], targetKeys: ["title", "jobTitle"] },
  { sourceKeys: ["email"], targetKeys: ["email"] },
  { sourceKeys: ["phone", "phoneNo", "phoneNumber", "mobile", "contact"], targetKeys: ["phone", "phoneNo"] },
  { sourceKeys: ["location", "city"], targetKeys: ["location", "city"] },
  { sourceKeys: ["country"], targetKeys: ["country"] },
  { sourceKeys: ["linkedin", "linkedinUrl"], targetKeys: ["linkedin", "linkedinUrl"] },
  { sourceKeys: ["github", "githubUrl"], targetKeys: ["github", "githubUrl"] },
  { sourceKeys: ["website", "portfolio", "portfolioUrl"], targetKeys: ["website", "portfolio", "portfolioUrl"] },
  { sourceKeys: ["avatar", "photoUrl"], targetKeys: ["avatar", "photoUrl"] },
  { sourceKeys: ["summary", "bio", "about"], targetKeys: ["summary"] },
];

export const RESUME_SECTIONS = {
  experience: {
    idPrefix: "exp",
    responseKeys: ["workExperiences", "experience", "experiences", "workExperience"],
    stateKeys: ["experience", "workExperiences"],
    optionalMirrorKeys: ["experiences", "workExperience"],
    fields: [
      { sourceKeys: ["jobTitle", "role", "position", "title"], targetKeys: ["jobTitle", "role"] },
      { sourceKeys: ["companyName", "company", "employer", "organization"], targetKeys: ["companyName", "company"] },
      { sourceKeys: ["startDate", "joinDate"], targetKeys: ["startDate", "joinDate"] },
      { sourceKeys: ["endDate"], targetKeys: ["endDate"] },
      { sourceKeys: ["location"], targetKeys: ["location"] },
      { sourceKeys: ["description", "jobDescription"], targetKeys: ["description"] },
      { sourceKeys: ["technologies"], targetKeys: ["technologies"], transform: normalizeStringArray },
      { sourceKeys: ["highlights", "bullets", "responsibilities"], targetKeys: ["highlights"], transform: normalizeStringArray },
    ],
    naturalKey: (item) => {
      if (!isPlainObject(item)) return "";
      const company = normText(item.companyName || item.company || item.employer || item.organization);
      const role = normText(item.jobTitle || item.role || item.position || item.title);
      return company && role ? `${company}::${role}` : company || role;
    },
    postMerge: (updated, aiItem) => {
      if (isPresent(aiItem.endDate) && !isPresent(aiItem.current) && !isPresent(aiItem.currentWorking)) {
        updated.current = normText(aiItem.endDate) === "present";
      } else if (isPresent(aiItem.current) || isPresent(aiItem.currentWorking)) {
        const isCurrent = Boolean(isPresent(aiItem.current) ? aiItem.current : aiItem.currentWorking);
        updated.current = isCurrent;
        if (isCurrent && !isPresent(aiItem.endDate) && !updated.endDate) {
          updated.endDate = "Present";
        }
      }
      if (isPresent(updated.title) && (isPresent(aiItem.jobTitle) || isPresent(aiItem.role) || isPresent(aiItem.position))) {
        updated.title = updated.jobTitle;
      }
    },
  },

  projects: {
    idPrefix: "proj",
    responseKeys: ["projects"],
    stateKeys: ["projects"],
    fields: [
      { sourceKeys: ["title", "name"], targetKeys: ["title", "name"] },
      { sourceKeys: ["projectLink", "link", "url", "repoUrl", "githubUrl"], targetKeys: ["projectLink", "link"] },
      { sourceKeys: ["startDate"], targetKeys: ["startDate"] },
      { sourceKeys: ["endDate"], targetKeys: ["endDate"] },
      { sourceKeys: ["description"], targetKeys: ["description"] },
      { sourceKeys: ["technologies", "techStack"], targetKeys: ["technologies"], transform: normalizeStringArray },
      { sourceKeys: ["highlights", "bullets"], targetKeys: ["highlights"], transform: normalizeStringArray },
    ],
    naturalKey: (item) => (isPlainObject(item) ? normText(item.title || item.name) : ""),
    postMerge: (updated) => {
      if (isPresent(updated.url) && isPresent(updated.projectLink)) {
        updated.url = updated.projectLink;
      }
    },
  },

  skills: {
    idPrefix: "skill",
    responseKeys: ["skills"],
    stateKeys: ["skills"],
    fields: [
      { sourceKeys: ["title", "name", "skill", "skillName"], targetKeys: ["title", "name", "skill"] },
      { sourceKeys: ["level", "proficiency"], targetKeys: ["level"] },
    ],
    groupFields: [
      { sourceKeys: ["category", "name", "title"], targetKeys: ["category", "name", "title"] },
      { sourceKeys: ["items", "skills"], targetKeys: ["items", "skills"], transform: normalizeStringArray },
    ],
    naturalKey: (item) => {
      if (typeof item === "string") return normText(item);
      if (!isPlainObject(item)) return "";
      return normText(item.title || item.name || item.skill || item.skillName || item.category);
    },
    postMerge: (updated) => {
      if (isPresent(updated.proficiency) && isPresent(updated.level)) {
        updated.proficiency = updated.level;
      }
    },
  },

  certifications: {
    idPrefix: "cert",
    responseKeys: ["certifications", "certificates"],
    stateKeys: ["certifications"],
    optionalMirrorKeys: ["certificates"],
    fields: [
      { sourceKeys: ["title", "name"], targetKeys: ["title", "name"] },
      { sourceKeys: ["issuedBy", "issuer", "organization"], targetKeys: ["issuedBy", "issuer"] },
      { sourceKeys: ["issueDate", "date"], targetKeys: ["issueDate", "date"] },
      { sourceKeys: ["url", "link", "certificateUrl", "credentialUrl"], targetKeys: ["url", "link"] },
      { sourceKeys: ["expiryDate"], targetKeys: ["expiryDate"] },
    ],
    naturalKey: (item) => {
      if (!isPlainObject(item)) return "";
      const title = normText(item.title || item.name);
      const issuer = normText(item.issuedBy || item.issuer || item.organization);
      return title && issuer ? `${title}::${issuer}` : title;
    },
    postMerge: (updated) => {
      if (isPresent(updated.certificateUrl) && isPresent(updated.url)) {
        updated.certificateUrl = updated.url;
      }
    },
  },

  education: {
    idPrefix: "edu",
    responseKeys: ["educations", "education"],
    stateKeys: ["education"],
    optionalMirrorKeys: ["educations"],
    fields: [
      { sourceKeys: ["institution", "instituteName", "school", "college", "boardOrUniversity"], targetKeys: ["institution", "instituteName"] },
      { sourceKeys: ["fieldOfStudy", "specialization", "major"], targetKeys: ["fieldOfStudy", "specialization"] },
      { sourceKeys: ["educationLevel", "educationType"], targetKeys: ["educationLevel", "educationType"] },
      { sourceKeys: ["degree"], targetKeys: ["degree"] },
      { sourceKeys: ["location"], targetKeys: ["location"] },
      { sourceKeys: ["startDate", "startYear"], targetKeys: ["startDate"], transform: (v) => String(v) },
      { sourceKeys: ["endDate", "endYear"], targetKeys: ["endDate"], transform: (v) => String(v) },
      { sourceKeys: ["scoreTypeId"], targetKeys: ["scoreTypeId"] },
      { sourceKeys: ["scoreType"], targetKeys: ["scoreType"] },
      { sourceKeys: ["score"], targetKeys: ["score"] },
      { sourceKeys: ["gpa"], targetKeys: ["gpa"] },
      { sourceKeys: ["highlights", "bullets"], targetKeys: ["highlights"], transform: normalizeStringArray },
      { sourceKeys: ["coursework"], targetKeys: ["coursework"], transform: normalizeStringArray },
    ],
    naturalKey: (item) => {
      if (!isPlainObject(item)) return "";
      const inst = normText(item.institution || item.instituteName || item.school || item.college);
      const deg = normText(item.degree || item.educationLevel || item.educationType);
      return inst && deg ? `${inst}::${deg}` : inst || deg;
    },
    postMerge: (updated, aiItem) => {
      if (isPresent(aiItem.currentlyStudying)) {
        updated.currentlyStudying = Boolean(aiItem.currentlyStudying);
        if (updated.currentlyStudying && !isPresent(aiItem.endDate) && !isPresent(aiItem.endYear) && !updated.endDate) {
          updated.endDate = "Present";
        }
      }
      if (!isPresent(aiItem.degree) && (isPresent(aiItem.educationLevel) || isPresent(aiItem.educationType)) && !updated.degree) {
        updated.degree = updated.educationLevel || updated.educationType;
      }
    },
  },

  languages: {
    idPrefix: "lang",
    responseKeys: ["languages"],
    stateKeys: ["languages"],
    fields: [
      { sourceKeys: ["name", "language"], targetKeys: ["name", "language"] },
      { sourceKeys: ["level", "proficiency"], targetKeys: ["level", "proficiency"] },
    ],
    naturalKey: (item) => {
      if (typeof item === "string") return normText(item);
      if (!isPlainObject(item)) return "";
      return normText(item.name || item.language);
    },
  },

  custom: {
    idPrefix: "custom",
    responseKeys: ["custom"],
    stateKeys: ["custom"],
    fields: [],
    naturalKey: (item) => (isPlainObject(item) ? normText(item.title || item.name) : ""),
  },
};

export function syncFieldsFromSchema(target, source, fieldDefs, skipKeys = ["id"]) {
  Object.keys(source).forEach((key) => {
    if (!skipKeys.includes(key) && isPresent(source[key])) {
      target[key] = source[key];
    }
  });

  fieldDefs.forEach(({ sourceKeys, targetKeys = sourceKeys, transform }) => {
    for (const srcKey of sourceKeys) {
      if (isPresent(source[srcKey])) {
        const value = transform ? transform(source[srcKey], source, target) : source[srcKey];
        targetKeys.forEach((targetKey) => {
          target[targetKey] = value;
        });
        break;
      }
    }
  });
}

/**
 * Determines whether the active resume has unsaved edits compared to the last saved baseline.
 */
export function hasResumeUnsavedChanges({
  isPreviewMode = false,
  isLoading = false,
  activeResumeData = null,
  savedResumeData = null,
  currentResume = null,
  baseResumeData = null,
  loadedResume = null,
  resumeId = null,
  resumeTitle = "",
  activeSlug = "",
} = {}) {
  if (isPreviewMode || isLoading) return false;

  if (savedResumeData) {
    if (activeResumeData && activeResumeData !== savedResumeData) {
      try {
        if (JSON.stringify(activeResumeData) !== JSON.stringify(savedResumeData)) {
          return true;
        }
      } catch {
        return true;
      }
    }
    if (loadedResume) {
      const savedTitle = loadedResume.title || "My Resume";
      if ((resumeTitle || "") !== savedTitle) return true;
      if (loadedResume.templateSlug && activeSlug && activeSlug !== loadedResume.templateSlug) {
        return true;
      }
    }
    return false;
  }

  if (!resumeId && !loadedResume && currentResume && baseResumeData && currentResume !== baseResumeData) {
    try {
      return JSON.stringify(currentResume) !== JSON.stringify(baseResumeData);
    } catch {
      return true;
    }
  }

  return false;
}
