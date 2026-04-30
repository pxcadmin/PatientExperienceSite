#!/usr/bin/env node
import { writeFileSync, mkdirSync, existsSync, readFileSync, unlinkSync } from "node:fs";
import { execSync } from "node:child_process";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
const OUT_DIR = resolve(ROOT, "client/public/og");
const FONT_PATH = "/tmp/fonts/Nunito-Black.ttf";
const FONT_FAMILY = "Nunito";

if (!existsSync(OUT_DIR)) mkdirSync(OUT_DIR, { recursive: true });

if (!existsSync(FONT_PATH)) {
  console.log("Downloading Nunito font...");
  execSync(
    `mkdir -p /tmp/fonts && curl -sL -o ${FONT_PATH} "https://github.com/google/fonts/raw/main/ofl/nunito/Nunito%5Bwght%5D.ttf"`
  );
}

const fontDataUri = (() => {
  const buf = readFileSync(FONT_PATH);
  return `data:font/ttf;base64,${buf.toString("base64")}`;
})();

const RED = "#FF3B3B";
const CYAN = "#47D8FF";
const LILAC = "#C9A8FF";
const WHITE = "#FFFFFF";
const MUTED = "#9AA0A6";
const BG = "#000000";

function escapeXml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function svgTemplate({ eyebrow, headline, subhead, footnote, accentColor = CYAN, decoration = "", headlineSize = 72 }) {
  const headlineLines = Array.isArray(headline) ? headline : [headline];
  const subheadText = subhead || "";
  const footnoteText = footnote || "";

  const headlineY0 = 280;
  const headlineLineHeight = Math.round(headlineSize * 1.15);

  let headlineSvg = "";
  headlineLines.forEach((line, i) => {
    headlineSvg += `<text x="80" y="${headlineY0 + i * headlineLineHeight}" font-family="${FONT_FAMILY}" font-weight="900" font-size="${headlineSize}" fill="${WHITE}" letter-spacing="-1.5">${escapeXml(line)}</text>\n`;
  });

  const afterHeadlineY = headlineY0 + (headlineLines.length - 1) * headlineLineHeight;
  const accentY = afterHeadlineY + 40;
  const subheadY = accentY + 50;
  const footnoteY = 540;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <style type="text/css"><![CDATA[
      @font-face {
        font-family: '${FONT_FAMILY}';
        src: url('${fontDataUri}') format('truetype');
        font-weight: 100 900;
        font-style: normal;
      }
    ]]></style>
    <linearGradient id="gradAccent" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${accentColor}" stop-opacity="1"/>
      <stop offset="100%" stop-color="${accentColor}" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="bgGlow" cx="85%" cy="50%" r="60%">
      <stop offset="0%" stop-color="${accentColor}" stop-opacity="0.18"/>
      <stop offset="60%" stop-color="${accentColor}" stop-opacity="0.05"/>
      <stop offset="100%" stop-color="${BG}" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <rect width="1200" height="630" fill="${BG}"/>
  <rect width="1200" height="630" fill="url(#bgGlow)"/>
  <rect x="0" y="0" width="1200" height="3" fill="${RED}"/>
  <rect x="0" y="627" width="1200" height="3" fill="${accentColor}"/>

  ${decoration}

  <!-- Logo: stylised puzzle piece in red -->
  <g transform="translate(80,70)">
    <path d="M0 16 C0 7 7 0 16 0 H42 V14 C42 9 46 5 51 5 C56 5 60 9 60 14 V20 H86 C95 20 102 27 102 36 V62 H88 C93 62 97 66 97 71 C97 76 93 80 88 80 H102 V106 C102 115 95 122 86 122 H60 V108 C60 113 56 117 51 117 C46 117 42 113 42 108 V94 H16 C7 94 0 87 0 78 V52 H14 C9 52 5 48 5 43 C5 38 9 34 14 34 H0 Z"
      fill="${RED}" />
  </g>

  <text x="200" y="100" font-family="${FONT_FAMILY}" font-weight="900" font-size="22" fill="${CYAN}" letter-spacing="3">PATIENT eXPERIENCE CONSULTING</text>
  <text x="200" y="130" font-family="${FONT_FAMILY}" font-weight="700" font-size="16" fill="${MUTED}" letter-spacing="4">FROM PATIENTS TO PROFITS</text>

  <text x="80" y="225" font-family="${FONT_FAMILY}" font-weight="700" font-size="22" fill="${accentColor}" letter-spacing="4">${escapeXml(eyebrow)}</text>

  ${headlineSvg}

  <rect x="80" y="${accentY}" width="120" height="4" fill="url(#gradAccent)"/>

  ${subheadText ? `<text x="80" y="${subheadY}" font-family="${FONT_FAMILY}" font-weight="700" font-size="28" fill="${WHITE}" opacity="0.92">${escapeXml(subheadText)}</text>` : ""}

  ${footnoteText ? `<text x="80" y="${footnoteY}" font-family="${FONT_FAMILY}" font-weight="600" font-size="20" fill="${MUTED}">${escapeXml(footnoteText)}</text>` : ""}

  <text x="80" y="585" font-family="${FONT_FAMILY}" font-weight="900" font-size="22" fill="${RED}" letter-spacing="1">patientexperienceconsulting.com</text>
</svg>`;
}

function renderToJpg(svgString, outFileName) {
  const tmpSvg = resolve(OUT_DIR, `__tmp_${outFileName}.svg`);
  const outJpg = resolve(OUT_DIR, outFileName);
  writeFileSync(tmpSvg, svgString);
  execSync(
    `magick -background "${BG}" -density 144 "${tmpSvg}" -resize 1200x630 -quality 88 -strip "${outJpg}"`,
    { stdio: "inherit" }
  );
  unlinkSync(tmpSvg);
  console.log(`✓ ${outFileName}`);
}

// ---- Variants ----

const COUNTIES = [
  ["orange", "Orange County", "Central Florida"],
  ["seminole", "Seminole County", "Central Florida"],
  ["lake", "Lake County", "Central Florida"],
  ["polk", "Polk County", "Central Florida"],
  ["volusia", "Volusia County", "Central Florida"],
  ["osceola", "Osceola County", "Central Florida"],
  ["miami-dade", "Miami-Dade County", "Southern Florida"],
  ["broward", "Broward County", "Southern Florida"],
  ["palm-beach", "Palm Beach County", "Southern Florida"],
  ["lee", "Lee County", "Southern Florida"],
  ["collier", "Collier County", "Southern Florida"],
  ["hillsborough", "Hillsborough County", "Southern Florida"],
  ["pinellas", "Pinellas County", "Southern Florida"],
  ["sarasota", "Sarasota County", "Southern Florida"],
  ["manatee", "Manatee County", "Southern Florida"],
  ["charlotte", "Charlotte County", "Southern Florida"],
];

// Florida silhouette decoration (simplified, used on county cards)
const FLORIDA_DECO = `
  <g transform="translate(900,180) scale(2.4)" opacity="0.18" fill="${CYAN}">
    <path d="M5 0 L120 0 L120 24 L150 24 L150 50 L130 70 L120 95 L116 120 L100 130 L88 122 L72 116 L60 96 L48 80 L36 60 L20 44 L8 28 Z" />
  </g>
  <g transform="translate(900,180) scale(2.4)" fill="none" stroke="${CYAN}" stroke-width="1" opacity="0.35">
    <path d="M5 0 L120 0 L120 24 L150 24 L150 50 L130 70 L120 95 L116 120 L100 130 L88 122 L72 116 L60 96 L48 80 L36 60 L20 44 L8 28 Z" />
  </g>
`;

// Service icons row decoration (used on services card) — placed below headline as horizontal chip row
const SERVICES_DECO = `
  <g transform="translate(80,455)">
    <!-- five horizontal pills representing the offer stack -->
    <g transform="translate(0,0)">
      <rect x="0" y="0" width="200" height="38" rx="8" fill="${CYAN}" opacity="0.14" stroke="${CYAN}" stroke-opacity="0.55" stroke-width="1"/>
      <circle cx="18" cy="19" r="5" fill="${CYAN}"/>
      <text x="34" y="25" font-family="${FONT_FAMILY}" font-weight="800" font-size="14" fill="${WHITE}">Clarity &amp; AI Readiness</text>
    </g>
    <g transform="translate(212,0)">
      <rect x="0" y="0" width="170" height="38" rx="8" fill="${CYAN}" opacity="0.14" stroke="${CYAN}" stroke-opacity="0.55" stroke-width="1"/>
      <circle cx="18" cy="19" r="5" fill="${CYAN}"/>
      <text x="34" y="25" font-family="${FONT_FAMILY}" font-weight="800" font-size="14" fill="${WHITE}">IMPACT Blueprint</text>
    </g>
    <g transform="translate(394,0)">
      <rect x="0" y="0" width="240" height="38" rx="8" fill="${LILAC}" opacity="0.16" stroke="${LILAC}" stroke-opacity="0.6" stroke-width="1"/>
      <circle cx="18" cy="19" r="5" fill="${LILAC}"/>
      <text x="34" y="25" font-family="${FONT_FAMILY}" font-weight="800" font-size="14" fill="${WHITE}">EXCEL Transformation</text>
    </g>
    <g transform="translate(646,0)">
      <rect x="0" y="0" width="240" height="38" rx="8" fill="${LILAC}" opacity="0.16" stroke="${LILAC}" stroke-opacity="0.6" stroke-width="1"/>
      <circle cx="18" cy="19" r="5" fill="${LILAC}"/>
      <text x="34" y="25" font-family="${FONT_FAMILY}" font-weight="800" font-size="14" fill="${WHITE}">Professionals Playground</text>
    </g>
    <g transform="translate(898,0)">
      <rect x="0" y="0" width="170" height="38" rx="8" fill="${RED}" opacity="0.18" stroke="${RED}" stroke-opacity="0.6" stroke-width="1"/>
      <circle cx="18" cy="19" r="5" fill="${RED}"/>
      <text x="34" y="25" font-family="${FONT_FAMILY}" font-weight="800" font-size="14" fill="${WHITE}">AI Blueprint Day</text>
    </g>
  </g>
`;

// About / Jennifer decoration: credential badges (right column, narrow)
const ABOUT_DECO = `
  <g transform="translate(840,250)">
    <g transform="translate(0,0)">
      <rect x="0" y="0" width="280" height="56" rx="10" fill="${LILAC}" opacity="0.14" stroke="${LILAC}" stroke-opacity="0.6" stroke-width="1"/>
      <text x="20" y="36" font-family="${FONT_FAMILY}" font-weight="900" font-size="20" fill="${LILAC}">21+ YEARS</text>
      <text x="160" y="36" font-family="${FONT_FAMILY}" font-weight="700" font-size="14" fill="${WHITE}">in practice ops</text>
    </g>
    <g transform="translate(0,72)">
      <rect x="0" y="0" width="280" height="56" rx="10" fill="${CYAN}" opacity="0.12" stroke="${CYAN}" stroke-opacity="0.6" stroke-width="1"/>
      <text x="20" y="36" font-family="${FONT_FAMILY}" font-weight="900" font-size="20" fill="${CYAN}">fCAIOX</text>
      <text x="115" y="36" font-family="${FONT_FAMILY}" font-weight="700" font-size="14" fill="${WHITE}">Fractional CAIO</text>
    </g>
    <g transform="translate(0,144)">
      <rect x="0" y="0" width="280" height="56" rx="10" fill="${RED}" opacity="0.15" stroke="${RED}" stroke-opacity="0.6" stroke-width="1"/>
      <text x="20" y="36" font-family="${FONT_FAMILY}" font-weight="900" font-size="20" fill="${RED}">CPPM</text>
      <text x="100" y="36" font-family="${FONT_FAMILY}" font-weight="700" font-size="14" fill="${WHITE}">Certified Manager</text>
    </g>
    <g transform="translate(0,216)">
      <rect x="0" y="0" width="280" height="56" rx="10" fill="${WHITE}" opacity="0.06" stroke="${WHITE}" stroke-opacity="0.25" stroke-width="1"/>
      <text x="20" y="36" font-family="${FONT_FAMILY}" font-weight="900" font-size="20" fill="${WHITE}">TRIPLE</text>
      <text x="110" y="36" font-family="${FONT_FAMILY}" font-weight="700" font-size="14" fill="${WHITE}">Perspective™</text>
    </g>
  </g>
`;

// 1) Services
renderToJpg(
  svgTemplate({
    eyebrow: "SERVICES & OFFER STACK",
    headline: ["AI-Powered Practice", "Transformation"],
    subhead: "From Diagnosis to AI Blueprint Day™",
    footnote: "Backed by the Self-Funding Guarantee — Contractual",
    accentColor: CYAN,
    decoration: SERVICES_DECO,
    headlineSize: 68,
  }),
  "services.jpg"
);

// 2) About
renderToJpg(
  svgTemplate({
    eyebrow: "ABOUT THE FOUNDER",
    headline: ["Meet Jennifer", "Radu, fCAIOX"],
    subhead: "Healthcare insider. AI strategist.",
    footnote: "21+ years rebuilding medical practices • Bradenton, FL",
    accentColor: LILAC,
    decoration: ABOUT_DECO,
    headlineSize: 64,
  }),
  "about.jpg"
);

// 3) Counties
for (const [slug, name, region] of COUNTIES) {
  // Use slightly smaller headline for two-word counties so they don't crowd the silhouette
  const longName = name.length > 14;
  renderToJpg(
    svgTemplate({
      eyebrow: `MEDICAL PRACTICE CONSULTING`,
      headline: [name, "Florida"],
      subhead: `AI-powered transformation in ${region}`,
      footnote: "Founded by Jennifer Radu, fCAIOX • Self-Funding Guarantee — Contractual",
      accentColor: CYAN,
      decoration: FLORIDA_DECO,
      headlineSize: longName ? 64 : 72,
    }),
    `county-${slug}.jpg`
  );
}

console.log("\nAll OG images generated to client/public/og/");
