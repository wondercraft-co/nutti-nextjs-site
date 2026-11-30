import { useLocale } from "next-intl";
import MainFooter from "@/components/atoms/MainFooter";
import MainNavigation from "@/components/atoms/MainNavigation";
import LanguageSuggestion from "@/components/atoms/LanguageSuggestion";
import { getPathname } from "@/i18n/navigation";
import { publishedLocales } from "@/i18n/routing";
import { localePaths, type LocaleHrefs } from "@/utils/seo";
import type { LanguageSwitch } from "@/utils/language";

interface IMainLayoutProps {
  children: React.ReactNode;
  /** This page's versions per locale; the language switch falls back to the other locale's home */
  alternates?: LocaleHrefs;
}

const MainLayout = ({ children, alternates = {} }: IMainLayoutProps) => {
  const locale = useLocale();
  const paths = localePaths(alternates);
  const target = publishedLocales.find((l) => l !== locale);
  const exactPath = target && paths[target];
  const languageSwitch: LanguageSwitch | undefined = target && {
    locale: target,
    path: exactPath ?? getPathname({ locale: target, href: "/" }),
  };

  return (
    <>
      <MainNavigation languageSwitch={languageSwitch} />
      <main>{children}</main>
      <MainFooter languageSwitch={languageSwitch} />
      {target && exactPath && <LanguageSuggestion locale={target} path={exactPath} />}
    </>
  );
};
export default MainLayout;
