import sharp from "sharp";
import fs from "node:fs";
const svg = fs.readFileSync("public/assets/favicon.svg");
for (const size of [192, 512, 180]) {
  const name = size === 180 ? "apple-touch-icon.png" : `icon-${size}.png`;
  await sharp(svg, { density: 384 }).resize(size, size).png().toFile(`public/assets/${name}`);
  console.log("wrote", name);
}
