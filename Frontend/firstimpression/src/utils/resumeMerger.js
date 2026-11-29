/**
 * Authoritative Resume Reconciliation & Hydration Engine.
 *
 * Design:
 * - Object fields (`personal`, `summary`) update only keys present in the AI response.
 * - Section arrays (`workExperiences`, `projects`, `skills`, `certifications`, `education`, `languages`):
 *     - Omitted section key -> existing section remains untouched.
 *     - Present array key -> AI list is authoritative for membership and ordering
 *       (omitted items are deleted, reordered items stay reordered, new items are added).
 * - Each AI item hydrates non-AI metadata (dates, links, locations, highlights) from a
 *   multi-source lookup pool (`currentResume` first, optional `profileData` fallback) using
 *   ID match -> natural-key match, NEVER stealing metadata from deleted slots via array index.
 * - All attribute aliases and canonical state keys are driven centrally by `resumeSchema.js`.
 */

import {
  RESUME_SECTIONS,
  PERSONAL_FIELDS,
  isPresent,
  isPlainObject,
  pickNonEmptyArray,
  syncFieldsFromSchema,
} from "./resumeSchema.js";

const getResponseArray = (alteredData, keys) => {
  for (const key of keys) {
    if (Array.isArray(alteredData[key])) {
      return alteredData[key];
    }
  }
  return null;
};

const isCategorizedSkills = (arr) =>
  Array.isArray(arr) &&
  arr.some((s) => isPlainObject(s) && (Array.isArray(s.items) || Array.isArray(s.skills)));

const flattenSkillPool = (arr) => {
  const flat = [];
  (Array.isArray(arr) ? arr : []).forEach((entry) => {
    if (typeof entry === "string") {
      const label = entry.trim();
      if (label) flat.push({ name: label, title: label, skill: label, level: "" });
    } else if (isPlainObject(entry)) {
      const nested = Array.isArray(entry.items)
        ? entry.items
        : Array.isArray(entry.skills)
          ? entry.skills
          : null;
      if (nested) {
        nested.forEach((sub) => {
          const label = typeof sub === "string" ? sub.trim() : sub?.title || sub?.name || sub?.skill || "";
          if (label) flat.push({ ...(isPlainObject(sub) ? sub : {}), name: label, title: label, skill: label });
        });
      } else {
        flat.push(entry);
      }
    }
  });
  return flat;
};

function findHydrationMatch(pool, aiItem, usedIndices, sectionConfig) {
  const aiId = isPlainObject(aiItem) && isPresent(aiItem.id) ? String(aiItem.id) : null;

  if (aiId) {
    // 1. Exact ID match
    const exactIdx = pool.findIndex(
      (item, idx) => !usedIndices.has(idx) && isPlainObject(item) && isPresent(item.id) && String(item.id) === aiId
    );
    if (exactIdx !== -1) return { item: pool[exactIdx], index: exactIdx };

    // 2. Imported prefix ID match (e.g. "exp-171000000-42" <-> "42")
    const suffixIdx = pool.findIndex(
      (item, idx) =>
        !usedIndices.has(idx) &&
        isPlainObject(item) &&
        isPresent(item.id) &&
        (String(item.id).endsWith(`-${aiId}`) || aiId.endsWith(`-${String(item.id)}`))
    );
    if (suffixIdx !== -1) return { item: pool[suffixIdx], index: suffixIdx };
  }

  // 3. Natural-key match (for ID-less items like skills/languages or synthetic IDs)
  if (sectionConfig.naturalKey) {
    const aiNatKey = sectionConfig.naturalKey(aiItem);
    if (aiNatKey) {
      const natIdx = pool.findIndex(
        (item, idx) => !usedIndices.has(idx) && sectionConfig.naturalKey(item) === aiNatKey
      );
      if (natIdx !== -1) return { item: pool[natIdx], index: natIdx };
    }
  }

  // 4. Special fallback for experience: unique companyName match when jobTitle itself was altered
  if (sectionConfig.idPrefix === "exp" && isPlainObject(aiItem)) {
    const aiCompany = String(aiItem.companyName || aiItem.company || "").trim().toLowerCase();
    if (aiCompany) {
      const companyMatches = pool
        .map((item, idx) => ({ item, idx }))
        .filter(
          ({ item, idx }) =>
            !usedIndices.has(idx) &&
            isPlainObject(item) &&
            String(item.companyName || item.company || "").trim().toLowerCase() === aiCompany
        );
      if (companyMatches.length === 1) {
        return { item: companyMatches[0].item, index: companyMatches[0].idx };
      }
    }
  }

  return null;
}

function reconcileItem(existing, aiItem, sectionConfig, isGroupedSkill = false, localSeq = 0) {
  const fieldDefs = isGroupedSkill && sectionConfig.groupFields ? sectionConfig.groupFields : sectionConfig.fields;

  if (typeof aiItem === "string") {
    const label = aiItem.trim();
    const base = isPlainObject(existing) ? { ...existing } : {};
    if (isPlainObject(existing)) syncFieldsFromSchema(base, existing, fieldDefs);
    const synthetic = sectionConfig.idPrefix === "skill" ? { title: label, name: label, skill: label } : { name: label, language: label };
    syncFieldsFromSchema(base, synthetic, fieldDefs);
    if (!isPresent(base.id)) base.id = `${sectionConfig.idPrefix}-${Date.now()}-${localSeq}`;
    return base;
  }

  if (!isPlainObject(aiItem)) return existing;

  const updated = isPlainObject(existing) ? { ...existing } : { ...aiItem };
  if (isPlainObject(existing)) {
    // Ensure metadata hydrated from raw profile objects also gets canonical aliases
    syncFieldsFromSchema(updated, existing, fieldDefs);
  }
  syncFieldsFromSchema(updated, aiItem, fieldDefs);

  if (!isPresent(updated.id) && isPresent(aiItem.id)) {
    updated.id = aiItem.id;
  } else if (!isPresent(updated.id)) {
    updated.id = `${sectionConfig.idPrefix}-${Date.now()}-${localSeq}`;
  }

  if (sectionConfig.postMerge && !isGroupedSkill) {
    sectionConfig.postMerge(updated, aiItem);
  }

  return updated;
}

/**
 * Reconciles AI-altered resume data into currentResume.
 *
 * @param {Object} currentResume - Current full resume state
 * @param {Object} alteredData - Altered data returned from AI
 * @param {Object|null} [profileData=null] - Optional master profile for hydrating newly selected items
 * @returns {Object} Updated copy of currentResume
 */
export function mergeResumeData(currentResume, alteredData, profileData = null) {
  if (!isPlainObject(currentResume)) return currentResume;
  if (!isPlainObject(alteredData)) return currentResume;

  const merged = { ...currentResume };

  // 1. Personal / personalInformation (merge present fields only)
  const alteredPersonal = isPlainObject(alteredData.personalInformation)
    ? alteredData.personalInformation
    : isPlainObject(alteredData.personal)
      ? alteredData.personal
      : null;

  if (alteredPersonal) {
    const nextPersonal = {
      ...(isPlainObject(currentResume.personal) ? currentResume.personal : {}),
      ...(isPlainObject(currentResume.personalInformation) ? currentResume.personalInformation : {}),
    };
    syncFieldsFromSchema(nextPersonal, alteredPersonal, PERSONAL_FIELDS, []);
    merged.personal = nextPersonal;
    if (isPlainObject(currentResume.personalInformation) || isPlainObject(alteredData.personalInformation)) {
      merged.personalInformation = nextPersonal;
    }
  }

  // 2. Top-level summary
  if (isPresent(alteredData.summary)) {
    merged.summary = alteredData.summary;
    if (isPlainObject(merged.personal) && isPresent(merged.personal.summary)) {
      merged.personal = { ...merged.personal, summary: alteredData.summary };
    }
    if (isPlainObject(merged.personalInformation) && isPresent(merged.personalInformation.summary)) {
      merged.personalInformation = { ...merged.personalInformation, summary: alteredData.summary };
    }
  }

  // 3. Reconcile all schema-registered sections uniformly
  Object.entries(RESUME_SECTIONS).forEach(([sectionName, sectionConfig]) => {
    const aiList = getResponseArray(alteredData, sectionConfig.responseKeys);
    if (!aiList) return;

    const currentList = pickNonEmptyArray(currentResume, sectionConfig.responseKeys);
    const profileList = isPlainObject(profileData)
      ? pickNonEmptyArray(profileData, sectionConfig.responseKeys)
      : [];

    const aiGrouped = sectionName === "skills" && isCategorizedSkills(aiList);
    const pool =
      sectionName === "skills" && !aiGrouped && isCategorizedSkills(currentList)
        ? [...flattenSkillPool(currentList), ...profileList]
        : [...currentList, ...profileList];

    const usedIndices = new Set();
    const nextList = [];

    aiList.forEach((aiItem, idx) => {
      if (aiItem === undefined || aiItem === null) return;
      const match = findHydrationMatch(pool, aiItem, usedIndices, sectionConfig);
      if (match) usedIndices.add(match.index);
      nextList.push(reconcileItem(match?.item ?? null, aiItem, sectionConfig, aiGrouped, idx));
    });

    sectionConfig.stateKeys.forEach((key) => {
      merged[key] = nextList;
    });
    (sectionConfig.optionalMirrorKeys || []).forEach((key) => {
      if (Array.isArray(currentResume[key]) || Array.isArray(alteredData[key])) {
        merged[key] = nextList;
      }
    });
  });

  return merged;
}

export default mergeResumeData;
