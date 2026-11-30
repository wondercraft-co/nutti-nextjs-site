import type { Locale } from "@/i18n/routing";

/** Link to the current page (or the home page) in the other language */
export type LanguageSwitch = { locale: Locale; path: string };
