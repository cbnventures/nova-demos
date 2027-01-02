/**
 * Tests - Locale Coverage - Demo Names.
 *
 * @since 2026.8.0
 */
export type Tests_LocaleCoverage_DemoNames = string[];

/**
 * Tests - Locale Coverage - Declared By Demo.
 *
 * @since 2026.8.0
 */
export type Tests_LocaleCoverage_DeclaredByDemo = Map<string, string[]>;

/**
 * Tests - Locale Coverage - Locale Configs By Demo.
 *
 * @since 2026.8.0
 */
export type Tests_LocaleCoverage_LocaleConfigsByDemo = Map<string, Record<string, unknown>>;

/**
 * Tests - Locale Coverage - Default Locale By Demo.
 *
 * @since 2026.8.0
 */
export type Tests_LocaleCoverage_DefaultLocaleByDemo = Map<string, string>;

/**
 * Tests - Locale Coverage - Search Config By Demo.
 *
 * @since 2027.1.1
 */
export type Tests_LocaleCoverage_SearchConfigByDemo = Map<string, Record<string, unknown>>;

/**
 * Tests - Locale Coverage - Config.
 *
 * @since 2026.8.0
 */
export type Tests_LocaleCoverage_Config = Record<string, unknown>;

/**
 * Tests - Locale Coverage - I18n.
 *
 * @since 2026.8.0
 */
export type Tests_LocaleCoverage_I18n = Record<string, unknown>;

/**
 * Tests - Locale Coverage - Presets.
 *
 * @since 2027.1.1
 */
export type Tests_LocaleCoverage_Presets = [string, Record<string, unknown>][];

export type Tests_LocaleCoverage_PresetEntry = [string, Record<string, unknown>] | undefined;

export type Tests_LocaleCoverage_PresetOptions = Record<string, unknown>;

export type Tests_LocaleCoverage_SearchConfig = Record<string, unknown>;

/**
 * Tests - Locale Coverage - Extract Frontmatter Tags.
 *
 * @since 2027.1.1
 */
export type Tests_LocaleCoverage_ExtractFrontmatterTags_FileContent = string;

export type Tests_LocaleCoverage_ExtractFrontmatterTags_Returns = string[];

export type Tests_LocaleCoverage_ExtractFrontmatterTags_Lines = string[];

export type Tests_LocaleCoverage_ExtractFrontmatterTags_Tags = string[];

export type Tests_LocaleCoverage_ExtractFrontmatterTags_InFrontmatter = boolean;

export type Tests_LocaleCoverage_ExtractFrontmatterTags_InTags = boolean;

export type Tests_LocaleCoverage_ExtractFrontmatterTags_Line = string;

/**
 * Tests - Locale Coverage - Deep Locales.
 *
 * @since 2026.8.0
 */
export type Tests_LocaleCoverage_DeepLocales = string[];

/**
 * Tests - Locale Coverage - Theme Bundle Files.
 *
 * @since 2026.8.0
 */
export type Tests_LocaleCoverage_ThemeBundleFiles = string[];

/**
 * Tests - Locale Coverage - Locale Coverage.
 *
 * @since 2026.8.0
 */
export type Tests_LocaleCoverage_LocaleCoverage_Declared = string[];

export type Tests_LocaleCoverage_LocaleCoverage_LocaleConfigs = Record<string, unknown>;

export type Tests_LocaleCoverage_LocaleCoverage_Locale = string;

export type Tests_LocaleCoverage_LocaleCoverage_DirectoryEntries = string[];

export type Tests_LocaleCoverage_LocaleCoverage_CodeDeclared = string[];

export type Tests_LocaleCoverage_LocaleCoverage_Files = string[];

export type Tests_LocaleCoverage_LocaleCoverage_Missing = string[];

export type Tests_LocaleCoverage_LocaleCoverage_CurrentLocale = string;

export type Tests_LocaleCoverage_LocaleCoverage_Message = string;

export type Tests_LocaleCoverage_LocaleCoverage_ExplicitLocales = string[];

export type Tests_LocaleCoverage_LocaleCoverage_EntryMissing = string[];

export type Tests_LocaleCoverage_LocaleCoverage_CurrentEntryLocale = string;

export type Tests_LocaleCoverage_LocaleCoverage_LocaleEntry = Record<string, unknown> | undefined;

export type Tests_LocaleCoverage_LocaleCoverage_EntryMessage = string;

export type Tests_LocaleCoverage_LocaleCoverage_RtlLocaleConfigs = Record<string, unknown>;

export type Tests_LocaleCoverage_LocaleCoverage_RtlLocaleEntry = Record<string, unknown> | undefined;

export type Tests_LocaleCoverage_LocaleCoverage_BundleFiles = string[];

export type Tests_LocaleCoverage_LocaleCoverage_BundleMissing = string[];

export type Tests_LocaleCoverage_LocaleCoverage_CurrentBundleLocale = string;

export type Tests_LocaleCoverage_LocaleCoverage_CurrentBundleFile = string;

export type Tests_LocaleCoverage_LocaleCoverage_BundleMessage = string;

export type Tests_LocaleCoverage_LocaleCoverage_CopyrightMissing = string[];

export type Tests_LocaleCoverage_LocaleCoverage_CurrentCopyrightLocale = string;

export type Tests_LocaleCoverage_LocaleCoverage_FooterJsonPath = string;

export type Tests_LocaleCoverage_LocaleCoverage_CodeJsonPath = string;

export type Tests_LocaleCoverage_LocaleCoverage_FooterBundle = Record<string, Record<string, string>>;

export type Tests_LocaleCoverage_LocaleCoverage_CodeBundle = Record<string, Record<string, string>>;

export type Tests_LocaleCoverage_LocaleCoverage_FooterCopyrightEntry = Record<string, string> | undefined;

export type Tests_LocaleCoverage_LocaleCoverage_CodeCopyrightEntry = Record<string, string> | undefined;

export type Tests_LocaleCoverage_LocaleCoverage_FooterCopyright = string | undefined;

export type Tests_LocaleCoverage_LocaleCoverage_CodeCopyright = string | undefined;

export type Tests_LocaleCoverage_LocaleCoverage_HasFooterCopyright = boolean;

export type Tests_LocaleCoverage_LocaleCoverage_HasCodeCopyright = boolean;

export type Tests_LocaleCoverage_LocaleCoverage_CopyrightMessage = string;

export type Tests_LocaleCoverage_LocaleCoverage_Baseline = string[];

export type Tests_LocaleCoverage_LocaleCoverage_BaselineDeclared = string[];

export type Tests_LocaleCoverage_LocaleCoverage_SearchConfig = Record<string, unknown>;

export type Tests_LocaleCoverage_LocaleCoverage_SearchLanguages = string[];

export type Tests_LocaleCoverage_LocaleCoverage_RequiredSearchLanguages = string[];

export type Tests_LocaleCoverage_LocaleCoverage_SearchLanguageMissing = string[];

export type Tests_LocaleCoverage_LocaleCoverage_SearchMessage = string;

export type Tests_LocaleCoverage_LocaleCoverage_TagFiles = string[];

export type Tests_LocaleCoverage_LocaleCoverage_TagMismatches = string[];

export type Tests_LocaleCoverage_LocaleCoverage_TagCurrentLocale = string;

export type Tests_LocaleCoverage_LocaleCoverage_TagPrefixDocsCurrent = string;

export type Tests_LocaleCoverage_LocaleCoverage_TagPrefixDocsVersion = string;

export type Tests_LocaleCoverage_LocaleCoverage_TagPrefixBlog = string;

export type Tests_LocaleCoverage_LocaleCoverage_TagCurrentFile = string;

export type Tests_LocaleCoverage_LocaleCoverage_TagSourcePath = string | undefined;

export type Tests_LocaleCoverage_LocaleCoverage_TagDocsCurrentRelativePath = string;

export type Tests_LocaleCoverage_LocaleCoverage_TagDocsVersionRelativePath = string;

export type Tests_LocaleCoverage_LocaleCoverage_TagBlogRelativePath = string;

export type Tests_LocaleCoverage_LocaleCoverage_TagLocalizedPath = string;

export type Tests_LocaleCoverage_LocaleCoverage_TagSourceContent = string;

export type Tests_LocaleCoverage_LocaleCoverage_TagLocalizedContent = string;

export type Tests_LocaleCoverage_LocaleCoverage_TagSourceTags = string[];

export type Tests_LocaleCoverage_LocaleCoverage_TagLocalizedTags = string[];

export type Tests_LocaleCoverage_LocaleCoverage_TagMessage = string;
