import test from "node:test";
import assert from "node:assert/strict";
import { mergeResumeData } from "./resumeMerger.js";
import { hasResumeUnsavedChanges } from "./resumeSchema.js";
import { HtmlTemplateEngine } from "../components/templates/engine/HtmlTemplateEngine.js";

test("removes omitted project (Cloud-Based Web Application) while preserving remaining projects metadata and HTML output", () => {
  const currentResume = {
    personal: { name: "Alex", title: "Software Engineer" },
    summary: "Old summary",
    experience: [
      {
        id: 3,
        role: "Backend Intern",
        company: "Aavid Software",
        location: "Pune",
        startDate: "2024",
        endDate: "2025",
        description: "Old desc",
        highlights: ["Shipped APIs"],
      },
    ],
    projects: [
      { id: 17, name: "AI Resume Builder", title: "AI Resume Builder", link: "https://github.com/u/ai-resume", projectLink: "https://github.com/u/ai-resume", startDate: "2024", endDate: "2025" },
      { id: 20, name: "Cloud-Based Web Application", title: "Cloud-Based Web Application", link: "https://github.com/u/cloud-app", projectLink: "https://github.com/u/cloud-app", startDate: "2023", endDate: "2024" },
      { id: 23, name: "LabSync — Smart Laboratory Scheduling System", title: "LabSync — Smart Laboratory Scheduling System", link: "https://github.com/u/labsync", projectLink: "https://github.com/u/labsync" },
      { id: 24, name: "Cloud Infrastructure Monitoring Dashboard", title: "Cloud Infrastructure Monitoring Dashboard", link: "https://github.com/u/monitor", projectLink: "https://github.com/u/monitor" },
    ],
    skills: [
      { title: "C++", name: "C++", level: "Intermediate" },
      { title: "Java", name: "Java", level: "Advanced" },
    ],
    certifications: [
      { id: 2, title: "Java FullStack Development", name: "Java FullStack Development", issuedBy: "Bitcode Technologies", issuer: "Bitcode Technologies", date: "2024" },
    ],
  };

  const aiResponse = {
    summary: "Software Engineering intern with Java & Spring Boot experience.",
    workExperiences: [
      {
        id: 3,
        companyName: "Aavid Software",
        jobTitle: "Java Full Stack Developer Intern",
        description: "Built responsive UIs and REST APIs.",
        technologies: ["Java", "Spring Boot", "React.js"],
      },
    ],
    projects: [
      { id: 17, title: "AI Resume Builder", description: "Updated desc", technologies: ["React.js", "Spring Boot"] },
      { id: 23, title: "LabSync — Smart Laboratory Scheduling System", description: "Lab scheduling", technologies: ["React.js", "MongoDB"] },
      { id: 24, title: "Cloud Infrastructure Monitoring Dashboard", description: "Infra dashboard", technologies: ["Python", "AWS"] },
    ],
    skills: [
      { title: "Java", level: "Advanced" },
      { title: "Spring Boot", level: "Advanced" },
    ],
    certifications: [
      { id: 2, title: "Java FullStack Development", issuedBy: "Bitcode Technologies" },
    ],
  };

  const merged = mergeResumeData(currentResume, aiResponse);

  assert.equal(merged.projects.length, 3);
  assert.deepEqual(merged.projects.map((p) => p.id), [17, 23, 24]);
  assert.equal(merged.projects[0].projectLink, "https://github.com/u/ai-resume");
  assert.equal(merged.projects[0].startDate, "2024");
  assert.equal(merged.projects[1].link, "https://github.com/u/labsync");

  // Experience jobTitle updated on both keys while preserving dates/location
  assert.equal(merged.experience[0].jobTitle, "Java Full Stack Developer Intern");
  assert.equal(merged.experience[0].role, "Java Full Stack Developer Intern");
  assert.equal(merged.workExperiences[0].jobTitle, "Java Full Stack Developer Intern");
  assert.equal(merged.experience[0].location, "Pune");
  assert.equal(merged.experience[0].startDate, "2024");

  // ID-less skills deleted ("C++") and added ("Spring Boot") cleanly
  assert.deepEqual(merged.skills.map((s) => s.title), ["Java", "Spring Boot"]);
  assert.ok(merged.skills[1].id);

  // Certification kept intact date
  assert.equal(merged.certifications[0].date, "2024");

  // Rendered HTML no longer shows the deleted project and shows the updated jobTitle
  const html = HtmlTemplateEngine.compile(
    "{{#each experience}}{{role}}|{{/each}}{{#each projects}}{{name}},{{/each}}",
    merged
  );
  assert.equal(
    html,
    "Java Full Stack Developer Intern|AI Resume Builder,LabSync — Smart Laboratory Scheduling System,Cloud Infrastructure Monitoring Dashboard,"
  );
});

test("never steals metadata from a deleted item when a brand-new item is added at the same index", () => {
  const currentResume = {
    projects: [
      { id: 10, title: "Old Project", name: "Old Project", projectLink: "https://old.dev", link: "https://old.dev", startDate: "2020", endDate: "2021" },
    ],
  };

  const merged = mergeResumeData(currentResume, {
    projects: [
      { title: "Brand New Project", description: "Freshly built", technologies: ["Go"] },
    ],
  });

  assert.equal(merged.projects.length, 1);
  assert.equal(merged.projects[0].title, "Brand New Project");
  assert.equal(merged.projects[0].projectLink, undefined);
  assert.equal(merged.projects[0].startDate, undefined);
  assert.notEqual(merged.projects[0].id, 10);
});

test("reorders sections to match AI order and hydrates newly selected Master Profile items", () => {
  const currentResume = {
    projects: [
      { id: 17, title: "AI Resume Builder", projectLink: "https://a.dev", startDate: "2024" },
      { id: 23, title: "LabSync", projectLink: "https://b.dev", startDate: "2023" },
    ],
  };
  const profileData = {
    projects: [
      { id: 99, title: "Distributed Cache", projectLink: "https://cache.dev", startDate: "2022", endDate: "2023" },
    ],
  };

  const merged = mergeResumeData(
    currentResume,
    {
      projects: [
        { id: 23, title: "LabSync", description: "Reordered first" },
        { id: 99, title: "Distributed Cache", description: "Pulled from profile" },
      ],
    },
    profileData
  );

  assert.deepEqual(merged.projects.map((p) => p.id), [23, 99]);
  assert.equal(merged.projects[0].projectLink, "https://b.dev");
  assert.equal(merged.projects[1].projectLink, "https://cache.dev");
  assert.equal(merged.projects[1].link, "https://cache.dev");
  assert.equal(merged.projects[1].startDate, "2022");
});

test("hydrates experience by unique companyName when jobTitle is altered and id changed", () => {
  const currentResume = {
    experience: [
      { id: "exp-1", role: "Developer", company: "Aavid Software", location: "Pune", startDate: "2024", endDate: "Present" },
    ],
  };

  const merged = mergeResumeData(currentResume, {
    workExperiences: [
      { id: 3, companyName: "Aavid Software", jobTitle: "Java Full Stack Developer Intern" },
    ],
  });

  assert.equal(merged.experience[0].jobTitle, "Java Full Stack Developer Intern");
  assert.equal(merged.experience[0].role, "Java Full Stack Developer Intern");
  assert.equal(merged.experience[0].location, "Pune");
  assert.equal(merged.experience[0].startDate, "2024");
});

test("clears a section when AI explicitly returns an empty array and leaves omitted sections untouched", () => {
  const currentResume = {
    personal: { name: "Alex", email: "alex@example.com" },
    projects: [{ id: 1, title: "Project A" }],
    languages: [{ id: "lang-0", name: "English", level: "Fluent" }],
  };

  const merged = mergeResumeData(currentResume, { projects: [] });
  assert.deepEqual(merged.projects, []);
  assert.deepEqual(merged.personal, currentResume.personal);
  assert.deepEqual(merged.languages, currentResume.languages);
});

test("handles minimal id-only and changed-field-only payloads without dropping fields or sibling items", () => {
  const currentResume = {
    summary: "Original summary",
    experience: [
      { id: 1, role: "Intern", company: "First Co", location: "NYC", startDate: "2023", description: "Built UI" },
      { id: 3, role: "Junior Dev", company: "Aavid Software", location: "Pune", startDate: "2024", description: "Built APIs", technologies: ["Java"] },
    ],
    projects: [
      { id: 17, name: "AI Resume Builder", title: "AI Resume Builder", link: "https://a.dev", description: "Old desc" },
      { id: 20, name: "Cloud-Based Web Application", title: "Cloud-Based Web Application", link: "https://b.dev" },
    ],
  };

  // Minimal update payload: only changed jobTitle on id 3 + id-only sibling 1; project 20 deleted via id-only [17]
  const merged = mergeResumeData(currentResume, {
    workExperiences: [
      { id: 1 },
      { id: 3, jobTitle: "Senior Java Developer" },
    ],
    projects: [
      { id: 17 },
    ],
  });

  assert.equal(merged.summary, "Original summary");
  assert.equal(merged.experience.length, 2);
  assert.equal(merged.experience[0].role, "Intern");
  assert.equal(merged.experience[0].description, "Built UI");
  assert.equal(merged.experience[1].jobTitle, "Senior Java Developer");
  assert.equal(merged.experience[1].role, "Senior Java Developer");
  assert.equal(merged.experience[1].companyName, "Aavid Software");
  assert.equal(merged.experience[1].description, "Built APIs");
  assert.deepEqual(merged.experience[1].technologies, ["Java"]);

  assert.equal(merged.projects.length, 1);
  assert.equal(merged.projects[0].id, 17);
  assert.equal(merged.projects[0].title, "AI Resume Builder");
  assert.equal(merged.projects[0].link, "https://a.dev");
});

test("hasResumeUnsavedChanges detects clean, edited, reverted, title/template, preview, and new-resume states", () => {
  const saved = { personal: { name: "Alex" }, summary: "Original" };
  const loaded = { _id: "r1", title: "Backend Resume", templateSlug: "modern-clean" };

  // Clean saved resume
  assert.equal(
    hasResumeUnsavedChanges({
      activeResumeData: saved,
      savedResumeData: saved,
      loadedResume: loaded,
      resumeId: "r1",
      resumeTitle: "Backend Resume",
      activeSlug: "modern-clean",
    }),
    false
  );

  // Content edited (manual or AI)
  assert.equal(
    hasResumeUnsavedChanges({
      activeResumeData: { personal: { name: "Alex" }, summary: "Updated" },
      savedResumeData: saved,
      loadedResume: loaded,
      resumeId: "r1",
      resumeTitle: "Backend Resume",
      activeSlug: "modern-clean",
    }),
    true
  );

  // New object reference with identical serialized content (reverted edit)
  assert.equal(
    hasResumeUnsavedChanges({
      activeResumeData: { personal: { name: "Alex" }, summary: "Original" },
      savedResumeData: saved,
      loadedResume: loaded,
      resumeId: "r1",
      resumeTitle: "Backend Resume",
      activeSlug: "modern-clean",
    }),
    false
  );

  // Title changed
  assert.equal(
    hasResumeUnsavedChanges({
      activeResumeData: saved,
      savedResumeData: saved,
      loadedResume: loaded,
      resumeId: "r1",
      resumeTitle: "Senior Backend Resume",
      activeSlug: "modern-clean",
    }),
    true
  );

  // Template changed
  assert.equal(
    hasResumeUnsavedChanges({
      activeResumeData: saved,
      savedResumeData: saved,
      loadedResume: loaded,
      resumeId: "r1",
      resumeTitle: "Backend Resume",
      activeSlug: "executive-sidebar",
    }),
    true
  );

  // Preview mode and loading suppress unsaved state
  assert.equal(
    hasResumeUnsavedChanges({
      isPreviewMode: true,
      activeResumeData: { personal: { name: "Changed" } },
      savedResumeData: saved,
    }),
    false
  );
  assert.equal(
    hasResumeUnsavedChanges({
      isLoading: true,
      activeResumeData: { personal: { name: "Changed" } },
      savedResumeData: saved,
    }),
    false
  );

  // Unsaved brand-new resume compared against baseResumeData
  const base = { personal: { name: "Alex" }, summary: "From Profile" };
  assert.equal(
    hasResumeUnsavedChanges({
      currentResume: base,
      baseResumeData: base,
    }),
    false
  );
  assert.equal(
    hasResumeUnsavedChanges({
      currentResume: { personal: { name: "Alex" }, summary: "Edited Draft" },
      baseResumeData: base,
    }),
    true
  );
});
