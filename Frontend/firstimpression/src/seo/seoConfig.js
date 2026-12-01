export const SITE_URL = "https://www.firstimpression.live";
export const BRAND_NAME = "FirstImpression";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/Firstimpression_icon_logo.png`;
export const DEFAULT_IMAGE_ALT = `${BRAND_NAME} – AI Resume Builder`;
export const INDEX_ROBOTS =
  "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";
export const NOINDEX_ROBOTS = "noindex, nofollow";

const WEBSITE_ID = `${SITE_URL}/#website`;
const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const WEBAPP_ID = `${SITE_URL}/#webapp`;
const CREATOR_ID = `${SITE_URL}/#creator`;

const SHARED_ORGANIZATION = {
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: BRAND_NAME,
  url: `${SITE_URL}/`,
  logo: {
    "@type": "ImageObject",
    url: DEFAULT_OG_IMAGE,
  },
  email: "firstimpression7070@gmail.com",
  founder: {
    "@id": CREATOR_ID,
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: "firstimpression7070@gmail.com",
      url: `${SITE_URL}/about-us`,
      availableLanguage: ["English"],
    },
  ],
  sameAs: [
    "https://github.com/sarthakdarade07/FirstImpression-Resume-Builder",
    "https://www.linkedin.com/in/sarthak-darade-710274341/",
  ],
};

const SHARED_CREATOR = {
  "@type": "Person",
  "@id": CREATOR_ID,
  name: "Sarthak Darade",
  email: "firstimpression7070@gmail.com",
  url: "https://www.linkedin.com/in/sarthak-darade-710274341/",
  sameAs: [
    "https://www.linkedin.com/in/sarthak-darade-710274341/",
    "https://github.com/sarthakdarade07/FirstImpression-Resume-Builder",
  ],
};

function createBreadcrumbSchema(path, label) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${SITE_URL}${path}#breadcrumb`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${SITE_URL}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: label,
        item: `${SITE_URL}${path}`,
      },
    ],
  };
}

export const ROUTE_SEO = {
  "/": {
    path: "/",
    title: "FirstImpression – AI Resume Builder & ATS Score Checker",
    description:
      "Create professional, ATS-friendly resumes with FirstImpression. Build resumes, tailor them to job descriptions, check ATS scores, identify skill gaps, and download PDF resumes for free.",
    keywords:
      "FirstImpression, FirstImpression Resume Builder, AI Resume Builder, Free Resume Builder, ATS Resume Builder, ATS Score Checker, Tailor Resume to Job Description, Download PDF Resume Free",
    canonical: `${SITE_URL}/`,
    robots: INDEX_ROBOTS,
    ogType: "website",
    ogTitle: "FirstImpression – AI Resume Builder & ATS Score Checker",
    ogDescription:
      "Create professional, ATS-friendly resumes with FirstImpression. Tailor resumes to job descriptions, analyze ATS readiness, identify skill gaps, and export clean PDFs for free.",
    ogImageAlt: `${BRAND_NAME} – AI Resume Builder & ATS Score Checker`,
    noscriptHtml: `
      <main>
        <h1>${BRAND_NAME} – AI Resume Builder &amp; ATS Score Checker</h1>
        <p>
          Create professional, ATS-friendly resumes with ${BRAND_NAME}. Build resumes,
          tailor them to job descriptions, identify skill gaps, customize templates, and
          download PDF resumes for free.
        </p>
        <nav aria-label="Primary navigation">
          <ul>
            <li><a href="${SITE_URL}/">Home</a></li>
            <li><a href="${SITE_URL}/templates">ATS-Friendly Resume Templates</a></li>
            <li><a href="${SITE_URL}/features">AI Resume Builder Features</a></li>
            <li><a href="${SITE_URL}/resume">Create Professional Resume Online</a></li>
            <li><a href="${SITE_URL}/about-us">About ${BRAND_NAME}</a></li>
            <li><a href="${SITE_URL}/sitemap.xml">Sitemap</a></li>
          </ul>
        </nav>
      </main>`,
    structuredData: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebSite",
          "@id": WEBSITE_ID,
          url: `${SITE_URL}/`,
          name: BRAND_NAME,
          alternateName: [
            "FirstImpression Resume Builder",
            "FirstImpression AI",
          ],
          description:
            "AI-powered resume builder to create ATS-friendly resumes, tailor content to job descriptions, check ATS compatibility, identify skill gaps, and download PDF resumes for free.",
          publisher: { "@id": ORGANIZATION_ID },
          inLanguage: "en-US",
        },
        SHARED_ORGANIZATION,
        SHARED_CREATOR,
        {
          "@type": "SoftwareApplication",
          "@id": WEBAPP_ID,
          name: BRAND_NAME,
          alternateName: `${BRAND_NAME} AI Resume Builder`,
          url: `${SITE_URL}/`,
          applicationCategory: "BusinessApplication",
          applicationSubCategory: "AI Resume Builder & Career Optimization Tool",
          operatingSystem: "Web Browser (Windows, macOS, Linux, Android, iOS)",
          browserRequirements: "Requires JavaScript",
          isAccessibleForFree: true,
          inLanguage: "en-US",
          description:
            "Free AI resume builder that helps job seekers create ATS-friendly resumes, tailor sections to job descriptions, extract keywords, identify skill gaps, and export PDFs.",
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
            availability: "https://schema.org/InStock",
          },
          featureList: [
            "ATS-Friendly Resume Templates",
            "AI Job Description Resume Tailoring",
            "Keyword Extraction & Skill Gap Identification",
            "One-Click Master Profile Sync",
            "Live Resume Studio Editor & A4 PDF Export",
          ],
          screenshot:
            "https://res.cloudinary.com/avju5bm0/image/upload/v1790009809/Screenshot_2026-09-21_222634_ewcyxh.png",
          publisher: { "@id": ORGANIZATION_ID },
          creator: { "@id": CREATOR_ID },
        },
        {
          "@type": "WebPage",
          "@id": `${SITE_URL}/#webpage`,
          url: `${SITE_URL}/`,
          name: "FirstImpression – AI Resume Builder & ATS Score Checker",
          description:
            "Create professional, ATS-friendly resumes with FirstImpression. Build resumes, tailor them to job descriptions, check ATS scores, identify skill gaps, and download PDF resumes for free.",
          isPartOf: { "@id": WEBSITE_ID },
          about: { "@id": WEBAPP_ID },
          primaryImageOfPage: DEFAULT_OG_IMAGE,
          inLanguage: "en-US",
        },
        {
          "@type": "FAQPage",
          "@id": `${SITE_URL}/#faq`,
          mainEntity: [
            {
              "@type": "Question",
              name: "Is FirstImpression free to use for building and downloading resumes?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. With FirstImpression, you can create resumes, switch between ATS-friendly templates, tailor content to job descriptions with AI, and export clean PDF resumes for free.",
              },
            },
            {
              "@type": "Question",
              name: "Can FirstImpression tailor my resume to a specific job description?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. Paste or upload a job description in the FirstImpression studio to extract relevant keywords, identify skill gaps, and tailor your summary, experience bullets, and skills accurately.",
              },
            },
            {
              "@type": "Question",
              name: "Are FirstImpression resume templates ATS-friendly?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. FirstImpression templates use clean semantic structure, standard typography, and selectable-text A4 PDF export designed for reliable Applicant Tracking System parsing.",
              },
            },
          ],
        },
      ],
    },
  },

  "/features": {
    path: "/features",
    title:
      "AI Resume Builder Features – JD Tailoring & Keyword Optimization | FirstImpression",
    description:
      "Explore FirstImpression features: extract job description keywords, tailor resume bullets with AI, optimize ATS compatibility, sync your profile in one click, and export clean PDFs.",
    keywords:
      "AI Resume Builder Features, AI Resume Tailoring, Resume Keyword Optimization, Job Description Keyword Extraction, ATS Optimization, ATS Score Checker, One-Click Profile Sync",
    canonical: `${SITE_URL}/features`,
    robots: INDEX_ROBOTS,
    ogType: "website",
    ogTitle:
      "AI Resume Builder Features – JD Tailoring & Keyword Optimization | FirstImpression",
    ogDescription:
      "See how FirstImpression extracts job description keywords with AI, tailors resume bullets, previews ATS templates live, syncs your profile in one click, and exports A4 PDFs.",
    ogImageAlt: `${BRAND_NAME} AI Resume Builder Features`,
    noscriptHtml: `
      <main>
        <h1>${BRAND_NAME} Features – AI JD Tailoring, Live Studio &amp; ATS Optimization</h1>
        <p>
          Discover ${BRAND_NAME} tools: AI Job Assistant keyword extraction and tailoring,
          Interactive Template Studio live visual preview, One-Click Profile Sync, and
          ATS-compliant A4 PDF export.
        </p>
        <nav aria-label="Primary navigation">
          <ul>
            <li><a href="${SITE_URL}/">${BRAND_NAME} Home</a></li>
            <li><a href="${SITE_URL}/templates">Resume Templates</a></li>
            <li><a href="${SITE_URL}/resume">Open Resume Studio</a></li>
            <li><a href="${SITE_URL}/about-us">About ${BRAND_NAME}</a></li>
          </ul>
        </nav>
      </main>`,
    structuredData: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": `${SITE_URL}/features#webpage`,
          url: `${SITE_URL}/features`,
          name: "AI Resume Builder Features – JD Tailoring & Keyword Optimization | FirstImpression",
          description:
            "Explore FirstImpression features: extract job description keywords, tailor resume bullets with AI, optimize ATS compatibility, sync your profile in one click, and export clean PDFs.",
          isPartOf: { "@id": WEBSITE_ID },
          about: { "@id": WEBAPP_ID },
          breadcrumb: { "@id": `${SITE_URL}/features#breadcrumb` },
          mainEntity: { "@id": `${SITE_URL}/features#featurelist` },
          inLanguage: "en-US",
        },
        createBreadcrumbSchema("/features", "Features"),
        {
          "@type": "ItemList",
          "@id": `${SITE_URL}/features#featurelist`,
          name: `${BRAND_NAME} Resume Builder Features`,
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "AI Job Assistant & JD Keyword Extraction",
              description:
                "Upload or paste any job description to extract key requirements, identify skill gaps, and tailor your resume bullets and skills.",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Interactive Template Studio with Live Visual Preview",
              description:
                "Switch between ATS-friendly single-column and sidebar templates live without losing your content.",
            },
            {
              "@type": "ListItem",
              position: 3,
              name: "One-Click Profile Sync",
              description:
                "Store career history once in your master profile and auto-populate targeted resumes instantly.",
            },
            {
              "@type": "ListItem",
              position: 4,
              name: "ATS Optimization & Clean A4 PDF Export",
              description:
                "Format resumes for clean parsing across Workday, Taleo, Greenhouse, and Lever with A4 PDF export.",
            },
          ],
        },
      ],
    },
  },

  "/templates": {
    path: "/templates",
    title:
      "ATS-Friendly Resume Templates – Modern & Classic Layouts | FirstImpression",
    description:
      "Browse free ATS-friendly resume templates designed for clean recruiter parsing. Preview single-column and sidebar resume layouts live, customize online, and download crisp PDFs.",
    keywords:
      "ATS-Friendly Resume Templates, Modern Resume Templates, Classic Resume Templates, Single Column Resume Template, Sidebar Resume Template, Professional Resume Layouts, Free Resume Templates",
    canonical: `${SITE_URL}/templates`,
    robots: INDEX_ROBOTS,
    ogType: "website",
    ogTitle:
      "ATS-Friendly Resume Templates – Modern & Classic Layouts | FirstImpression",
    ogDescription:
      "Preview and customize free ATS-compliant resume templates online. Built for clean ATS parsing, AI job tailoring, and instant A4 PDF export.",
    ogImageAlt: `${BRAND_NAME} ATS-Friendly Resume Templates`,
    noscriptHtml: `
      <main>
        <h1>Resume Templates Built to Pass ATS &amp; Impress Recruiters</h1>
        <p>
          Explore free ATS-friendly single-column and sidebar resume templates in
          ${BRAND_NAME}. Preview layouts live, tailor content to job descriptions, and export
          clean A4 PDFs.
        </p>
        <nav aria-label="Primary navigation">
          <ul>
            <li><a href="${SITE_URL}/">${BRAND_NAME} Home</a></li>
            <li><a href="${SITE_URL}/features">Features</a></li>
            <li><a href="${SITE_URL}/resume">Try Resume Studio</a></li>
            <li><a href="${SITE_URL}/about-us">About ${BRAND_NAME}</a></li>
          </ul>
        </nav>
      </main>`,
    structuredData: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "CollectionPage",
          "@id": `${SITE_URL}/templates#webpage`,
          url: `${SITE_URL}/templates`,
          name: "ATS-Friendly Resume Templates – Modern & Classic Layouts | FirstImpression",
          description:
            "Browse free ATS-friendly resume templates designed for clean recruiter parsing. Preview single-column and sidebar resume layouts live, customize online, and download crisp PDFs.",
          isPartOf: { "@id": WEBSITE_ID },
          about: { "@id": WEBAPP_ID },
          breadcrumb: { "@id": `${SITE_URL}/templates#breadcrumb` },
          inLanguage: "en-US",
        },
        createBreadcrumbSchema("/templates", "Resume Templates"),
      ],
    },
  },

  "/resume": {
    path: "/resume",
    title:
      "Create Professional Resume Online – AI Resume Studio | FirstImpression",
    description:
      "Create a professional resume online in the FirstImpression studio. Customize ATS-ready templates with live preview, tailor your resume to any job description with AI, and export as PDF.",
    keywords:
      "Create Professional Resume Online, Online Resume Builder, AI Resume Studio, Live Resume Editor, Job Description Resume Tailoring, Export Resume PDF",
    canonical: `${SITE_URL}/resume`,
    robots: INDEX_ROBOTS,
    ogType: "website",
    ogTitle:
      "Create Professional Resume Online – AI Resume Studio | FirstImpression",
    ogDescription:
      "Edit your resume live in the FirstImpression studio, switch ATS-friendly layouts, apply AI job description tailoring, and export a clean PDF.",
    ogImageAlt: `${BRAND_NAME} Online Resume Studio`,
    noscriptHtml: `
      <main>
        <h1>Create a Professional Resume Online with ${BRAND_NAME} Studio</h1>
        <p>
          Use the ${BRAND_NAME} interactive resume builder to edit sections live, preview
          ATS-compliant templates, tailor resumes with AI to match job descriptions, and
          download PDFs. JavaScript is required to run the interactive editor.
        </p>
        <nav aria-label="Primary navigation">
          <ul>
            <li><a href="${SITE_URL}/">${BRAND_NAME} Home</a></li>
            <li><a href="${SITE_URL}/templates">Browse Resume Templates</a></li>
            <li><a href="${SITE_URL}/features">Features</a></li>
            <li><a href="${SITE_URL}/about-us">About ${BRAND_NAME}</a></li>
          </ul>
        </nav>
      </main>`,
    structuredData: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": `${SITE_URL}/resume#webpage`,
          url: `${SITE_URL}/resume`,
          name: "Create Professional Resume Online – AI Resume Studio | FirstImpression",
          description:
            "Create a professional resume online in the FirstImpression studio. Customize ATS-ready templates with live preview, tailor your resume to any job description with AI, and export as PDF.",
          isPartOf: { "@id": WEBSITE_ID },
          about: { "@id": WEBAPP_ID },
          breadcrumb: { "@id": `${SITE_URL}/resume#breadcrumb` },
          inLanguage: "en-US",
        },
        createBreadcrumbSchema("/resume", "Resume Studio"),
      ],
    },
  },

  "/about-us": {
    path: "/about-us",
    title: "About FirstImpression – AI Resume Builder Platform & Mission",
    description:
      "Learn about FirstImpression, an AI resume builder platform helping job seekers replace outdated Word documents with ATS-compliant resumes, job-tailored bullets, and privacy-first profile management.",
    keywords:
      "About FirstImpression, AI Resume Builder Platform, ATS Engineering, Resume Builder Story, Career Platform",
    canonical: `${SITE_URL}/about-us`,
    robots: INDEX_ROBOTS,
    ogType: "website",
    ogTitle: "About FirstImpression – AI Resume Builder Platform & Mission",
    ogDescription:
      "Discover the story and engineering principles behind FirstImpression: fast resume workflows, ruthless ATS compatibility, clean design, and private career data.",
    ogImageAlt: `About ${BRAND_NAME}`,
    noscriptHtml: `
      <main>
        <h1>About ${BRAND_NAME} – AI Resume Builder Platform</h1>
        <p>
          ${BRAND_NAME} helps job seekers replace broken formatting and generic resumes with
          ATS-ready layouts, AI job description tailoring, and fast PDF exports.
        </p>
        <nav aria-label="Primary navigation">
          <ul>
            <li><a href="${SITE_URL}/">${BRAND_NAME} Home</a></li>
            <li><a href="${SITE_URL}/features">Features</a></li>
            <li><a href="${SITE_URL}/templates">Resume Templates</a></li>
            <li><a href="${SITE_URL}/resume">Resume Studio</a></li>
          </ul>
        </nav>
      </main>`,
    structuredData: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "AboutPage",
          "@id": `${SITE_URL}/about-us#webpage`,
          url: `${SITE_URL}/about-us`,
          name: "About FirstImpression – AI Resume Builder Platform & Mission",
          description:
            "Learn about FirstImpression, an AI resume builder platform helping job seekers replace outdated Word documents with ATS-compliant resumes, job-tailored bullets, and privacy-first profile management.",
          isPartOf: { "@id": WEBSITE_ID },
          about: { "@id": ORGANIZATION_ID },
          breadcrumb: { "@id": `${SITE_URL}/about-us#breadcrumb` },
          inLanguage: "en-US",
        },
        createBreadcrumbSchema("/about-us", "About Us"),
      ],
    },
  },

  "/sign-in": {
    path: "/sign-in",
    title: "Sign In | FirstImpression",
    description:
      "Sign in to your FirstImpression account to manage your saved resumes, master profile, and ATS-ready PDF exports.",
    keywords: "",
    canonical: null,
    robots: NOINDEX_ROBOTS,
    ogType: "website",
    ogTitle: "Sign In | FirstImpression",
    ogDescription:
      "Sign in to access your FirstImpression dashboard, master career profile, and tailored resumes.",
    ogImageAlt: `${BRAND_NAME} Sign In`,
  },

  "/sign-up": {
    path: "/sign-up",
    title: "Create Free Account | FirstImpression",
    description:
      "Create a free FirstImpression account to save your master career profile, tailor resumes to job descriptions, and download PDF resumes.",
    keywords: "",
    canonical: null,
    robots: NOINDEX_ROBOTS,
    ogType: "website",
    ogTitle: "Create Free Account | FirstImpression",
    ogDescription:
      "Join FirstImpression for free to build, customize, and AI-tailor ATS-friendly resumes.",
    ogImageAlt: `${BRAND_NAME} Sign Up`,
  },

  "/auth": {
    path: "/auth",
    title: "Account Access | FirstImpression",
    description:
      "Access your FirstImpression account to build and manage tailored resumes.",
    keywords: "",
    canonical: null,
    robots: NOINDEX_ROBOTS,
    ogType: "website",
    ogTitle: "Account Access | FirstImpression",
    ogDescription: "Access your FirstImpression account.",
    ogImageAlt: `${BRAND_NAME} Account Access`,
  },

  "/forgot-password": {
    path: "/forgot-password",
    title: "Reset Password | FirstImpression",
    description: "Reset your FirstImpression account password.",
    keywords: "",
    canonical: null,
    robots: NOINDEX_ROBOTS,
    ogType: "website",
    ogTitle: "Reset Password | FirstImpression",
    ogDescription: "Reset your FirstImpression account password.",
    ogImageAlt: `${BRAND_NAME} Password Reset`,
  },

  "/otp": {
    path: "/otp",
    title: "Verify Account | FirstImpression",
    description: "Verify your email address with a one-time code on FirstImpression.",
    keywords: "",
    canonical: null,
    robots: NOINDEX_ROBOTS,
    ogType: "website",
    ogTitle: "Verify Account | FirstImpression",
    ogDescription: "Verify your email address on FirstImpression.",
    ogImageAlt: `${BRAND_NAME} Verification`,
  },

  "/change-password": {
    path: "/change-password",
    title: "Change Password | FirstImpression",
    description: "Update your FirstImpression account password.",
    keywords: "",
    canonical: null,
    robots: NOINDEX_ROBOTS,
    ogType: "website",
    ogTitle: "Change Password | FirstImpression",
    ogDescription: "Update your FirstImpression account password.",
    ogImageAlt: `${BRAND_NAME} Change Password`,
  },

  "/dashboard": {
    path: "/dashboard",
    title: "Dashboard | FirstImpression",
    description:
      "Manage your saved resumes, switch ATS-friendly templates, and open the FirstImpression studio.",
    keywords: "",
    canonical: null,
    robots: NOINDEX_ROBOTS,
    ogType: "website",
    ogTitle: "Dashboard | FirstImpression",
    ogDescription: "Manage your resumes in FirstImpression.",
    ogImageAlt: `${BRAND_NAME} Dashboard`,
  },

  "/profile": {
    path: "/profile",
    title: "Master Profile | FirstImpression",
    description:
      "Manage your experience, education, skills, projects, and certifications in your FirstImpression master profile.",
    keywords: "",
    canonical: null,
    robots: NOINDEX_ROBOTS,
    ogType: "website",
    ogTitle: "Master Profile | FirstImpression",
    ogDescription: "Manage your master career profile in FirstImpression.",
    ogImageAlt: `${BRAND_NAME} Profile`,
  },

  "/account": {
    path: "/account",
    title: "Account Settings | FirstImpression",
    description: "Manage your FirstImpression account security and preferences.",
    keywords: "",
    canonical: null,
    robots: NOINDEX_ROBOTS,
    ogType: "website",
    ogTitle: "Account Settings | FirstImpression",
    ogDescription: "Manage your FirstImpression account settings.",
    ogImageAlt: `${BRAND_NAME} Account Settings`,
  },

  404: {
    path: "/404",
    title: "Page Not Found | FirstImpression",
    description:
      "The page you requested could not be found on FirstImpression. Return to the homepage to build or tailor your resume.",
    keywords: "",
    canonical: null,
    robots: NOINDEX_ROBOTS,
    ogType: "website",
    ogTitle: "Page Not Found | FirstImpression",
    ogDescription: "Return to FirstImpression homepage.",
    ogImageAlt: `${BRAND_NAME} – Page Not Found`,
  },
};

// Routes emitted as static HTML files in dist/ during `vite build` for Vercel `cleanUrls`
export const STATIC_PRERENDER_ROUTES = [
  "/",
  "/features",
  "/templates",
  "/resume",
  "/about-us",
  "/sign-in",
  "/sign-up",
  "/auth",
];

export function normalizeRouteKey(routeKey) {
  if (!routeKey) return "/";
  const clean = String(routeKey).split("?")[0].split("#")[0].replace(/\/+$/, "") || "/";
  return ROUTE_SEO[clean] ? clean : "404";
}

export function getSeoForRoute(routeKey = "/", overrides = {}) {
  const base = ROUTE_SEO[normalizeRouteKey(routeKey)] || ROUTE_SEO["/"];
  const merged = {
    ...base,
    ...overrides,
  };
  if (overrides.canonical === undefined && base.canonical === null) {
    merged.canonical = null;
  }
  if (!merged.ogUrl && merged.canonical) {
    merged.ogUrl = merged.canonical;
  } else if (!merged.ogUrl && merged.path && merged.path !== "/404") {
    merged.ogUrl = `${SITE_URL}${merged.path === "/" ? "/" : merged.path}`;
  }
  return merged;
}

export function escapeHtml(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function serializeJsonLd(structuredData) {
  if (!structuredData) return "";
  return JSON.stringify(structuredData).replace(/</g, "\\u003c");
}

export function renderHeadSeoMarkup(seo) {
  const lines = [
    `<title>${escapeHtml(seo.title)}</title>`,
    `<meta name="description" content="${escapeHtml(seo.description)}" data-seo="true" />`,
  ];

  if (seo.keywords) {
    lines.push(`<meta name="keywords" content="${escapeHtml(seo.keywords)}" data-seo="true" />`);
  }

  lines.push(`<meta name="robots" content="${escapeHtml(seo.robots || INDEX_ROBOTS)}" data-seo="true" />`);

  if (seo.canonical) {
    lines.push(`<link rel="canonical" href="${escapeHtml(seo.canonical)}" data-seo="true" />`);
  }

  lines.push(`<meta property="og:type" content="${escapeHtml(seo.ogType || "website")}" data-seo="true" />`);
  if (seo.ogUrl) {
    lines.push(`<meta property="og:url" content="${escapeHtml(seo.ogUrl)}" data-seo="true" />`);
  }
  lines.push(`<meta property="og:title" content="${escapeHtml(seo.ogTitle || seo.title)}" data-seo="true" />`);
  lines.push(
    `<meta property="og:description" content="${escapeHtml(seo.ogDescription || seo.description)}" data-seo="true" />`
  );
  lines.push(`<meta property="og:image:alt" content="${escapeHtml(seo.ogImageAlt || DEFAULT_IMAGE_ALT)}" data-seo="true" />`);

  if (seo.ogUrl) {
    lines.push(`<meta name="twitter:url" content="${escapeHtml(seo.ogUrl)}" data-seo="true" />`);
  }
  lines.push(`<meta name="twitter:title" content="${escapeHtml(seo.twitterTitle || seo.ogTitle || seo.title)}" data-seo="true" />`);
  lines.push(
    `<meta name="twitter:description" content="${escapeHtml(
      seo.twitterDescription || seo.ogDescription || seo.description
    )}" data-seo="true" />`
  );
  lines.push(
    `<meta name="twitter:image:alt" content="${escapeHtml(seo.ogImageAlt || DEFAULT_IMAGE_ALT)}" data-seo="true" />`
  );

  if (seo.structuredData) {
    lines.push(
      `<script type="application/ld+json" data-seo="true">${serializeJsonLd(seo.structuredData)}</script>`
    );
  }

  return lines.join("\n    ");
}

const HEAD_BLOCK_REGEX = /<!--\s*SEO_HEAD_START\s*-->[\s\S]*?<!--\s*SEO_HEAD_END\s*-->/;
const NOSCRIPT_BLOCK_REGEX = /<!--\s*SEO_NOSCRIPT_START\s*-->[\s\S]*?<!--\s*SEO_NOSCRIPT_END\s*-->/;

export function injectRouteSeoIntoHtml(baseHtml, routeKey) {
  const seo = getSeoForRoute(routeKey);
  if (!HEAD_BLOCK_REGEX.test(baseHtml)) {
    throw new Error("Base HTML is missing SEO_HEAD_START / SEO_HEAD_END markers.");
  }

  let result = baseHtml.replace(
    HEAD_BLOCK_REGEX,
    `<!-- SEO_HEAD_START -->\n    ${renderHeadSeoMarkup(seo)}\n    <!-- SEO_HEAD_END -->`
  );

  if (seo.noscriptHtml && NOSCRIPT_BLOCK_REGEX.test(result)) {
    result = result.replace(
      NOSCRIPT_BLOCK_REGEX,
      `<!-- SEO_NOSCRIPT_START -->${seo.noscriptHtml}\n    <!-- SEO_NOSCRIPT_END -->`
    );
  }

  return result;
}
