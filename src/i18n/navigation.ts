import type { ComponentProps } from "react";
import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

export const { Link, redirect, usePathname, useRouter, getPathname } = createNavigation(routing);

/** Internal href accepted by getPathname (metadata, JSON-LD) */
export type Href = Parameters<typeof getPathname>[0]["href"];
/** Internal href accepted by Link; also allows `hash` */
export type LinkHref = ComponentProps<typeof Link>["href"];
