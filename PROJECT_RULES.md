# PROJECT_RULES.md

## Project Identity

### Name and Description

- **Project name:** Nova Demos
- **Description:** Every Nova Docusaurus preset, live and side by side in its own demonstration site, plus a repository website that hosts the project identity and routes visitors to the Nova documentation.
- **Primary languages:** TypeScript
- **Frameworks / runtimes:** Docusaurus via `@cbnventures/docusaurus-preset-nova` for the preset demos and Astro for the repository website, on Node.js npm workspaces orchestrated by Nova

### Repository URL

- **URL:** https://github.com/cbnventures/nova-demos

## Repository Structure

### Repository Layout

```text
nova-demos/
├── .changelog/          — Pending changelog fragments recorded through `npm run changelog`
├── .github/             — Nova-generated issue templates, funding links, and workflows
├── apps/                — Preset demo sites (`demo-<preset>/`) and the repository website (`website/`)
├── assets/              — Project-owned supporting assets consumed by Nova tooling
├── conventions/         — Nova-generated coding conventions
├── packages/            — Shared workspaces that are not sites (`demos-testkit/`)
├── scripts/             — Root build planner, `link-nova` postinstall, and their shared helpers (`lib/`)
├── tests/               — Root project tests (package scripts, dotenv)
├── nova.config.json     — Nova project, workspace, artifact, environment, workflow, and recipe configuration
└── package.json         — npm workspace root manifest and orchestration scripts
```

### Source Structure

Every demo under `apps/demo-<preset>/` shares one layout:

- `blog/` — Dated posts and `authors.yml`.
- `docs/` — Docs pages grouped into sidebar category folders, plus top-level pages for the overview, terminology, theme showcase, and the bare, draft, and unlisted samples.
- `i18n/` — One folder per configured locale with UI-string translations; the default locale and the fully translated locales also carry docs, blog, page, and theme content.
- `src/pages/` — Homepage composed from preset blocks, the `/showcase/` route, and the manifesto page.
- `src/tests/` — Self-check suites, each a thin wrapper around a shared `@cbnventures/nova/rules/vitest` suite.
- `static/` — Favicons, web manifest, navbar artwork, placeholder images, and the OG thumbnail.
- `versioned_docs/` and `versioned_sidebars/` — Snapshotted documentation versions and their sidebars.

`apps/website/` is the repository identity and redirect site:

- `public/` — Favicon and the project logo.
- `src/i18n/` — Translation-ready English copy.
- `src/pages/` — The no-index landing page that redirects to the Nova documentation.
- `src/styles/` — Site stylesheet.
- `tests/` — Website tests and their mirrored type declarations.

`packages/demos-testkit/` is the shared cross-demo test harness:

- `src/lib/` — Demo discovery, preset introspection (block names and theme-config leaf paths), and shared regex patterns.
- `src/tests/` — Cross-demo parity and coverage suites, unit tests for preset resolution, and the shared Nova suites for this workspace.
- `src/types/` — Mirrored type declarations for `lib/` and `tests/`.

### Key Files

| File                                       | Purpose                                                                        | When to modify                                                                  |
|--------------------------------------------|--------------------------------------------------------------------------------|---------------------------------------------------------------------------------|
| `nova.config.json`                         | Project identity, workspaces, artifacts, workflows, environment, and recipes   | Changing project metadata, workspaces, artifact assembly, workflows, or recipes |
| `package.json` (root)                      | npm workspace root manifest and orchestration scripts                          | Adding a workspace glob or changing shared dependencies                         |
| `scripts/build.mjs`                        | Plans locale builds and delegates workspace/artifact selections to Nova        | Changing complete, representative, targeted, or workflow-driven build behavior  |
| `scripts/link-nova.mjs`                    | postinstall: links globally npm-linked `@cbnventures` packages into workspaces | Changing local Nova development linking behavior                                |
| `apps/demo-*/docusaurus.config.ts`         | Per-demo site config and Nova preset wiring                                    | Changing which preset a demo showcases, or its metadata/theme config            |
| `apps/demo-*/sidebars.ts`                  | Docs sidebar structure for a demo                                              | Adding or reorganizing docs categories                                          |
| `apps/demo-*/src/pages/showcase.tsx`       | Renders every preset block with demo-specific sample data                      | Adding a block or block prop to the preset                                      |
| `apps/website/astro.config.mjs`            | Astro repository-site configuration                                            | Changing the repository website build                                           |
| `apps/website/src/pages/index.astro`       | No-index repository landing and redirect                                       | Changing the repository identity presentation or documentation destination      |
| `packages/demos-testkit/src/lib/demos.ts`  | Discovers all demo apps and reads their file trees/configs at test time        | Changing how demos are discovered or what demo metadata is read                 |
| `packages/demos-testkit/src/lib/preset.ts` | Reads block names and theme-config leaf paths from the installed preset        | Changing how preset/block coverage is measured                                  |

## Build and Tooling

### Prerequisites

| Tool     | Version source                                         | Purpose                                     |
|----------|--------------------------------------------------------|---------------------------------------------|
| Node.js  | Root `package.json` `engines`                          | Runtime for every workspace                 |
| npm      | Root `package.json` `packageManager`                   | Package manager and workspace orchestration |
| Nova CLI | Root `package.json` `@cbnventures/nova` dependency pin | Project tooling and workspace orchestration |

### Commands

Root commands, from the top-level `package.json`:

| Command                              | What it does                                                                                                                         |
|--------------------------------------|--------------------------------------------------------------------------------------------------------------------------------------|
| `npm install`                        | Install all workspace dependencies; postinstall links global `@cbnventures` packages if present                                      |
| `npm run dev`                        | Start the configured development servers for all application workspaces through Nova                                                 |
| `npm run prod`                       | Check and build, then serve the configured production applications through Nova                                                      |
| `npm run build`                      | Build every configured demo locale after a dynamic cost summary and safety countdown, then build and assemble the repository website |
| `npm run build -- --complete`        | Build every configured locale immediately, without the safety countdown                                                              |
| `npm run build -- --representative`  | Auto-select English plus meaningful RTL and CJK coverage for each preset                                                             |
| `npm run build -- --locale <locale>` | Build one or more explicitly requested locales; repeat `--locale` for additional values                                              |
| `npm run build:workspaces`           | Run every workspace `build` lifecycle through Nova in production mode                                                                |
| `npm run check`                      | Check every workspace through Nova, including root ESLint, Nova type-checks (config, scripts, tests), and Vitest                     |
| `npm run deploy`                     | Run configured workspace deployment lifecycles; GitHub Actions owns repository website publication                                   |
| `npm run clean`                      | Remove workspace build output, generated caches, and root artifact assemblies through Nova                                           |
| `npm run changelog`                  | `nova utility changelog` — record or release changelog entries                                                                       |
| `npm run recipes`                    | `nova utility run-recipes --replace-file` — refresh Nova-managed files and recipes, including Markdown table formatting              |

Workspace concurrency and the run cache are set in `nova.config.json` under `settings.runWorkspaces`. The complete-build notice is calculated from the demos and locales currently configured in the repository. Representative mode always selects an English baseline, then the most complete configured RTL and CJK translations when those categories exist; it never substitutes an unrelated locale for a missing category.

Every demo app exposes the same script structure, with a demo-specific `portless` name (`dev-nova-demo-<preset>` / `prod-nova-demo-<preset>`):

| Script                                                                                           | What it does                                                                       |
|--------------------------------------------------------------------------------------------------|------------------------------------------------------------------------------------|
| `dev` / `dev:start`                                                                              | `portless` on port 3000, `docusaurus start --host 0.0.0.0`                         |
| `prod` / `prod:serve`                                                                            | `portless` on port 3000, `docusaurus serve --host 0.0.0.0`                         |
| `build` / `build:build`                                                                          | Select locales through `scripts/build.mjs`, then run `docusaurus build`            |
| `i18n` / `i18n:sync` / `i18n:check` / `i18n:coverage`                                            | `theme-nova i18n` commands                                                         |
| `check:lint` / `check:types-app` / `check:types-config` / `check:types-tests` / `check:coverage` | ESLint, Nova type-check (app, config, and tests projects), `vitest run --coverage` |
| `clean:build` / `clean:clear`                                                                    | Remove `./build`, then `docusaurus clear`                                          |

`packages/demos-testkit` exposes only `check` and its `check:*` sub-scripts (lint, type-check for tests and config projects, and `vitest run --coverage`); it ships no site, so it has no `dev`, `build`, `prod`, or `deploy` script.

`apps/website` exposes Astro `dev`, `prod` (`astro preview`), `check` (including `astro check`), `build`, and `clean` lifecycles. Its workspace build stays at `apps/website/build/`; Nova assembles that output into `build/website/` for publication.

### Environment Variables

The root, each application workspace, and `packages/demos-testkit` carry the same Nova-generated `.env.sample` (`nova generate must-haves dotenv`):

| Variable    | Required | Sensitive | Purpose                                                                                     |
|-------------|----------|-----------|---------------------------------------------------------------------------------------------|
| `NODE_ENV`  | No       | No        | `development` \| `production` \| `test` (default: `development`)                            |
| `LOG_LEVEL` | No       | No        | `debug` \| `info` \| `warn` \| `error` \| `auto` (default: `auto`, derived from `NODE_ENV`) |
| `LOG_TIME`  | No       | No        | `true` \| `false` (default: `false`)                                                        |

`scripts/build.mjs` also reads `NOVA_WORKSPACE_RUNNER` (set by Nova's workspace runner) and `npm_package_json` (set by npm); neither is set by hand.

`nova.config.json` `environment` assigns a namespace prefix to the project, each workspace, and the sponsor-check workflow. Run `nova utility configure --status` to see the resulting GitHub names.

## Workspace Rules

### Workspace Inventory

| Workspace                  | Role     | Policy    | Responsibility                                                  |
|----------------------------|----------|-----------|-----------------------------------------------------------------|
| `./` (root)                | project  | freezable | Orchestration, root build planner, root tests                   |
| `./apps/demo-<preset>`     | template | trackable | One Docusaurus reference site per preset                        |
| `./apps/website`           | app      | trackable | Repository identity, logo host, and Nova documentation redirect |
| `./packages/demos-testkit` | tool     | trackable | Cross-demo parity and coverage tests                            |

`nova.config.json` `workspaces` is the authoritative list of demo workspaces.

### Versioning and Release Model

- The root keeps its freezable sentinel version and does not receive releases.
- Every trackable workspace uses CalVer (`settings.versionStrategy`) and has its own `CHANGELOG.md`.
- `settings.lockStepVersioning` keeps every trackable workspace on one version. Before a release, Nova requires them all to start at the same valid CalVer version; a mismatch is an error, not an implicit repair.
- Release tags use the same unprefixed CalVer value as the released workspaces; the publish workflow triggers on that tag pattern.

### Manifest and Configuration Rules

- A new demo app must be registered in `nova.config.json` under `workspaces`, `artifacts`, `environment.workspaces`, `recipes.package-json`, `settings.changelog.workspaceOrder`, and the "Demo Preset" dropdowns in `github.issueTemplate.customQuestions`. Nova's generators only touch registered workspaces and artifacts.
- `package-lock.json` is gitignored; dependency versions are pinned directly in each `package.json`.

### Naming Conventions

| Entity              | Convention                         | Example                                         |
|---------------------|------------------------------------|-------------------------------------------------|
| Demo workspace name | `demo-<preset>`                    | `demo-envoy`, `demo-signal`                     |
| Demo app directory  | `apps/demo-<preset>`               | `apps/demo-lantern`                             |
| Preset identifier   | Lowercase, matches the demo suffix | `preset: 'envoy'` in `docusaurus.config.ts`     |
| Docs categories     | Directory with `_category_.json`   | `docs/core/`, `docs/setup/`                     |
| Blog post files     | `YYYY-MM-DD-slug.mdx`              | `2026-03-08-migrating-from-zapier-webhooks.mdx` |

### Do / Don't

**Do:**
- Keep all demo apps structurally identical — only the preset, its copy, and its content should differ between them. `demos-testkit`'s structure-parity and preset-coverage tests enforce this.
- Route every demo through `@cbnventures/docusaurus-preset-nova`; compose pages from its exported blocks rather than hand-rolling navbar, footer, or block markup.
- Wire any new block or theme-config field into the showcase page (`src/pages/showcase.tsx`) and at least one demo's `docusaurus.config.ts` so `demos-testkit`'s coverage tests can see it.
- Use the shared `@cbnventures/nova/rules/vitest` suites in each demo's `src/tests/` rather than writing bespoke equivalents per demo.
- Keep `packages/demos-testkit` agnostic of any single demo — it must discover demos dynamically (`discoverDemoNames`), never hardcode a demo name.

**Don't:**
- Don't let a demo's docs or blog content reference this repository or Nova itself as its subject matter — each demo's content is an in-universe fictional product used to exercise the preset.

## Architecture and Data

### Architecture

```text
nova.config.json (identity, workspaces, recipes)
  |
  v
npm workspaces (apps/*, packages/*) -- orchestrated by Nova
  |
  +-- apps/demo-<preset>/  (one per preset, identical structure)
  |     Docusaurus site -> @cbnventures/docusaurus-preset-nova (preset: '<preset>')
  |     -> preset blocks (Hero, Features, Stats, Spotlight, ...) + docs/blog/i18n content
  |
  +-- apps/website/
  |     Astro repository site -> apps/website/build/
  |     -> Nova artifact assembly -> build/website/ -> Cloudflare Pages
  |
  +-- packages/demos-testkit/
        Discovers every apps/demo-* at test time -> asserts structural/preset/block/locale parity
```

The root is a plain npm-workspaces monorepo (`apps/*`, `packages/*`) with Nova driving the shared task graph and root artifact assembly. Each demo app is an independent Docusaurus site that installs `@cbnventures/docusaurus-preset-nova` and selects exactly one preset. The Astro website is independent from the locale planner and exists only as the repository identity, logo host, and Nova documentation redirect. `demos-testkit` is the only workspace that reaches across demo boundaries — it ships no site and only reads the demos.

### Data Flow and Ownership

1. **Configuration** — `nova.config.json` defines the project, the demo template workspaces, website, testkit, artifact assemblies, environment prefixes, generated workflows, and recipes. It is read by the `nova` CLI, not by the sites themselves.
2. **Site configuration** — Each demo's `docusaurus.config.ts` selects its preset and wires plugins (docs, blog, pages, sitemap), theme config (navbar, footer, announcement bar, error pages), and content directories (`docs/`, `blog/`, `i18n/`).
3. **Rendering** — Docusaurus resolves docs/blog/pages content through `@cbnventures/docusaurus-preset-nova`, which supplies the theme components and blocks used in `src/pages/index.tsx` and `src/pages/showcase.tsx`.
4. **Cross-demo verification** — `demos-testkit` reads every demo's installed preset (`src/lib/preset.ts`) and file tree (`src/lib/demos.ts`), then asserts structure parity, preset/block/prop coverage, and locale coverage across all demos.
5. **Orchestration** — Nova runs `dev` / `build` / `check` / `deploy` / `clean` across configured workspaces with dependency-aware lifecycle prerequisites. The root build planner sends locale options only to the demos and builds the website separately.
6. **Artifact assembly and deployment** — Each workspace owns its local `build/` output. Nova copies only configured sources into root `build/<artifact>/` directories (gitignored). The generated project publish workflow validates and uploads `build/website/`, then deploys it to Cloudflare Pages.

### Error Strategy

| Layer                 | Strategy                                                                                                                                                                  |
|-----------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Docusaurus site build | `onBrokenLinks`, `onBrokenAnchors`, and `onDuplicateRoutes` are all `'throw'` in `docusaurus.config.ts` — the build fails hard rather than shipping broken links          |
| Astro website build   | Astro emits the repository site to `apps/website/build/`; a failed check or build stops artifact assembly and publication                                                 |
| Markdown links        | `onBrokenMarkdownLinks: 'warn'`, `onBrokenMarkdownImages: 'throw'`                                                                                                        |
| Type checking         | `nova utility type-check` per tsconfig project (app, tests, config, scripts) — a non-zero exit fails `check`                                                              |
| Self-check tests      | Shared suites from `@cbnventures/nova/rules/vitest` run per workspace via Vitest; failures fail `check:coverage`                                                          |
| Cross-demo tests      | `demos-testkit` asserts equality between demos' structures and preset surfaces (`node:assert/strict`); any mismatch fails the suite with a diff-style message             |
| Nova workspace tasks  | Non-persistent tasks (`build`, `check`, `deploy`, `clean`) propagate non-zero exit codes; `check` depends on dependency builds, and `deploy` depends on checks and builds |
| Publish workflow      | The generated workflow rejects missing, empty, escaping, recursive, broken, or sensitive artifact contents before upload and Cloudflare deployment                        |

## Project Guardrails

### Security, Privacy, and Secrets

<!-- Record authentication, authorization, secret-storage, privacy, and sensitive-data rules that contributors must preserve. -->

### Platform and Domain Rules

<!-- Record rules imposed by the project's platforms or domain. Use fourth-level subsections here when different platforms need separate rules. -->

### Compatibility

<!-- Identify supported environments and compatibility contracts by referencing their authoritative declarations rather than copying mutable versions. -->

## Testing and Verification

### Test Strategy

- **Per demo** — `src/tests/` runs the shared `@cbnventures/nova/rules/vitest` suites (frontmatter, links, terminology, Markdown tables, dotenv, type declarations) against that demo's content and code.
- **Across demos** — `packages/demos-testkit` asserts structure parity and coverage of the preset's blocks, props, theme-config leaf paths, locales, and logo overrides.
- **Repository website** — `apps/website/tests/` covers the landing and redirect page.
- **Root** — `tests/` asserts the root stays a private monorepo coordinator and checks the root package scripts and dotenv file.

### Required Verification

<!-- List the checks required for documentation, implementation, packaging, and release changes. Reference commands defined under Build and Tooling. -->

## Documentation and Ownership

### Documentation Structure

- **Framework:** Docusaurus via each demo's pinned `@cbnventures/docusaurus-preset-nova` dependency; Astro for the repository website.
- **Source directory:** Each demo is its own documentation site under `apps/demo-<preset>/` (layout under Source Structure); `apps/website/` is the separate repository website. There is no shared root `docs/` directory.
- **Workspace build output:** `apps/demo-*/build/` and `apps/website/build/`.
- **Assembled build output:** `build/demo-*/` and `build/website/`.

### Ownership and Maintenance

- **Nova-generated (regenerate, never hand-edit):** `README.md` files (`nova generate must-haves read-me`), `.env.sample` files (`nova generate must-haves dotenv`), `.gitignore` (`nova generate must-haves ignore-files`), `CLAUDE.md`, `AGENTS.md`, and `conventions/` (`nova generate must-haves agent-conventions`), `.github/FUNDING.yml` (`nova generate github funding`), `.github/ISSUE_TEMPLATE/` (`nova generate github issue-template`), and `.github/workflows/` (`nova generate github workflows`), all driven by `nova.config.json`. Workspace `CHANGELOG.md` files are written by `npm run changelog`; `LICENSE` copyright is updated by the license recipe.
- **Edited directly:** demo content and configuration under `apps/demo-*/`, the website source, `packages/demos-testkit/`, `scripts/`, root `tests/`, `VISION.md`, and `PROJECT_RULES.md`.
- **When adding a demo:** follow the registration rule under Manifest and Configuration Rules and copy the shared demo layout so `demos-testkit` parity holds.

## Publishing and Deployment

### Release Process

1. Run `npm run changelog -- --release --dry-run`. Because of lockstep versioning, the preview must show one next CalVer version for every trackable workspace and must not report version drift; the freezable root keeps its sentinel version.
2. After the release, run `npm install` to refresh the local, gitignored `package-lock.json` and installed workspace metadata, then run `npm run check` and `npm run build` again against the released versions.

The generated project publish workflow does not deploy any demo site. It builds only the repository website closure, validates and uploads the assembled `build/website/` artifact, and deploys that artifact to Cloudflare Pages for a release tag or an explicitly non-dry manual run.

### CI/CD Workflows

| Workflow file                                       | Trigger                                                    | What it does                                                                                               |
|-----------------------------------------------------|------------------------------------------------------------|------------------------------------------------------------------------------------------------------------|
| `nova-check-sponsor-gated-issues-sponsor-check.yml` | `issue_comment` (created/edited), `issues` (opened/closed) | Gates support issues behind GitHub Sponsors status via `mrjackyliang/sponsor-gated-support`                |
| `nova-lock-inactive-issues-lock-inactive.yml`       | Weekly cron (Sunday 00:00 UTC) + manual dispatch           | Locks issues and pull requests inactive for more than 30 days via `mrjackyliang/lock-inactive-threads`     |
| `nova-publish-project.yml`                          | Unprefixed CalVer tag push + manual dispatch               | Checks and builds the website, validates and uploads `build/website/`, then deploys it to Cloudflare Pages |

The issue-management workflows do not build or publish project artifacts. `nova-publish-project.yml` is the only build and deployment workflow, and it is scoped to the repository website.

### Environments

Each demo declares its production URL in `docusaurus.config.ts` and opts out of search indexing with `noIndex: true`. The repository website URL comes from `nova.config.json` `urls.homepage`, and its page sets a `noindex` robots meta tag.

| Environment   | URL / Identifier                          | Purpose                                                         |
|---------------|-------------------------------------------|-----------------------------------------------------------------|
| demo-envoy    | https://envoy-demo.nova.cbnventures.io    | Envoy preset reference build                                    |
| demo-foundry  | https://foundry-demo.nova.cbnventures.io  | Foundry preset reference build                                  |
| demo-lantern  | https://lantern-demo.nova.cbnventures.io  | Lantern preset reference build                                  |
| demo-marshal  | https://marshal-demo.nova.cbnventures.io  | Marshal preset reference build                                  |
| demo-sentinel | https://sentinel-demo.nova.cbnventures.io | Sentinel preset reference build                                 |
| demo-signal   | https://signal-demo.nova.cbnventures.io   | Signal preset reference build                                   |
| website       | https://nova-demos.cbnventures.io/        | Repository identity, logo host, and Nova documentation redirect |

## Additional Project Rules

<!--
Place genuinely repository-specific enforceable rules here under descriptive third-level headings.
Do not create additional second-level sections. Prefer a canonical section above whenever one fits,
move future intentions to VISION.md, and leave historical context to git and the changelog.
-->
