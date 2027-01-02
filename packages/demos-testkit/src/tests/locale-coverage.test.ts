import { deepStrictEqual, strictEqual } from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

import { describe, it } from 'vitest';

import {
  discoverDemoNames,
  getDemoRoot,
  listFiles,
  loadDemoConfig,
} from '../lib/demos.js';

import type {
  Tests_LocaleCoverage_Config,
  Tests_LocaleCoverage_DeclaredByDemo,
  Tests_LocaleCoverage_DeepLocales,
  Tests_LocaleCoverage_DefaultLocaleByDemo,
  Tests_LocaleCoverage_DemoNames,
  Tests_LocaleCoverage_ExtractFrontmatterTags_FileContent,
  Tests_LocaleCoverage_ExtractFrontmatterTags_InFrontmatter,
  Tests_LocaleCoverage_ExtractFrontmatterTags_InTags,
  Tests_LocaleCoverage_ExtractFrontmatterTags_Line,
  Tests_LocaleCoverage_ExtractFrontmatterTags_Lines,
  Tests_LocaleCoverage_ExtractFrontmatterTags_Returns,
  Tests_LocaleCoverage_ExtractFrontmatterTags_Tags,
  Tests_LocaleCoverage_I18n,
  Tests_LocaleCoverage_LocaleConfigsByDemo,
  Tests_LocaleCoverage_LocaleCoverage_Baseline,
  Tests_LocaleCoverage_LocaleCoverage_BaselineDeclared,
  Tests_LocaleCoverage_LocaleCoverage_BundleFiles,
  Tests_LocaleCoverage_LocaleCoverage_BundleMessage,
  Tests_LocaleCoverage_LocaleCoverage_BundleMissing,
  Tests_LocaleCoverage_LocaleCoverage_CodeBundle,
  Tests_LocaleCoverage_LocaleCoverage_CodeCopyright,
  Tests_LocaleCoverage_LocaleCoverage_CodeCopyrightEntry,
  Tests_LocaleCoverage_LocaleCoverage_CodeDeclared,
  Tests_LocaleCoverage_LocaleCoverage_CodeJsonPath,
  Tests_LocaleCoverage_LocaleCoverage_CopyrightMessage,
  Tests_LocaleCoverage_LocaleCoverage_CopyrightMissing,
  Tests_LocaleCoverage_LocaleCoverage_CurrentBundleFile,
  Tests_LocaleCoverage_LocaleCoverage_CurrentBundleLocale,
  Tests_LocaleCoverage_LocaleCoverage_CurrentCopyrightLocale,
  Tests_LocaleCoverage_LocaleCoverage_CurrentEntryLocale,
  Tests_LocaleCoverage_LocaleCoverage_CurrentLocale,
  Tests_LocaleCoverage_LocaleCoverage_Declared,
  Tests_LocaleCoverage_LocaleCoverage_DirectoryEntries,
  Tests_LocaleCoverage_LocaleCoverage_EntryMessage,
  Tests_LocaleCoverage_LocaleCoverage_EntryMissing,
  Tests_LocaleCoverage_LocaleCoverage_ExplicitLocales,
  Tests_LocaleCoverage_LocaleCoverage_Files,
  Tests_LocaleCoverage_LocaleCoverage_FooterBundle,
  Tests_LocaleCoverage_LocaleCoverage_FooterCopyright,
  Tests_LocaleCoverage_LocaleCoverage_FooterCopyrightEntry,
  Tests_LocaleCoverage_LocaleCoverage_FooterJsonPath,
  Tests_LocaleCoverage_LocaleCoverage_HasCodeCopyright,
  Tests_LocaleCoverage_LocaleCoverage_HasFooterCopyright,
  Tests_LocaleCoverage_LocaleCoverage_Locale,
  Tests_LocaleCoverage_LocaleCoverage_LocaleConfigs,
  Tests_LocaleCoverage_LocaleCoverage_LocaleEntry,
  Tests_LocaleCoverage_LocaleCoverage_Message,
  Tests_LocaleCoverage_LocaleCoverage_Missing,
  Tests_LocaleCoverage_LocaleCoverage_RequiredSearchLanguages,
  Tests_LocaleCoverage_LocaleCoverage_RtlLocaleConfigs,
  Tests_LocaleCoverage_LocaleCoverage_RtlLocaleEntry,
  Tests_LocaleCoverage_LocaleCoverage_SearchConfig,
  Tests_LocaleCoverage_LocaleCoverage_SearchLanguageMissing,
  Tests_LocaleCoverage_LocaleCoverage_SearchLanguages,
  Tests_LocaleCoverage_LocaleCoverage_SearchMessage,
  Tests_LocaleCoverage_LocaleCoverage_TagBlogRelativePath,
  Tests_LocaleCoverage_LocaleCoverage_TagCurrentFile,
  Tests_LocaleCoverage_LocaleCoverage_TagCurrentLocale,
  Tests_LocaleCoverage_LocaleCoverage_TagDocsCurrentRelativePath,
  Tests_LocaleCoverage_LocaleCoverage_TagDocsVersionRelativePath,
  Tests_LocaleCoverage_LocaleCoverage_TagFiles,
  Tests_LocaleCoverage_LocaleCoverage_TagLocalizedContent,
  Tests_LocaleCoverage_LocaleCoverage_TagLocalizedPath,
  Tests_LocaleCoverage_LocaleCoverage_TagLocalizedTags,
  Tests_LocaleCoverage_LocaleCoverage_TagMessage,
  Tests_LocaleCoverage_LocaleCoverage_TagMismatches,
  Tests_LocaleCoverage_LocaleCoverage_TagPrefixBlog,
  Tests_LocaleCoverage_LocaleCoverage_TagPrefixDocsCurrent,
  Tests_LocaleCoverage_LocaleCoverage_TagPrefixDocsVersion,
  Tests_LocaleCoverage_LocaleCoverage_TagSourceContent,
  Tests_LocaleCoverage_LocaleCoverage_TagSourcePath,
  Tests_LocaleCoverage_LocaleCoverage_TagSourceTags,
  Tests_LocaleCoverage_PresetEntry,
  Tests_LocaleCoverage_PresetOptions,
  Tests_LocaleCoverage_Presets,
  Tests_LocaleCoverage_SearchConfig,
  Tests_LocaleCoverage_SearchConfigByDemo,
  Tests_LocaleCoverage_ThemeBundleFiles,
} from '../types/tests/locale-coverage.test.d.ts';

const demoNames: Tests_LocaleCoverage_DemoNames = await discoverDemoNames();
const declaredByDemo: Tests_LocaleCoverage_DeclaredByDemo = new Map();
const localeConfigsByDemo: Tests_LocaleCoverage_LocaleConfigsByDemo = new Map();
const defaultLocaleByDemo: Tests_LocaleCoverage_DefaultLocaleByDemo = new Map();
const searchConfigByDemo: Tests_LocaleCoverage_SearchConfigByDemo = new Map();

for (const demoName of demoNames) {
  const config: Tests_LocaleCoverage_Config = await loadDemoConfig(demoName);
  const i18n: Tests_LocaleCoverage_I18n = config['i18n'] as Tests_LocaleCoverage_I18n;
  const presets: Tests_LocaleCoverage_Presets = config['presets'] as Tests_LocaleCoverage_Presets;
  const presetEntry: Tests_LocaleCoverage_PresetEntry = presets[0];
  const presetOptions: Tests_LocaleCoverage_PresetOptions = (presetEntry !== undefined) ? presetEntry[1] : {};

  declaredByDemo.set(demoName, (i18n['locales'] as Tests_LocaleCoverage_LocaleCoverage_Declared).slice().sort());

  localeConfigsByDemo.set(demoName, i18n['localeConfigs'] as Tests_LocaleCoverage_LocaleCoverage_LocaleConfigs);

  defaultLocaleByDemo.set(demoName, i18n['defaultLocale'] as Tests_LocaleCoverage_LocaleCoverage_Locale);

  searchConfigByDemo.set(demoName, (presetOptions['search'] ?? {}) as Tests_LocaleCoverage_SearchConfig);
}

/**
 * Tests - Locale Coverage - Extract Frontmatter Tags.
 *
 * Extracts the YAML frontmatter tags list from an MDX file without regex
 * literals so cross-locale tag slug parity can be verified deterministically.
 *
 * @param {Tests_LocaleCoverage_ExtractFrontmatterTags_FileContent} fileContent - File content.
 *
 * @returns {Tests_LocaleCoverage_ExtractFrontmatterTags_Returns}
 *
 * @since 2027.1.1
 */
function extractFrontmatterTags(fileContent: Tests_LocaleCoverage_ExtractFrontmatterTags_FileContent): Tests_LocaleCoverage_ExtractFrontmatterTags_Returns {
  const lines: Tests_LocaleCoverage_ExtractFrontmatterTags_Lines = fileContent.split('\n');
  const tags: Tests_LocaleCoverage_ExtractFrontmatterTags_Tags = [];
  let inFrontmatter: Tests_LocaleCoverage_ExtractFrontmatterTags_InFrontmatter = false;
  let inTags: Tests_LocaleCoverage_ExtractFrontmatterTags_InTags = false;

  for (let i = 0; i < lines.length; i += 1) {
    const line: Tests_LocaleCoverage_ExtractFrontmatterTags_Line = lines[i] ?? '';

    if (i === 0 && line.trim() === '---') {
      inFrontmatter = true;

      continue;
    }

    if (inFrontmatter === false) {
      break;
    }

    if (line.trim() === '---') {
      break;
    }

    if (line.trim() === 'tags:') {
      inTags = true;

      continue;
    }

    if (inTags === true) {
      if (line.startsWith('  - ') === true) {
        tags.push(line.slice(4).trim());
      } else {
        inTags = false;
      }
    }
  }

  return tags;
}

/**
 * Tests - Locale Coverage - Deep Locales.
 *
 * The two locales the demos translate in full rather than registering only. One
 * is right-to-left and one is CJK, so the preset's bidirectional and wide-glyph
 * rendering paths both stay exercised.
 *
 * @since 2026.8.0
 */
const deepLocales: Tests_LocaleCoverage_DeepLocales = [
  'ar',
  'zh-Hans',
];

/**
 * Tests - Locale Coverage - Theme Bundle Files.
 *
 * The theme translation files a fully localized locale must carry, one per
 * translatable surface the preset renders chrome for.
 *
 * @since 2026.8.0
 */
const themeBundleFiles: Tests_LocaleCoverage_ThemeBundleFiles = [
  'announcementBar.json',
  'blog.json',
  'errorPages.json',
  'footer.json',
  'navbar.json',
];

/**
 * Tests - Locale Coverage - Locale Coverage.
 *
 * Registering a locale is a promise the locale switcher will resolve. Declared
 * locales must exist on disk with translations, be described in localeConfigs,
 * and stay identical across demos so no demo silently drops a language.
 *
 * @since 2026.8.0
 */
describe('locale coverage', () => {
  for (const demoName of demoNames) {
    it(`'${demoName}' declared locales match its i18n directories`, async () => {
      const declared: Tests_LocaleCoverage_LocaleCoverage_Declared = declaredByDemo.get(demoName) ?? [];
      const directoryEntries: Tests_LocaleCoverage_LocaleCoverage_DirectoryEntries = (await listFiles(resolve(getDemoRoot(demoName), 'i18n'))).filter((entry) => entry.includes('/') === false).sort();

      deepStrictEqual(declared, directoryEntries);

      return;
    });

    it(`'${demoName}' gives every declared locale a code.json`, async () => {
      const codeDeclared: Tests_LocaleCoverage_LocaleCoverage_CodeDeclared = declaredByDemo.get(demoName) ?? [];
      const files: Tests_LocaleCoverage_LocaleCoverage_Files = await listFiles(resolve(getDemoRoot(demoName), 'i18n'));
      const missing: Tests_LocaleCoverage_LocaleCoverage_Missing = [];

      for (const locale of codeDeclared) {
        const currentLocale: Tests_LocaleCoverage_LocaleCoverage_CurrentLocale = locale;

        if (files.includes(`${currentLocale}/code.json`) === false) {
          missing.push(`  - i18n/${currentLocale}/code.json`);
        }
      }

      const message: Tests_LocaleCoverage_LocaleCoverage_Message = [
        `'${demoName}' registers ${missing.length} locale(s) with no translations:`,
        ...missing,
      ].join('\n');

      strictEqual(missing.length, 0, message);

      return;
    });

    it(`'${demoName}' gives the default and deep locales a complete localeConfigs entry`, () => {
      const localeConfigs: Tests_LocaleCoverage_LocaleCoverage_LocaleConfigs = localeConfigsByDemo.get(demoName) ?? {};
      const explicitLocales: Tests_LocaleCoverage_LocaleCoverage_ExplicitLocales = [
        defaultLocaleByDemo.get(demoName) ?? '',
        ...deepLocales,
      ];
      const entryMissing: Tests_LocaleCoverage_LocaleCoverage_EntryMissing = [];

      for (const locale of explicitLocales) {
        const currentEntryLocale: Tests_LocaleCoverage_LocaleCoverage_CurrentEntryLocale = locale;
        const localeEntry: Tests_LocaleCoverage_LocaleCoverage_LocaleEntry = localeConfigs[currentEntryLocale] as Tests_LocaleCoverage_LocaleCoverage_LocaleEntry;

        if (localeEntry === undefined) {
          entryMissing.push(`  - ${currentEntryLocale} has no localeConfigs entry`);

          continue;
        }

        if (localeEntry['label'] === undefined) {
          entryMissing.push(`  - ${currentEntryLocale} is missing a label`);
        }

        if (localeEntry['direction'] === undefined) {
          entryMissing.push(`  - ${currentEntryLocale} is missing a direction`);
        }

        if (localeEntry['htmlLang'] === undefined) {
          entryMissing.push(`  - ${currentEntryLocale} is missing an htmlLang`);
        }
      }

      const entryMessage: Tests_LocaleCoverage_LocaleCoverage_EntryMessage = [
        `'${demoName}' has ${entryMissing.length} incomplete localeConfigs entr(ies):`,
        ...entryMissing,
      ].join('\n');

      strictEqual(entryMissing.length, 0, entryMessage);

      return;
    });

    it(`'${demoName}' declares Arabic right-to-left so the bidirectional path stays exercised`, () => {
      const rtlLocaleConfigs: Tests_LocaleCoverage_LocaleCoverage_RtlLocaleConfigs = localeConfigsByDemo.get(demoName) ?? {};
      const rtlLocaleEntry: Tests_LocaleCoverage_LocaleCoverage_RtlLocaleEntry = rtlLocaleConfigs['ar'] as Tests_LocaleCoverage_LocaleCoverage_RtlLocaleEntry;

      strictEqual((rtlLocaleEntry ?? {})['direction'], 'rtl', `'${demoName}' does not declare 'ar' as rtl.`);

      return;
    });

    it(`'${demoName}' fully localizes its deep locales`, async () => {
      const bundleFiles: Tests_LocaleCoverage_LocaleCoverage_BundleFiles = await listFiles(resolve(getDemoRoot(demoName), 'i18n'));
      const bundleMissing: Tests_LocaleCoverage_LocaleCoverage_BundleMissing = [];

      for (const locale of deepLocales) {
        const currentBundleLocale: Tests_LocaleCoverage_LocaleCoverage_CurrentBundleLocale = locale;

        for (const bundleFile of themeBundleFiles) {
          const currentBundleFile: Tests_LocaleCoverage_LocaleCoverage_CurrentBundleFile = bundleFile;

          if (bundleFiles.includes(`${currentBundleLocale}/docusaurus-theme-nova/${currentBundleFile}`) === false) {
            bundleMissing.push(`  - i18n/${currentBundleLocale}/docusaurus-theme-nova/${currentBundleFile}`);
          }
        }
      }

      const bundleMessage: Tests_LocaleCoverage_LocaleCoverage_BundleMessage = [
        `'${demoName}' is missing ${bundleMissing.length} deep-locale theme bundle file(s):`,
        ...bundleMissing,
      ].join('\n');

      strictEqual(bundleMissing.length, 0, bundleMessage);

      return;
    });

    it(`'${demoName}' localizes footer copyright for every deep locale`, async () => {
      const copyrightMissing: Tests_LocaleCoverage_LocaleCoverage_CopyrightMissing = [];

      for (const locale of deepLocales) {
        const currentCopyrightLocale: Tests_LocaleCoverage_LocaleCoverage_CurrentCopyrightLocale = locale;
        const footerJsonPath: Tests_LocaleCoverage_LocaleCoverage_FooterJsonPath = resolve(getDemoRoot(demoName), 'i18n', currentCopyrightLocale, 'docusaurus-theme-nova', 'footer.json');
        const codeJsonPath: Tests_LocaleCoverage_LocaleCoverage_CodeJsonPath = resolve(getDemoRoot(demoName), 'i18n', currentCopyrightLocale, 'code.json');
        const footerBundle: Tests_LocaleCoverage_LocaleCoverage_FooterBundle = JSON.parse(await readFile(footerJsonPath, 'utf-8')) as Tests_LocaleCoverage_LocaleCoverage_FooterBundle;
        const codeBundle: Tests_LocaleCoverage_LocaleCoverage_CodeBundle = JSON.parse(await readFile(codeJsonPath, 'utf-8')) as Tests_LocaleCoverage_LocaleCoverage_CodeBundle;
        const footerCopyrightEntry: Tests_LocaleCoverage_LocaleCoverage_FooterCopyrightEntry = footerBundle['copyright'];
        const codeCopyrightEntry: Tests_LocaleCoverage_LocaleCoverage_CodeCopyrightEntry = codeBundle['theme.footer.copyright'];
        const footerCopyright: Tests_LocaleCoverage_LocaleCoverage_FooterCopyright = (footerCopyrightEntry !== undefined) ? footerCopyrightEntry['message'] : undefined;
        const codeCopyright: Tests_LocaleCoverage_LocaleCoverage_CodeCopyright = (codeCopyrightEntry !== undefined) ? codeCopyrightEntry['message'] : undefined;
        const hasFooterCopyright: Tests_LocaleCoverage_LocaleCoverage_HasFooterCopyright = (footerCopyright !== undefined) && (footerCopyright.trim() !== '');
        const hasCodeCopyright: Tests_LocaleCoverage_LocaleCoverage_HasCodeCopyright = (codeCopyright !== undefined) && (codeCopyright.trim() !== '');

        if (hasFooterCopyright === false && hasCodeCopyright === false) {
          copyrightMissing.push(`  - i18n/${currentCopyrightLocale} (missing footer.json "copyright" and code.json "theme.footer.copyright")`);
        }
      }

      const copyrightMessage: Tests_LocaleCoverage_LocaleCoverage_CopyrightMessage = [
        `'${demoName}' is missing localized footer copyright in ${copyrightMissing.length} deep locale(s):`,
        ...copyrightMissing,
      ].join('\n');

      strictEqual(copyrightMissing.length, 0, copyrightMessage);

      return;
    });

    it(`'${demoName}' declares the same locale set as every other demo`, () => {
      const baseline: Tests_LocaleCoverage_LocaleCoverage_Baseline = declaredByDemo.get(demoNames[0] ?? '') ?? [];
      const baselineDeclared: Tests_LocaleCoverage_LocaleCoverage_BaselineDeclared = declaredByDemo.get(demoName) ?? [];

      deepStrictEqual(baselineDeclared, baseline);

      return;
    });

    it(`'${demoName}' configures search languages for every deep locale`, () => {
      const searchConfig: Tests_LocaleCoverage_LocaleCoverage_SearchConfig = searchConfigByDemo.get(demoName) ?? {};
      const searchLanguages: Tests_LocaleCoverage_LocaleCoverage_SearchLanguages = (Array.isArray(searchConfig['language']) === true) ? searchConfig['language'] as Tests_LocaleCoverage_LocaleCoverage_SearchLanguages : [];
      const requiredSearchLanguages: Tests_LocaleCoverage_LocaleCoverage_RequiredSearchLanguages = [
        'en',
        'ar',
        'zh',
      ];
      const searchLanguageMissing: Tests_LocaleCoverage_LocaleCoverage_SearchLanguageMissing = requiredSearchLanguages.filter((code) => searchLanguages.includes(code) === false);
      const searchMessage: Tests_LocaleCoverage_LocaleCoverage_SearchMessage = `'${demoName}' search.language is missing: ${searchLanguageMissing.join(', ')}`;

      strictEqual(searchLanguageMissing.length, 0, searchMessage);

      return;
    });

    it(`'${demoName}' preserves canonical frontmatter tags across every deep locale`, async () => {
      const tagFiles: Tests_LocaleCoverage_LocaleCoverage_TagFiles = await listFiles(resolve(getDemoRoot(demoName), 'i18n'));
      const tagMismatches: Tests_LocaleCoverage_LocaleCoverage_TagMismatches = [];

      for (const locale of deepLocales) {
        const tagCurrentLocale: Tests_LocaleCoverage_LocaleCoverage_TagCurrentLocale = locale;
        const tagPrefixDocsCurrent: Tests_LocaleCoverage_LocaleCoverage_TagPrefixDocsCurrent = `${tagCurrentLocale}/docusaurus-plugin-content-docs/current/`;
        const tagPrefixDocsVersion: Tests_LocaleCoverage_LocaleCoverage_TagPrefixDocsVersion = `${tagCurrentLocale}/docusaurus-plugin-content-docs/version-`;
        const tagPrefixBlog: Tests_LocaleCoverage_LocaleCoverage_TagPrefixBlog = `${tagCurrentLocale}/docusaurus-plugin-content-blog/`;

        for (const file of tagFiles) {
          const tagCurrentFile: Tests_LocaleCoverage_LocaleCoverage_TagCurrentFile = file;

          if (tagCurrentFile.endsWith('.mdx') === false && tagCurrentFile.endsWith('.md') === false) {
            continue;
          }

          let tagSourcePath: Tests_LocaleCoverage_LocaleCoverage_TagSourcePath = undefined;

          if (tagCurrentFile.startsWith(tagPrefixDocsCurrent) === true) {
            const tagDocsCurrentRelativePath: Tests_LocaleCoverage_LocaleCoverage_TagDocsCurrentRelativePath = tagCurrentFile.slice(tagPrefixDocsCurrent.length);

            tagSourcePath = resolve(getDemoRoot(demoName), 'docs', tagDocsCurrentRelativePath);
          } else if (tagCurrentFile.startsWith(tagPrefixDocsVersion) === true) {
            const tagDocsVersionRelativePath: Tests_LocaleCoverage_LocaleCoverage_TagDocsVersionRelativePath = tagCurrentFile.slice(`${tagCurrentLocale}/docusaurus-plugin-content-docs/`.length);

            tagSourcePath = resolve(getDemoRoot(demoName), 'versioned_docs', tagDocsVersionRelativePath);
          } else if (tagCurrentFile.startsWith(tagPrefixBlog) === true) {
            const tagBlogRelativePath: Tests_LocaleCoverage_LocaleCoverage_TagBlogRelativePath = tagCurrentFile.slice(tagPrefixBlog.length);

            tagSourcePath = resolve(getDemoRoot(demoName), 'blog', tagBlogRelativePath);
          }

          if (tagSourcePath === undefined || existsSync(tagSourcePath) === false) {
            continue;
          }

          const tagLocalizedPath: Tests_LocaleCoverage_LocaleCoverage_TagLocalizedPath = resolve(getDemoRoot(demoName), 'i18n', tagCurrentFile);
          const tagSourceContent: Tests_LocaleCoverage_LocaleCoverage_TagSourceContent = await readFile(tagSourcePath, 'utf-8');
          const tagLocalizedContent: Tests_LocaleCoverage_LocaleCoverage_TagLocalizedContent = await readFile(tagLocalizedPath, 'utf-8');
          const tagSourceTags: Tests_LocaleCoverage_LocaleCoverage_TagSourceTags = extractFrontmatterTags(tagSourceContent);
          const tagLocalizedTags: Tests_LocaleCoverage_LocaleCoverage_TagLocalizedTags = extractFrontmatterTags(tagLocalizedContent);

          if (JSON.stringify(tagLocalizedTags) !== JSON.stringify(tagSourceTags)) {
            tagMismatches.push(`  - i18n/${tagCurrentFile}: expected [${tagSourceTags.join(', ')}] but found [${tagLocalizedTags.join(', ')}]`);
          }
        }
      }

      const tagMessage: Tests_LocaleCoverage_LocaleCoverage_TagMessage = [
        `'${demoName}' has ${tagMismatches.length} translated file(s) with non-canonical frontmatter tags:`,
        ...tagMismatches,
      ].join('\n');

      strictEqual(tagMismatches.length, 0, tagMessage);

      return;
    });
  }

  return;
});
