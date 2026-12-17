/**
 * Generates the placeholder gallery images in src/assets/gallery.
 * Run once with: node scripts/generate-gallery-images.mjs
 */
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(__dirname, "../src/assets/gallery");

const images = {
  "orbit.png": {
    width: 1200,
    height: 1500,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1500" viewBox="0 0 1200 1500">
      <defs>
        <radialGradient id="g" cx="50%" cy="36%" r="78%">
          <stop offset="0%" stop-color="#343434"/>
          <stop offset="55%" stop-color="#101010"/>
          <stop offset="100%" stop-color="#030303"/>
        </radialGradient>
      </defs>
      <rect width="1200" height="1500" fill="url(#g)"/>
      <g fill="#ffffff" fill-opacity=".55">
        <circle cx="140" cy="180" r="2"/><circle cx="1020" cy="240" r="1.5"/>
        <circle cx="880" cy="120" r="2"/><circle cx="240" cy="360" r="1.5"/>
        <circle cx="1090" cy="520" r="1.5"/><circle cx="90" cy="700" r="2"/>
      </g>
      <g fill="none" stroke="#ffffff" stroke-opacity=".22" stroke-width="2">
        <circle cx="600" cy="560" r="380"/>
        <circle cx="600" cy="560" r="280"/>
        <circle cx="600" cy="560" r="180"/>
      </g>
      <circle cx="600" cy="560" r="92" fill="#f5f5f5"/>
      <circle cx="632" cy="528" r="92" fill="#0b0b0b"/>
      <path d="M0 1190 C 280 1030, 760 1330, 1200 1120 L1200 1500 L0 1500 Z" fill="#0a0a0a"/>
      <path d="M0 1260 C 320 1160, 800 1390, 1200 1210" fill="none" stroke="#ffffff" stroke-opacity=".25" stroke-width="2"/>
      <g stroke="#ffffff" stroke-opacity=".16" stroke-width="1.5">
        <line x1="0" y1="1360" x2="1200" y2="1360"/>
        <line x1="0" y1="1410" x2="1200" y2="1410"/>
      </g>
    </svg>`,
  },
  "paper-waves.png": {
    width: 1200,
    height: 900,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900" viewBox="0 0 1200 900">
      <rect width="1200" height="900" fill="#f1f0ec"/>
      <g fill="none" stroke="#111111" stroke-opacity=".55" stroke-width="2">
        ${Array.from({ length: 18 }, (_, i) => {
          const y = 90 + i * 42;
          return `<path d="M-40 ${y} C 220 ${y - 90}, 380 ${y + 110}, 620 ${y + 10} S 1010 ${y - 80}, 1240 ${y + 40}"/>`;
        }).join("")}
      </g>
      <circle cx="880" cy="250" r="128" fill="#111111"/>
      <circle cx="880" cy="250" r="190" fill="none" stroke="#111111" stroke-opacity=".35" stroke-width="2"/>
      <rect x="90" y="690" width="240" height="10" fill="#111111"/>
    </svg>`,
  },
  "grid-study.png": {
    width: 1200,
    height: 1200,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200" viewBox="0 0 1200 1200">
      <rect width="1200" height="1200" fill="#fafafa"/>
      <g stroke="#111111" stroke-opacity=".12" stroke-width="1">
        ${Array.from({ length: 11 }, (_, i) => `<line x1="${i * 120}" y1="0" x2="${i * 120}" y2="1200"/>`).join("")}
        ${Array.from({ length: 11 }, (_, i) => `<line x1="0" y1="${i * 120}" x2="1200" y2="${i * 120}"/>`).join("")}
      </g>
      <rect x="120" y="120" width="360" height="360" fill="#111111"/>
      <circle cx="840" cy="300" r="180" fill="none" stroke="#111111" stroke-width="3"/>
      <rect x="600" y="600" width="240" height="480" fill="#d9d9d9"/>
      <rect x="120" y="720" width="360" height="180" fill="none" stroke="#111111" stroke-width="3"/>
      <circle cx="360" cy="960" r="60" fill="#111111"/>
      <path d="M960 600 L1080 840 L840 840 Z" fill="#111111"/>
      <rect x="600" y="120" width="120" height="120" fill="none" stroke="#111111" stroke-width="3"/>
    </svg>`,
  },
  "night-ridge.png": {
    width: 1600,
    height: 900,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 1600 900">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1f1f1f"/>
          <stop offset="70%" stop-color="#080808"/>
          <stop offset="100%" stop-color="#020202"/>
        </linearGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#sky)"/>
      <g fill="#ffffff">
        <circle cx="180" cy="130" r="2" fill-opacity=".8"/><circle cx="420" cy="90" r="1.4" fill-opacity=".6"/>
        <circle cx="740" cy="180" r="1.8" fill-opacity=".7"/><circle cx="1040" cy="110" r="1.5" fill-opacity=".7"/>
        <circle cx="1300" cy="220" r="2" fill-opacity=".8"/><circle cx="1480" cy="120" r="1.2" fill-opacity=".5"/>
        <circle cx="900" cy="70" r="1.2" fill-opacity=".5"/><circle cx="280" cy="280" r="1.2" fill-opacity=".4"/>
      </g>
      <circle cx="1180" cy="220" r="84" fill="#f0f0f0"/>
      <circle cx="1212" cy="200" r="84" fill="#0c0c0c"/>
      <path d="M0 640 L240 500 L430 610 L640 420 L900 640 L1110 470 L1330 610 L1600 500 L1600 900 L0 900 Z" fill="#141414"/>
      <path d="M0 740 L300 610 L560 740 L800 600 L1080 760 L1360 650 L1600 720 L1600 900 L0 900 Z" fill="#070707"/>
      <g stroke="#ffffff" stroke-opacity=".2" stroke-width="1.5">
        <line x1="0" y1="820" x2="1600" y2="820"/>
        <line x1="0" y1="850" x2="1600" y2="850"/>
      </g>
    </svg>`,
  },
  "studio-light.png": {
    width: 900,
    height: 1350,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1350" viewBox="0 0 900 1350">
      <defs>
        <linearGradient id="wall" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f7f7f5"/>
          <stop offset="100%" stop-color="#cfcfcb"/>
        </linearGradient>
      </defs>
      <rect width="900" height="1350" fill="url(#wall)"/>
      <rect x="0" y="0" width="130" height="1350" fill="#111111"/>
      <rect x="170" y="0" width="46" height="1350" fill="#111111"/>
      <rect x="760" y="0" width="140" height="1350" fill="#111111"/>
      <rect x="300" y="230" width="360" height="520" fill="#ffffff" stroke="#111111" stroke-width="3"/>
      <rect x="330" y="260" width="300" height="460" fill="#e6e6e2"/>
      <circle cx="480" cy="490" r="86" fill="#111111"/>
      <rect x="330" y="900" width="300" height="16" fill="#111111"/>
      <rect x="330" y="950" width="180" height="8" fill="#111111" fill-opacity=".55"/>
      <rect x="330" y="980" width="230" height="8" fill="#111111" fill-opacity=".35"/>
    </svg>`,
  },
  "signal.png": {
    width: 1200,
    height: 1000,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1000" viewBox="0 0 1200 1000">
      <rect width="1200" height="1000" fill="#090909"/>
      <g stroke="#ffffff" stroke-opacity=".1" stroke-width="1">
        ${Array.from({ length: 13 }, (_, i) => `<line x1="0" y1="${i * 80 + 40}" x2="1200" y2="${i * 80 + 40}"/>`).join("")}
      </g>
      <path d="M0 520 C 150 520, 180 380, 300 420 S 440 700, 560 560 S 700 280, 820 480 S 1010 620, 1200 380"
        fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
      <path d="M0 560 C 150 560, 180 440, 300 470 S 440 730, 560 600 S 700 330, 820 520 S 1010 660, 1200 430"
        fill="none" stroke="#ffffff" stroke-opacity=".25" stroke-width="2" stroke-linecap="round"/>
      <g fill="#ffffff">
        <circle cx="300" cy="420" r="9"/><circle cx="560" cy="560" r="9"/>
        <circle cx="820" cy="480" r="9"/>
      </g>
      <circle cx="960" cy="240" r="120" fill="none" stroke="#ffffff" stroke-opacity=".35" stroke-width="2"/>
      <circle cx="960" cy="240" r="58" fill="#ffffff"/>
      <rect x="70" y="860" width="200" height="6" fill="#ffffff"/>
      <rect x="70" y="886" width="120" height="6" fill="#ffffff" fill-opacity=".45"/>
    </svg>`,
  },
};

await sharp({
  create: {
    width: 1,
    height: 1,
    channels: 3,
    background: "#ffffff",
  },
})
  .png()
  .toBuffer();

for (const [filename, { width, height, svg }] of Object.entries(images)) {
  const target = path.join(outDir, filename);
  await sharp(Buffer.from(svg))
    .resize(width, height)
    .png({ compressionLevel: 9, palette: false })
    .toFile(target);
  console.log(`generated ${path.relative(process.cwd(), target)} (${width}x${height})`);
}
