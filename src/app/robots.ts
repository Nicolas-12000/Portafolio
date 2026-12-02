import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// Robots.txt es una petición, no una barrera: lo respetan los rastreadores serios y lo ignoran los maliciosos.
// Política: buscadores y asistentes que citan el sitio (lo que ve un reclutador) sí; entrenamiento de modelos no.
const TRAINING_BOTS = [
  "GPTBot", // OpenAI, entrenamiento
  "ClaudeBot", // Anthropic, entrenamiento
  "Google-Extended", // Google, entrenamiento de Gemini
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
