# VISION.md

## Purpose

### Origin

<!-- What experience, unmet need, or recurring frustration led to this project? -->

### Problem Statement

Nova ships a family of Docusaurus presets, each with its own color system, navbar and footer defaults, and block composition. A screenshot or a paragraph of prose cannot show how a preset actually behaves: how its navbar collapses on mobile, how its blog sidebar groups by year, how its error pages read, or how its blocks look with real paragraphs instead of lorem ipsum. Anyone choosing a preset for their own site, and anyone building the presets themselves, needs a live, fully wired site per preset to click through and compare — not a component gallery and not a static mockup.

### Target Audience

- **Preset evaluators** — Developers picking a Nova preset for their own Docusaurus site who want to see the full experience (navbar, footer, blog, versioned docs, search, dark mode) before committing to one.
- **Nova maintainers** — Contributors building or changing `@cbnventures/docusaurus-preset-nova` who need real, fully wired sites to verify changes against, not just unit tests and isolated component stories.
- **Prospective adopters** — Teams evaluating Nova as a documentation toolkit who want to browse production-realistic sites rather than take a feature list at its word.

### Value Proposition

Nova Demos gives every Nova preset its own standalone Docusaurus site, each populated with its own fictional product, full docs set, blog, versioned docs, translated UI bundles, and block showcase page. Every demo follows the same structural pattern, so the only thing that changes between them is the preset — which makes side-by-side comparison meaningful instead of apples-to-oranges. A shared test package enforces that structural parity automatically, so the demos cannot silently drift apart as the presets evolve.

## Product Direction

### Principles

- **The preset is the only variable** — Demos share one structure and one feature surface; only the preset, its copy, and its content differ.
- **Realistic content over placeholders** — Each demo is written around an in-universe fictional product so typography, block density, and navigation depth are exercised by real-looking material.

### Scope

- One reference Docusaurus site per Nova preset, each running locally or deployed as its own site.
- A showcase page in every demo that renders every block from `@cbnventures/docusaurus-preset-nova`.
- A shared test package that keeps the demos structurally identical and covers the preset's blocks, props, theme configuration, and locales.
- A repository website that hosts the project identity and logo and sends visitors to the Nova documentation.

### Explicit Non-Goals

<!-- List responsibilities the project intentionally does not accept, with a short rationale for each. -->

## Product Design

### Core Capabilities

<!-- Describe the major user-facing capabilities and how they work together. -->

### User Experience

<!-- Describe the intended user journey, important interaction expectations, and the experience the project should create. -->

### Domain Model

<!-- Define the durable entities, relationships, states, or concepts that shape the product. Use a diagram or table when it improves clarity. -->

## Positioning

### Alternatives

<!-- Identify realistic alternatives, including doing nothing or using a manual workflow. State what each alternative does well. -->

### Differentiators

| This project                                                                                                                       | Alternatives                                                                                                                                   |
|------------------------------------------------------------------------------------------------------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------|
| A fully wired site per preset, every one sharing an identical structure                                                            | A single demo with a theme switcher, which cannot show navbar, footer, or block layout differences that are structural rather than color-based |
| A realistic fictional product per demo (relay engine, compiler, home monitor, governance system, trust engine, attribution engine) | Lorem-ipsum or placeholder content that never stress-tests typography, block density, or navigation depth                                      |
| Machine-enforced parity via `demos-testkit` (structure, preset, block, locale, and prop coverage tests)                            | Manually maintained demo sites that drift from each other silently over time                                                                   |
| Deployed as independent reference builds anyone can browse or run locally                                                          | Static screenshots or a component storybook that cannot show real routing, search, or versioned-docs behavior                                  |

## Risks and Future

### Risks

<!-- Record assumptions, technical constraints, adoption risks, or product risks that could materially affect success. -->

### Open Questions

<!-- Record unresolved product decisions. Remove an entry after its answer is incorporated into the appropriate canonical section. -->

### Roadmap

<!-- Describe the sequence of outcomes the project should pursue without hard-coding release numbers or dates. Remove an outcome once it ships and describe it in the canonical section that now owns it. -->

### Success Criteria

<!-- Describe the observable outcomes that would indicate the project is succeeding or failing. -->

## Marketing Copy

### Tagline

Every Nova preset as its own fully wired Docusaurus site, compared side by side.

### Elevator Pitch

Nova Demos is a collection of standalone Docusaurus sites, one for each visual preset in the Nova family. Every demo is a fully wired reference build — its own docs, blog, versioned docs, translated UI, search, and a block showcase page — themed around a distinct fictional product, so each preset is exercised against realistic content instead of placeholder text. Preset evaluators, Nova contributors, and prospective adopters can run any demo locally, or compare them side by side, to see exactly how a preset behaves before adopting it. A shared test package enforces structural parity across the demos, so what differs between them is the preset itself and nothing else.

### Key Features

- **One site per preset** — Parallel Docusaurus apps (`demo-<preset>`), each running a different Nova preset with otherwise identical wiring.
- **Realistic, in-universe content** — Each demo is themed around its own fictional product — a protocol relay, a workspace compiler, a home monitoring toolkit, a repository governance system, a zero-trust access engine, and a link attribution engine — so every preset is exercised with real docs depth and blog cadence, not lorem ipsum.
- **Full block showcase** — Every demo ships a `/showcase/` route rendering every block from `@cbnventures/docusaurus-preset-nova` with demo-specific sample data, side by side.
- **Complete feature surface per demo** — Versioned docs, i18n, search, dark mode, blog with RSS/Atom feeds, sitemap, an announcement bar, and custom error pages are wired into every demo, not just one flagship site.
- **Machine-enforced parity** — A shared `demos-testkit` workspace runs cross-demo tests for structure, preset coverage, block coverage, locale coverage, and prop coverage, so no demo can quietly fall out of sync with the others.

### Voice

<!-- Record words, phrases, claims, or tones that product and documentation copy should use or avoid. -->

## Glossary

| Term              | Definition                                                                                                                                                                                                                                                   |
|-------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Demo              | One of the standalone Docusaurus sites under `apps/demo-<preset>/`, each showcasing one Nova preset with its own fictional product, docs, and blog.                                                                                                          |
| Preset            | A named visual identity shipped by `@cbnventures/docusaurus-preset-nova`, covering colors, fonts, navbar/footer defaults, and block styling. Each demo wires exactly one preset via the `preset` field in its `docusaurus.config.ts`.                        |
| Block             | A themed React component exported by `@cbnventures/docusaurus-preset-nova/blocks` (Hero, Features, Stats, Spotlight, Terminology, Typewriter, InstallStrip, BlogPreview, AppMarketDownload, and others) used to compose a demo's homepage and showcase page. |
| Showcase page     | The `/showcase/` route in every demo, rendering every block from the installed preset with demo-specific sample data so each block can be inspected side by side.                                                                                            |
| Reference build   | A demo considered as a complete, realistic site — not a snippet or a screenshot — meant to be browsed live or run locally to evaluate a preset.                                                                                                              |
| demos-testkit     | The private, trackable `packages/demos-testkit` Nova workspace: a shared test suite that discovers every demo at runtime and asserts they remain structurally and preset-API identical.                                                                      |
| Structure parity  | The property, enforced by `demos-testkit`, that every demo has the same docs categories, blog file count, pages, and versioned-docs layout — only the preset and its content differ.                                                                         |
| Bare mode         | A `docusaurus-preset-nova` feature that strips all site chrome (navbar, footer, sidebar, and more) when `?docusaurus-data-bare=true` is appended to a URL, for embedding a page in another surface. Demonstrated on each demo's `docs/bare-sample.mdx`.      |
| Fictional product | The in-universe subject matter each demo is themed around (for example, Envoy's protocol relay or Signal's link-attribution engine) — realistic content written to stress-test a preset, not documentation about this repository or Nova itself.             |

## Additional Vision Notes

<!--
Place genuinely project-specific vision material here under descriptive third-level headings.
Do not create additional second-level sections. Prefer a canonical section above whenever one
fits, and do not use this section as a duplicate backlog or implementation log.
-->
