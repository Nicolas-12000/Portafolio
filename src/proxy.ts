import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

/** Español por defecto; negociación Accept-Language → `/en` si aplica (DESIGN.md §9). */
export default createMiddleware(routing);

export const config = {
  // Todo menos API, internos de Next/Vercel y archivos con extensión.
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};
