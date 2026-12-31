import { llmsBody, llmsSummary } from "@site/content/llms";
import { FULL_NAME, SITE_URL } from "@/lib/seo";

/** Formato llms.txt (https://llmstxt.org): título, resumen y listas de enlaces, en español y luego en inglés. */
export function llmsText() {
  const text = `# ${FULL_NAME}\n\n> ${llmsSummary}\n\n${llmsBody.es}\n\n${llmsBody.en}\n`;
  return text.replaceAll("](/", `](${SITE_URL}`);
}
