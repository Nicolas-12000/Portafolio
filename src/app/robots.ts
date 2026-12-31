import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// Robots.txt es una petición, no una barrera: lo respetan los rastreadores serios y lo ignoran los maliciosos.
// Política: buscadores y asistentes que citan el sitio (lo que ve un reclutador) sí; entrenamiento de modelos no.
// Excepción: Google-Extended queda permitido. Google usa ese mismo permiso para entrenar y para que Gemini se apoye
// en el sitio al responder, y se prefiere la visibilidad (developers.google.com/crawling/docs/google-extended).
const TRAINING_BOTS = [
  "GPTBot", // OpenAI, entrenamiento
  "ClaudeBot", // Anthropic, entrenamiento
  "Applebot-Extended", // Apple, entrenamiento
  "CCBot", // Common Crawl
  "meta-externalagent", // Meta
  "Bytespider", // ByteDance
  "anthropic-ai", // Anthropic, token anterior a ClaudeBot
  "cohere-ai", // Cohere
  "Diffbot", // Diffbot, datos para modelos
  "omgili", // Webz.io, datos para modelos
];
// Se dejan permitidos a propósito: OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User,
// PerplexityBot y Perplexity-User. Buscan o leen la página cuando alguien pregunta; no entrenan.

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: "/*/dev/" },
      { userAgent: TRAINING_BOTS, disallow: "/" },
    ],
    sitemap: new URL("/sitemap.xml", SITE_URL).toString(),
  };
}
