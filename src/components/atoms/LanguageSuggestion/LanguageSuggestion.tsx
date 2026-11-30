"use client";
import { Languages, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState, useSyncExternalStore } from "react";
import type { Locale } from "@/i18n/routing";

const STORAGE_KEY = "nutti-language-suggestion-dismissed";

interface LanguageSuggestionProps {
  /** Locale to suggest; shown only to browsers whose preferred language is this one */
  locale: Locale;
  path: string;
}

function prefersLocale(locale: Locale) {
  const preferred = navigator.languages?.[0] ?? navigator.language;
  if (!preferred.toLowerCase().startsWith(locale)) return false;
  try {
    return !localStorage.getItem(STORAGE_KEY);
  } catch {
    // Storage blocked: show the suggestion anyway
    return true;
  }
}

const subscribe = (onChange: () => void) => {
  window.addEventListener("languagechange", onChange);
  return () => window.removeEventListener("languagechange", onChange);
};

// A suggestion, never a redirect: crawlers and people sharing links must always get the URL they asked for
export default function LanguageSuggestion({ locale, path }: LanguageSuggestionProps) {
  const t = useTranslations("LanguageSuggestion");
  const prefers = useSyncExternalStore(subscribe, () => prefersLocale(locale), () => false);
  const [dismissed, setDismissed] = useState(false);
  const visible = prefers && !dismissed;

  const dismiss = () => {
    setDismissed(true);
    try {
      localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Storage blocked: dismissal lasts for this page view only
    }
  };

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label={t("label")}
      lang={locale}
      className="fixed inset-x-3 bottom-3 z-40 flex items-center gap-3 rounded-2xl bg-b-red-dark p-3 pl-4 text-white shadow-2xl motion-safe:animate-[rise_400ms_cubic-bezier(0.2,0.7,0.2,1)_both] sm:inset-x-auto sm:right-5 sm:bottom-5 sm:max-w-sm"
    >
      <Languages aria-hidden className="size-5 shrink-0" />
      <p className="text-sm leading-snug">{t("text")}</p>
      <a
        href={path}
        hrefLang={locale}
        className="shrink-0 rounded-full bg-white px-3 py-1.5 text-sm font-semibold text-b-red-dark transition-colors hover:bg-b-pink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        {t("cta")}
      </a>
      <button
        type="button"
        onClick={dismiss}
        aria-label={t("dismiss")}
        className="flex size-8 shrink-0 items-center justify-center rounded-full hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white"
      >
        <X aria-hidden className="size-4" />
      </button>
    </div>
  );
}
