import { Globe, MessageCircle } from "lucide-react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Wave } from "@/components/molecules/ProductPage";
import { catalogFor, productHref } from "@/components/molecules/ProductPage/catalog";
import { Link } from "@/i18n/navigation";
import { primaryNavItems, whatsappUrl } from "@/utils/constants";
import type { LanguageSwitch } from "@/utils/language";

// Lucide ships no brand icons
const social = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/nutti.co",
    path: "M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z",
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/nutti.co/",
    path: "M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z",
  },
];

const linkClass =
  "rounded-sm text-b-back/80 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-b-back";

export default function MainFooter({ languageSwitch }: { languageSwitch?: LanguageSwitch }) {
  const t = useTranslations("Footer");
  const nav = useTranslations("Nav");
  const locale = useLocale();
  return (
    <footer className="text-b-red-dark">
      <Wave />
      <div className="bg-b-red-dark text-b-back">
        <div className="container max-w-6xl px-5 pb-10 pt-12 md:pt-16">
          <div className="grid gap-12 md:grid-cols-[1.2fr_1.4fr_1fr] md:gap-16">
            <div>
              <Link href="/" className="inline-block rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-b-back">
                <Image src="/nutti-logo.svg" width={136} height={49} alt={nav("logoAlt")} className="h-auto w-28 brightness-0 invert" />
              </Link>
              <p className="mt-4 max-w-xs text-lg text-b-back/80">{t("tagline")}</p>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-b-back px-6 py-3 font-semibold text-b-red-dark transition-colors hover:bg-b-pink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-b-back sm:inline-flex sm:w-auto"
              >
                <MessageCircle aria-hidden className="size-5" />
                {nav("contactWhatsapp")}
              </a>
            </div>

            <nav aria-labelledby="footer-cremas">
              <h2 id="footer-cremas" className="font-display text-xl">{t("creams")}</h2>
              <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2">
                {catalogFor(locale).map((p) => (
                  <li key={p.slug}>
                    <Link href={productHref(p, locale)} className={linkClass}>
                      {p.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-labelledby="footer-explora">
              <h2 id="footer-explora" className="font-display text-xl">{t("explore")}</h2>
              <ul className="mt-4 space-y-2">
                {primaryNavItems.map((item) => (
                  <li key={item.key}>
                    <Link href={item.href} className={linkClass}>
                      {nav(item.key)}
                    </Link>
                  </li>
                ))}
                {languageSwitch && (
                  <li>
                    <a href={languageSwitch.path} hrefLang={languageSwitch.locale} lang={languageSwitch.locale} className={`inline-flex items-center gap-1.5 ${linkClass}`}>
                      <Globe aria-hidden className="size-4" />
                      {nav("switchLanguage")}
                    </a>
                  </li>
                )}
              </ul>
              <ul className="mt-6 flex gap-3" aria-label={t("social")}>
                {social.map((s) => (
                  <li key={s.name}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.name}
                      className="flex size-11 items-center justify-center rounded-full bg-b-back/10 transition-colors hover:bg-b-back hover:text-b-red-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-b-back"
                    >
                      <svg aria-hidden viewBox="0 0 24 24" fill="currentColor" className="size-5">
                        <path fillRule="evenodd" clipRule="evenodd" d={s.path} />
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <p className="mt-12 border-t border-b-back/15 pt-6 text-sm text-b-back/60">
            {t("rights", { year: new Date().getFullYear() })}
          </p>
        </div>
      </div>
    </footer>
  );
}
