import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const html = fs.readFileSync(path.join(root, "legacy", "index.html"), "utf8");

const svgRegex = /<svg\b[^>]*>[\s\S]*?<\/svg>/g;
const matches = html.match(svgRegex) ?? [];

function openingTag(svg) {
  return svg.slice(0, svg.indexOf(">") + 1);
}
function inner(svg) {
  return svg.slice(svg.indexOf(">") + 1, svg.lastIndexOf("</svg>"));
}
function attr(tag, name) {
  const match = tag.match(new RegExp(`${name}="([^"]*)"`));
  return match ? match[1] : "";
}

const sprite = matches.find((svg) => attr(openingTag(svg), "class").includes("sprite"));
const ukMap = matches.find((svg) => attr(openingTag(svg), "class").includes("uk-map__svg"));
const venue = matches.find((svg) => attr(openingTag(svg), "class").includes("venue__svg"));
const network = matches.find((svg) => attr(openingTag(svg), "viewBox") === "0 0 360 220");
const venueDetail = matches.find((svg) => attr(openingTag(svg), "viewBox") === "0 0 240 160");
const portraits = matches.filter((svg) => attr(openingTag(svg), "viewBox") === "0 0 240 300");

if (!sprite || !ukMap || !venue || !network) {
  throw new Error("Expected SVG blocks were not found in legacy/index.html");
}

function literal(value) {
  return value.replaceAll("\\", "\\\\").replaceAll("`", "\\`").replaceAll("${", "\\${");
}

const portraitAliases = {
  "Illustrated portrait of Haris Iskandar": "haris",
  "Illustrated portrait of Tan Mei Ling": "meiLing",
  "Illustrated portrait of Kavitha Ramasamy": "kavitha",
  "Illustrated portrait of Adam Zulkifli": "adam",
  "Illustrated portrait of Siti Hajar Kamal": "sitiHajar",
  "Illustrated portrait of Daniel Wong Jun Hao": "daniel",
  "Illustrated portrait of Arvin Raj Selvam": "arvin",
  "Illustrated portrait of Jessica Anak Linggi": "jessica",
};

const lines = [
  "// Generated from legacy/index.html. Static, authored SVG used as trusted markup.",
  "// Do not pass user input to these strings.",
  "",
  `export const spriteInner = \`${literal(inner(sprite))}\`;`,
  "",
  `export const ukMapInner = \`${literal(inner(ukMap))}\`;`,
  "",
  `export const venueMapInner = \`${literal(inner(venue))}\`;`,
  "",
  `export const networkDiagramInner = \`${literal(inner(network))}\`;`,
  "",
];

if (venueDetail) {
  lines.push(`export const venueDetailArtInner = \`${literal(inner(venueDetail))}\`;`, "");
}

lines.push("export const portraits: Record<string, string> = {");
for (const portrait of portraits) {
  const alias = portraitAliases[attr(openingTag(portrait), "aria-label")];
  if (!alias) continue;
  lines.push(`  ${alias}: \`${literal(portrait)}\`,`);
}
lines.push("};", "");

fs.writeFileSync(path.join(root, "src", "data", "svg.ts"), lines.join("\n"), "utf8");
console.log(
  `Wrote src/data/svg.ts: sprite ${inner(sprite).length}b, ukMap ${inner(ukMap).length}b, venue ${inner(venue).length}b, network ${inner(network).length}b, portraits ${portraits.length}`,
);
