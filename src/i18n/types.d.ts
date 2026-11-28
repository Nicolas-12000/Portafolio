import type messages from "../../messages/es.json";
import type { routing } from "./routing";

// Tipado estricto de claves y locales en useTranslations/getTranslations.
declare module "next-intl" {
  interface AppConfig {
    Locale: (typeof routing.locales)[number];
    Messages: typeof messages;
  }
}
