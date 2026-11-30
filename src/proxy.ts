import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Skip API routes, Next internals and files (anything with a dot: sitemap.xml, images, og/)
  matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
};
