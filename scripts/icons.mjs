import { icons, paths } from "../icons.mjs";
import sharp from "sharp";
const tiles = Object.keys(icons)
  .map((name, i) => {
    const x = 24 + (i % 4) * 178,
      y = 74 + Math.floor(i / 4) * 152;
    return `<g transform="translate(${x},${y})"><rect width="164" height="138" fill="#ffffff" stroke="#c6cbdf" stroke-width="2"/><g transform="translate(42,10) scale(5)">${paths(
      name,
    )
      .map(({ d, fill }) => `<path d="${d}" fill="${fill}"/>`)
      .join(
        "",
      )}</g><text x="82" y="119" text-anchor="middle" font-size="18">${name}</text></g>`;
  })
  .join("");
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="746" height="692" font-family="monospace" fill="#30314c"><rect width="100%" height="100%" fill="#eef0fb"/><rect width="746" height="54" fill="#343454"/><text x="24" y="35" fill="white" font-size="24" font-weight="bold">KogaChat</text><text x="720" y="34" text-anchor="end" font-size="18" fill="#99ead6">16 × 16 px</text>${tiles}</svg>`;
await sharp(Buffer.from(svg)).png().toFile("public/kogachat-icons.png");
