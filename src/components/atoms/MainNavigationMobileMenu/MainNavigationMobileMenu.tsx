"use client";
import * as Dialog from "@radix-ui/react-dialog";
import { Menu, MessageCircle, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { cn } from "@/utils";
import { contactItem, isNavItemActive, primaryNavItems } from "@/utils/constants";

const MainNavigationMobileMenu = () => {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button
          type="button"
          aria-label="Abrir menú"
          className="flex size-11 items-center justify-center rounded-full bg-b-red-dark text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-b-red-dark md:hidden"
        >
          <Menu aria-hidden className="size-5" />
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-b-red-dark/30 backdrop-blur-sm motion-safe:data-[state=open]:animate-overlayShow motion-safe:data-[state=closed]:animate-overlayHide md:hidden" />
        <Dialog.Content className="fixed inset-x-3 top-3 z-50 origin-top rounded-[2rem] bg-b-back p-6 text-b-red-dark shadow-2xl focus:outline-none motion-safe:data-[state=open]:animate-menuIn motion-safe:data-[state=closed]:animate-menuOut md:hidden">
          <div className="flex items-center justify-between">
            <Dialog.Title className="text-sm font-semibold text-b-red-dark/60">Menú</Dialog.Title>
            <Dialog.Close
              aria-label="Cerrar menú"
              className="flex size-11 items-center justify-center rounded-full bg-b-red-dark/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-b-red-dark"
            >
              <X aria-hidden className="size-5" />
            </Dialog.Close>
          </div>
          <Dialog.Description className="sr-only">Navegación principal de Nutti</Dialog.Description>

          <nav aria-label="Principal" className="mt-4">
            <ul className="space-y-1">
              {primaryNavItems.map((item) => {
                const active = isNavItemActive(item.href, pathname);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "block rounded-2xl px-4 py-3 font-display text-4xl focus-visible:outline-2 focus-visible:outline-b-red-dark",
                        active ? "bg-white" : "active:bg-b-red-dark/5"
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
              className="mt-6 flex items-center justify-center gap-2 rounded-full bg-b-red-dark px-6 py-4 text-lg font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-b-red-dark"
            >
              <MessageCircle aria-hidden className="size-5" />
              {contactItem.name} por WhatsApp
            </a>
          </nav>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default MainNavigationMobileMenu;
