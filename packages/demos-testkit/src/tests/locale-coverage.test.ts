import { deepStrictEqual, strictEqual } from 'node:assert/strict';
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
  Tests_LocaleCoverage_LocaleCoverage_RtlLocaleConfigs,
  Tests_LocaleCoverage_LocaleCoverage_RtlLocaleEntry,
  Tests_LocaleCoverage_ThemeBundleFiles,
} from '../types/tests/locale-coverage.test.d.ts';

const demoNames: Tests_LocaleCoverage_DemoNames = await discoverDemoNames();
const declaredByDemo: Tests_LocaleCoverage_DeclaredByDemo = new Map();
const localeConfigsByDemo: Tests_LocaleCoverage_LocaleConfigsByDemo = new Map();
const defaultLocaleByDemo: Tests_LocaleCoverage_DefaultLocaleByDemo = new Map();

for (const demoName of demoNames) {
  const config: Tests_LocaleCoverage_Config = await loadDemoConfig(demoName);
  const i18n: Tests_LocaleCoverage_I18n = config['i18n'] as Tests_LocaleCoverage_I18n;

  declaredByDemo.set(demoName, (i18n['locales'] as Tests_LocaleCoverage_LocaleCoverage_Declared).slice().sort());

  localeConfigsByDemo.set(demoName, i18n['localeConfigs'] as Tests_LocaleCoverage_LocaleCoverage_LocaleConfigs);

  defaultLocaleByDemo.set(demoName, i18n['defaultLocale'] as Tests_LocaleCoverage_LocaleCoverage_Locale);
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
  }

  return;
});
