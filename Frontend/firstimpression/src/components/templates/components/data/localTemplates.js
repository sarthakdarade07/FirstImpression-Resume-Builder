/**
 * Local fallback templates providing immediate offline rendering and instant previews.
 * Stored as pure HTML code with Handlebars-style data tokens + scoped CSS.
 */

export const modernSidebarTemplate = {
  id: "tpl-modern-sidebar",
  slug: "modern-sidebar",
  name: "Modern Sidebar",
  description: "A contemporary two-column layout featuring an elegant top header band, dark sidebar, and structured main timeline.",
  thumbnailUrl: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=400&h=560&fit=crop",
  category: "Modern",
  layoutType: "two_column",
  isActive: true,
  isPremium: false,
  htmlCode: `
<div class="resume-page template-modern-sidebar">
  <header class="modern-top-banner">
    <table class="banner-table" cellpadding="0" cellspacing="0">
      <tbody>
        <tr>
          {{#if personal.photoUrl}}
            <td class="banner-avatar-cell">
              <img src="{{personal.photoUrl}}" alt="{{personal.name}}" class="avatar-img" />
            </td>
          {{/if}}
          <td class="banner-info-cell">
            <h1 class="candidate-name">{{personal.name}}</h1>
            {{#if personal.contactItems.length}}
              <div class="candidate-contact">
                {{#each personal.contactItems}}<span class="contact-item">{{#if label}}{{label}}{{/if}}{{#if href}}<a href="{{href}}">{{text}}</a>{{else}}{{text}}{{/if}}</span>{{#unless @last}} | {{/unless}}{{/each}}
              </div>
            {{/if}}
            {{#if personal.linkItems.length}}
              <div class="candidate-links">
                {{#each personal.linkItems}}<a href="{{href}}" target="_blank" rel="noopener noreferrer" class="contact-link">{{label}}</a>{{#unless @last}} | {{/unless}}{{/each}}
              </div>
            {{/if}}
          </td>
        </tr>
      </tbody>
    </table>
  </header>

  <table class="modern-columns-layout" cellpadding="0" cellspacing="0">
    <colgroup>
      <col class="col-sidebar" style="width: 30%;" />
      <col class="col-main" style="width: 70%;" />
    </colgroup>
    <tbody>
      <tr>
        <td class="modern-sidebar">
          {{#if skills.length}}
            <div class="sidebar-skills-block">
              <h2 class="block-section-title">Technical Skills</h2>
              <div class="skills-grouped">
                {{#each skills}}
                  <div class="skill-group">
                    {{#if category}}<div class="skill-group-name">{{category}}</div>{{/if}}
                    <div class="skills-inline">
                      {{#each items}}{{this}}{{#unless @last}}, {{/unless}}{{/each}}
                    </div>
                  </div>
                {{/each}}
              </div>
            </div>
          {{/if}}

          {{#if languages.length}}
            <div class="sidebar-languages-block">
              <h2 class="block-section-title">Languages</h2>
              <div class="languages-list">
                {{#each languages}}
                  <div class="language-item">{{name}}{{#if level}} ({{level}}){{/if}}</div>
                {{/each}}
              </div>
            </div>
          {{/if}}

          {{#if certifications.length}}
            <div class="sidebar-certs-block">
              <h2 class="block-section-title">Certifications</h2>
              {{#each certifications}}
                <div class="sidebar-cert-item">
                  <div class="sidebar-cert-title">
                    {{#if url}}<a href="{{urlHref}}" target="_blank" rel="noopener noreferrer">{{name}}</a>{{else}}{{name}}{{/if}}
                  </div>
                  {{#if issuer}}<div class="sidebar-cert-sub">{{issuer}}{{#if date}} ({{date}}){{/if}}</div>{{else}}{{#if date}}<div class="sidebar-cert-sub">{{date}}</div>{{/if}}{{/if}}
                </div>
              {{/each}}
            </div>
          {{/if}}
        </td>

        <td class="modern-main-content">
          {{#if hasSummarySection}}
            <section class="main-summary-block">
              <h2 class="block-section-title">Summary</h2>
              {{#if personal.title}}<div class="summary-role"><strong>{{personal.title}}</strong></div>{{/if}}
              {{#if summary}}<p class="summary-text">{{summary}}</p>{{/if}}
            </section>
          {{/if}}

          {{#if experience.length}}
            <section class="main-experience-block">
              <h2 class="block-section-title">Professional Experience</h2>
              {{#each experience}}
                <div class="timeline-item">
                  <div class="timeline-header">
                    <div class="timeline-left">
                      <span class="timeline-title">{{role}}</span>
                      {{#if company}}<span class="timeline-subtitle"> | {{company}}</span>{{/if}}
                      {{#if location}}<span class="timeline-location"> | {{location}}</span>{{/if}}
                    </div>
                    <div class="timeline-right">
                      {{#if dateRange}}<span class="timeline-date">{{dateRange}}</span>{{/if}}
                    </div>
                  </div>
                  {{#if description}}
                    <p class="timeline-description">{{description}}</p>
                  {{/if}}
                  {{#if highlights.length}}
                    <ul class="timeline-highlights">
                      {{#each highlights}}
                        <li>{{this}}</li>
                      {{/each}}
                    </ul>
                  {{/if}}
                </div>
              {{/each}}
            </section>
          {{/if}}

          {{#if projects.length}}
            <section class="main-projects-block">
              <h2 class="block-section-title">Projects</h2>
              {{#each projects}}
                <div class="timeline-item">
                  <div class="timeline-header">
                    <div class="timeline-left">
                      <span class="timeline-title">
                        {{#if link}}
                          <a href="{{linkHref}}" target="_blank" rel="noopener noreferrer" class="project-link">{{name}}</a>
                        {{else}}
                          {{name}}
                        {{/if}}
                      </span>
                      {{#if technologies.length}}
                        <span class="timeline-subtitle"> | {{#each technologies}}{{this}}{{#unless @last}}, {{/unless}}{{/each}}</span>
                      {{/if}}
                    </div>
                    <div class="timeline-right">
                      {{#if dateRange}}<span class="timeline-date">{{dateRange}}</span>{{/if}}
                    </div>
                  </div>
                  {{#if description}}
                    <p class="timeline-description">{{description}}</p>
                  {{/if}}
                  {{#if highlights.length}}
                    <ul class="timeline-highlights">
                      {{#each highlights}}
                        <li>{{this}}</li>
                      {{/each}}
                    </ul>
                  {{/if}}
                </div>
              {{/each}}
            </section>
          {{/if}}

          {{#if education.length}}
            <section class="main-education-block">
              <h2 class="block-section-title">Education</h2>
              {{#each education}}
                <div class="timeline-item">
                  <div class="timeline-header">
                    <div class="timeline-left">
                      <span class="timeline-title">{{institution}}{{#if location}}, {{location}}{{/if}}</span>
                    </div>
                    <div class="timeline-right">
                      {{#if dateRange}}<span class="timeline-date">{{dateRange}}</span>{{/if}}
                    </div>
                  </div>
                  <div class="timeline-subtitle">
                    {{degree}}{{#if fieldOfStudy}} in {{fieldOfStudy}}{{/if}}{{#if scoreDisplay}} | {{scoreDisplay}}{{else}}{{#if gpa}} | {{gpa}}{{/if}}{{/if}}
                  </div>
                  {{#if highlights.length}}
                    <ul class="timeline-highlights">
                      {{#each highlights}}<li>{{this}}</li>{{/each}}
                    </ul>
                  {{/if}}
                </div>
              {{/each}}
            </section>
          {{/if}}
        </td>
      </tr>
    </tbody>
  </table>
</div>
`,
  cssText: `
@page {
  size: A4 portrait;
  margin: 0;
}

.template-modern-sidebar.resume-page,
.template-modern-sidebar .resume-page {
  background-color: #ffffff;
  color: #1e293b;
  font-family: 'Calibri', 'Segoe UI', Arial, Helvetica, sans-serif;
  font-size: 9pt;
  line-height: 1.34;
  width: 210mm;
  min-height: 297mm;
  margin: 0 auto;
  padding: 0;
  box-sizing: border-box;
}

.template-modern-sidebar * {
  box-sizing: border-box;
}

.template-modern-sidebar .modern-top-banner {
  background-color: #0f172a;
  color: #ffffff;
  padding: 8.5mm 11mm 6.5mm 11mm;
  border-bottom: 2pt solid #38bdf8;
}

.template-modern-sidebar .banner-table {
  width: 100%;
  border-collapse: collapse;
}

.template-modern-sidebar .banner-avatar-cell {
  width: 58pt;
  vertical-align: middle;
  padding-right: 10pt;
}

.template-modern-sidebar .avatar-img {
  width: 50pt;
  height: 50pt;
  border-radius: 25pt;
  border: 1.8pt solid #38bdf8;
  object-fit: cover;
  display: block;
}

.template-modern-sidebar .banner-info-cell {
  vertical-align: middle;
}

.template-modern-sidebar .modern-top-banner .candidate-name {
  font-size: 19pt;
  line-height: 1.12;
  color: #ffffff;
  font-weight: 700;
  margin: 0 0 2.5pt 0;
}

.template-modern-sidebar .modern-top-banner .candidate-contact {
  font-size: 8.5pt;
  line-height: 1.32;
  color: #e2e8f0;
}

.template-modern-sidebar .modern-top-banner .candidate-contact a {
  color: #f8fafc;
  text-decoration: none;
}

.template-modern-sidebar .modern-top-banner .candidate-links {
  margin-top: 2pt;
  font-size: 8.4pt;
  color: #38bdf8;
}

.template-modern-sidebar .modern-top-banner .contact-link {
  color: #38bdf8;
  text-decoration: underline;
}

.template-modern-sidebar .modern-columns-layout {
  width: 100%;
  min-height: 263mm;
  table-layout: fixed;
  border-collapse: collapse;
}

.template-modern-sidebar .col-sidebar {
  width: 30%;
}

.template-modern-sidebar .col-main {
  width: 70%;
}

.template-modern-sidebar .modern-sidebar {
  width: 30%;
  vertical-align: top;
  background-color: #1e293b;
  color: #f8fafc;
  padding: 8mm 7mm 8mm 9mm;
}

.template-modern-sidebar .modern-sidebar .block-section-title {
  color: #38bdf8;
  font-size: 9.2pt;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  border-bottom: 0.8pt solid #475569;
  padding-bottom: 2.5pt;
  margin-top: 10pt;
  margin-bottom: 5.5pt;
}

.template-modern-sidebar .sidebar-skills-block .block-section-title {
  margin-top: 0;
}

.template-modern-sidebar .skill-group {
  margin-bottom: 6pt;
}

.template-modern-sidebar .skill-group-name {
  font-size: 8.2pt;
  font-weight: 700;
  color: #cbd5e1;
  text-transform: uppercase;
  margin-bottom: 1.5pt;
}

.template-modern-sidebar .skills-inline {
  font-size: 8.2pt;
  line-height: 1.35;
  color: #f8fafc;
}

.template-modern-sidebar .languages-list {
  font-size: 8.2pt;
  color: #e2e8f0;
}

.template-modern-sidebar .language-item {
  margin-bottom: 3pt;
}

.template-modern-sidebar .sidebar-cert-item {
  margin-bottom: 5.5pt;
  font-size: 8.2pt;
}

.template-modern-sidebar .sidebar-cert-title {
  color: #ffffff;
  font-weight: 600;
}

.template-modern-sidebar .sidebar-cert-title a {
  color: #38bdf8;
  text-decoration: underline;
}

.template-modern-sidebar .sidebar-cert-sub {
  color: #cbd5e1;
  font-size: 7.9pt;
}

.template-modern-sidebar .modern-main-content {
  width: 70%;
  vertical-align: top;
  padding: 8mm 10.5mm 8mm 9mm;
}

.template-modern-sidebar .modern-main-content .block-section-title {
  color: #0f172a;
  font-size: 9.8pt;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  border-bottom: 1pt solid #cbd5e1;
  padding-bottom: 2pt;
  margin-top: 8.5pt;
  margin-bottom: 5pt;
}

.template-modern-sidebar .main-summary-block .block-section-title {
  margin-top: 0;
}

.template-modern-sidebar .summary-role {
  margin: 0 0 2pt 0;
  color: #0284c7;
  font-size: 9.4pt;
}

.template-modern-sidebar .summary-text {
  font-size: 8.9pt;
  line-height: 1.36;
  color: #334155;
  margin: 0;
}

.template-modern-sidebar .timeline-item {
  margin-bottom: 5.5pt;
  page-break-inside: avoid;
  break-inside: avoid;
}

.template-modern-sidebar .timeline-item:last-child {
  margin-bottom: 0;
}

.template-modern-sidebar .timeline-header {
  display: table;
  width: 100%;
  table-layout: auto;
}

.template-modern-sidebar .timeline-left {
  display: table-cell;
  text-align: left;
  vertical-align: baseline;
  padding-right: 8pt;
}

.template-modern-sidebar .timeline-right {
  display: table-cell;
  text-align: right;
  vertical-align: baseline;
  white-space: nowrap;
}

.template-modern-sidebar .timeline-title {
  color: #0f172a;
  font-size: 9.4pt;
  font-weight: 700;
}

.template-modern-sidebar .timeline-title a,
.template-modern-sidebar .project-link {
  color: #0284c7;
  text-decoration: underline;
}

.template-modern-sidebar .timeline-subtitle {
  color: #0284c7;
  font-size: 8.9pt;
  font-weight: 500;
}

.template-modern-sidebar .timeline-date,
.template-modern-sidebar .timeline-location {
  color: #475569;
  font-size: 8.4pt;
  font-weight: 600;
}

.template-modern-sidebar .timeline-description {
  font-size: 8.8pt;
  color: #475569;
  margin: 2pt 0 0 0;
  line-height: 1.34;
}

.template-modern-sidebar .timeline-highlights {
  margin: 2.5pt 0 0 0;
  padding-left: 14pt;
  list-style-type: disc;
}

.template-modern-sidebar .timeline-highlights li {
  font-size: 8.7pt;
  color: #334155;
  margin-bottom: 1.5pt;
  line-height: 1.32;
}

@media print {
  .template-modern-sidebar.resume-page {
    width: 100% !important;
    min-height: auto !important;
    margin: 0 !important;
    padding: 0 !important;
  }

  .template-modern-sidebar .modern-columns-layout {
    min-height: 263mm;
  }
}
`
};

export const classicSingleColumnTemplate = {
  id: "tpl-classic-single-column",
  slug: "classic-single-column",
  name: "Classic Single-Column",
  description: "Traditional, ATS-optimized single-column resume design favored by universities, finance, and enterprise recruiters.",
  thumbnailUrl: "https://images.unsplash.com/photo-1517842645767-c639042777db?w=400&h=560&fit=crop",
  category: "Classic",
  layoutType: "single_column",
  isActive: true,
  isPremium: false,
  htmlCode: `
<div class="resume-page template-classic-single-column">
  <div class="classic-body">
    <header class="classic-header-block">
      <h1 class="candidate-name">{{personal.name}}</h1>
      {{#if personal.contactItems.length}}
        <div class="candidate-contact">
          {{#each personal.contactItems}}<span class="contact-item">{{#if label}}{{label}}{{/if}}{{#if href}}<a href="{{href}}">{{text}}</a>{{else}}{{text}}{{/if}}</span>{{#unless @last}} | {{/unless}}{{/each}}
        </div>
      {{/if}}
      {{#if personal.linkItems.length}}
        <div class="candidate-links">
          {{#each personal.linkItems}}<a href="{{href}}" target="_blank" rel="noopener noreferrer" class="contact-link">{{label}}</a>{{#unless @last}} | {{/unless}}{{/each}}
        </div>
      {{/if}}
    </header>

    <hr class="classic-divider-heavy" />

    {{#if hasSummarySection}}
      <section class="classic-summary-block">
        <h2 class="block-section-title">Summary</h2>
        {{#if personal.title}}<div class="summary-role"><strong>{{personal.title}}</strong></div>{{/if}}
        {{#if summary}}<p class="summary-text">{{summary}}</p>{{/if}}
      </section>
      <hr class="resume-divider" />
    {{/if}}

    {{#if experience.length}}
      <section class="classic-experience-block">
        <h2 class="block-section-title">Professional Experience</h2>
        {{#each experience}}
          <div class="timeline-item">
            <div class="timeline-header">
              <div class="timeline-left">
                <span class="timeline-title">{{role}}</span>
                {{#if company}}<span class="timeline-subtitle"> | {{company}}</span>{{/if}}
                {{#if location}}<span class="timeline-subtitle"> | {{location}}</span>{{/if}}
              </div>
              <div class="timeline-right">
                {{#if dateRange}}<span class="timeline-meta">{{dateRange}}</span>{{/if}}
              </div>
            </div>
            {{#if description}}<p class="timeline-description">{{description}}</p>{{/if}}
            {{#if highlights.length}}
              <ul class="timeline-highlights">
                {{#each highlights}}
                  <li>{{this}}</li>
                {{/each}}
              </ul>
            {{/if}}
          </div>
        {{/each}}
      </section>
      <hr class="resume-divider" />
    {{/if}}

    {{#if education.length}}
      <section class="classic-education-block">
        <h2 class="block-section-title">Education</h2>
        {{#each education}}
          <div class="timeline-item">
            <div class="timeline-header">
              <div class="timeline-left">
                <span class="timeline-title">{{institution}}{{#if location}}, {{location}}{{/if}}</span>
              </div>
              <div class="timeline-right">
                {{#if dateRange}}<span class="timeline-meta">{{dateRange}}</span>{{/if}}
              </div>
            </div>
            <div class="education-sub">
              <em>{{degree}}{{#if fieldOfStudy}} in {{fieldOfStudy}}{{/if}}</em>{{#if scoreDisplay}} | {{scoreDisplay}}{{else}}{{#if gpa}} | {{gpa}}{{/if}}{{/if}}
            </div>
            {{#if highlights.length}}
              <ul class="timeline-highlights">
                {{#each highlights}}<li>{{this}}</li>{{/each}}
              </ul>
            {{/if}}
          </div>
        {{/each}}
      </section>
      <hr class="resume-divider" />
    {{/if}}

    {{#if skills.length}}
      <section class="classic-skills-block">
        <h2 class="block-section-title">Technical Skills</h2>
        <div class="skills-grouped">
          {{#each skills}}
            <div class="skill-group">
              {{#if category}}<strong>{{category}}: </strong>{{/if}}
              {{#each items}}{{this}}{{#unless @last}}, {{/unless}}{{/each}}
            </div>
          {{/each}}
        </div>
      </section>
      <hr class="resume-divider" />
    {{/if}}

    {{#if projects.length}}
      <section class="classic-projects-block">
        <h2 class="block-section-title">Projects</h2>
        {{#each projects}}
          <div class="timeline-item">
            <div class="timeline-header">
              <div class="timeline-left">
                <span class="timeline-title">
                  {{#if link}}
                    <a href="{{linkHref}}" target="_blank" rel="noopener noreferrer" class="project-link">{{name}}</a>
                  {{else}}
                    {{name}}
                  {{/if}}
                </span>
                {{#if technologies.length}}
                  <span class="timeline-subtitle"> | {{#each technologies}}{{this}}{{#unless @last}}, {{/unless}}{{/each}}</span>
                {{/if}}
              </div>
              <div class="timeline-right">
                {{#if dateRange}}<span class="timeline-meta">{{dateRange}}</span>{{/if}}
              </div>
            </div>
            {{#if description}}<p class="timeline-description">{{description}}</p>{{/if}}
            {{#if highlights.length}}
              <ul class="timeline-highlights">
                {{#each highlights}}<li>{{this}}</li>{{/each}}
              </ul>
            {{/if}}
          </div>
        {{/each}}
      </section>
    {{/if}}

    {{#if certifications.length}}
      <hr class="resume-divider" />
      <section class="classic-certifications-block">
        <h2 class="block-section-title">Certifications</h2>
        {{#each certifications}}
          <div class="timeline-item">
            <div class="timeline-header">
              <div class="timeline-left">
                <span class="timeline-title">
                  {{#if url}}<a href="{{urlHref}}" target="_blank" rel="noopener noreferrer" class="cert-link">{{name}}</a>{{else}}{{name}}{{/if}}
                </span>
                {{#if issuer}}<span class="timeline-subtitle"> | {{issuer}}</span>{{/if}}
              </div>
              <div class="timeline-right">
                {{#if date}}<span class="timeline-meta">{{date}}</span>{{/if}}
              </div>
            </div>
          </div>
        {{/each}}
      </section>
    {{/if}}

    {{#if languages.length}}
      <hr class="resume-divider" />
      <section class="classic-languages-block">
        <h2 class="block-section-title">Languages</h2>
        <div class="skill-group">
          {{#each languages}}{{name}}{{#if level}} ({{level}}){{/if}}{{#unless @last}} | {{/unless}}{{/each}}
        </div>
      </section>
    {{/if}}
  </div>
</div>
`,
  cssText: `
.template-classic-single-column.resume-page,
.template-classic-single-column .resume-page {
  background-color: #ffffff;
  color: #111827;
  font-family: 'Georgia', 'Cambria', 'Times New Roman', serif;
  font-size: 9pt;
  line-height: 1.34;
  width: 210mm;
  min-height: 297mm;
  padding: 10mm 14mm;
  box-sizing: border-box;
  margin: 0 auto;
}

.template-classic-single-column * {
  box-sizing: border-box;
}

.template-classic-single-column .classic-body {
  width: 100%;
}

.template-classic-single-column .classic-header-block {
  text-align: center;
  margin-bottom: 6pt;
}

.template-classic-single-column .candidate-name {
  font-size: 19.5pt;
  line-height: 1.12;
  font-weight: 700;
  color: #111827;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  margin: 0 0 2.5pt 0;
}

.template-classic-single-column .candidate-contact {
  text-align: center;
  font-size: 8.5pt;
  line-height: 1.32;
  color: #374151;
  font-family: 'Calibri', Arial, Helvetica, sans-serif;
}

.template-classic-single-column .candidate-links {
  text-align: center;
  margin-top: 1.5pt;
  font-size: 8.4pt;
  color: #111827;
  font-family: 'Calibri', Arial, Helvetica, sans-serif;
}

.template-classic-single-column .contact-item a,
.template-classic-single-column .contact-link {
  color: #111827;
  text-decoration: none;
}

.template-classic-single-column .contact-link {
  text-decoration: underline;
}

.template-classic-single-column .classic-divider-heavy {
  border: none;
  border-top: 1.5pt solid #111827;
  margin: 5.5pt 0 7.5pt 0;
}

.template-classic-single-column .resume-divider {
  border: none;
  border-top: 0.6pt solid #d1d5db;
  margin: 6pt 0 7pt 0;
}

.template-classic-single-column .block-section-title {
  font-size: 9.8pt;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.09em;
  color: #111827;
  border-bottom: 0.8pt solid #111827;
  padding-bottom: 2pt;
  margin-bottom: 4.5pt;
  margin-top: 0;
}

.template-classic-single-column .summary-role {
  font-size: 9.4pt;
  color: #111827;
  margin-bottom: 2pt;
}

.template-classic-single-column .summary-text {
  font-size: 9pt;
  line-height: 1.36;
  color: #374151;
  margin: 0;
}

.template-classic-single-column .timeline-item {
  margin-bottom: 5pt;
  page-break-inside: avoid;
  break-inside: avoid;
}

.template-classic-single-column .timeline-item:last-child {
  margin-bottom: 0;
}

.template-classic-single-column .timeline-header {
  display: table;
  width: 100%;
  table-layout: auto;
}

.template-classic-single-column .timeline-left {
  display: table-cell;
  text-align: left;
  vertical-align: baseline;
  padding-right: 8pt;
}

.template-classic-single-column .timeline-right {
  display: table-cell;
  text-align: right;
  vertical-align: baseline;
  white-space: nowrap;
}

.template-classic-single-column .timeline-title {
  font-size: 9.6pt;
  font-weight: 700;
  color: #111827;
}

.template-classic-single-column .timeline-title a,
.template-classic-single-column .project-link,
.template-classic-single-column .cert-link {
  color: #1d4ed8;
  text-decoration: underline;
}

.template-classic-single-column .timeline-subtitle {
  font-size: 9.1pt;
  font-style: italic;
  color: #374151;
}

.template-classic-single-column .timeline-meta {
  font-family: 'Calibri', Arial, Helvetica, sans-serif;
  font-size: 8.6pt;
  font-weight: 600;
  color: #374151;
}

.template-classic-single-column .education-sub {
  font-size: 8.9pt;
  color: #1f2937;
  margin-top: 1pt;
}

.template-classic-single-column .timeline-description {
  font-size: 9pt;
  color: #374151;
  margin: 2pt 0 0 0;
}

.template-classic-single-column .timeline-highlights {
  margin: 2.5pt 0 0 0;
  padding-left: 14pt;
  list-style-type: disc;
}

.template-classic-single-column .timeline-highlights li {
  font-size: 8.9pt;
  color: #374151;
  margin-bottom: 1.5pt;
  line-height: 1.34;
}

.template-classic-single-column .skill-group {
  font-size: 9pt;
  color: #374151;
  margin-bottom: 2.5pt;
}

@media print {
  @page {
    size: A4 portrait;
    margin: 10mm 14mm;
  }

  .template-classic-single-column.resume-page {
    width: 100% !important;
    min-height: auto !important;
    margin: 0 !important;
    padding: 0 !important;
  }
}
`
};

export const fallbackTemplates = [
  modernSidebarTemplate,
  classicSingleColumnTemplate
];

export default fallbackTemplates;
