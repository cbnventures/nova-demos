# nova-demos-tool-testkit

## 2027.1.1

### UPDATED
- Nova and Docusaurus Preset Nova to 0.71.2.
- Copyright years to 2026-2027.

### ADDED
- Regression coverage for canonical English frontmatter tags in localized ar and zh-Hans content.

## 2027.1.0

### UPDATED
- Nova and Docusaurus Preset Nova to 0.71.1.

## 2026.12.4

### UPDATED
- Nova and Docusaurus Preset Nova to 0.70.2, verifying localized footer copyright coverage across locales.

## 2026.12.3

### UPDATED
- Nova and Docusaurus Preset Nova to 0.66.0, adding automatic embedded privacy policy pass-through for CookieGate v2.0.0+.

## 2026.12.2

### UPDATED
- Nova and Docusaurus Preset Nova to 0.65.0, refreshing Docker health check conventions.

## 2026.12.1

### UPDATED
- Direct dependency `glob` (15.0.3) for security updates.
- Nova and Docusaurus preset to 0.62.1, refreshing GitHub publish workflow timeouts and documentation conventions.

## 2026.12.0

### UPDATED
- Nova 0.61.1, which points the support request form at the `SPONSOR_EXEMPT` file for heavy contributors and refreshes GitHub workflows, ignore rules, and repository conventions.

## 2026.11.2

### UPDATED
- Nova 0.54.0.

## 2026.11.1

### UPDATED
- Nova 0.49.0 and Docusaurus Preset Nova 0.49.0, which ship the preset's compiled files directly under `build/`, the layout the testkit's preset lookups now resolve.
- README introduction, which now describes the project with its new long description.

### FIXED
- Preset lookups, which now walk up to the named package.json and read blocks and types beside the compiled entry, so both the `build/src` and `build` layouts resolve.

## 2026.11.0

### UPDATED
- Nova and Docusaurus Preset Nova are now 0.44.0.

## 2026.10.6

### UPDATED
- Demo identity coverage validates distinct, non-empty navbar artwork instead of requiring byte-for-byte copies of preset logos.
- Pointed the testkit documentation and branding at the official Nova Demos website.

## 2026.10.5

### UPDATED
- Nova and Docusaurus Preset Nova are now 0.36.0.
- Aligned workspace tooling and project guidance with current Nova defaults.

### FIXED
- Resolved Docusaurus Preset Nova from the testkit workspace so local links and published installs use the declared dependency.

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

No changes.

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
- Nova and Docusaurus Preset Nova are now 0.27.0 alongside TypeScript 6.0.3, ESLint 9.39.5, and Vitest 4.1.11, and the testkit files are standardized as `vitest.config.mts` and `vitest.setup.ts`.

## 2026.8.5

No changes.

## 2026.8.4

### UPDATED
- The @cbnventures/nova package is now 0.25.2.

## 2026.8.3

### UPDATED
- Bumped @cbnventures/nova and @cbnventures/docusaurus-preset-nova from 0.25.0 to 0.25.1

## 2026.8.2

### UPDATED
- The @cbnventures/nova package is now 0.25.0 and @cbnventures/docusaurus-preset-nova is now 0.25.0.

## 2026.8.1

### UPDATED
- Add index.module.css to expected pages structure parity check

## 2026.8.0

### UPDATED
- Bump Nova to 0.23.0 and rename a duplicate variable for type-declaration convention compliance.

### ADDED
- Generate README and dotenv files, register type-declarations and dotenv meta-suites, and fix 24 pre-existing .d.ts convention violations for full Nova adoption.
