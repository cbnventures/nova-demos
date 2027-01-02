# demo-lantern

## 2027.1.1

### UPDATED
- Nova and Docusaurus Preset Nova to 0.71.2.

### FIXED
- Localized zh-Hans frontmatter tags normalized to canonical English tag slugs.

### ADDED
- Arabic (ar) and Chinese (zh) search indexing with @node-rs/jieba.

## 2027.1.0

### UPDATED
- Nova and Docusaurus Preset Nova to 0.71.1.

## 2026.12.4

### UPDATED
- Nova and Docusaurus Preset Nova to 0.70.2.

## 2026.12.3

### UPDATED
- Nova and Docusaurus Preset Nova to 0.66.0, adding automatic embedded privacy policy pass-through for CookieGate v2.0.0+.

## 2026.12.2

### UPDATED
- Nova and Docusaurus Preset Nova to 0.65.0, refreshing Docker health check conventions.

### ADDED
- Demo CookieGate banner through the preset's `cookieGate: { demo: true }` option, with a working preferences panel and **Your Privacy Choices** footer button that save and send nothing, replacing the removed `analytics.gtm` setting.

## 2026.12.1

### UPDATED
- Direct dependency `glob` (15.0.3) for security updates.
- Nova and Docusaurus preset to 0.62.1, refreshing GitHub publish workflow timeouts and documentation conventions.

## 2026.12.0

### UPDATED
- Nova 0.61.1 and Docusaurus Preset Nova 0.61.1, which point the support request form at the `SPONSOR_EXEMPT` file for heavy contributors and refresh GitHub workflows, ignore rules, and repository conventions.

## 2026.11.2

### UPDATED
- Nova 0.54.0 and Docusaurus Preset Nova 0.54.0, which add a success color and wrap long inline code instead of letting it run off the page.

## 2026.11.1

### UPDATED
- Nova 0.49.0 and Docusaurus Preset Nova 0.49.0, which load the preset from its new `build/` file layout and build the X, Facebook, LinkedIn, and Reddit share buttons from one share-targets module, with no site config changes.
- Local dev and serve scripts, which now set `PORTLESS_PORT` through `nova utility cross-env` so they run on every platform.

## 2026.11.0

### UPDATED
- Nova and Docusaurus Preset Nova are now 0.44.0.
- The showcase page demonstrates every preset block, including ScreenGallery, successful and failed WorkflowRunFrame runs, BrowserFrame, TerminalFrame, Showcase, and Frame, with neutral placeholder images.

## 2026.10.6

### UPDATED
- Refreshed the site's app icons, favicons, social preview images, and dedicated navbar artwork.
- Standardized production previews and builds around the workspace's `build/` output and assembled artifacts.

### FIXED
- Prevented locale build modes from forwarding Docusaurus-only options to the repository website.

## 2026.10.5

### UPDATED
- Aligned workspace tooling and project guidance with current Nova defaults.
- Adopted the Docusaurus application TypeScript role.
- Nova and Docusaurus Preset Nova are now 0.36.0.

### FIXED
- Removed redundant application transpilation from production builds.
- Normalized Docusaurus title delimiters for preset-managed pages.

## 2026.10.4

### UPDATED
- Nova and Docusaurus Preset Nova are now 0.33.0.
- Replaced Turborepo orchestration with Nova's native workspace runner.
- Migrated generated ignore-file settings to the configurable ignoreFiles contract.
- ESLint configuration loads the Nova custom-rule preset from its dedicated preset entry point.

### FIXED
- Preserved locale-mode argument forwarding while migrating the build planner to Nova's workspace runner.
- Added the required JSX return documentation to demo landing and showcase pages.

## 2026.10.3

### ADDED
- Dynamic complete, representative, and locale-targeted builds with calculated cost notices.

## 2026.10.2

### UPDATED
- Nova and Docusaurus Preset Nova are now 0.30.1.
- Adopted role-based TypeScript preset layers.
- Standardized root-owned tests under the shared project layout.
- Regenerated the bug-report template with sentence-aware pronoun capitalization.

## 2026.10.1

### UPDATED
- Nova and Docusaurus Preset Nova are now 0.29.0.
- Replaced repeated Nova ESLint rule wiring with the shared rule bundle while preserving project-specific overrides.
- Completed JavaScript and TypeScript preset layering across the root, demo apps, and testkit.
- Declared the root workspace as ESM and extended type-check coverage to the Vitest configuration and setup file.
- Declared README badge and Node.js bug-report field settings explicitly in Nova configuration.
- Approved the optional `fsevents` install script used on supported platforms.

## 2026.10.0

### UPDATED
- Nova and Docusaurus Preset Nova are now 0.28.0, including the runtime-only Vitest resolution fix.
- Assigned explicit child environments to development, production, build, and deployment script groups.

## 2026.9.2

### UPDATED
- Nova and Docusaurus Preset Nova are now 0.27.3, granting the generated inactive-thread workflow write access to pull requests.

## 2026.9.1

### UPDATED
- Nova and Docusaurus Preset Nova are now 0.27.2.

## 2026.9.0

### UPDATED
- Nova and Docusaurus Preset Nova are now 0.27.0 alongside Docusaurus 3.10.2, React 19.2.8, TypeScript 6.0.3, ESLint 9.39.5, and Vitest 4.1.11, and the project adopts the shared lifecycle-script structure.

## 2026.8.5

### UPDATED
- Translated newly-seeded code.json keys across all 35 non-en locales, fixed half-width CJK parentheses in zh-Hans, and reconciled the i18n tree.

## 2026.8.4

### UPDATED
- The @cbnventures/nova package is now 0.25.2 and @cbnventures/docusaurus-preset-nova is now 0.25.2.

## 2026.8.3

### UPDATED
- Bumped @cbnventures/nova and @cbnventures/docusaurus-preset-nova from 0.25.0 to 0.25.1

### FIXED
- Standardized double hyphens to em dashes in the Three modes for three weather patterns blog post description frontmatter

## 2026.8.2

### UPDATED
- The @cbnventures/nova package is now 0.25.0 and @cbnventures/docusaurus-preset-nova is now 0.25.0.

## 2026.8.1

### UPDATED
- Upgrade Nova from 0.23.0 to 0.24.0 and Portless from 0.10.1 to 0.15.5.
- Docs and blog content updated to satisfy stricter ESLint rules (explicit return types, JSDoc hierarchy, curly braces, mixed-operator parentheses).
- Dev server now auto-cleans the webpack cache on shutdown.

### ADDED
- Terminology glossary page with product-specific definitions linked from doc content via the Terminology component.
- Canvas freeform hero section on the homepage with animated status strip and call-to-action buttons.

## 2026.8.0

### UPDATED
- The i18n navbar translations are updated, an English code.json locale file is added, the showcase page is expanded, and theme-showcase and landing page content is fixed.
- Add SEO frontmatter (description and keywords) to all blog posts and docs, add a new long-form blog post with i18n translations, and refine doc page descriptions.
