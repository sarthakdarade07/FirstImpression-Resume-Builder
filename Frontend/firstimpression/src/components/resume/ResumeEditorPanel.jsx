import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchEducationMetadata } from "../../redux/thunks/metadataThunks";
import { fetchUserProfile } from "../../redux/thunks/profileThunks";
import { pickFirstArrayFromCandidates } from "../../utils/resumeSchema.js";
import {
  User,
  FileText,
  Briefcase,
  GraduationCap,
  Wrench,
  FolderGit2,
  Award,
  Globe,
  Plus,
  Trash2,
  Save,
  Check,
  X,
  Loader2,
  Info,
} from "lucide-react";

const TABS = [
  { id: "personal", label: "Personal", icon: User },
  { id: "summary", label: "Summary", icon: FileText },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "skills", label: "Skills", icon: Wrench },
  { id: "projects", label: "Projects", icon: FolderGit2 },
  { id: "certifications", label: "Certifications", icon: Award },
  { id: "languages", label: "Languages", icon: Globe },
];

const formatEducationGpa = (scoreVal, scoreType = "") => {
  const cleanScore =
    scoreVal !== null && scoreVal !== undefined ? String(scoreVal).trim() : "";
  if (!cleanScore) return "";
  if (!scoreType) return cleanScore;
  if (scoreType.toLowerCase().includes("percent") || scoreType.includes("%")) {
    return cleanScore.endsWith("%") ? cleanScore : `${cleanScore}%`;
  }
  return `${cleanScore} (${scoreType})`;
};

const extractEducationScore = (edu = {}) => {
  if (
    edu.score !== undefined &&
    edu.score !== null &&
    String(edu.score).trim() !== ""
  ) {
    return String(edu.score).trim();
  }
  if (!edu.gpa) return "";
  return String(edu.gpa)
    .replace(/\s*\([^)]*\)\s*$/, "")
    .replace(/%$/, "")
    .trim();
};

const resolveEducationLevelSelection = (edu = {}, educationTypes = []) => {
  const titles = educationTypes
    .map((t) => String(t?.title || "").trim())
    .filter(Boolean);

  const rawLevel = (edu.educationLevel || edu.educationType || "").trim();
  if (rawLevel) {
    const exact = titles.find(
      (title) => title.toLowerCase() === rawLevel.toLowerCase(),
    );
    if (exact) return exact;
  }

  if (edu.educationTypeId) {
    const byId = educationTypes.find(
      (t) => Number(t.id) === Number(edu.educationTypeId),
    );
    if (byId?.title) return byId.title;
  }

  const rawDegree = (edu.degree || "").trim();
  if (!rawDegree && !rawLevel) return "";

  const degreeExact = titles.find(
    (title) => title.toLowerCase() === rawDegree.toLowerCase(),
  );
  if (degreeExact) return degreeExact;

  const degreePrefix = titles.find((title) =>
    rawDegree.toLowerCase().startsWith(`${title.toLowerCase()} `),
  );
  if (degreePrefix && !edu.educationLevel && !edu.educationType) {
    return degreePrefix;
  }

  return "__custom__";
};

const resolveScoreTypeSelection = (edu = {}, scoreTypes = []) => {
  if (edu.scoreType) {
    const match = scoreTypes.find(
      (s) =>
        String(s?.title || "").trim().toLowerCase() ===
        edu.scoreType.trim().toLowerCase(),
    );
    if (match) return match.title;
  }
  if (edu.scoreTypeId) {
    const byId = scoreTypes.find(
      (s) => Number(s.id) === Number(edu.scoreTypeId),
    );
    if (byId?.title) return byId.title;
  }
  const gpaText = String(edu.gpa || "");
  if (gpaText.includes("%") || /percent/i.test(gpaText)) {
    return scoreTypes.find((s) => /percent/i.test(s.title))?.title || "";
  }
  if (/cgpa/i.test(gpaText)) {
    return scoreTypes.find((s) => /cgpa/i.test(s.title))?.title || "";
  }
  if (/\/\s*4\.0|gpa/i.test(gpaText)) {
    return scoreTypes.find((s) => /\bgpa\b/i.test(s.title))?.title || "";
  }
  return "";
};

export default function ResumeEditorPanel({
  resumeData = {},
  onChange,
  resumeTitle = "",
  onTitleChange,
  onSave,
  isSaving = false,
  lastSaved = null,
  onClose,
  profileData: propProfileData = null,
}) {
  const [activeTab, setActiveTab] = useState("personal");
  const [newSkillInput, setNewSkillInput] = useState("");

  const dispatch = useDispatch();
  const {
    educationTypes = [],
    scoreTypes = [],
    loading: loadingMetadata,
  } = useSelector((state) => state.metadata || {});
  const reduxProfile = useSelector((state) => state.profile?.profile);
  const profileData = propProfileData || reduxProfile;

  useEffect(() => {
    const token = localStorage.getItem("jwtToken");
    if (!token) return;
    dispatch(fetchEducationMetadata());
    if (!propProfileData) {
      dispatch(fetchUserProfile());
    }
  }, [dispatch, propProfileData]);

  const profilePersonal = profileData?.personalInformation || {};
  const profileAuth = profileData?.authResponse || {};
  const profileExperiences = profileData?.workExperiences || [];
  const profileEducations = profileData?.educations || [];
  const profileSkills = profileData?.skills || [];
  const profileProjects = profileData?.projects || [];
  const profileCertifications = profileData?.certifications || [];
  const profileLanguages = profileData?.languages || [];

  const getYearOrDate = (val) => {
    if (!val) return "";
    if (typeof val === "string" && val.includes("-")) return val.split("-")[0];
    return String(val);
  };

  const parseTech = (val) => {
    if (Array.isArray(val)) return val;
    if (typeof val === "string")
      return val
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);
    return [];
  };

  const personal = {
    ...(resumeData?.personal || {}),
    ...(resumeData?.personalInformation || {}),
  };
  const summary = resumeData?.summary || "";
  const experience = pickFirstArrayFromCandidates(
    resumeData?.workExperiences,
    resumeData?.experience,
    resumeData?.experiences,
    resumeData?.workExperience,
  );
  const education = pickFirstArrayFromCandidates(
    resumeData?.educations,
    resumeData?.education,
  );
  const skills = Array.isArray(resumeData?.skills) ? resumeData.skills : [];
  const projects = Array.isArray(resumeData?.projects)
    ? resumeData.projects
    : [];
  const certifications = pickFirstArrayFromCandidates(
    resumeData?.certifications,
    resumeData?.certificates,
  );
  const languages = Array.isArray(resumeData?.languages)
    ? resumeData.languages
    : [];

  // Personal Info handlers - atomic updates prevent stale closure overwrites
  const handlePersonalUpdate = (updates) => {
    const nextPersonal = {
      ...(resumeData?.personal || {}),
      ...(resumeData?.personalInformation || {}),
      ...updates,
    };
    const nextData = { ...resumeData };
    if (resumeData?.personalInformation)
      nextData.personalInformation = nextPersonal;
    if (resumeData?.personal || !resumeData?.personalInformation)
      nextData.personal = nextPersonal;
    onChange(nextData);
  };

  const handlePersonalChange = (field, value) => {
    handlePersonalUpdate({ [field]: value });
  };

  // Summary handler
  const handleSummaryChange = (value) => {
    onChange({
      ...resumeData,
      summary: value,
    });
  };

  // Experience handlers
  const updateExperienceList = (updated) => {
    const nextData = { ...resumeData };
    if (resumeData?.workExperiences) nextData.workExperiences = updated;
    if (resumeData?.experience || !resumeData?.workExperiences)
      nextData.experience = updated;
    onChange(nextData);
  };

  const handleExperienceChange = (idx, field, value) => {
    const updated = [...experience];
    const item = { ...updated[idx], [field]: value };
    if (field === "role" || field === "jobTitle") {
      item.role = value;
      item.jobTitle = value;
    }
    if (field === "company" || field === "companyName") {
      item.company = value;
      item.companyName = value;
    }
    if (field === "startDate" || field === "joinDate") {
      item.startDate = value;
      item.joinDate = value;
    }
    if (field === "endDate") {
      item.current = Boolean(value && value.trim().toLowerCase() === "present");
    }
    updated[idx] = item;
    updateExperienceList(updated);
  };

  const handleAddExperience = () => {
    const newExp = {
      id: `exp-${Date.now()}`,
      role: "Job Title",
      jobTitle: "Job Title",
      company: "Company Name",
      companyName: "Company Name",
      location: "City, Country",
      startDate: "2023",
      joinDate: "2023",
      endDate: "Present",
      current: true,
      description: "",
      technologies: [],
      highlights: ["Key accomplishment or impact metric."],
    };
    updateExperienceList([newExp, ...experience]);
  };

  const handleRemoveExperience = (idx) => {
    const updated = experience.filter((_, i) => i !== idx);
    updateExperienceList(updated);
  };

  const handleAddExpHighlight = (expIdx) => {
    const updated = [...experience];
    const item = { ...updated[expIdx] };
    const h = Array.isArray(item.highlights) ? [...item.highlights] : [];
    h.push("");
    item.highlights = h;
    updated[expIdx] = item;
    updateExperienceList(updated);
  };

  const handleUpdateExpHighlight = (expIdx, hIdx, value) => {
    const updated = [...experience];
    const item = { ...updated[expIdx] };
    const h = [...(item.highlights || [])];
    h[hIdx] = value;
    item.highlights = h;
    updated[expIdx] = item;
    updateExperienceList(updated);
  };

  const handleRemoveExpHighlight = (expIdx, hIdx) => {
    const updated = [...experience];
    const item = { ...updated[expIdx] };
    const h = (item.highlights || []).filter((_, i) => i !== hIdx);
    item.highlights = h;
    updated[expIdx] = item;
    updateExperienceList(updated);
  };

  // Education handlers
  const updateEducationList = (updated) => {
    const nextData = { ...resumeData };
    if (resumeData?.educations) nextData.educations = updated;
    if (resumeData?.education || !resumeData?.educations)
      nextData.education = updated;
    onChange(nextData);
  };

  const handleEducationChange = (idx, field, value) => {
    const updated = [...education];
    const item = { ...updated[idx], [field]: value };
    if (field === "fieldOfStudy" || field === "specialization") {
      item.fieldOfStudy = value;
      item.specialization = value;
      const currentLevel = resolveEducationLevelSelection(
        item,
        educationTypes,
      );
      if (
        currentLevel &&
        currentLevel !== "__custom__" &&
        typeof item.degree === "string" &&
        /\s+in\s+/i.test(item.degree)
      ) {
        item.degree = currentLevel;
        item.educationLevel = currentLevel;
        item.educationType = currentLevel;
      }
    }
    if (field === "institution" || field === "instituteName") {
      item.institution = value;
      item.instituteName = value;
    }
    updated[idx] = item;
    updateEducationList(updated);
  };

  const handleEducationLevelSelect = (idx, selectedValue) => {
    const updated = [...education];
    const current = { ...updated[idx] };

    if (selectedValue === "__custom__") {
      current.educationLevel = "";
      current.educationType = "";
      current.educationTypeId = null;
      updated[idx] = current;
      updateEducationList(updated);
      return;
    }

    const matchedMeta = educationTypes.find(
      (t) =>
        String(t?.title || "").trim().toLowerCase() ===
        selectedValue.toLowerCase(),
    );

    if (
      !(current.fieldOfStudy || current.specialization) &&
      typeof current.degree === "string" &&
      /\s+in\s+/i.test(current.degree)
    ) {
      const parts = current.degree.split(/\s+in\s+/i);
      const extractedField = parts.slice(1).join(" in ").trim();
      if (extractedField) {
        current.fieldOfStudy = extractedField;
        current.specialization = extractedField;
      }
    }

    current.educationLevel = selectedValue;
    current.educationType = selectedValue;
    current.educationTypeId = matchedMeta?.id ?? null;
    current.degree = selectedValue;

    updated[idx] = current;
    updateEducationList(updated);
  };

  const handleEducationScoreTypeSelect = (idx, selectedTitle) => {
    const updated = [...education];
    const current = { ...updated[idx] };
    const matchedScore = scoreTypes.find(
      (s) =>
        String(s?.title || "").trim().toLowerCase() ===
        String(selectedTitle || "").trim().toLowerCase(),
    );
    const currentScoreVal = extractEducationScore(current);

    current.scoreType = selectedTitle;
    current.scoreTypeId = matchedScore?.id ?? null;
    current.score = currentScoreVal;
    current.gpa = formatEducationGpa(currentScoreVal, selectedTitle);

    updated[idx] = current;
    updateEducationList(updated);
  };

  const handleEducationScoreValueChange = (idx, rawValue) => {
    const updated = [...education];
    const current = { ...updated[idx] };
    const activeScoreType = resolveScoreTypeSelection(current, scoreTypes);

    current.score = rawValue;
    if (activeScoreType && !current.scoreType) {
      current.scoreType = activeScoreType;
    }
    current.gpa = formatEducationGpa(rawValue, current.scoreType || "");

    updated[idx] = current;
    updateEducationList(updated);
  };

  const handleAddEducation = () => {
    const defaultEducationType = educationTypes[0] || null;
    const defaultEduTitle = defaultEducationType?.title || "";
    const newEdu = {
      id: `edu-${Date.now()}`,
      educationTypeId: defaultEducationType?.id ?? null,
      educationType: defaultEduTitle,
      educationLevel: defaultEduTitle,
      degree: defaultEduTitle,
      fieldOfStudy: "Computer Science",
      specialization: "Computer Science",
      institution: "University Name",
      location: "City, Country",
      startDate: "2020",
      endDate: "2024",
      scoreTypeId: null,
      scoreType: "",
      score: "",
      gpa: "",
      highlights: [],
    };
    updateEducationList([newEdu, ...education]);
  };

  const handleRemoveEducation = (idx) => {
    const updated = education.filter((_, i) => i !== idx);
    updateEducationList(updated);
  };

  // Skills handlers
  const handleAddSkill = () => {
    const trimmed = newSkillInput.trim();
    if (!trimmed) return;

    // Check if skills is grouped array or flat array
    if (skills.length > 0 && skills[0].items) {
      // Grouped format
      const updated = [...skills];
      updated[0] = {
        ...updated[0],
        items: [...updated[0].items, trimmed],
      };
      onChange({ ...resumeData, skills: updated });
    } else {
      // Flat format
      const newSkillObj = { id: `skill-${Date.now()}`, name: trimmed, title: trimmed, level: "Proficient" };
      onChange({ ...resumeData, skills: [...skills, newSkillObj] });
    }
    setNewSkillInput("");
  };

  const handleRemoveSkill = (groupIndex, itemIndex) => {
    if (skills.length > 0 && skills[0].items) {
      const updated = [...skills];
      const targetGroup = { ...updated[groupIndex] };
      targetGroup.items = targetGroup.items.filter((_, i) => i !== itemIndex);
      updated[groupIndex] = targetGroup;
      onChange({ ...resumeData, skills: updated });
    } else {
      const updated = skills.filter((_, i) => i !== groupIndex);
      onChange({ ...resumeData, skills: updated });
    }
  };

  // Projects handlers
  const handleProjectChange = (idx, field, value) => {
    const updated = [...projects];
    const item = { ...updated[idx], [field]: value };
    if (field === "name" || field === "title") {
      item.name = value;
      item.title = value;
    }
    if (field === "link" || field === "projectLink") {
      item.link = value;
      item.projectLink = value;
    }
    updated[idx] = item;
    onChange({ ...resumeData, projects: updated });
  };

  const handleAddProject = () => {
    const newProj = {
      id: `proj-${Date.now()}`,
      name: "Project Name",
      title: "Project Name",
      link: "https://github.com/username/project",
      projectLink: "https://github.com/username/project",
      startDate: "",
      endDate: "",
      technologies: ["React", "Node.js"],
      description: "Describe the problem solved, architecture, and results.",
      highlights: [],
    };
    onChange({ ...resumeData, projects: [newProj, ...projects] });
  };

  const handleRemoveProject = (idx) => {
    const updated = projects.filter((_, i) => i !== idx);
    onChange({ ...resumeData, projects: updated });
  };

  // Certifications handlers
  const updateCertificationsList = (updated) => {
    const nextData = { ...resumeData, certifications: updated };
    if (Array.isArray(resumeData?.certificates)) {
      nextData.certificates = updated;
    }
    onChange(nextData);
  };

  const handleCertChange = (idx, field, value) => {
    const updated = [...certifications];
    const item = { ...updated[idx], [field]: value };
    if (field === "name" || field === "title") {
      item.name = value;
      item.title = value;
    }
    if (field === "issuer" || field === "issuedBy") {
      item.issuer = value;
      item.issuedBy = value;
    }
    if (field === "date" || field === "issueDate") {
      item.date = value;
      item.issueDate = value;
    }
    if (field === "url" || field === "link" || field === "certificateUrl") {
      item.url = value;
      item.link = value;
      item.certificateUrl = value;
    }
    updated[idx] = item;
    updateCertificationsList(updated);
  };

  const handleAddCert = () => {
    const newCert = {
      id: `cert-${Date.now()}`,
      name: "Certificate Name",
      title: "Certificate Name",
      issuer: "Issuing Organization",
      issuedBy: "Issuing Organization",
      date: "2024",
      issueDate: "2024",
      url: "",
      link: "",
    };
    updateCertificationsList([newCert, ...certifications]);
  };

  const handleRemoveCert = (idx) => {
    const updated = certifications.filter((_, i) => i !== idx);
    updateCertificationsList(updated);
  };

  // Languages handlers
  const handleLangChange = (idx, field, value) => {
    const updated = [...languages];
    const item = { ...updated[idx], [field]: value };
    if (field === "name" || field === "language") {
      item.name = value;
      item.language = value;
    }
    if (field === "level" || field === "proficiency") {
      item.level = value;
      item.proficiency = value;
    }
    updated[idx] = item;
    onChange({ ...resumeData, languages: updated });
  };

  const handleAddLang = () => {
    const newLang = {
      id: `lang-${Date.now()}`,
      name: "Language Name",
      level: "Fluent",
    };
    onChange({ ...resumeData, languages: [...languages, newLang] });
  };

  const handleRemoveLang = (idx) => {
    const updated = languages.filter((_, i) => i !== idx);
    onChange({ ...resumeData, languages: updated });
  };

  return (
    <div className="w-full bg-white border-r border-gray-200 flex flex-col h-full shadow-sm z-20 shrink-0">
      {/* Panel Top Header */}
      <div className="p-3.5 sm:p-4 border-b border-gray-100 bg-white sticky top-0 z-10 flex flex-col gap-2.5 sm:gap-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-theme-red animate-pulse"></span>
            <h2 className="font-bold text-gray-900 text-sm sm:text-base">
              Resume Content Editor
            </h2>
          </div>

          <div className="flex items-center gap-1.5">
            {onSave && (
              <button
                type="button"
                onClick={onSave}
                disabled={isSaving}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-theme-red-start to-theme-red hover:opacity-95 text-white text-xs font-bold rounded-xl shadow-sm transition-all focus:ring-2 focus:ring-theme-red/30 cursor-pointer disabled:opacity-50"
                title="Save Changes">
                {isSaving ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Save className="w-3.5 h-3.5" />
                )}
                <span>Save</span>
              </button>
            )}

            {onClose && (
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 sm:p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-xl transition cursor-pointer"
                title="Close Editor"
                aria-label="Close Editor">
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>

        {/* Resume Title Input */}
        {onTitleChange && (
          <div>
            <label className="block text-[11px] font-semibold text-gray-500 uppercase tracking-wider mb-1">
              Resume Title
            </label>
            <input
              type="text"
              value={resumeTitle}
              onChange={(e) => onTitleChange(e.target.value)}
              placeholder="e.g. Senior Software Engineer"
              className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs font-medium text-gray-800 focus:bg-white focus:border-theme-red focus:ring-1 focus:ring-theme-red outline-none transition"
            />
          </div>
        )}

        {/* Storage Isolation Reassurance Badge */}
        <div className="px-3 py-1.5 bg-blue-50/80 border border-blue-200/60 rounded-xl flex items-start gap-2 text-[11px] text-blue-800">
          <Info className="w-3.5 h-3.5 text-blue-600 mt-0.5 shrink-0" />
          <span className="leading-tight">
            <strong>Resume-only copy:</strong> Any alterations here are saved to
            this resume and will <strong>not</strong> affect your account
            profile.
          </span>
        </div>

        {/* Section Navigation Tabs */}
        <div className="flex items-center gap-1 overflow-x-auto pb-1 no-scrollbar text-xs font-medium -mx-1 px-1">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg whitespace-nowrap transition-all shrink-0 cursor-pointer ${
                  isActive
                    ? "bg-theme-red/10 text-theme-red font-bold"
                    : "text-gray-500 hover:text-gray-900 hover:bg-gray-100"
                }`}>
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Editor Body Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* TAB 1: PERSONAL INFORMATION */}
        {activeTab === "personal" && (
          <div className="space-y-3.5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                Contact & Header Details
              </h3>
              <select
                defaultValue=""
                onChange={(e) => {
                  const choice = e.target.value;
                  if (!choice) return;
                  const name = profilePersonal.name || profileAuth.name || "";
                  const role = profilePersonal.role || "";
                  const email =
                    profilePersonal.email || profileAuth.email || "";
                  const phone = profilePersonal.phoneNo || "";
                  const loc = profilePersonal.location || "";
                  const linkedin = profilePersonal.linkedinUrl || "";
                  const github = profilePersonal.githubUrl || "";
                  const website = profilePersonal.portfolioUrl || "";
                  const photo = profilePersonal.photoUrl || "";

                  if (choice === "all") {
                    handlePersonalUpdate({
                      name,
                      fullName: name,
                      title: role,
                      jobTitle: role,
                      email,
                      phone,
                      location: loc,
                      city: loc,
                      linkedin,
                      github,
                      website,
                      portfolio: website,
                      avatar: photo,
                      photoUrl: photo,
                    });
                  } else if (choice === "name")
                    handlePersonalUpdate({ name, fullName: name });
                  else if (choice === "role")
                    handlePersonalUpdate({ title: role, jobTitle: role });
                  else if (choice === "email") handlePersonalUpdate({ email });
                  else if (choice === "phone") handlePersonalUpdate({ phone });
                  else if (choice === "location")
                    handlePersonalUpdate({ location: loc, city: loc });
                  else if (choice === "linkedin")
                    handlePersonalUpdate({ linkedin });
                  else if (choice === "github")
                    handlePersonalUpdate({ github });
                  else if (choice === "website")
                    handlePersonalUpdate({ website, portfolio: website });
                  else if (choice === "photo")
                    handlePersonalUpdate({ avatar: photo, photoUrl: photo });

                  e.target.value = "";
                }}
                disabled={!profileData}
                className="w-full sm:w-auto px-2.5 py-1.5 bg-white border border-gray-200 rounded-lg text-xs font-medium text-gray-700 outline-none hover:border-theme-red focus:border-theme-red transition cursor-pointer max-w-full sm:max-w-[210px] truncate disabled:opacity-50">
                <option value="" disabled>
                  Import from Profile...
                </option>
                <option value="all">⚡ Import All Profile Details</option>
                {(profilePersonal.name || profileAuth.name) && (
                  <option value="name">
                    Name: {profilePersonal.name || profileAuth.name}
                  </option>
                )}
                {profilePersonal.role && (
                  <option value="role">Role: {profilePersonal.role}</option>
                )}
                {(profilePersonal.email || profileAuth.email) && (
                  <option value="email">
                    Email: {profilePersonal.email || profileAuth.email}
                  </option>
                )}
                {profilePersonal.phoneNo && (
                  <option value="phone">
                    Phone: {profilePersonal.phoneNo}
                  </option>
                )}
                {profilePersonal.location && (
                  <option value="location">
                    Location: {profilePersonal.location}
                  </option>
                )}
                {profilePersonal.linkedinUrl && (
                  <option value="linkedin">LinkedIn</option>
                )}
                {profilePersonal.githubUrl && (
                  <option value="github">GitHub</option>
                )}
                {profilePersonal.portfolioUrl && (
                  <option value="website">Portfolio URL</option>
                )}
                {profilePersonal.photoUrl && (
                  <option value="photo">Profile Photo</option>
                )}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="col-span-1 sm:col-span-2">
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={
                    personal.name !== undefined && personal.name !== null
                      ? personal.name
                      : personal.fullName || ""
                  }
                  onChange={(e) => {
                    handlePersonalUpdate({
                      name: e.target.value,
                      fullName: e.target.value,
                    });
                  }}
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-800 focus:bg-white focus:border-theme-red outline-none transition"
                  placeholder="e.g. Jane Doe"
                />
              </div>

              <div className="col-span-1 sm:col-span-2">
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Headline / Target Role
                </label>
                <input
                  type="text"
                  value={
                    personal.title !== undefined && personal.title !== null
                      ? personal.title
                      : personal.jobTitle || ""
                  }
                  onChange={(e) => {
                    handlePersonalUpdate({
                      title: e.target.value,
                      jobTitle: e.target.value,
                    });
                  }}
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-800 focus:bg-white focus:border-theme-red outline-none transition"
                  placeholder="e.g. Lead Frontend Architect"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  value={personal.email || ""}
                  onChange={(e) =>
                    handlePersonalUpdate({ email: e.target.value })
                  }
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-800 focus:bg-white focus:border-theme-red outline-none transition"
                  placeholder="jane@example.com"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Phone
                </label>
                <input
                  type="text"
                  value={personal.phone ?? personal.phoneNo ?? ""}
                  onChange={(e) =>
                    handlePersonalUpdate({
                      phone: e.target.value,
                      phoneNo: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-800 focus:bg-white focus:border-theme-red outline-none transition"
                  placeholder="+1 (555) 000-0000"
                />
              </div>

              <div className="col-span-1 sm:col-span-2">
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Location
                </label>
                <input
                  type="text"
                  value={
                    personal.location !== undefined &&
                    personal.location !== null
                      ? personal.location
                      : personal.city || ""
                  }
                  onChange={(e) =>
                    handlePersonalUpdate({
                      location: e.target.value,
                      city: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-800 focus:bg-white focus:border-theme-red outline-none transition"
                  placeholder="San Francisco, CA"
                />
              </div>

              <div className="col-span-1 sm:col-span-2">
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Photo / Avatar URL
                </label>
                <div className="flex gap-2 items-center">
                  <input
                    type="text"
                    value={
                      personal.avatar !== undefined && personal.avatar !== null
                        ? personal.avatar
                        : personal.photoUrl || ""
                    }
                    onChange={(e) => {
                      handlePersonalUpdate({
                        avatar: e.target.value,
                        photoUrl: e.target.value,
                      });
                    }}
                    className="flex-1 px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-800 focus:bg-white focus:border-theme-red outline-none transition"
                    placeholder="https://..."
                  />
                  {(personal.avatar || personal.photoUrl) && (
                    <img
                      src={personal.avatar || personal.photoUrl}
                      alt="Preview"
                      className="w-8 h-8 rounded-lg object-cover border border-gray-200"
                    />
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  LinkedIn
                </label>
                <input
                  type="text"
                  value={personal.linkedin ?? personal.linkedinUrl ?? ""}
                  onChange={(e) =>
                    handlePersonalUpdate({
                      linkedin: e.target.value,
                      linkedinUrl: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-800 focus:bg-white focus:border-theme-red outline-none transition"
                  placeholder="linkedin.com/in/..."
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  GitHub
                </label>
                <input
                  type="text"
                  value={personal.github ?? personal.githubUrl ?? ""}
                  onChange={(e) =>
                    handlePersonalUpdate({
                      github: e.target.value,
                      githubUrl: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-800 focus:bg-white focus:border-theme-red outline-none transition"
                  placeholder="github.com/..."
                />
              </div>

              <div className="col-span-1 sm:col-span-2">
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Portfolio / Website
                </label>
                <input
                  type="text"
                  value={
                    personal.website !== undefined && personal.website !== null
                      ? personal.website
                      : personal.portfolio || personal.portfolioUrl || ""
                  }
                  onChange={(e) =>
                    handlePersonalUpdate({
                      website: e.target.value,
                      portfolio: e.target.value,
                      portfolioUrl: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-800 focus:bg-white focus:border-theme-red outline-none transition"
                  placeholder="myportfolio.com"
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PROFESSIONAL SUMMARY */}
        {activeTab === "summary" && (
          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                Professional Bio / Summary
              </h3>
              <select
                defaultValue=""
                onChange={(e) => {
                  const choice = e.target.value;
                  if (!choice) return;
                  if (choice === "profile_summary") {
                    const bio =
                      profileData?.summary ||
                      profilePersonal.summary ||
                      profilePersonal.about ||
                      "";
                    if (bio) handleSummaryChange(bio);
                  } else if (choice === "generated") {
                    const role =
                      profilePersonal.role ||
                      personal.title ||
                      personal.jobTitle ||
                      "Software Engineer";
                    const gen = `Motivated and results-driven ${role} with expertise in building scalable, performant applications and delivering user-centric digital experiences.`;
                    handleSummaryChange(gen);
                  }
                  e.target.value = "";
                }}
                disabled={!profileData}
                className="w-full sm:w-auto px-2.5 py-1.5 bg-white border border-gray-200 rounded-lg text-xs font-medium text-gray-700 outline-none hover:border-theme-red focus:border-theme-red transition cursor-pointer max-w-full sm:max-w-[210px] truncate disabled:opacity-50">
                <option value="" disabled>
                  Import Summary...
                </option>
                {(profileData?.summary ||
                  profilePersonal.summary ||
                  profilePersonal.about) && (
                  <option value="profile_summary">Use Profile Bio</option>
                )}
                <option value="generated">
                  Generate for{" "}
                  {profilePersonal.role || personal.title || "Role"}
                </option>
              </select>
            </div>

            <textarea
              rows={8}
              value={summary}
              onChange={(e) => handleSummaryChange(e.target.value)}
              className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-xs leading-relaxed text-gray-800 focus:bg-white focus:border-theme-red outline-none resize-y"
              placeholder="Write a compelling 2-4 sentence executive summary highlighting your experience, key strengths, and achievements..."
            />
          </div>
        )}

        {/* TAB 3: WORK EXPERIENCE */}
        {activeTab === "experience" && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                Experience History ({experience.length})
              </h3>
              <div className="flex items-center gap-1.5 w-full sm:w-auto justify-between sm:justify-start">
                <select
                  defaultValue=""
                  onChange={(e) => {
                    const val = e.target.value;
                    if (!val) return;
                    if (val === "__all__") {
                      const toAdd = profileExperiences.map((w) => ({
                        id: `exp-${Date.now()}-${w.id || Math.random()}`,
                        role: w.jobTitle || "Job Title",
                        jobTitle: w.jobTitle || "Job Title",
                        company: w.companyName || "Company Name",
                        companyName: w.companyName || "Company Name",
                        location: w.location || "",
                        startDate: getYearOrDate(w.joinDate),
                        joinDate: getYearOrDate(w.joinDate),
                        endDate: w.endDate
                          ? getYearOrDate(w.endDate)
                          : w.currentWorking
                            ? "Present"
                            : "",
                        current: Boolean(
                          w.currentWorking || w.endDate === "Present",
                        ),
                        description: w.description || "",
                        technologies: Array.isArray(w.technologies)
                          ? w.technologies
                          : parseTech(w.technologies),
                        highlights:
                          Array.isArray(w.technologies) &&
                          w.technologies.length > 0
                            ? [`Key technologies: ${w.technologies.join(", ")}`]
                            : w.description
                              ? []
                              : ["Key accomplishment or impact metric."],
                      }));
                      updateExperienceList([...toAdd, ...experience]);
                    } else {
                      const w = profileExperiences.find(
                        (item) => String(item.id) === val,
                      );
                      if (w) {
                        const newExp = {
                          id: `exp-${Date.now()}-${w.id || Math.random()}`,
                          role: w.jobTitle || "Job Title",
                          jobTitle: w.jobTitle || "Job Title",
                          company: w.companyName || "Company Name",
                          companyName: w.companyName || "Company Name",
                          location: w.location || "",
                          startDate: getYearOrDate(w.joinDate),
                          joinDate: getYearOrDate(w.joinDate),
                          endDate: w.endDate
                            ? getYearOrDate(w.endDate)
                            : w.currentWorking
                              ? "Present"
                              : "",
                          current: Boolean(
                            w.currentWorking || w.endDate === "Present",
                          ),
                          description: w.description || "",
                          technologies: Array.isArray(w.technologies)
                            ? w.technologies
                            : parseTech(w.technologies),
                          highlights:
                            Array.isArray(w.technologies) &&
                            w.technologies.length > 0
                              ? [
                                  `Key technologies: ${w.technologies.join(", ")}`,
                                ]
                              : w.description
                                ? []
                                : ["Key accomplishment or impact metric."],
                        };
                        updateExperienceList([newExp, ...experience]);
                      }
                    }
                    e.target.value = "";
                  }}
                  disabled={profileExperiences.length === 0}
                  className="flex-1 sm:flex-none px-2.5 py-1.5 bg-white border border-gray-200 rounded-lg text-xs font-medium text-gray-700 outline-none hover:border-theme-red focus:border-theme-red transition cursor-pointer max-w-full sm:max-w-[200px] truncate disabled:opacity-50">
                  <option value="" disabled>
                    {profileExperiences.length > 0
                      ? `+ Profile Experience (${profileExperiences.length})...`
                      : "No profile experience"}
                  </option>
                  {profileExperiences.length > 1 && (
                    <option value="__all__">
                      + Add All from Profile ({profileExperiences.length})
                    </option>
                  )}
                  {profileExperiences.map((w) => {
                    const isAdded = experience.some(
                      (ex) =>
                        (ex.jobTitle || ex.role || "").toLowerCase() ===
                          (w.jobTitle || "").toLowerCase() &&
                        (ex.companyName || ex.company || "").toLowerCase() ===
                          (w.companyName || "").toLowerCase(),
                    );
                    return (
                      <option key={w.id} value={w.id}>
                        {w.jobTitle || "Role"} - {w.companyName || "Company"}{" "}
                        {isAdded ? "✓" : ""}
                      </option>
                    );
                  })}
                </select>

                <button
                  type="button"
                  onClick={handleAddExperience}
                  className="flex items-center gap-1 text-xs font-bold text-theme-red hover:text-theme-red/80 bg-orange-50 hover:bg-orange-100 px-3 py-1.5 rounded-lg transition shrink-0">
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add</span>
                </button>
              </div>
            </div>

            {experience.map((exp, idx) => (
              <div
                key={exp.id || idx}
                className="p-3.5 bg-gray-50 border border-gray-200 rounded-2xl space-y-3 relative group">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[11px] font-semibold text-gray-600 mb-0.5">
                        Role / Title
                      </label>
                      <input
                        type="text"
                        value={
                          exp.jobTitle !== undefined && exp.jobTitle !== null
                            ? exp.jobTitle
                            : exp.role || exp.position || exp.title || ""
                        }
                        onChange={(e) =>
                          handleExperienceChange(
                            idx,
                            "jobTitle",
                            e.target.value,
                          )
                        }
                        className="w-full px-2.5 py-1.5 bg-white border border-gray-200 rounded-lg text-xs font-bold text-gray-900 outline-none focus:border-theme-red"
                        placeholder="Role"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-gray-600 mb-0.5">
                        Company
                      </label>
                      <input
                        type="text"
                        value={
                          exp.companyName !== undefined &&
                          exp.companyName !== null
                            ? exp.companyName
                            : exp.company || exp.employer || exp.organization || ""
                        }
                        onChange={(e) =>
                          handleExperienceChange(
                            idx,
                            "companyName",
                            e.target.value,
                          )
                        }
                        className="w-full px-2.5 py-1.5 bg-white border border-gray-200 rounded-lg text-xs font-semibold text-gray-800 outline-none focus:border-theme-red"
                        placeholder="Company"
                      />
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleRemoveExperience(idx)}
                    className="p-1.5 text-gray-400 hover:text-red-500 rounded-lg hover:bg-red-50 transition shrink-0"
                    title="Delete Position">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <div>
                    <label className="block text-[11px] font-semibold text-gray-600 mb-0.5">
                      Start Date
                    </label>
                    <input
                      type="text"
                      value={exp.startDate ?? exp.joinDate ?? ""}
                      onChange={(e) =>
                        handleExperienceChange(idx, "startDate", e.target.value)
                      }
                      className="w-full px-2 py-1 bg-white border border-gray-200 rounded-lg text-xs text-gray-700 outline-none focus:border-theme-red"
                      placeholder="2022"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-gray-600 mb-0.5">
                      End Date
                    </label>
                    <input
                      type="text"
                      value={exp.endDate || ""}
                      onChange={(e) =>
                        handleExperienceChange(idx, "endDate", e.target.value)
                      }
                      className="w-full px-2 py-1 bg-white border border-gray-200 rounded-lg text-xs text-gray-700 outline-none focus:border-theme-red"
                      placeholder="Present"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-gray-600 mb-0.5">
                      Location
                    </label>
                    <input
                      type="text"
                      value={exp.location || ""}
                      onChange={(e) =>
                        handleExperienceChange(idx, "location", e.target.value)
                      }
                      className="w-full px-2 py-1 bg-white border border-gray-200 rounded-lg text-xs text-gray-700 outline-none focus:border-theme-red"
                      placeholder="City, State"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-gray-600 mb-0.5">
                    Description / Overview
                  </label>
                  <textarea
                    rows={2}
                    value={exp.description || ""}
                    onChange={(e) =>
                      handleExperienceChange(idx, "description", e.target.value)
                    }
                    className="w-full p-2 bg-white border border-gray-200 rounded-lg text-xs text-gray-800 outline-none focus:border-theme-red resize-y"
                    placeholder="Brief description of responsibilities..."
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-gray-600 mb-0.5">
                    Technologies (comma separated)
                  </label>
                  <input
                    type="text"
                    value={
                      Array.isArray(exp.technologies)
                        ? exp.technologies.join(", ")
                        : exp.technologies || ""
                    }
                    onChange={(e) =>
                      handleExperienceChange(
                        idx,
                        "technologies",
                        e.target.value
                          .split(",")
                          .map((t) => t.trim())
                          .filter(Boolean),
                      )
                    }
                    className="w-full px-2.5 py-1.5 bg-white border border-gray-200 rounded-lg text-xs text-gray-800 outline-none focus:border-theme-red"
                    placeholder="Java, Spring Boot, React"
                  />
                </div>

                {/* Highlights / Bullet points */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] font-semibold text-gray-600">
                      Bullet Points / Accomplishments
                    </span>
                    <button
                      type="button"
                      onClick={() => handleAddExpHighlight(idx)}
                      className="text-[10px] font-bold text-theme-red hover:underline">
                      + Add Bullet
                    </button>
                  </div>
                  <div className="space-y-1.5">
                    {(exp.highlights || []).map((h, hIdx) => (
                      <div key={hIdx} className="flex items-center gap-1.5">
                        <span className="text-gray-400 text-xs">•</span>
                        <input
                          type="text"
                          value={h}
                          onChange={(e) =>
                            handleUpdateExpHighlight(idx, hIdx, e.target.value)
                          }
                          className="flex-1 px-2 py-1 bg-white border border-gray-200 rounded-lg text-xs text-gray-800 outline-none focus:border-theme-red"
                          placeholder="Accomplished X resulting in Y..."
                        />
                        <button
                          type="button"
                          onClick={() => handleRemoveExpHighlight(idx, hIdx)}
                          className="p-1 text-gray-300 hover:text-red-500 rounded"
                          title="Remove Bullet">
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 4: EDUCATION */}
        {activeTab === "education" && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                Education ({education.length})
              </h3>
              <div className="flex items-center gap-1.5 w-full sm:w-auto justify-between sm:justify-start">
                <select
                  defaultValue=""
                  onChange={(e) => {
                    const val = e.target.value;
                    if (!val) return;
                    const mapProfileEducationToResume = (ed, idSuffix = "") => {
                      const eduLevel = ed.educationType || "";
                      const fieldVal = ed.specialization || "";
                      const scoreVal =
                        ed.score !== null &&
                        ed.score !== undefined &&
                        String(ed.score).trim() !== ""
                          ? String(ed.score).trim()
                          : "";
                      const scoreTypeVal = ed.scoreType || "";
                      return {
                        id: `edu-${Date.now()}${idSuffix}`,
                        educationTypeId: ed.educationTypeId ?? null,
                        educationType: eduLevel,
                        educationLevel: eduLevel,
                        degree: eduLevel || "Degree",
                        fieldOfStudy: fieldVal,
                        specialization: fieldVal,
                        institution:
                          ed.instituteName ||
                          ed.boardOrUniversity ||
                          "University Name",
                        location: "",
                        startDate: ed.startYear ? String(ed.startYear) : "",
                        endDate: ed.endYear ? String(ed.endYear) : "",
                        scoreTypeId: ed.scoreTypeId ?? null,
                        scoreType: scoreTypeVal,
                        score: scoreVal,
                        gpa: formatEducationGpa(scoreVal, scoreTypeVal),
                        highlights: [],
                      };
                    };

                    if (val === "__all__") {
                      const toAdd = profileEducations.map((ed) =>
                        mapProfileEducationToResume(
                          ed,
                          `-${ed.id || Math.random()}`,
                        ),
                      );
                      updateEducationList([...toAdd, ...education]);
                    } else {
                      const ed = profileEducations.find(
                        (item) => String(item.id) === val,
                      );
                      if (ed) {
                        updateEducationList([
                          mapProfileEducationToResume(ed),
                          ...education,
                        ]);
                      }
                    }
                    e.target.value = "";
                  }}
                  disabled={profileEducations.length === 0}
                  className="flex-1 sm:flex-none px-2.5 py-1.5 bg-white border border-gray-200 rounded-lg text-xs font-medium text-gray-700 outline-none hover:border-theme-red focus:border-theme-red transition cursor-pointer max-w-full sm:max-w-[200px] truncate disabled:opacity-50">
                  <option value="" disabled>
                    {profileEducations.length > 0
                      ? `+ Profile Education (${profileEducations.length})...`
                      : "No profile education"}
                  </option>
                  {profileEducations.length > 1 && (
                    <option value="__all__">
                      + Add All from Profile ({profileEducations.length})
                    </option>
                  )}
                  {profileEducations.map((ed) => {
                    const label =
                      [ed.specialization, ed.educationType]
                        .filter(Boolean)
                        .join(" - ") ||
                      ed.educationType ||
                      "Degree";
                    const isAdded = education.some(
                      (edu) =>
                        (edu.institution || "").toLowerCase() ===
                        (ed.instituteName || "").toLowerCase(),
                    );
                    return (
                      <option key={ed.id} value={ed.id}>
                        {label} ({ed.instituteName || "Institute"}){" "}
                        {isAdded ? "✓" : ""}
                      </option>
                    );
                  })}
                </select>

                <button
                  type="button"
                  onClick={handleAddEducation}
                  className="flex items-center gap-1 text-xs font-bold text-theme-red hover:text-theme-red/80 bg-orange-50 hover:bg-orange-100 px-3 py-1.5 rounded-lg transition shrink-0">
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add</span>
                </button>
              </div>
            </div>

            {education.map((edu, idx) => {
              const selectedLevel = resolveEducationLevelSelection(
                edu,
                educationTypes,
              );
              const selectedScoreType = resolveScoreTypeSelection(
                edu,
                scoreTypes,
              );
              const displayedScore = extractEducationScore(edu);
              const displayedFieldOfStudy =
                edu.fieldOfStudy ||
                edu.specialization ||
                (selectedLevel !== "__custom__" &&
                typeof edu.degree === "string" &&
                /\s+in\s+/i.test(edu.degree)
                  ? edu.degree.split(/\s+in\s+/i).slice(1).join(" in ").trim()
                  : "");
              const isCustomLevel = selectedLevel === "__custom__";

              return (
                <div
                  key={edu.id || idx}
                  className="p-3.5 bg-gray-50 border border-gray-200 rounded-2xl space-y-3 relative group">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[11px] font-semibold text-gray-600 mb-0.5">
                          Education Level / Degree
                        </label>
                        <select
                          value={selectedLevel}
                          onChange={(e) =>
                            handleEducationLevelSelect(idx, e.target.value)
                          }
                          className="w-full px-2.5 py-1.5 bg-white border border-gray-200 rounded-lg text-xs font-bold text-gray-900 outline-none focus:border-theme-red cursor-pointer">
                          <option value="">
                            {loadingMetadata && educationTypes.length === 0
                              ? "Loading education levels..."
                              : "Select Level / Degree..."}
                          </option>
                          {educationTypes.map((type) => (
                            <option key={type.id ?? type.title} value={type.title}>
                              {type.title}
                            </option>
                          ))}
                          <option value="__custom__">Custom / Other</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-gray-600 mb-0.5">
                          Field of Study / Specialization
                        </label>
                        <input
                          type="text"
                          value={displayedFieldOfStudy}
                          onChange={(e) =>
                            handleEducationChange(
                              idx,
                              "fieldOfStudy",
                              e.target.value,
                            )
                          }
                          className="w-full px-2.5 py-1.5 bg-white border border-gray-200 rounded-lg text-xs text-gray-800 outline-none focus:border-theme-red"
                          placeholder="e.g. Computer Science"
                        />
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleRemoveEducation(idx)}
                      className="p-1.5 text-gray-400 hover:text-red-500 rounded-lg hover:bg-red-50 transition shrink-0"
                      title="Delete Education">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {isCustomLevel && (
                    <div>
                      <label className="block text-[11px] font-semibold text-gray-600 mb-0.5">
                        Custom Degree / Certification Title
                      </label>
                      <input
                        type="text"
                        value={edu.degree || ""}
                        onChange={(e) =>
                          handleEducationChange(idx, "degree", e.target.value)
                        }
                        className="w-full px-2.5 py-1.5 bg-white border border-gray-200 rounded-lg text-xs font-semibold text-gray-900 outline-none focus:border-theme-red"
                        placeholder="e.g. Post Graduate Diploma in AI"
                      />
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <div>
                      <label className="block text-[11px] font-semibold text-gray-600 mb-0.5">
                        Institution / University
                      </label>
                      <input
                        type="text"
                        value={edu.institution || edu.instituteName || ""}
                        onChange={(e) =>
                          handleEducationChange(
                            idx,
                            "institution",
                            e.target.value,
                          )
                        }
                        className="w-full px-2.5 py-1.5 bg-white border border-gray-200 rounded-lg text-xs text-gray-800 outline-none focus:border-theme-red"
                        placeholder="e.g. UC Berkeley"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-gray-600 mb-0.5">
                        Start Date
                      </label>
                      <input
                        type="text"
                        value={edu.startDate || ""}
                        onChange={(e) =>
                          handleEducationChange(
                            idx,
                            "startDate",
                            e.target.value,
                          )
                        }
                        className="w-full px-2.5 py-1.5 bg-white border border-gray-200 rounded-lg text-xs text-gray-700 outline-none focus:border-theme-red"
                        placeholder="2020"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-gray-600 mb-0.5">
                        End Date
                      </label>
                      <input
                        type="text"
                        value={edu.endDate || ""}
                        onChange={(e) =>
                          handleEducationChange(idx, "endDate", e.target.value)
                        }
                        className="w-full px-2.5 py-1.5 bg-white border border-gray-200 rounded-lg text-xs text-gray-700 outline-none focus:border-theme-red"
                        placeholder="2024"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[11px] font-semibold text-gray-600 mb-0.5">
                        Scoring Type
                      </label>
                      <select
                        value={selectedScoreType}
                        onChange={(e) =>
                          handleEducationScoreTypeSelect(idx, e.target.value)
                        }
                        className="w-full px-2.5 py-1.5 bg-white border border-gray-200 rounded-lg text-xs font-medium text-gray-800 outline-none focus:border-theme-red cursor-pointer">
                        <option value="">
                          {loadingMetadata && scoreTypes.length === 0
                            ? "Loading scoring types..."
                            : "Select Scoring Type..."}
                        </option>
                        {scoreTypes.map((st) => (
                          <option key={st.id ?? st.title} value={st.title}>
                            {st.title}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-gray-600 mb-0.5">
                        Score / Grade
                      </label>
                      <input
                        type="text"
                        value={displayedScore}
                        onChange={(e) =>
                          handleEducationScoreValueChange(idx, e.target.value)
                        }
                        className="w-full px-2.5 py-1.5 bg-white border border-gray-200 rounded-lg text-xs text-gray-700 outline-none focus:border-theme-red"
                        placeholder={
                          /percent|%/i.test(selectedScoreType)
                            ? "e.g. 88.5"
                            : /cgpa/i.test(selectedScoreType)
                              ? "e.g. 8.5"
                              : /grade/i.test(selectedScoreType)
                                ? "e.g. A+"
                                : /marks/i.test(selectedScoreType)
                                  ? "e.g. 450 / 500"
                                  : /gpa/i.test(selectedScoreType)
                                    ? "e.g. 3.85 / 4.0"
                                    : "e.g. Enter score"
                        }
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* TAB 5: SKILLS */}
        {activeTab === "skills" && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                Skills & Technologies
              </h3>
              <select
                defaultValue=""
                onChange={(e) => {
                  const val = e.target.value;
                  if (!val) return;
                  if (val === "__all__") {
                    const titles = profileSkills
                      .map((s) => (s.title || s.name || s.skill || "").trim())
                      .filter(Boolean);
                    if (skills.length > 0 && skills[0].items) {
                      const existing = new Set(
                        skills
                          .flatMap((g) => g.items || [])
                          .map((s) =>
                            typeof s === "string"
                              ? s.toLowerCase()
                              : (
                                  s.name ||
                                  s.title ||
                                  s.skill ||
                                  ""
                                ).toLowerCase(),
                          ),
                      );
                      const newTitles = titles.filter(
                        (t) => !existing.has(t.toLowerCase()),
                      );
                      if (newTitles.length > 0) {
                        const updated = [...skills];
                        updated[0] = {
                          ...updated[0],
                          items: [...updated[0].items, ...newTitles],
                        };
                        onChange({ ...resumeData, skills: updated });
                      }
                    } else {
                      const existing = new Set(
                        skills.map((s) =>
                          typeof s === "string"
                            ? s.toLowerCase()
                            : (
                                s.name ||
                                s.title ||
                                s.skill ||
                                ""
                              ).toLowerCase(),
                        ),
                      );
                      const newSkills = profileSkills
                        .filter(
                          (s) =>
                            (s.title || s.name || s.skill) &&
                            !existing.has(
                              (s.title || s.name || s.skill).toLowerCase(),
                            ),
                        )
                        .map((s) => {
                          const skText = s.title || s.name || s.skill || "";
                          return {
                            name: skText,
                            title: skText,
                            level: s.level || "Proficient",
                          };
                        });
                      if (newSkills.length > 0) {
                        onChange({
                          ...resumeData,
                          skills: [...skills, ...newSkills],
                        });
                      }
                    }
                  } else {
                    const sk = profileSkills.find(
                      (item) => String(item.id) === val,
                    );
                    const skText = sk
                      ? sk.title || sk.name || sk.skill || ""
                      : "";
                    if (sk && skText) {
                      if (skills.length > 0 && skills[0].items) {
                        const updated = [...skills];
                        updated[0] = {
                          ...updated[0],
                          items: [...updated[0].items, skText],
                        };
                        onChange({ ...resumeData, skills: updated });
                      } else {
                        onChange({
                          ...resumeData,
                          skills: [
                            ...skills,
                            {
                              name: skText,
                              title: skText,
                              level: sk.level || "Proficient",
                            },
                          ],
                        });
                      }
                    }
                  }
                  e.target.value = "";
                }}
                disabled={profileSkills.length === 0}
                className="w-full sm:w-auto px-2.5 py-1.5 bg-white border border-gray-200 rounded-lg text-xs font-medium text-gray-700 outline-none hover:border-theme-red focus:border-theme-red transition cursor-pointer max-w-full sm:max-w-[210px] truncate disabled:opacity-50">
                <option value="" disabled>
                  {profileSkills.length > 0
                    ? `+ Profile Skills (${profileSkills.length})...`
                    : "No profile skills"}
                </option>
                {profileSkills.length > 1 && (
                  <option value="__all__">
                    + Add All from Profile ({profileSkills.length})
                  </option>
                )}
                {profileSkills.map((s) => {
                  const label = s.title || s.name || s.skill || "";
                  return (
                    <option key={s.id || label} value={s.id}>
                      {label} ({s.level || "Proficient"})
                    </option>
                  );
                })}
              </select>
            </div>

            {/* Add Skill Input */}
            <div className="flex gap-2">
              <input
                type="text"
                value={newSkillInput}
                onChange={(e) => setNewSkillInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAddSkill();
                  }
                }}
                className="flex-1 px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-800 focus:bg-white focus:border-theme-red outline-none"
                placeholder="Type skill name and press Enter..."
              />
              <button
                type="button"
                onClick={handleAddSkill}
                className="px-3 py-2 bg-gray-900 hover:bg-gray-800 text-white rounded-xl text-xs font-bold flex items-center gap-1 transition shadow-sm">
                <Plus className="w-3.5 h-3.5" />
                <span>Add</span>
              </button>
            </div>

            {/* Render Skill Tags */}
            {skills.length > 0 && skills[0].items ? (
              // Grouped Skills
              <div className="space-y-3">
                {skills.map((grp, gIdx) => (
                  <div
                    key={gIdx}
                    className="p-3 bg-gray-50 rounded-xl border border-gray-200 space-y-2">
                    <span className="text-xs font-bold text-gray-700">
                      {grp.category ||
                        grp.name ||
                        grp.title ||
                        `Group ${gIdx + 1}`}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {(grp.items || []).map((sk, sIdx) => {
                        const skText =
                          typeof sk === "string"
                            ? sk
                            : sk.title ||
                              sk.name ||
                              sk.skill ||
                              sk.skillName ||
                              "";
                        return (
                          <span
                            key={sIdx}
                            className="inline-flex items-center gap-1 px-2.5 py-1 bg-white border border-gray-200 rounded-lg text-xs font-medium text-gray-800 shadow-2xl">
                            <span>{skText}</span>
                            <button
                              type="button"
                              onClick={() => handleRemoveSkill(gIdx, sIdx)}
                              className="text-gray-400 hover:text-red-500 transition">
                              <X className="w-3 h-3" />
                            </button>
                          </span>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              // Flat Skills
              <div className="flex flex-wrap gap-1.5">
                {skills.map((sk, sIdx) => {
                  const name =
                    typeof sk === "string"
                      ? sk
                      : sk.title || sk.name || sk.skill || sk.skillName || "";
                  return (
                    <span
                      key={sIdx}
                      className="inline-flex items-center gap-1 px-2.5 py-1 bg-gray-50 border border-gray-200 rounded-lg text-xs font-medium text-gray-800">
                      <span>{name}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveSkill(sIdx)}
                        className="text-gray-400 hover:text-red-500 transition">
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 6: PROJECTS */}
        {activeTab === "projects" && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                Featured Projects ({projects.length})
              </h3>
              <div className="flex items-center gap-1.5 w-full sm:w-auto justify-between sm:justify-start">
                <select
                  defaultValue=""
                  onChange={(e) => {
                    const val = e.target.value;
                    if (!val) return;
                    const mapProfileProjectToResume = (p, idSuffix = "") => {
                      const pLink = p.projectLink || p.link || p.url || "";
                      return {
                        id: `proj-${Date.now()}${idSuffix}`,
                        name: p.title || "Project Name",
                        title: p.title || "Project Name",
                        link: pLink,
                        projectLink: pLink,
                        startDate: p.startDate || "",
                        endDate: p.endDate || "",
                        technologies: parseTech(p.technologies || p.skills),
                        description: p.description || "",
                        highlights: [],
                      };
                    };

                    if (val === "__all__") {
                      const toAdd = profileProjects.map((p) =>
                        mapProfileProjectToResume(
                          p,
                          `-${p.id || Math.random()}`,
                        ),
                      );
                      onChange({
                        ...resumeData,
                        projects: [...toAdd, ...projects],
                      });
                    } else {
                      const p = profileProjects.find(
                        (item) => String(item.id) === val,
                      );
                      if (p) {
                        onChange({
                          ...resumeData,
                          projects: [mapProfileProjectToResume(p), ...projects],
                        });
                      }
                    }
                    e.target.value = "";
                  }}
                  disabled={profileProjects.length === 0}
                  className="flex-1 sm:flex-none px-2.5 py-1.5 bg-white border border-gray-200 rounded-lg text-xs font-medium text-gray-700 outline-none hover:border-theme-red focus:border-theme-red transition cursor-pointer max-w-full sm:max-w-[200px] truncate disabled:opacity-50">
                  <option value="" disabled>
                    {profileProjects.length > 0
                      ? `+ Profile Projects (${profileProjects.length})...`
                      : "No profile projects"}
                  </option>
                  {profileProjects.length > 1 && (
                    <option value="__all__">
                      + Add All from Profile ({profileProjects.length})
                    </option>
                  )}
                  {profileProjects.map((p) => {
                    const isAdded = projects.some(
                      (pr) =>
                        (pr.name || "").toLowerCase() ===
                        (p.title || "").toLowerCase(),
                    );
                    return (
                      <option key={p.id} value={p.id}>
                        {p.title || "Untitled Project"} {isAdded ? "✓" : ""}
                      </option>
                    );
                  })}
                </select>

                <button
                  type="button"
                  onClick={handleAddProject}
                  className="flex items-center gap-1 text-xs font-bold text-theme-red hover:text-theme-red/80 bg-orange-50 hover:bg-orange-100 px-3 py-1.5 rounded-lg transition shrink-0">
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add</span>
                </button>
              </div>
            </div>

            {projects.map((proj, idx) => (
              <div
                key={proj.id || idx}
                className="p-3.5 bg-gray-50 border border-gray-200 rounded-2xl space-y-3 relative">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 space-y-2">
                    <div>
                      <label className="block text-[11px] font-semibold text-gray-600 mb-0.5">
                        Project Title
                      </label>
                      <input
                        type="text"
                        value={
                          proj.title !== undefined && proj.title !== null
                            ? proj.title
                            : proj.name || ""
                        }
                        onChange={(e) =>
                          handleProjectChange(idx, "title", e.target.value)
                        }
                        className="w-full px-2.5 py-1.5 bg-white border border-gray-200 rounded-lg text-xs font-bold text-gray-900 outline-none focus:border-theme-red"
                        placeholder="Project Name"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-gray-600 mb-0.5">
                        Technologies (comma separated)
                      </label>
                      <input
                        type="text"
                        value={
                          Array.isArray(proj.technologies)
                            ? proj.technologies.join(", ")
                            : proj.technologies || ""
                        }
                        onChange={(e) =>
                          handleProjectChange(
                            idx,
                            "technologies",
                            e.target.value
                              .split(",")
                              .map((t) => t.trim())
                              .filter(Boolean),
                          )
                        }
                        className="w-full px-2.5 py-1.5 bg-white border border-gray-200 rounded-lg text-xs text-gray-800 outline-none focus:border-theme-red"
                        placeholder="React, TypeScript, Spring Boot"
                      />
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleRemoveProject(idx)}
                    className="p-1.5 text-gray-400 hover:text-red-500 rounded-lg hover:bg-red-50 transition"
                    title="Delete Project">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[11px] font-semibold text-gray-600 mb-0.5">
                      Start Date
                    </label>
                    <input
                      type="text"
                      value={proj.startDate || ""}
                      onChange={(e) =>
                        handleProjectChange(idx, "startDate", e.target.value)
                      }
                      className="w-full px-2.5 py-1 bg-white border border-gray-200 rounded-lg text-xs text-gray-800 outline-none focus:border-theme-red"
                      placeholder="e.g. Jan 2024"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-gray-600 mb-0.5">
                      End Date
                    </label>
                    <input
                      type="text"
                      value={proj.endDate || ""}
                      onChange={(e) =>
                        handleProjectChange(idx, "endDate", e.target.value)
                      }
                      className="w-full px-2.5 py-1 bg-white border border-gray-200 rounded-lg text-xs text-gray-800 outline-none focus:border-theme-red"
                      placeholder="e.g. Present or 2024"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-gray-600 mb-0.5">
                    Project Link / Repo URL
                  </label>
                  <input
                    type="text"
                    value={
                      proj.projectLink !== undefined &&
                      proj.projectLink !== null
                        ? proj.projectLink
                        : proj.link || proj.url || ""
                    }
                    onChange={(e) =>
                      handleProjectChange(idx, "projectLink", e.target.value)
                    }
                    className="w-full px-2.5 py-1 bg-white border border-gray-200 rounded-lg text-xs text-gray-800 outline-none focus:border-theme-red"
                    placeholder="https://..."
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-gray-600 mb-0.5">
                    Description
                  </label>
                  <textarea
                    rows={2}
                    value={proj.description || ""}
                    onChange={(e) =>
                      handleProjectChange(idx, "description", e.target.value)
                    }
                    className="w-full p-2 bg-white border border-gray-200 rounded-lg text-xs text-gray-800 outline-none focus:border-theme-red resize-y"
                    placeholder="Impact, problem statement, key metrics..."
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 7: CERTIFICATIONS */}
        {activeTab === "certifications" && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                Certifications ({certifications.length})
              </h3>
              <div className="flex items-center gap-1.5 w-full sm:w-auto justify-between sm:justify-start">
                <select
                  defaultValue=""
                  onChange={(e) => {
                    const val = e.target.value;
                    if (!val) return;
                    if (val === "__all__") {
                      const toAdd = profileCertifications.map((c) => {
                        const titleVal = c.title || "Certificate Name";
                        const issuerVal = c.issuedBy || c.organization || "";
                        const dateVal = c.issueDate ? getYearOrDate(c.issueDate) : "";
                        const urlVal = c.url || c.certificateUrl || "";
                        return {
                          id: `cert-${Date.now()}-${c.id || Math.random()}`,
                          name: titleVal,
                          title: titleVal,
                          issuer: issuerVal,
                          issuedBy: issuerVal,
                          date: dateVal,
                          issueDate: dateVal,
                          url: urlVal,
                          link: urlVal,
                        };
                      });
                      updateCertificationsList([...toAdd, ...certifications]);
                    } else {
                      const c = profileCertifications.find(
                        (item) => String(item.id) === val,
                      );
                      if (c) {
                        const titleVal = c.title || "Certificate Name";
                        const issuerVal = c.issuedBy || c.organization || "";
                        const dateVal = c.issueDate ? getYearOrDate(c.issueDate) : "";
                        const urlVal = c.url || c.certificateUrl || "";
                        const newCert = {
                          id: `cert-${Date.now()}-${c.id || Math.random()}`,
                          name: titleVal,
                          title: titleVal,
                          issuer: issuerVal,
                          issuedBy: issuerVal,
                          date: dateVal,
                          issueDate: dateVal,
                          url: urlVal,
                          link: urlVal,
                        };
                        updateCertificationsList([newCert, ...certifications]);
                      }
                    }
                    e.target.value = "";
                  }}
                  disabled={profileCertifications.length === 0}
                  className="flex-1 sm:flex-none px-2.5 py-1.5 bg-white border border-gray-200 rounded-lg text-xs font-medium text-gray-700 outline-none hover:border-theme-red focus:border-theme-red transition cursor-pointer max-w-full sm:max-w-[200px] truncate disabled:opacity-50">
                  <option value="" disabled>
                    {profileCertifications.length > 0
                      ? `+ Profile Certs (${profileCertifications.length})...`
                      : "No profile certs"}
                  </option>
                  {profileCertifications.length > 1 && (
                    <option value="__all__">
                      + Add All from Profile ({profileCertifications.length})
                    </option>
                  )}
                  {profileCertifications.map((c) => {
                    const isAdded = certifications.some(
                      (cr) =>
                        (cr.name || "").toLowerCase() ===
                        (c.title || "").toLowerCase(),
                    );
                    return (
                      <option key={c.id} value={c.id}>
                        {c.title} ({c.issuedBy || "Issuer"}){" "}
                        {isAdded ? "✓" : ""}
                      </option>
                    );
                  })}
                </select>

                <button
                  type="button"
                  onClick={handleAddCert}
                  className="flex items-center gap-1 text-xs font-bold text-theme-red hover:text-theme-red/80 bg-orange-50 hover:bg-orange-100 px-3 py-1.5 rounded-lg transition shrink-0">
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add</span>
                </button>
              </div>
            </div>

            {certifications.map((cert, idx) => (
              <div
                key={cert.id || idx}
                className="p-3.5 bg-gray-50 border border-gray-200 rounded-2xl space-y-2 relative">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 space-y-2">
                    <div>
                      <label className="block text-[11px] font-semibold text-gray-600 mb-0.5">
                        Certification Title
                      </label>
                      <input
                        type="text"
                        value={
                          cert.title !== undefined && cert.title !== null
                            ? cert.title
                            : cert.name || ""
                        }
                        onChange={(e) =>
                          handleCertChange(idx, "title", e.target.value)
                        }
                        className="w-full px-2.5 py-1.5 bg-white border border-gray-200 rounded-lg text-xs font-bold text-gray-900 outline-none focus:border-theme-red"
                        placeholder="e.g. AWS Certified Solutions Architect"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[11px] font-semibold text-gray-600 mb-0.5">
                          Issuer
                        </label>
                        <input
                          type="text"
                          value={
                            cert.issuedBy !== undefined &&
                            cert.issuedBy !== null
                              ? cert.issuedBy
                              : cert.issuer || ""
                          }
                          onChange={(e) =>
                            handleCertChange(idx, "issuedBy", e.target.value)
                          }
                          className="w-full px-2 py-1 bg-white border border-gray-200 rounded-lg text-xs text-gray-800 outline-none focus:border-theme-red"
                          placeholder="Amazon Web Services"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-gray-600 mb-0.5">
                          Date
                        </label>
                        <input
                          type="text"
                          value={
                            cert.issueDate !== undefined &&
                            cert.issueDate !== null
                              ? cert.issueDate
                              : cert.date || ""
                          }
                          onChange={(e) =>
                            handleCertChange(idx, "issueDate", e.target.value)
                          }
                          className="w-full px-2 py-1 bg-white border border-gray-200 rounded-lg text-xs text-gray-800 outline-none focus:border-theme-red"
                          placeholder="2023"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-gray-600 mb-0.5">
                        Credential / Verification URL
                      </label>
                      <input
                        type="text"
                        value={
                          cert.url !== undefined && cert.url !== null
                            ? cert.url
                            : cert.link || ""
                        }
                        onChange={(e) =>
                          handleCertChange(idx, "url", e.target.value)
                        }
                        className="w-full px-2 py-1 bg-white border border-gray-200 rounded-lg text-xs text-gray-800 outline-none focus:border-theme-red"
                        placeholder="https://..."
                      />
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleRemoveCert(idx)}
                    className="p-1.5 text-gray-400 hover:text-red-500 rounded-lg hover:bg-red-50 transition shrink-0"
                    title="Delete Certification">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 8: LANGUAGES */}
        {activeTab === "languages" && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                Languages ({languages.length})
              </h3>
              <div className="flex items-center gap-1.5 w-full sm:w-auto justify-between sm:justify-start">
                <select
                  defaultValue=""
                  onChange={(e) => {
                    const val = e.target.value;
                    if (!val) return;
                    if (val === "__all__") {
                      const toAdd = profileLanguages.map((l) => ({
                        name: l.language || l.name || "Language",
                        level: l.level || "Fluent",
                      }));
                      onChange({
                        ...resumeData,
                        languages: [...languages, ...toAdd],
                      });
                    } else {
                      const l = profileLanguages.find(
                        (item) => String(item.id) === val,
                      );
                      if (l) {
                        const newLang = {
                          name: l.language || l.name || "Language",
                          level: l.level || "Fluent",
                        };
                        onChange({
                          ...resumeData,
                          languages: [...languages, newLang],
                        });
                      }
                    }
                    e.target.value = "";
                  }}
                  disabled={profileLanguages.length === 0}
                  className="flex-1 sm:flex-none px-2.5 py-1.5 bg-white border border-gray-200 rounded-lg text-xs font-medium text-gray-700 outline-none hover:border-theme-red focus:border-theme-red transition cursor-pointer max-w-full sm:max-w-[200px] truncate disabled:opacity-50">
                  <option value="" disabled>
                    {profileLanguages.length > 0
                      ? `+ Profile Languages (${profileLanguages.length})...`
                      : "No profile languages"}
                  </option>
                  {profileLanguages.length > 1 && (
                    <option value="__all__">
                      + Add All from Profile ({profileLanguages.length})
                    </option>
                  )}
                  {profileLanguages.map((l) => {
                    const langName = l.language || l.name;
                    const isAdded = languages.some(
                      (lr) =>
                        (lr.name || "").toLowerCase() ===
                        (langName || "").toLowerCase(),
                    );
                    return (
                      <option key={l.id} value={l.id}>
                        {langName} ({l.level || "Fluent"}) {isAdded ? "✓" : ""}
                      </option>
                    );
                  })}
                </select>

                <button
                  type="button"
                  onClick={handleAddLang}
                  className="flex items-center gap-1 text-xs font-bold text-theme-red hover:text-theme-red/80 bg-orange-50 hover:bg-orange-100 px-3 py-1.5 rounded-lg transition shrink-0">
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add</span>
                </button>
              </div>
            </div>

            {languages.map((lang, idx) => (
              <div
                key={idx}
                className="p-3 bg-gray-50 border border-gray-200 rounded-xl flex items-center justify-between gap-2">
                <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[11px] font-semibold text-gray-600 mb-0.5">
                      Language
                    </label>
                    <input
                      type="text"
                      value={lang.name ?? lang.language ?? ""}
                      onChange={(e) =>
                        handleLangChange(idx, "name", e.target.value)
                      }
                      className="w-full px-2 py-1 bg-white border border-gray-200 rounded-lg text-xs font-bold text-gray-900 outline-none focus:border-theme-red"
                      placeholder="English"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-gray-600 mb-0.5">
                      Proficiency
                    </label>
                    <select
                      value={lang.level || lang.proficiency || "Fluent"}
                      onChange={(e) =>
                        handleLangChange(idx, "level", e.target.value)
                      }
                      className="w-full px-2 py-1 bg-white border border-gray-200 rounded-lg text-xs text-gray-800 outline-none focus:border-theme-red">
                      <option value="Native / Bilingual">
                        Native / Bilingual
                      </option>
                      <option value="Fluent">Fluent</option>
                      <option value="Professional Working">
                        Professional Working
                      </option>
                      <option value="Conversational">Conversational</option>
                      <option value="Elementary">Elementary</option>
                    </select>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleRemoveLang(idx)}
                  className="p-1.5 text-gray-400 hover:text-red-500 rounded-lg hover:bg-red-50 transition shrink-0"
                  title="Delete Language">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Panel Bottom Footer */}
      {lastSaved && (
        <div className="p-3 border-t border-gray-100 bg-gray-50/70 text-[11px] text-gray-400 flex items-center justify-between">
          <span className="flex items-center gap-1">
            <Check className="w-3.5 h-3.5 text-emerald-500" />
            <span>
              Saved{" "}
              {new Date(lastSaved).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          </span>
          <span className="text-[10px] text-gray-400 font-mono">Live Sync</span>
        </div>
      )}
    </div>
  );
}
