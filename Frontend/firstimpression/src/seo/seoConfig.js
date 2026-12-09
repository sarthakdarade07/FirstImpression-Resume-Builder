export const SITE_URL = "https://www.firstimpression.live";
export const BRAND_NAME = "FirstImpression";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/Firstimpression_icon_logo.png`;
export const DEFAULT_IMAGE_ALT = `${BRAND_NAME} AI Resume Builder`;
export const INDEX_ROBOTS =
  "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";
export const NOINDEX_ROBOTS = "noindex, nofollow";

const WEBSITE_ID = `${SITE_URL}/#website`;
const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const WEBAPP_ID = `${SITE_URL}/#webapp`;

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
  sameAs: [
    "https://github.com/sarthakdarade07/FirstImpression-Resume-Builder",
    "https://www.linkedin.com/in/sarthak-darade-710274341/",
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

export const HOME_FAQS = [
  {
    q: "How does FirstImpression help build an ATS-friendly resume?",
    a: "FirstImpression provides structured single-column and two-column resume templates designed for clear reading order, standard typography, and selectable-text PDF output so automated screeners and recruiters can parse your information reliably.",
  },
  {
    q: "Can I tailor my resume to a specific job description using AI?",
    a: "Yes. You can paste a job description or upload a PDF, DOCX, DOC, or TXT job posting inside the Resume Studio assistant. FirstImpression extracts key requirements and keywords, highlights skill gaps against your resume, and suggests tailored updates using your real career history.",
  },
  {
    q: "Can I create separate resume versions for different job applications?",
    a: "Yes. FirstImpression lets you maintain one master career profile and save multiple separate resume versions for different roles so editing or tailoring a resume does not overwrite your master profile or other saved applications.",
  },
  {
    q: "Is FirstImpression free to use, and are there usage limits?",
    a: "Creating an account on the Free Basic Plan includes resume building, templates, live editing, multiple saved resumes, and PDF export. Daily AI actions include up to 2 AI job description tailorings and 5 AI resume update queries per 24 hours.",
  },
];

export const ROUTE_SEO = {
  "/": {
    path: "/",
    title: "Free AI Resume Builder | ATS-Friendly Resume Maker – FirstImpression",
    description:
      "Create professional, ATS-friendly resumes with FirstImpression's free AI resume builder. Analyze job descriptions, tailor your resume with AI, identify skill gaps and create customized resumes for every job application.",
    keywords:
      "AI Resume Builder, Free AI Resume Builder, Resume Builder, Free Resume Builder, Online Resume Builder, ATS Resume Builder, ATS Friendly Resume Builder, FirstImpression",
    canonical: `${SITE_URL}/`,
    robots: INDEX_ROBOTS,
    ogType: "website",
    ogTitle:
      "Free AI Resume Builder | ATS-Friendly Resume Maker – FirstImpression",
    ogDescription:
      "Build ATS-friendly resumes online with FirstImpression. Analyze job descriptions, extract keywords, identify missing skills, tailor separate resume versions with AI, and export PDFs.",
    ogImageAlt: "FirstImpression Free AI Resume Builder",
    noscriptHtml: `
      <main>
        <h1>Build an ATS-Friendly Resume with AI</h1>
        <p>
          Create tailored resumes, analyze job descriptions, identify skill gaps and
          improve your resume with AI using ${BRAND_NAME}. Choose ATS-friendly resume
          templates, store multiple tailored resume versions, and export clean PDFs.
        </p>
        <nav aria-label="Primary navigation">
          <ul>
            <li><a href="${SITE_URL}/">AI Resume Builder Home</a></li>
            <li><a href="${SITE_URL}/templates">Explore ATS-Friendly Resume Templates</a></li>
            <li><a href="${SITE_URL}/features">AI Resume Optimization Features</a></li>
            <li><a href="${SITE_URL}/resume">Create Your Professional Resume Online</a></li>
            <li><a href="${SITE_URL}/pricing">Pricing and Free Plan Limits</a></li>
            <li><a href="${SITE_URL}/about-us">About ${BRAND_NAME}</a></li>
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
            "FirstImpression AI Resume Builder",
            "FirstImpression Resume Builder",
          ],
          description:
            "AI-powered resume builder to create ATS-friendly resumes, analyze job descriptions, identify missing skills, tailor resumes for individual roles, and export PDFs.",
          publisher: { "@id": ORGANIZATION_ID },
          inLanguage: "en-US",
        },
        SHARED_ORGANIZATION,
        {
          "@type": "SoftwareApplication",
          "@id": WEBAPP_ID,
          name: `${BRAND_NAME} AI Resume Builder`,
          url: `${SITE_URL}/`,
          applicationCategory: "BusinessApplication",
          applicationSubCategory: "AI Resume Builder & Job Description Optimization Tool",
          operatingSystem: "Web Browser",
          isAccessibleForFree: true,
          inLanguage: "en-US",
          description:
            "AI-powered resume builder that helps job seekers create ATS-friendly resumes, extract job description keywords, identify skill gaps, maintain separate resume versions, and download PDFs.",
          offers: {
            "@type": "Offer",
            name: "Free Basic Plan",
            price: "0",
            priceCurrency: "USD",
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/pricing`,
          },
          featureList: [
            "AI-Powered Resume Creation & Targeted Updates",
            "ATS-Friendly Resume Templates",
            "Job Description Analysis & Keyword Extraction",
            "Resume Skill-Gap Identification",
            "Multiple Tailored Resume Versions",
            "PDF Resume Export",
          ],
          publisher: { "@id": ORGANIZATION_ID },
        },
        {
          "@type": "WebPage",
          "@id": `${SITE_URL}/#webpage`,
          url: `${SITE_URL}/`,
          name: "Free AI Resume Builder | ATS-Friendly Resume Maker – FirstImpression",
          description:
            "Create professional, ATS-friendly resumes with FirstImpression's free AI resume builder. Analyze job descriptions, tailor your resume with AI, identify skill gaps and create customized resumes for every job application.",
          isPartOf: { "@id": WEBSITE_ID },
          about: { "@id": WEBAPP_ID },
          primaryImageOfPage: DEFAULT_OG_IMAGE,
          inLanguage: "en-US",
        },
        {
          "@type": "FAQPage",
          "@id": `${SITE_URL}/#faq`,
          mainEntity: HOME_FAQS.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.a,
            },
          })),
        },
      ],
    },
  },

  "/templates": {
    path: "/templates",
    title: "ATS-Friendly Resume Templates | Professional Resume Designs",
    description:
      "Explore professional resume templates designed for clear formatting and readability. Choose a resume layout, customize your details and create a job-ready resume with FirstImpression.",
    keywords:
      "ATS Friendly Resume Templates, Professional Resume Templates, Free Resume Templates, Modern Resume Templates, Professional CV Templates, Editable Resume Templates",
    canonical: `${SITE_URL}/templates`,
    robots: INDEX_ROBOTS,
    ogType: "website",
    ogTitle: "ATS-Friendly Resume Templates | Professional Resume Designs",
    ogDescription:
      "Browse clean single-column and two-column resume templates on FirstImpression. Preview layouts, edit your details online, and export job-ready PDFs.",
    ogImageAlt: "FirstImpression ATS-Friendly Resume Templates",
    noscriptHtml: `
      <main>
        <h1>Professional Resume Templates for Every Career</h1>
        <p>
          Explore Modern Sidebar (two-column) and Classic Single-Column resume layouts on
          ${BRAND_NAME}. Customize your resume online, tailor it to job descriptions, and
          export clean PDFs.
        </p>
        <nav aria-label="Primary navigation">
          <ul>
            <li><a href="${SITE_URL}/">${BRAND_NAME} AI Resume Builder</a></li>
            <li><a href="${SITE_URL}/resume">Create Your Professional Resume Online</a></li>
            <li><a href="${SITE_URL}/features">AI Resume Optimization Features</a></li>
            <li><a href="${SITE_URL}/pricing">View Plans and Usage Limits</a></li>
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
          name: "ATS-Friendly Resume Templates | Professional Resume Designs",
          description:
            "Explore professional resume templates designed for clear formatting and readability. Choose a resume layout, customize your details and create a job-ready resume with FirstImpression.",
          isPartOf: { "@id": WEBSITE_ID },
          about: { "@id": WEBAPP_ID },
          breadcrumb: { "@id": `${SITE_URL}/templates#breadcrumb` },
          inLanguage: "en-US",
        },
        createBreadcrumbSchema("/templates", "Resume Templates"),
      ],
    },
  },

  "/features": {
    path: "/features",
    title: "AI Resume Builder Features | Resume Analysis & Optimization",
    description:
      "Discover FirstImpression's AI resume tools. Analyze job descriptions, identify missing keywords, find skill gaps and tailor your resume to match individual job opportunities.",
    keywords:
      "AI Resume Builder Features, AI Resume Optimization, Job Description Analysis Tool, Resume Skill Gap Analysis, AI Resume Improvement, Resume Keyword Analysis",
    canonical: `${SITE_URL}/features`,
    robots: INDEX_ROBOTS,
    ogType: "website",
    ogTitle: "AI Resume Builder Features | Resume Analysis & Optimization",
    ogDescription:
      "Explore FirstImpression's AI resume building workflow: job description keyword extraction, skill-gap detection, targeted tailoring, one-click profile sync, and PDF export.",
    ogImageAlt: "FirstImpression AI Resume Builder Features",
    noscriptHtml: `
      <main>
        <h1>Everything You Need to Build a Better Resume</h1>
        <p>
          Explore ${BRAND_NAME} features: AI resume building, ATS-friendly templates,
          job description analysis, keyword extraction, skill-gap analysis, separate tailored
          resume versions, and clean PDF export.
        </p>
        <nav aria-label="Primary navigation">
          <ul>
            <li><a href="${SITE_URL}/">${BRAND_NAME} AI Resume Builder</a></li>
            <li><a href="${SITE_URL}/templates">Explore ATS-Friendly Resume Templates</a></li>
            <li><a href="${SITE_URL}/resume">Create Your Resume Online</a></li>
            <li><a href="${SITE_URL}/pricing">Pricing and AI Limits</a></li>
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
          name: "AI Resume Builder Features | Resume Analysis & Optimization",
          description:
            "Discover FirstImpression's AI resume tools. Analyze job descriptions, identify missing keywords, find skill gaps and tailor your resume to match individual job opportunities.",
          isPartOf: { "@id": WEBSITE_ID },
          about: { "@id": WEBAPP_ID },
          breadcrumb: { "@id": `${SITE_URL}/features#breadcrumb` },
          inLanguage: "en-US",
        },
        createBreadcrumbSchema("/features", "Features"),
      ],
    },
  },

  "/resume": {
    path: "/resume",
    title: "Create Your Resume Online with AI | FirstImpression",
    description:
      "Build your professional resume online using FirstImpression. Add your experience, education, projects and skills, customize your resume and export it as a PDF.",
    keywords:
      "Create Resume Online, Online Resume Creator, Build Resume with AI, Create Professional Resume, Free Online Resume Maker",
    canonical: `${SITE_URL}/resume`,
    robots: INDEX_ROBOTS,
    ogType: "website",
    ogTitle: "Create Your Resume Online with AI | FirstImpression",
    ogDescription:
      "Build and customize your resume online with live preview, AI job description analysis, template switching, and PDF export in FirstImpression.",
    ogImageAlt: "Create Your Resume Online with FirstImpression",
    noscriptHtml: `
      <main>
        <h1>Create Your Professional Resume Online</h1>
        <p>
          Use ${BRAND_NAME} to create a professional resume online. Add experience,
          education, projects, skills, and certifications, switch ATS-friendly layouts,
          analyze job descriptions with AI, and export your resume as a PDF.
        </p>
        <nav aria-label="Primary navigation">
          <ul>
            <li><a href="${SITE_URL}/">${BRAND_NAME} Home</a></li>
            <li><a href="${SITE_URL}/templates">Explore ATS-Friendly Resume Templates</a></li>
            <li><a href="${SITE_URL}/features">AI Resume Optimization Tools</a></li>
            <li><a href="${SITE_URL}/pricing">Pricing and Usage Details</a></li>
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
          name: "Create Your Resume Online with AI | FirstImpression",
          description:
            "Build your professional resume online using FirstImpression. Add your experience, education, projects and skills, customize your resume and export it as a PDF.",
          isPartOf: { "@id": WEBSITE_ID },
          about: { "@id": WEBAPP_ID },
          breadcrumb: { "@id": `${SITE_URL}/resume#breadcrumb` },
          inLanguage: "en-US",
        },
        createBreadcrumbSchema("/resume", "Create Resume Online"),
      ],
    },
  },

  "/pricing": {
    path: "/pricing",
    title: "FirstImpression Pricing | Free AI Resume Builder",
    description:
      "Explore FirstImpression's resume builder plans and available features. Create professional resumes and discover tools for job description analysis and AI-powered resume improvement.",
    keywords:
      "Free Resume Builder, AI Resume Builder Pricing, Free Resume Creation Tool, Resume Builder Plans, FirstImpression Pricing",
    canonical: `${SITE_URL}/pricing`,
    robots: INDEX_ROBOTS,
    ogType: "website",
    ogTitle: "FirstImpression Pricing | Free AI Resume Builder",
    ogDescription:
      "See what is included in the FirstImpression Free Basic Plan, including resume creation, templates, PDF export, and transparent daily AI usage limits.",
    ogImageAlt: "FirstImpression Pricing and Free Basic Plan",
    noscriptHtml: `
      <main>
        <h1>Simple and Transparent Resume Builder Pricing</h1>
        <p>
          ${BRAND_NAME} currently provides the Free Basic Plan with access to resume
          templates, live editing, separate saved resumes, PDF exports, up to 2 AI job
          description tailorings per 24 hours, and up to 5 AI update queries per 24 hours.
        </p>
        <nav aria-label="Primary navigation">
          <ul>
            <li><a href="${SITE_URL}/">${BRAND_NAME} AI Resume Builder</a></li>
            <li><a href="${SITE_URL}/features">Explore AI Features</a></li>
            <li><a href="${SITE_URL}/resume">Create Your Resume Online</a></li>
            <li><a href="${SITE_URL}/templates">Browse Resume Templates</a></li>
          </ul>
        </nav>
      </main>`,
    structuredData: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": `${SITE_URL}/pricing#webpage`,
          url: `${SITE_URL}/pricing`,
          name: "FirstImpression Pricing | Free AI Resume Builder",
          description:
            "Explore FirstImpression's resume builder plans and available features. Create professional resumes and discover tools for job description analysis and AI-powered resume improvement.",
          isPartOf: { "@id": WEBSITE_ID },
          about: { "@id": WEBAPP_ID },
          breadcrumb: { "@id": `${SITE_URL}/pricing#breadcrumb` },
          inLanguage: "en-US",
        },
        createBreadcrumbSchema("/pricing", "Pricing"),
      ],
    },
  },

  "/about-us": {
    path: "/about-us",
    title: "About FirstImpression | AI-Powered Resume Builder",
    description:
      "Learn about FirstImpression, an AI-powered resume building platform designed to simplify resume creation, job description analysis and resume customization.",
    keywords:
      "FirstImpression AI Resume Builder, AI-Powered Resume Creation, Online Resume Building Platform, FirstImpression Resume Maker",
    canonical: `${SITE_URL}/about-us`,
    robots: INDEX_ROBOTS,
    ogType: "website",
    ogTitle: "About FirstImpression | AI-Powered Resume Builder",
    ogDescription:
      "Discover how FirstImpression simplifies creating ATS-friendly resumes, analyzing job descriptions, and customizing applications with structured layouts and AI tools.",
    ogImageAlt: "About FirstImpression AI Resume Builder",
    noscriptHtml: `
      <main>
        <h1>Making Resume Building Simpler with AI</h1>
        <p>
          Learn why ${BRAND_NAME} was created: to eliminate repetitive copy-pasting and
          manual document formatting with a master career profile, ATS-friendly layouts,
          and AI-assisted job description tailoring.
        </p>
        <nav aria-label="Primary navigation">
          <ul>
            <li><a href="${SITE_URL}/">${BRAND_NAME} AI Resume Builder</a></li>
            <li><a href="${SITE_URL}/features">AI Resume Builder Features</a></li>
            <li><a href="${SITE_URL}/templates">Explore Resume Templates</a></li>
            <li><a href="${SITE_URL}/pricing">Pricing Overview</a></li>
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
          name: "About FirstImpression | AI-Powered Resume Builder",
          description:
            "Learn about FirstImpression, an AI-powered resume building platform designed to simplify resume creation, job description analysis and resume customization.",
          isPartOf: { "@id": WEBSITE_ID },
          about: { "@id": ORGANIZATION_ID },
          breadcrumb: { "@id": `${SITE_URL}/about-us#breadcrumb` },
          inLanguage: "en-US",
        },
        SHARED_ORGANIZATION,
        createBreadcrumbSchema("/about-us", "About Us"),
      ],
    },
  },

  "/sign-in": {
    path: "/sign-in",
    title: "Sign In | FirstImpression",
    description:
      "Sign in to your FirstImpression account to manage saved resumes and your career profile.",
    keywords: "",
    canonical: null,
    robots: NOINDEX_ROBOTS,
    ogType: "website",
    ogTitle: "Sign In | FirstImpression",
    ogDescription: "Sign in to access your FirstImpression resumes and profile.",
    ogImageAlt: "FirstImpression Sign In",
  },

  "/sign-up": {
    path: "/sign-up",
    title: "Create Free Account | FirstImpression",
    description:
      "Create a free FirstImpression account to build resumes, analyze job descriptions, and export PDFs.",
    keywords: "",
    canonical: null,
    robots: NOINDEX_ROBOTS,
    ogType: "website",
    ogTitle: "Create Free Account | FirstImpression",
    ogDescription: "Create your FirstImpression account.",
    ogImageAlt: "FirstImpression Sign Up",
  },

  "/auth": {
    path: "/auth",
    title: "Account Access | FirstImpression",
    description: "Access your FirstImpression account.",
    keywords: "",
    canonical: null,
    robots: NOINDEX_ROBOTS,
    ogType: "website",
    ogTitle: "Account Access | FirstImpression",
    ogDescription: "Access your FirstImpression account.",
    ogImageAlt: "FirstImpression Account Access",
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
    ogImageAlt: "FirstImpression Password Reset",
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
    ogImageAlt: "FirstImpression Verification",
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
    ogImageAlt: "FirstImpression Change Password",
  },

  "/dashboard": {
    path: "/dashboard",
    title: "Dashboard | FirstImpression",
    description: "Manage your saved resumes and templates in FirstImpression.",
    keywords: "",
    canonical: null,
    robots: NOINDEX_ROBOTS,
    ogType: "website",
    ogTitle: "Dashboard | FirstImpression",
    ogDescription: "Manage your resumes in FirstImpression.",
    ogImageAlt: "FirstImpression Dashboard",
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
    ogImageAlt: "FirstImpression Profile",
  },

  "/account": {
    path: "/account",
    title: "Account Settings | FirstImpression",
    description: "Manage your FirstImpression account settings and security.",
    keywords: "",
    canonical: null,
    robots: NOINDEX_ROBOTS,
    ogType: "website",
    ogTitle: "Account Settings | FirstImpression",
    ogDescription: "Manage your FirstImpression account settings.",
    ogImageAlt: "FirstImpression Account Settings",
  },

  404: {
    path: "/404",
    title: "Page Not Found | FirstImpression",
    description:
      "The page you requested could not be found on FirstImpression. Return to the homepage to build your resume.",
    keywords: "",
    canonical: null,
    robots: NOINDEX_ROBOTS,
    ogType: "website",
    ogTitle: "Page Not Found | FirstImpression",
    ogDescription: "Return to FirstImpression AI Resume Builder.",
    ogImageAlt: "FirstImpression – Page Not Found",
  },
};

// Routes emitted as static HTML files in dist/ during build for clean initial HTML delivery
export const STATIC_PRERENDER_ROUTES = [
  "/",
  "/templates",
  "/features",
  "/resume",
  "/pricing",
  "/about-us",
  "/sign-in",
  "/sign-up",
  "/auth",
];

export function normalizeRouteKey(routeKey) {
  if (!routeKey) return "/";
  const clean =
    String(routeKey).split("?")[0].split("#")[0].replace(/\/+$/, "") || "/";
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
    lines.push(
      `<meta name="keywords" content="${escapeHtml(seo.keywords)}" data-seo="true" />`
    );
  }

  lines.push(
    `<meta name="robots" content="${escapeHtml(seo.robots || INDEX_ROBOTS)}" data-seo="true" />`
  );

  if (seo.canonical) {
    lines.push(
      `<link rel="canonical" href="${escapeHtml(seo.canonical)}" data-seo="true" />`
    );
  }

  lines.push(
    `<meta property="og:type" content="${escapeHtml(seo.ogType || "website")}" data-seo="true" />`
  );
  if (seo.ogUrl) {
    lines.push(
      `<meta property="og:url" content="${escapeHtml(seo.ogUrl)}" data-seo="true" />`
    );
  }
  lines.push(
    `<meta property="og:title" content="${escapeHtml(seo.ogTitle || seo.title)}" data-seo="true" />`
  );
  lines.push(
    `<meta property="og:description" content="${escapeHtml(
      seo.ogDescription || seo.description
    )}" data-seo="true" />`
  );
  lines.push(
    `<meta property="og:image:alt" content="${escapeHtml(
      seo.ogImageAlt || DEFAULT_IMAGE_ALT
    )}" data-seo="true" />`
  );

  if (seo.ogUrl) {
    lines.push(
      `<meta name="twitter:url" content="${escapeHtml(seo.ogUrl)}" data-seo="true" />`
    );
  }
  lines.push(
    `<meta name="twitter:title" content="${escapeHtml(
      seo.twitterTitle || seo.ogTitle || seo.title
    )}" data-seo="true" />`
  );
  lines.push(
    `<meta name="twitter:description" content="${escapeHtml(
      seo.twitterDescription || seo.ogDescription || seo.description
    )}" data-seo="true" />`
  );
  lines.push(
    `<meta name="twitter:image:alt" content="${escapeHtml(
      seo.ogImageAlt || DEFAULT_IMAGE_ALT
    )}" data-seo="true" />`
  );

  if (seo.structuredData) {
    lines.push(
      `<script type="application/ld+json" data-seo="true">${serializeJsonLd(
        seo.structuredData
      )}</script>`
    );
  }

  return lines.join("\n    ");
}

const HEAD_BLOCK_REGEX =
  /<!--\s*SEO_HEAD_START\s*-->[\s\S]*?<!--\s*SEO_HEAD_END\s*-->/;
const NOSCRIPT_BLOCK_REGEX =
  /<!--\s*SEO_NOSCRIPT_START\s*-->[\s\S]*?<!--\s*SEO_NOSCRIPT_END\s*-->/;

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
