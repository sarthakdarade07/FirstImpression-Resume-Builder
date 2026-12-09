export const SITE_URL = "https://www.firstimpression.live";
export const BRAND_NAME = "FirstImpression";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-home.png`;
export const OG_IMAGE_WIDTH = "1200";
export const OG_IMAGE_HEIGHT = "630";
export const OG_IMAGE_TYPE = "image/png";
export const LOGO_URL = `${SITE_URL}/icon-512x512.png`;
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
    url: LOGO_URL,
    width: 512,
    height: 512,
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

function wrapStaticShell(innerHtml) {
  return `
      <main style="max-width:960px;margin:0 auto;padding:64px 24px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#111827;line-height:1.6;">
        ${innerHtml}
      </main>`;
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
    title: "Free AI Resume Builder & ATS Resume Maker | FirstImpression",
    description:
      "Build ATS-friendly resumes with AI, analyze job descriptions, find skill gaps, and export clean PDFs. Start creating your free resume on FirstImpression.",
    canonical: `${SITE_URL}/`,
    robots: INDEX_ROBOTS,
    ogType: "website",
    ogTitle: "Free AI Resume Builder & ATS Resume Maker | FirstImpression",
    ogImage: `${SITE_URL}/og-home.png`,
    ogImageAlt: "FirstImpression Free AI Resume Builder",
    preloadImage: "/hero-poster.webp",
    rootHtml: wrapStaticShell(`
        <h1 style="font-size:2.25rem;font-weight:800;margin-bottom:16px;">Build an ATS-Friendly Resume with AI</h1>
        <p style="font-size:1.125rem;color:#4B5563;margin-bottom:24px;">
          Create tailored resumes, analyze job descriptions, identify skill gaps, maintain separate resume versions for different roles, and export clean PDFs with ${BRAND_NAME}.
        </p>
        <section style="margin-bottom:24px;">
          <h2 style="font-size:1.25rem;font-weight:700;margin-bottom:8px;">Core AI Resume Builder Tools</h2>
          <ul>
            <li>AI job description keyword extraction and skill-gap analysis</li>
            <li>Structured single-column and two-column ATS-friendly resume templates</li>
            <li>Master career profile synced across role-specific saved resumes</li>
            <li>Selectable-text A4 PDF export on the Free Basic Plan</li>
          </ul>
        </section>
        <nav aria-label="Primary navigation">
          <ul>
            <li><a href="${SITE_URL}/">AI Resume Builder Home</a></li>
            <li><a href="${SITE_URL}/templates">Explore ATS-Friendly Resume Templates</a></li>
            <li><a href="${SITE_URL}/features">AI Resume Optimization Features</a></li>
            <li><a href="${SITE_URL}/resume">Create Your Professional Resume Online</a></li>
            <li><a href="${SITE_URL}/pricing">Pricing and Free Plan Limits</a></li>
            <li><a href="${SITE_URL}/about-us">About ${BRAND_NAME}</a></li>
          </ul>
        </nav>`),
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
            "Build ATS-friendly resumes with AI, analyze job descriptions, find skill gaps, and export clean PDFs. Start creating your free resume on FirstImpression.",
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
          applicationSubCategory:
            "AI Resume Builder & Job Description Optimization Tool",
          operatingSystem: "Web Browser",
          isAccessibleForFree: true,
          inLanguage: "en-US",
          description:
            "Build ATS-friendly resumes with AI, analyze job descriptions, find skill gaps, and export clean PDFs. Start creating your free resume on FirstImpression.",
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
          name: "Free AI Resume Builder & ATS Resume Maker | FirstImpression",
          description:
            "Build ATS-friendly resumes with AI, analyze job descriptions, find skill gaps, and export clean PDFs. Start creating your free resume on FirstImpression.",
          isPartOf: { "@id": WEBSITE_ID },
          about: { "@id": WEBAPP_ID },
          primaryImageOfPage: `${SITE_URL}/og-home.png`,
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
    title: "Free ATS-Friendly Resume Templates | FirstImpression",
    description:
      "Explore ATS-friendly single-column and two-column resume templates built for readability. Choose your layout and customize your resume online today.",
    canonical: `${SITE_URL}/templates`,
    robots: INDEX_ROBOTS,
    ogType: "website",
    ogTitle: "Free ATS-Friendly Resume Templates | FirstImpression",
    ogImage: `${SITE_URL}/og-templates.png`,
    ogImageAlt: "FirstImpression ATS-Friendly Resume Templates",
    rootHtml: wrapStaticShell(`
        <h1 style="font-size:2.25rem;font-weight:800;margin-bottom:16px;">Professional Resume Templates for Every Career</h1>
        <p style="font-size:1.125rem;color:#4B5563;margin-bottom:24px;">
          Explore Classic Single-Column and Modern Sidebar (two-column) resume layouts on ${BRAND_NAME}. Customize every section online, tailor for target roles, and export selectable-text A4 PDFs.
        </p>
        <section style="margin-bottom:24px;">
          <h2 style="font-size:1.25rem;font-weight:700;margin-bottom:8px;">Structured Formats for Clean Parsing</h2>
          <ul>
            <li>Classic Single-Column Format for linear chronological resumes</li>
            <li>Modern Sidebar (Two-Column) Format highlighting skills, certifications, and projects</li>
            <li>Live layout switching inside the Studio without retyping details</li>
          </ul>
        </section>
        <nav aria-label="Primary navigation">
          <ul>
            <li><a href="${SITE_URL}/">${BRAND_NAME} AI Resume Builder</a></li>
            <li><a href="${SITE_URL}/resume">Create Your Professional Resume Online</a></li>
            <li><a href="${SITE_URL}/features">AI Resume Optimization Features</a></li>
            <li><a href="${SITE_URL}/pricing">View Plans and Usage Limits</a></li>
          </ul>
        </nav>`),
    structuredData: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "CollectionPage",
          "@id": `${SITE_URL}/templates#webpage`,
          url: `${SITE_URL}/templates`,
          name: "Free ATS-Friendly Resume Templates | FirstImpression",
          description:
            "Explore ATS-friendly single-column and two-column resume templates built for readability. Choose your layout and customize your resume online today.",
          isPartOf: { "@id": WEBSITE_ID },
          about: { "@id": WEBAPP_ID },
          primaryImageOfPage: `${SITE_URL}/og-templates.png`,
          breadcrumb: { "@id": `${SITE_URL}/templates#breadcrumb` },
          inLanguage: "en-US",
        },
        createBreadcrumbSchema("/templates", "Resume Templates"),
      ],
    },
  },

  "/features": {
    path: "/features",
    title: "AI Resume Builder Features & Analysis | FirstImpression",
    description:
      "Analyze job descriptions, extract keywords, uncover skill gaps, and tailor separate resume versions with AI. Explore FirstImpression tools and build now.",
    canonical: `${SITE_URL}/features`,
    robots: INDEX_ROBOTS,
    ogType: "website",
    ogTitle: "AI Resume Builder Features & Analysis | FirstImpression",
    ogImage: `${SITE_URL}/og-features.png`,
    ogImageAlt: "FirstImpression AI Resume Builder Features",
    rootHtml: wrapStaticShell(`
        <h1 style="font-size:2.25rem;font-weight:800;margin-bottom:16px;">Everything You Need to Build a Better Resume</h1>
        <p style="font-size:1.125rem;color:#4B5563;margin-bottom:24px;">
          Explore ${BRAND_NAME} capabilities: AI job description analysis, keyword extraction, skill-gap matching, one-click master profile sync, separate tailored resume versions, and clean PDF export.
        </p>
        <section style="margin-bottom:24px;">
          <h2 style="font-size:1.25rem;font-weight:700;margin-bottom:8px;">Connected Resume Optimization Workflow</h2>
          <ul>
            <li>Upload PDF, DOCX, DOC, TXT, or pasted job descriptions to extract required skills</li>
            <li>Tailor specific resume sections using only your verified experience</li>
            <li>Maintain multiple job-specific resume drafts synced with your master profile</li>
          </ul>
        </section>
        <nav aria-label="Primary navigation">
          <ul>
            <li><a href="${SITE_URL}/">${BRAND_NAME} AI Resume Builder</a></li>
            <li><a href="${SITE_URL}/templates">Explore ATS-Friendly Resume Templates</a></li>
            <li><a href="${SITE_URL}/resume">Create Your Resume Online</a></li>
            <li><a href="${SITE_URL}/pricing">Pricing and AI Limits</a></li>
          </ul>
        </nav>`),
    structuredData: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": `${SITE_URL}/features#webpage`,
          url: `${SITE_URL}/features`,
          name: "AI Resume Builder Features & Analysis | FirstImpression",
          description:
            "Analyze job descriptions, extract keywords, uncover skill gaps, and tailor separate resume versions with AI. Explore FirstImpression tools and build now.",
          isPartOf: { "@id": WEBSITE_ID },
          about: { "@id": WEBAPP_ID },
          primaryImageOfPage: `${SITE_URL}/og-features.png`,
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
      "Create your resume online with live editing, AI job description tailoring, and selectable-text A4 PDF export. Start building your job-ready resume now.",
    canonical: `${SITE_URL}/resume`,
    robots: INDEX_ROBOTS,
    ogType: "website",
    ogTitle: "Create Your Resume Online with AI | FirstImpression",
    ogImage: `${SITE_URL}/og-resume.png`,
    ogImageAlt: "Create Your Resume Online with FirstImpression",
    rootHtml: wrapStaticShell(`
        <h1 style="font-size:2.25rem;font-weight:800;margin-bottom:16px;">Create Your Professional Resume Online</h1>
        <p style="font-size:1.125rem;color:#4B5563;margin-bottom:24px;">
          Use the ${BRAND_NAME} Resume Studio to organize experience, education, projects, skills, and certifications with live A4 preview, AI job description tailoring, and PDF export.
        </p>
        <section style="margin-bottom:24px;">
          <h2 style="font-size:1.25rem;font-weight:700;margin-bottom:8px;">Four Steps in the Resume Studio</h2>
          <ul>
            <li>Add personal summary and work achievements from your master profile</li>
            <li>Include education, grouped technical skills, projects, and certifications</li>
            <li>Switch templates and tailor sections with the AI Resume Assistant</li>
            <li>Download a selectable-text A4 PDF ready for applications</li>
          </ul>
        </section>
        <nav aria-label="Primary navigation">
          <ul>
            <li><a href="${SITE_URL}/">${BRAND_NAME} Home</a></li>
            <li><a href="${SITE_URL}/templates">Explore ATS-Friendly Resume Templates</a></li>
            <li><a href="${SITE_URL}/features">AI Resume Optimization Tools</a></li>
            <li><a href="${SITE_URL}/pricing">Pricing and Usage Details</a></li>
          </ul>
        </nav>`),
    structuredData: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": `${SITE_URL}/resume#webpage`,
          url: `${SITE_URL}/resume`,
          name: "Create Your Resume Online with AI | FirstImpression",
          description:
            "Create your resume online with live editing, AI job description tailoring, and selectable-text A4 PDF export. Start building your job-ready resume now.",
          isPartOf: { "@id": WEBSITE_ID },
          about: { "@id": WEBAPP_ID },
          primaryImageOfPage: `${SITE_URL}/og-resume.png`,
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
      "Create resumes, customize templates, and export PDFs for free on the Basic Plan, with clear 24-hour AI tailoring and update quotas. Review plans now.",
    canonical: `${SITE_URL}/pricing`,
    robots: INDEX_ROBOTS,
    ogType: "website",
    ogTitle: "FirstImpression Pricing | Free AI Resume Builder",
    ogImage: `${SITE_URL}/og-pricing.png`,
    ogImageAlt: "FirstImpression Pricing and Free Basic Plan",
    rootHtml: wrapStaticShell(`
        <h1 style="font-size:2.25rem;font-weight:800;margin-bottom:16px;">Simple and Transparent Resume Builder Pricing</h1>
        <p style="font-size:1.125rem;color:#4B5563;margin-bottom:24px;">
          ${BRAND_NAME} provides the Free Basic Plan with access to resume templates, live editing, separate saved resumes, clean PDF exports, up to 2 AI job description tailorings per 24 hours, and up to 5 AI resume update queries per 24 hours.
        </p>
        <section style="margin-bottom:24px;">
          <h2 style="font-size:1.25rem;font-weight:700;margin-bottom:8px;">Free Basic Plan Highlights</h2>
          <ul>
            <li>Unlimited manual editing, template switching, and PDF exports</li>
            <li>Up to 2 AI job description tailorings every 24 hours</li>
            <li>Up to 5 AI resume update queries every 24 hours</li>
          </ul>
        </section>
        <nav aria-label="Primary navigation">
          <ul>
            <li><a href="${SITE_URL}/">${BRAND_NAME} AI Resume Builder</a></li>
            <li><a href="${SITE_URL}/features">Explore AI Features</a></li>
            <li><a href="${SITE_URL}/resume">Create Your Resume Online</a></li>
            <li><a href="${SITE_URL}/templates">Browse Resume Templates</a></li>
          </ul>
        </nav>`),
    structuredData: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": `${SITE_URL}/pricing#webpage`,
          url: `${SITE_URL}/pricing`,
          name: "FirstImpression Pricing | Free AI Resume Builder",
          description:
            "Create resumes, customize templates, and export PDFs for free on the Basic Plan, with clear 24-hour AI tailoring and update quotas. Review plans now.",
          isPartOf: { "@id": WEBSITE_ID },
          about: { "@id": WEBAPP_ID },
          primaryImageOfPage: `${SITE_URL}/og-pricing.png`,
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
      "Learn how FirstImpression simplifies resume building with a master career profile, structured layouts, and AI job tailoring. Start crafting yours.",
    canonical: `${SITE_URL}/about-us`,
    robots: INDEX_ROBOTS,
    ogType: "website",
    ogTitle: "About FirstImpression | AI-Powered Resume Builder",
    ogImage: `${SITE_URL}/og-about.png`,
    ogImageAlt: "About FirstImpression AI Resume Builder",
    rootHtml: wrapStaticShell(`
        <h1 style="font-size:2.25rem;font-weight:800;margin-bottom:16px;">Making Resume Building Simpler with AI</h1>
        <p style="font-size:1.125rem;color:#4B5563;margin-bottom:24px;">
          ${BRAND_NAME} was created to replace manual document formatting and repetitive rewriting with one structured master career profile, ATS-friendly layouts, and AI-assisted job description tailoring.
        </p>
        <section style="margin-bottom:24px;">
          <h2 style="font-size:1.25rem;font-weight:700;margin-bottom:8px;">Our Approach</h2>
          <p>Keep one accurate source of career history and tailor clean, role-focused resumes without overwriting earlier versions.</p>
        </section>
        <nav aria-label="Primary navigation">
          <ul>
            <li><a href="${SITE_URL}/">${BRAND_NAME} AI Resume Builder</a></li>
            <li><a href="${SITE_URL}/features">AI Resume Builder Features</a></li>
            <li><a href="${SITE_URL}/templates">Explore Resume Templates</a></li>
            <li><a href="${SITE_URL}/pricing">Pricing Overview</a></li>
          </ul>
        </nav>`),
    structuredData: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "AboutPage",
          "@id": `${SITE_URL}/about-us#webpage`,
          url: `${SITE_URL}/about-us`,
          name: "About FirstImpression | AI-Powered Resume Builder",
          description:
            "Learn how FirstImpression simplifies resume building with a master career profile, structured layouts, and AI job tailoring. Start crafting yours.",
          isPartOf: { "@id": WEBSITE_ID },
          about: { "@id": ORGANIZATION_ID },
          primaryImageOfPage: `${SITE_URL}/og-about.png`,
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
    canonical: null,
    robots: NOINDEX_ROBOTS,
    ogType: "website",
    ogTitle: "Sign In | FirstImpression",
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: "FirstImpression Sign In",
    rootHtml: wrapStaticShell(
      `<h1>Sign In to FirstImpression</h1><p>Sign in to access your saved resumes and master profile.</p>`
    ),
  },

  "/sign-up": {
    path: "/sign-up",
    title: "Create Free Account | FirstImpression",
    description:
      "Create a free FirstImpression account to build resumes, analyze job descriptions, and export PDFs.",
    canonical: null,
    robots: NOINDEX_ROBOTS,
    ogType: "website",
    ogTitle: "Create Free Account | FirstImpression",
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: "FirstImpression Sign Up",
    rootHtml: wrapStaticShell(
      `<h1>Create Your FirstImpression Account</h1><p>Register to create and customize resumes online.</p>`
    ),
  },

  "/auth": {
    path: "/auth",
    title: "Account Access | FirstImpression",
    description: "Access your FirstImpression account.",
    canonical: null,
    robots: NOINDEX_ROBOTS,
    ogType: "website",
    ogTitle: "Account Access | FirstImpression",
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: "FirstImpression Account Access",
    rootHtml: wrapStaticShell(
      `<h1>FirstImpression Account Access</h1><p>Authenticate to manage your resumes.</p>`
    ),
  },

  "/forgot-password": {
    path: "/forgot-password",
    title: "Reset Password | FirstImpression",
    description: "Reset your FirstImpression account password.",
    canonical: null,
    robots: NOINDEX_ROBOTS,
    ogType: "website",
    ogTitle: "Reset Password | FirstImpression",
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: "FirstImpression Password Reset",
    rootHtml: wrapStaticShell(
      `<h1>Reset Password</h1><p>Recover access to your FirstImpression account.</p>`
    ),
  },

  "/otp": {
    path: "/otp",
    title: "Verify Account | FirstImpression",
    description:
      "Verify your email address with a one-time code on FirstImpression.",
    canonical: null,
    robots: NOINDEX_ROBOTS,
    ogType: "website",
    ogTitle: "Verify Account | FirstImpression",
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: "FirstImpression Verification",
    rootHtml: wrapStaticShell(
      `<h1>Verify Your Email Address</h1><p>Enter your verification code to continue.</p>`
    ),
  },

  "/change-password": {
    path: "/change-password",
    title: "Change Password | FirstImpression",
    description: "Update your FirstImpression account password.",
    canonical: null,
    robots: NOINDEX_ROBOTS,
    ogType: "website",
    ogTitle: "Change Password | FirstImpression",
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: "FirstImpression Change Password",
    rootHtml: wrapStaticShell(
      `<h1>Change Password</h1><p>Update your account credentials.</p>`
    ),
  },

  "/dashboard": {
    path: "/dashboard",
    title: "Dashboard | FirstImpression",
    description: "Manage your saved resumes and templates in FirstImpression.",
    canonical: null,
    robots: NOINDEX_ROBOTS,
    ogType: "website",
    ogTitle: "Dashboard | FirstImpression",
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: "FirstImpression Dashboard",
    rootHtml: wrapStaticShell(
      `<h1>FirstImpression Dashboard</h1><p>Private workspace for managing saved resumes.</p>`
    ),
  },

  "/profile": {
    path: "/profile",
    title: "Master Profile | FirstImpression",
    description:
      "Manage your experience, education, skills, projects, and certifications in your FirstImpression master profile.",
    canonical: null,
    robots: NOINDEX_ROBOTS,
    ogType: "website",
    ogTitle: "Master Profile | FirstImpression",
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: "FirstImpression Profile",
    rootHtml: wrapStaticShell(
      `<h1>Master Career Profile</h1><p>Private career profile workspace on FirstImpression.</p>`
    ),
  },

  "/account": {
    path: "/account",
    title: "Account Settings | FirstImpression",
    description: "Manage your FirstImpression account settings and security.",
    canonical: null,
    robots: NOINDEX_ROBOTS,
    ogType: "website",
    ogTitle: "Account Settings | FirstImpression",
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: "FirstImpression Account Settings",
    rootHtml: wrapStaticShell(
      `<h1>Account Settings</h1><p>Manage security and account preferences on FirstImpression.</p>`
    ),
  },

  404: {
    path: "/404",
    title: "Page Not Found | FirstImpression",
    description:
      "The page you requested could not be found on FirstImpression. Return to the homepage to build your resume.",
    canonical: null,
    robots: NOINDEX_ROBOTS,
    ogType: "website",
    ogTitle: "Page Not Found | FirstImpression",
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: "FirstImpression – Page Not Found",
    rootHtml: wrapStaticShell(
      `<h1>Page Not Found</h1><p>The page you requested does not exist. <a href="${SITE_URL}/">Return to FirstImpression homepage</a>.</p>`
    ),
  },
};

// All routes emitted as static HTML files in dist/ during build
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
  "/forgot-password",
  "/otp",
  "/change-password",
  "/dashboard",
  "/profile",
  "/account",
  "/404",
];

export function normalizeRouteKey(routeKey) {
  if (!routeKey) return "/";
  const clean =
    String(routeKey).split("?")[0].split("#")[0].replace(/\/+$/, "") || "/";
  if (clean === "/404") return "404";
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
  } else if (merged.canonical === null && overrides.ogUrl === undefined) {
    merged.ogUrl = "";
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

export function renderHeadSeoMarkup(seo, options = {}) {
  const description = seo.description || "";
  const ogTitle = seo.ogTitle || seo.title;
  const ogImage = seo.ogImage || DEFAULT_OG_IMAGE;
  const ogImageAlt = seo.ogImageAlt || DEFAULT_IMAGE_ALT;

  const lines = [
    `<title>${escapeHtml(seo.title)}</title>`,
    `<meta name="description" content="${escapeHtml(description)}" data-seo="true" />`,
    `<meta name="robots" content="${escapeHtml(seo.robots || INDEX_ROBOTS)}" data-seo="true" />`,
  ];

  if (options.bingVerification) {
    lines.push(
      `<meta name="msvalidate.01" content="${escapeHtml(options.bingVerification)}" data-seo="true" />`
    );
  }

  if (seo.canonical) {
    lines.push(
      `<link rel="canonical" href="${escapeHtml(seo.canonical)}" data-seo="true" />`
    );
  }

  if (seo.preloadImage) {
    lines.push(
      `<link rel="preload" as="image" href="${escapeHtml(seo.preloadImage)}" fetchpriority="high" data-seo="true" />`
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
    `<meta property="og:title" content="${escapeHtml(ogTitle)}" data-seo="true" />`
  );
  lines.push(
    `<meta property="og:description" content="${escapeHtml(description)}" data-seo="true" />`
  );
  lines.push(
    `<meta property="og:image" content="${escapeHtml(ogImage)}" data-seo="true" />`
  );
  lines.push(
    `<meta property="og:image:width" content="${OG_IMAGE_WIDTH}" data-seo="true" />`
  );
  lines.push(
    `<meta property="og:image:height" content="${OG_IMAGE_HEIGHT}" data-seo="true" />`
  );
  lines.push(
    `<meta property="og:image:type" content="${OG_IMAGE_TYPE}" data-seo="true" />`
  );
  lines.push(
    `<meta property="og:image:alt" content="${escapeHtml(ogImageAlt)}" data-seo="true" />`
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
const ROOT_BLOCK_REGEX =
  /<!--\s*SEO_ROOT_START\s*-->[\s\S]*?<!--\s*SEO_ROOT_END\s*-->/;

export function injectRouteSeoIntoHtml(baseHtml, routeKey, options = {}) {
  const seo = getSeoForRoute(routeKey);
  if (!HEAD_BLOCK_REGEX.test(baseHtml)) {
    throw new Error("Base HTML is missing SEO_HEAD_START / SEO_HEAD_END markers.");
  }

  let result = baseHtml.replace(
    HEAD_BLOCK_REGEX,
    `<!-- SEO_HEAD_START -->\n    ${renderHeadSeoMarkup(seo, options)}\n    <!-- SEO_HEAD_END -->`
  );

  if (seo.rootHtml && ROOT_BLOCK_REGEX.test(result)) {
    result = result.replace(
      ROOT_BLOCK_REGEX,
      `<!-- SEO_ROOT_START -->${seo.rootHtml}\n    <!-- SEO_ROOT_END -->`
    );
  }

  return result;
}
