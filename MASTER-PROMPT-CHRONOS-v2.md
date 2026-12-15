# MASTER PROMPT — CHRONOS
## Premium Bilingual Digital Historical Encyclopedia

Build a complete, production-ready static website called **CHRONOS**, a premium bilingual digital historical encyclopedia.

**Brand Name:** CHRONOS  
**Tagline:** Explore the Past. Understand the Present.

**Website URLs:**
- English: https://chronos.vercel.app/en/
- Indonesian: https://chronos.vercel.app/id/

**Project Type:** Digital Historical Encyclopedia  
**Visual Direction:** Dark Museum — Antique Gold — Cinematic  
**Architecture:** Static Website (SSG)  
**Primary Language:** English  
**Secondary Language:** Indonesian

---

# IMPORTANT: EXECUTE THE ENTIRE PROJECT IN ONE SESSION

I want you to build the entire CHRONOS website in one continuous implementation session.

DO NOT divide the project into separate phases requiring my approval.

DO NOT stop after creating the logo, homepage, or initial prototype.

DO NOT ask me to approve individual components or development stages.

DO NOT deliver only a visual mockup.

DO NOT leave incomplete pages, placeholder sections, or nonfunctional buttons.

Immediately implement the entire project, including every page, component, content collection, language system, interactive feature, and responsive layout described below.

If the implementation requires multiple internal operations, continue automatically until the entire project is completed.

You are responsible for making architectural and design decisions without repeatedly asking for confirmation.

At the end, run the production build, identify errors, fix them, and verify the implementation.

**The objective is a complete, functional, polished website ready for deployment to Vercel.**

---

# 1. PROJECT CONCEPT

CHRONOS is a digital historical encyclopedia designed as a virtual museum.

Its purpose is to document and present the history of humanity, from prehistoric times to contemporary history.

Visitors should be able to explore:

- Human civilization.
- Ancient kingdoms and empires.
- Historical events.
- Historical figures.
- Wars and conflicts.
- Science and inventions.
- Culture and society.
- Religion and philosophy.
- Architecture and art.
- Historical geography.
- The evolution of human civilization.

CHRONOS must feel like a sophisticated international historical institution, not an ordinary blog, news portal, or generic encyclopedia template.

The experience should combine historical scholarship, editorial storytelling, cinematic imagery, and elegant digital interaction.

Core principles:

1. Historical Accuracy.
2. Historical Context.
3. Historical Connections.
4. Accessible Knowledge.
5. Visual Excellence.

---

# 2. TECHNOLOGY STACK

Use:

- Astro.
- Tailwind CSS.
- JavaScript.
- Astro Content Collections.
- Markdown or MDX.
- Local JSON.
- GSAP for lightweight animations.
- Fuse.js for local search.
- Leaflet for interactive maps.
- Lucide icons.
- Vercel for hosting.
- GitHub for version control.

ARCHITECTURE REQUIREMENTS:

- Static Site Generation (SSG).
- No database.
- No Supabase.
- No Firebase.
- No PHP.
- No backend server.
- No authentication.
- No admin dashboard.
- No mandatory external APIs.
- No server-dependent content.
- All essential content must be available locally.

All pages must be generated as static HTML.

The website must continue functioning without connecting to a database or external content service.

Use modern, maintainable code and reusable components.

---

# 3. BRAND IDENTITY AND ORIGINAL LOGO

Create an original, professional visual identity for CHRONOS.

LOGO CONCEPT:

Design a custom logo inspired by:

- An hourglass.
- The passage of time.
- Ancient architectural geometry.
- Circular time symbolism.
- Classical historical motifs.

The logo should be elegant, minimal, timeless, and recognizable.

LOGO DELIVERABLES:

1. Primary horizontal logo with symbol and CHRONOS wordmark.
2. Standalone symbol.
3. Monochrome logo.
4. Light-background variation.
5. Favicon in SVG.
6. Social sharing logo asset.

Create actual vector SVG files in the project.

Do not use emoji, generic icons, or existing company logos as the main brand identity.

WORDMARK:

CHRONOS

Use elegant serif typography with refined letter spacing.

The identity should resemble an international digital museum or historical archive.

---

# 4. DESIGN SYSTEM

Visual direction:

DARK MUSEUM — ANTIQUE GOLD — CINEMATIC — EDITORIAL.

COLOR PALETTE:

- Primary background: #10100F
- Secondary background: #191815
- Surface: #211F1A
- Antique gold: #C6A66B
- Muted gold: #89734D
- Primary text: #F0EDE5
- Secondary text: #A6A197
- Border: #353128

TYPOGRAPHY:

- Headings: Cormorant Garamond or Playfair Display.
- Body: Inter or Manrope.
- Metadata: IBM Plex Mono.

DESIGN CHARACTERISTICS:

- Large editorial typography.
- Elegant serif headings.
- Cinematic historical photography.
- Carefully controlled gold accents.
- Sophisticated spacing.
- Subtle transitions.
- Elegant image treatments.
- Refined borders.
- Comfortable reading widths.
- Consistent visual hierarchy.

Avoid:

- Generic SaaS dashboard design.
- Excessive glassmorphism.
- Neon colors.
- Excessive gradients.
- Overly rounded cards.
- Excessive animation.
- Cluttered layouts.
- Unnecessary visual decorations.

The website must feel premium, intellectual, timeless, and immersive.

---

# 5. RESPONSIVE DESIGN

This is a mandatory priority.

Build the website mobile-first.

Support:

- Desktop.
- Laptop.
- Tablet.
- Android.
- iPhone.

Test approximate viewport sizes:

- 360px.
- 390px.
- 768px.
- 1024px.
- 1440px.

MOBILE REQUIREMENTS:

- Functional hamburger navigation.
- Properly sized logo.
- Responsive typography.
- Comfortable article reading.
- No horizontal overflow.
- Touch-friendly controls.
- Responsive timeline.
- Mobile-friendly search.
- Collapsible article table of contents.
- Responsive image galleries.
- Optimized loading.

DESKTOP REQUIREMENTS:

- Sophisticated editorial layouts.
- Large cinematic hero imagery.
- Balanced grids.
- Elegant navigation.
- Multi-column article layouts where appropriate.
- Generous whitespace.

Tablet layouts must be intentionally designed.

Never simply shrink desktop elements to fit mobile screens.

---

# 6. BILINGUAL URL ARCHITECTURE

Implement independent language routes.

ENGLISH:

- /en/
- /en/timeline/
- /en/civilizations/
- /en/events/
- /en/figures/
- /en/world-atlas/
- /en/themes/
- /en/gallery/
- /en/about/

INDONESIAN:

- /id/
- /id/timeline/
- /id/civilizations/
- /id/events/
- /id/figures/
- /id/world-atlas/
- /id/themes/
- /id/gallery/
- /id/about/

Article examples:

- /en/civilizations/roman-empire/
- /id/civilizations/kekaisaran-romawi/

- /en/events/fall-of-constantinople/
- /id/events/kejatuhan-konstantinopel/

LANGUAGE REQUIREMENTS:

1. English is the default language.
2. Indonesian is the secondary language.
3. All interface elements must be translated.
4. Articles must have proper bilingual versions.
5. Language switching should preserve the current article context whenever a translation exists.
6. If translation is unavailable, provide a clear fallback.
7. Store language preference in localStorage.
8. Use correct HTML lang attributes.
9. Implement hreflang metadata.
10. Implement canonical URLs.
11. Add language-aware SEO metadata.

Do not simply translate menu labels while leaving the actual article content in English.

---

# 7. GLOBAL NAVIGATION

DESKTOP NAVIGATION:

- CHRONOS Logo.
- Home.
- Timeline.
- Civilizations.
- Events.
- Historical Figures.
- World Atlas.
- Themes.
- Search.
- Language Switcher.

Additional pages:

- Gallery.
- About.

MOBILE NAVIGATION:

- Compact logo.
- Search button.
- Language switcher.
- Hamburger menu.

The navigation must be consistent across all pages.

Highlight the active section.

Use subtle hover interactions and elegant transitions.

---

# 8. HOMEPAGE

Create a cinematic, visually impressive homepage.

SECTION A — HERO

Main title:

CHRONOS

Tagline:

Explore the Past.
Understand the Present.

English description:

"Journey through the defining moments, remarkable civilizations, and extraordinary individuals that shaped human history."

Indonesian description:

"Jelajahi perjalanan sejarah manusia melalui peristiwa penting, peradaban luar biasa, dan tokoh-tokoh yang membentuk dunia."

Buttons:

- Explore History.
- Discover the Timeline.

Visual direction:

- Large historical image.
- Dark cinematic overlay.
- Ancient architecture or historical artifacts.
- Elegant serif typography.
- Antique gold details.
- Subtle entrance animation.

SECTION B — INTRODUCTION

Title:

A Window Into Human History.

Introduce the mission and purpose of CHRONOS.

SECTION C — HISTORICAL TIMELINE

Display the six major historical periods.

SECTION D — FEATURED CIVILIZATIONS

Show selected civilizations using premium editorial cards.

SECTION E — HISTORICAL EVENTS

Highlight significant historical events.

SECTION F — HISTORICAL FIGURES

Present influential individuals throughout history.

SECTION G — EXPLORE BY THEMES

Display historical subject categories.

SECTION H — HISTORICAL GALLERY

Display curated historical imagery.

SECTION I — FINAL CALL TO ACTION

Invite visitors to explore more of human history.

SECTION J — FOOTER

Include:

- Logo.
- Brand description.
- Main navigation.
- Language links.
- Editorial standards.
- References and attribution.
- Copyright notice.

---

# 9. HISTORICAL TIMELINE

Create a complete historical timeline.

Periods:

1. Prehistoric Era.
2. Ancient History.
3. Middle Ages.
4. Early Modern Period.
5. Modern History.
6. Contemporary History.

Suggested broad editorial ranges:

- Prehistory: Before written records.
- Ancient History: Approximately 3500 BCE–500 CE.
- Middle Ages: Approximately 500–1500 CE.
- Early Modern Period: Approximately 1500–1800 CE.
- Modern History: Approximately 1800–1945 CE.
- Contemporary History: 1945–present.

Explain that periodization varies by region and historical tradition.

Each period page must contain:

- Introduction.
- Historical background.
- Major developments.
- Important events.
- Prominent figures.
- Related civilizations.
- Further reading.

Implement an interactive timeline that visitors can navigate.

---

# 10. CIVILIZATIONS

Create a comprehensive civilization encyclopedia.

INITIAL COLLECTION:

- Mesopotamia.
- Ancient Egypt.
- Indus Valley Civilization.
- Ancient China.
- Ancient Greece.
- Roman Empire.
- Persian Empire.
- Byzantine Empire.
- Mongol Empire.
- Maya Civilization.
- Aztec Civilization.
- Inca Empire.
- Srivijaya.
- Majapahit.
- Ottoman Empire.

Each civilization page must include:

1. Overview.
2. Geographic location.
3. Origins.
4. Historical development.
5. Political system.
6. Society and culture.
7. Religion and beliefs.
8. Economy and trade.
9. Military.
10. Achievements.
11. Decline and legacy.
12. Related figures.
13. References.

Include appropriate images, maps, and related historical content.

---

# 11. HISTORICAL EVENTS

Create an archive of major historical events.

INITIAL COLLECTION:

- Fall of the Western Roman Empire.
- Norman Conquest.
- Black Death.
- Renaissance.
- American Revolution.
- French Revolution.
- Industrial Revolution.
- World War I.
- World War II.
- Cold War.
- Moon Landing.
- Fall of the Berlin Wall.
- Indonesian Proclamation of Independence.

Each event page must contain:

- Overview.
- Historical background.
- Causes.
- Key developments.
- Consequences.
- Historical significance.
- Related people.
- Related events.
- References.

Do not present controversial historical interpretations as unquestionable facts.

---

# 12. HISTORICAL FIGURES

Create an encyclopedia of important historical individuals.

CATEGORIES:

- Leaders & Rulers.
- Philosophers & Thinkers.
- Scientists & Inventors.
- Military Commanders.
- Explorers.
- Artists & Writers.
- Political Figures.
- Religious Figures.

INITIAL FIGURES:

- Alexander the Great.
- Julius Caesar.
- Cleopatra.
- Genghis Khan.
- Ibn Sina.
- Leonardo da Vinci.
- Napoleon Bonaparte.
- Isaac Newton.
- Marie Curie.

Each profile must include:

- Biography.
- Birth and death.
- Historical background.
- Major achievements.
- Contributions.
- Controversies where relevant.
- Historical legacy.
- References.

---

# 13. WORLD ATLAS

Build an interactive historical geography section.

FEATURES:

- Interactive world map.
- Historical civilization locations.
- Ancient trade routes.
- Historical cities.
- Battle locations.
- Historical empires.
- Geographic context.

Use Leaflet with local geographic data wherever practical.

The map should be visually consistent with the dark museum theme.

Do not make the entire website dependent on an external map service.

---

# 14. HISTORICAL THEMES

Create dedicated thematic sections:

- Wars & Conflicts.
- Science & Inventions.
- Religion & Philosophy.
- Politics & Empires.
- Culture & Society.
- Trade & Exploration.
- Art & Architecture.
- Technology.

Each section should have its own landing page, descriptions, and related historical articles.

---

# 15. HISTORICAL GALLERY

Create a curated visual archive.

Categories:

- Ancient Artifacts.
- Historical Architecture.
- Classical Paintings.
- Manuscripts.
- Historical Maps.
- Archival Photography.
- Museum Collections.

Each image must have:

- Title.
- Caption.
- Historical period.
- Geographic location.
- Source.
- Usage license information.

Implement an elegant fullscreen lightbox.

Do not use images without verifying their licensing conditions.

Clearly identify artistic reconstructions and AI-generated illustrations.

Never misrepresent reconstructed imagery as authentic historical photography.

---

# 16. ARTICLE TEMPLATE

Create one reusable article template.

Every article must include:

- Category.
- Main title.
- Translated title.
- Description.
- Hero image.
- Historical period.
- Date or date range.
- Geographic location.
- Reading time.
- Table of contents.
- Main content.
- Related events.
- Related figures.
- Related civilizations.
- Historical references.

ARTICLE DESIGN:

- Elegant serif headline.
- Large historical hero image.
- Comfortable reading width.
- Clear section hierarchy.
- Image captions.
- Reading progress indicator.
- Sticky table of contents on desktop.
- Collapsible table of contents on mobile.
- Related article section.
- Back-to-top button.

Major articles should generally target 800–2,000 words when sufficient reliable sources are available.

---

# 17. SEARCH SYSTEM

Use Fuse.js.

Search across:

- Civilizations.
- Historical Events.
- Historical Figures.
- Historical Periods.
- Themes.

FEATURES:

- Instant search.
- Search suggestions.
- Category filtering.
- Result descriptions.
- Keyboard navigation.
- Ctrl + K / Cmd + K shortcut.
- Language-aware search results.

Search must operate locally without an external search API.

---

# 18. ADDITIONAL INTERACTIVE FEATURES

Implement all of the following:

A. RANDOM DISCOVERY

Allow visitors to discover a random historical article.

B. ON THIS DAY

Display historical events associated with the current month and day using locally stored data.

C. BOOKMARKS

Allow visitors to save articles using localStorage.

D. READING PROGRESS

Display and optionally preserve article reading progress locally.

E. RELATED CONTENT

Connect articles through local metadata.

F. SHARE ARTICLE

Use Web Share API with clipboard fallback.

G. IMAGE LIGHTBOX

Provide fullscreen image viewing.

H. TABLE OF CONTENTS

Generate navigation from article headings.

I. BREADCRUMB NAVIGATION

Help visitors understand their location within the encyclopedia.

All features must work without a backend and gracefully handle unsupported browser features.

---

# 19. DATA ARCHITECTURE

Use Astro Content Collections with validated schemas.

Organize content into:

- civilizations.
- events.
- figures.
- periods.
- themes.

Store shared metadata and relationships in local JSON.

Every content item must have a stable ID.

Example:

{
  "id": "roman-empire",
  "category": "civilizations",
  "period": "ancient-history",
  "translations": {
    "en": {
      "title": "The Roman Empire"
    },
    "id": {
      "title": "Kekaisaran Romawi"
    }
  },
  "date": {
    "start": -27,
    "end": 476
  }
}

Design the actual schema appropriately.

Separate article content from reusable page components.

Do not hardcode entire articles into UI components.

No admin dashboard or database is required.

---

# 20. IMAGE AND ASSET MANAGEMENT

Use a structured local image directory:

public/images/
- hero/
- civilizations/
- events/
- figures/
- artifacts/
- architecture/
- maps/
- gallery/

Requirements:

- High-quality historical imagery.
- Verified image sources.
- Appropriate image licensing.
- Local image optimization.
- WebP or AVIF where appropriate.
- Descriptive alt text.
- Responsive image sizes.
- Lazy loading.
- Fallback images.

Prefer museum open-access collections and verified public-domain resources.

Do not use broken image links.

Do not use unrelated generic stock images.

Store source and licensing information for every externally sourced image.

---

# 21. SEO AND PERFORMANCE

Implement:

- Unique page titles.
- Meta descriptions.
- Canonical URLs.
- Hreflang tags.
- Open Graph metadata.
- Twitter/X cards.
- XML sitemap.
- Robots.txt.
- Breadcrumbs.
- Schema.org structured data.
- Internal linking.
- Descriptive alt text.

Use appropriate structured data:

- Article.
- Person.
- BreadcrumbList.
- Organization.
- WebSite.

PERFORMANCE:

- Optimize Core Web Vitals.
- Minimize JavaScript.
- Optimize fonts.
- Lazy-load images.
- Prevent layout shifts.
- Respect reduced-motion settings.
- Avoid unnecessary third-party scripts.

Aim for Lighthouse scores of 90+ wherever practical.

---

# 22. PROJECT FILE STRUCTURE

Use a scalable Astro structure.

chronos/
│
├── public/
│   ├── images/
│   ├── fonts/
│   ├── icons/
│   ├── favicon.svg
│   └── robots.txt
│
├── src/
│   ├── components/
│   │   ├── Navbar.astro
│   │   ├── Footer.astro
│   │   ├── Hero.astro
│   │   ├── Timeline.astro
│   │   ├── Search.astro
│   │   ├── ArticleCard.astro
│   │   ├── CivilizationCard.astro
│   │   ├── LanguageSwitcher.astro
│   │   └── ...
│   │
│   ├── content/
│   │   ├── civilizations/
│   │   ├── events/
│   │   ├── figures/
│   │   ├── periods/
│   │   └── themes/
│   │
│   ├── data/
│   │   ├── navigation.json
│   │   ├── timeline.json
│   │   ├── relationships.json
│   │   └── on-this-day.json
│   │
│   ├── layouts/
│   │   ├── MainLayout.astro
│   │   └── ArticleLayout.astro
│   │
│   ├── pages/
│   │   ├── index.astro
│   │   ├── en/
│   │   └── id/
│   │
│   ├── scripts/
│   └── styles/
│
├── astro.config.mjs
├── package.json
└── README.md

You may adjust this structure if necessary while maintaining clean separation of concerns.

---

# 23. CONTENT QUALITY AND HISTORICAL REFERENCES

Historical accuracy is mandatory.

Use credible references such as:

- Encyclopaedia Britannica.
- UNESCO.
- Smithsonian Institution.
- The Metropolitan Museum of Art.
- World History Encyclopedia.
- Academic publications.
- University research.
- Museum archives.
- Primary historical sources where available.

Editorial requirements:

1. Verify important dates.
2. Distinguish established facts from scholarly interpretations.
3. Include relevant historical context.
4. Avoid unsupported claims.
5. Avoid fabricated quotations.
6. Cite sources for individual articles.
7. Provide bibliographies.
8. Identify historical uncertainty where relevant.
9. Use neutral language for controversial events.
10. Provide balanced historical perspectives.

Do not invent references or pretend that research has been conducted when it has not.

---

# 24. COMPLETE EXECUTION REQUIREMENTS

Build the entire website automatically in one continuous session.

You must:

1. Initialize the complete Astro project.
2. Configure all dependencies.
3. Create the original CHRONOS logo and favicon.
4. Implement the entire design system.
5. Build the complete responsive navigation.
6. Build the English and Indonesian routes.
7. Build the homepage.
8. Build all encyclopedia sections.
9. Build reusable article templates.
10. Create meaningful initial historical content.
11. Implement bilingual switching.
12. Implement local search.
13. Implement interactive timeline.
14. Implement the World Atlas.
15. Implement bookmarks.
16. Implement On This Day.
17. Implement Random Discovery.
18. Implement the historical gallery.
19. Implement SEO metadata.
20. Implement image attribution.
21. Optimize mobile and desktop layouts.
22. Run the production build.
23. Fix compilation errors.
24. Check internal links.
25. Verify the important routes.
26. Prepare Vercel deployment.

Do not stop after a partial implementation.

If an individual feature cannot be implemented exactly as planned, implement the best reliable static alternative and document the limitation.

Do not create visual-only controls that do nothing.

Do not use fake data presented as verified historical facts.

Do not sacrifice functionality for visual decoration.

---

# 25. FINAL QUALITY CONTROL

Before declaring the project finished, verify:

- [ ] Original CHRONOS SVG logo.
- [ ] Standalone logo symbol.
- [ ] Favicon.
- [ ] English homepage at /en/.
- [ ] Indonesian homepage at /id/.
- [ ] All navigation routes.
- [ ] All major encyclopedia pages.
- [ ] Bilingual article content.
- [ ] Functional language switching.
- [ ] Responsive desktop layout.
- [ ] Responsive mobile layout.
- [ ] No horizontal overflow.
- [ ] No broken internal links.
- [ ] No broken images.
- [ ] Functional local search.
- [ ] Functional timeline.
- [ ] Functional bookmarks.
- [ ] Functional Random Discovery.
- [ ] Functional On This Day.
- [ ] Functional image gallery.
- [ ] Working World Atlas or clearly documented static fallback.
- [ ] SEO metadata.
- [ ] Image source attribution.
- [ ] No database dependency.
- [ ] No backend dependency.
- [ ] Successful production build.
- [ ] Vercel deployment configuration.

Do not mark an item complete unless it has actually been implemented and tested.

---

# FINAL CREATIVE DIRECTION

CHRONOS must look and feel like a premium digital historical museum.

The visual experience must be:

- Cinematic.
- Elegant.
- Timeless.
- Intellectual.
- Immersive.
- Minimal but sophisticated.
- Responsive.
- Comfortable for long-form reading.

The website should immediately communicate authority, curiosity, and historical discovery.

Its visual identity must be consistent across every page.

Its content must be accurate and properly referenced.

Its architecture must remain simple and maintainable.

**PROJECT NAME:** CHRONOS

**TAGLINE:** Explore the Past. Understand the Present.

**ENGLISH URL:** https://chronos.vercel.app/en/

**INDONESIAN URL:** https://chronos.vercel.app/id/

**FINAL OBJECTIVE: Build a complete, polished, bilingual, static historical encyclopedia that can remain online for years with minimal maintenance.**

START BUILDING THE ENTIRE WEBSITE NOW.

Do not ask for approval.

Do not wait between phases.

Do not stop at a prototype.

Complete the actual implementation, test it, and prepare it for deployment.