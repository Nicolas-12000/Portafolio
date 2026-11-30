import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

/** Español por defecto; negociación Accept-Language → `/en` si aplica (DESIGN.md §9). */
export default createMiddleware(routing);

export const config = {
  // Todo menos API, internos de Next/Vercel, archivos con extensión e imágenes Open Graph
  // (las de /es/… no deben redirigir: algunos lectores de vistas previas no siguen el 307).
  matcher: "/((?!api|trpc|_next|_vercel|.*opengraph-image|.*\\..*).*)",
};
