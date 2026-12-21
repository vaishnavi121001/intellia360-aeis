import { readFileSync, writeFileSync } from "node:fs";
const src = readFileSync("src/data/imagePrompts.ts", "utf8");

const hsMatch = src.match(/const HOUSE_STYLE =\s*"([^"]+)"/);
const houseStyle = hsMatch ? hsMatch[1] : "";

// Match any shape — don't require "}" right after the backtick.
const re = /\{\s*slug:\s*"([^"]+)",\s*alt:\s*"([^"]+)",\s*ratio:\s*"([^"]+)",\s*prompt:\s*`([^`]+)`/g;
const items = [];
let m;
while ((m = re.exec(src)) !== null) {
  items.push({
    slug: m[1], alt: m[2], ratio: m[3],
    prompt: m[4].replace(/\$\{HOUSE_STYLE\}/g, "[house style]"),
  });
}

const groups = {};
for (const it of items) { (groups[it.slug.split("/")[0]] ||= []).push(it); }

let out = "# IMAGE PROMPTS — Intellia360 Learning Modules\n\n";
out += "Place generated images at `public/learn/images/{slug}.png` (PNG, any size — the component sizes them to fit).\n\n";
out += "The `<ModuleImage slug=\"...\">` component will show the real image when present and a labelled placeholder when missing, so content stays usable while images are being produced.\n\n";
out += "## House style (used in every prompt)\n\n";
out += `> ${houseStyle}\n\n`;
out += "Where a prompt below says **[house style]**, paste the paragraph above at the start of the prompt.\n\n";
out += `Total images: **${items.length}**\n\n`;
out += "## Checklist\n\n";
out += "| | Slug | Ratio | Alt |\n|---|---|---|---|\n";
for (const it of items) out += `| ☐ | \`${it.slug}\` | ${it.ratio} | ${it.alt} |\n`;
out += "\n---\n\n";
const groupLabel = (g) => ({
  reading: "Reading Comprehension stories",
  vocab: "Vocabulary flashcards",
  writing: "Writing picture scenes",
  listening: "Listening picture-match icons",
  speaking: "Speaking prompts",
  grammar: "Grammar cards",
})[g] || g;
for (const [grp, list] of Object.entries(groups)) {
  out += `## ${groupLabel(grp)} (${list.length})\n\n`;
  for (const it of list) {
    out += `### \`${it.slug}\`  —  ratio **${it.ratio}**\n\n`;
    out += `**Alt text:** ${it.alt}\n\n`;
    out += `**File:** \`public/learn/images/${it.slug}.png\`\n\n`;
    out += "**Prompt:**\n\n";
    out += `> ${it.prompt.replace(/\n/g, " ").replace(/\s+/g, " ").trim()}\n\n`;
    out += "---\n\n";
  }
}
writeFileSync("IMAGE_PROMPTS.md", out);
console.log(`Wrote IMAGE_PROMPTS.md with ${items.length} entries.`);
