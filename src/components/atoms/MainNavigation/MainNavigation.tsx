"use client";
import { MessageCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useWindowScroll } from "@uidotdev/usehooks";
import { cn } from "@/utils";
import { contactItem, isNavItemActive, primaryNavItems } from "@/utils/constants";
import useScrollDirection from "@/utils/useScrollDirection";
import MainNavigationMobileMenu from "../MainNavigationMobileMenu";

const MainNavigation = () => {
  const scrollDirection = useScrollDirection();
  const [{ y }] = useWindowScroll();
  const pathname = usePathname();
  const scrolled = (y ?? 0) > 100;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-30 text-b-red-dark transition-all duration-300 motion-reduce:transition-none",
        scrollDirection === "up" ? "translate-y-0" : "-translate-y-full",
        scrolled && "bg-b-back"
      )}
    >
      <div className="container flex items-center justify-between px-5 py-5">
        <Link
          href="/"
          className="rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-b-red-dark"
        >
          <Image src="/nutti-logo.svg" width={136} height={49} alt="Nutti, inicio" priority className="h-auto w-28 md:w-34" />
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-1 md:flex">
          <ul className="flex items-center gap-1">
            {primaryNavItems.map((item) => {
              const active = isNavItemActive(item.href, pathname);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "block rounded-full px-4 py-2 text-lg font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-b-red-dark",
                      active ? "bg-white shadow-sm" : "hover:bg-b-red-dark/5"
                    )}
                  >
                    {item.name}
                  </Link>
                </li>
              );
            })}
          </ul>
          <a
            href={contactItem.href}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 flex items-center gap-2 rounded-full bg-b-red-dark px-5 py-2.5 text-lg font-semibold text-white transition-colors hover:bg-b-pink hover:text-b-red-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-b-red-dark"
          >
            <MessageCircle aria-hidden className="size-4" />
            {contactItem.name}
          </a>
        </nav>

        <MainNavigationMobileMenu />
      </div>
    </header>
  );
};
export default MainNavigation;
