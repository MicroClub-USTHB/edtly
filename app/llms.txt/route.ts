import { cacheLife } from "next/cache";
import { site } from "@/lib/site";
import { getProgrammes } from "@/lib/timetable/data";
import { levelLabel, localized, sectionPath } from "@/lib/timetable/paths";

/** llms.txt (llmstxt.org): a plain summary for AI answer engines. Same layout as USTHB Library's. */
async function llmsText() {
  "use cache";
  cacheLife("max");

  const programmes = (await getProgrammes()).flatMap(
    ({ system, level, speciality, sections }) => {
      const first = sections.find((s) => s.sessions.length > 0);
      if (!first) return [];
      const path = sectionPath({
        system,
        level,
        speciality: speciality.id,
        section: first.id,
      });
      return [
        `- [${levelLabel(level)} ${speciality.name}](${site.url}${localized("en", path)}): lectures, TD and TP by section and group`,
      ];
    },
  );

  return [
    `# ${site.name}`,
    "",
    "> Your USTHB Computer Science timetable, LMD and Engineering: lectures, TD and TP for your group. Free, no account, works offline.",
    "",
    "An unofficial, fast viewer of the timetables the USTHB Faculty of Computer Science publishes as PDF (https://finfo.usthb.dz). Pick your programme, section and group once; Edtly remembers it, shows the next class first and syncs to Google Calendar. No account. Available in English (/en) and French (/fr).",
    "",
    "## Pages",
    "",
    `- [Home](${site.url}/en): pick your programme, section and group`,
    "",
    "## Programmes",
    "",
    ...programmes,
    "",
    "## Data",
    "",
    `- [Sitemap](${site.url}/sitemap.xml)`,
    "",
    "## Related",
    "",
    "- [USTHB Library](https://library.microclub.info/en/): courses, TD and past exams for USTHB Computer Science, from the same family of apps",
    "",
    `Made by ${site.author.name} (${site.author.url}).`,
    "",
  ].join("\n");
}

export async function GET() {
  return new Response(await llmsText(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
