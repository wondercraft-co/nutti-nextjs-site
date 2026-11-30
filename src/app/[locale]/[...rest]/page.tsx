import { notFound } from "next/navigation";

// Unknown paths reach the locale tree via the proxy rewrite; route them to [locale]/not-found
export default function CatchAll() {
  notFound();
}
