import { mkdirSync, writeFileSync } from "node:fs";

const items = [
  ["wave-runner", "👟", "#6c8cff"],
  ["trail-blazer", "🥾", "#4ecb8d"],
  ["pulse-buds", "🎧", "#a06cff"],
  ["echo-speaker", "🔊", "#ff8a5c"],
  ["orbit-watch", "⌚", "#ff6c8c"],
  ["loop-band", "📿", "#f2b84b"],
  ["spark-charger", "🔋", "#38bdf8"],
  ["lens-cam", "📷", "#94a3b8"],
];

mkdirSync("public/products", { recursive: true });

for (const [id, emoji, color] of items) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="460" height="345" viewBox="0 0 460 345">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${color}"/>
      <stop offset="1" stop-color="#111827" stop-opacity="0.55"/>
    </linearGradient>
  </defs>
  <rect width="460" height="345" fill="url(#g)"/>
  <text x="230" y="215" font-size="150" text-anchor="middle">${emoji}</text>
</svg>`;
  writeFileSync(`public/products/${id}.svg`, svg);
}

console.log("Created", items.length, "images in public/products");