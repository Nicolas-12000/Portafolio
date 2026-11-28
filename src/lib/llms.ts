import { profile } from "@site/content/profile";
import type { Locale } from "@/i18n/routing";
import type { Case } from "@/lib/content";
import { localePath } from "@/lib/locale-path";
import { SITE_URL } from "@/lib/seo";

const abs = (path: string) => new URL(path, SITE_URL).toString();

/** Formato llms.txt (https://llmstxt.org): título, resumen y listas de enlaces. */
export function llmsText(args: {
  summary: string;
  sections: { locale: Locale; heading: string; cases: readonly Case[] }[];
}) {
  const blocks = args.sections.map(({ locale, heading, cases }) =>
    [
      `## ${heading}`,
      ...cases.map(
        (c) =>
          `- [${c.title}](${abs(localePath(locale, `/casos/${c.slug}`))}): ${c.oneLiner}`,
      ),
      `- [CV](${abs(profile.cv[locale])})`,
    ].join("\n"),
  );
  return `# ${profile.name}\n\n> ${args.summary}\n\n${blocks.join("\n\n")}\n`;
}
