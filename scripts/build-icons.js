// Bundles the icons used by the site into src/assets/icons.json, so @iconify/vue
// never has to fetch them from the public Iconify API (no third-party requests).
// Run `npm run icons` after adding a new icon.
import { readFileSync, writeFileSync } from "node:fs";
import { getIcons } from "@iconify/utils";

const ICONS = {
  mdi: ["github", "instagram", "linkedin", "arrow-left", "close", "share-variant-outline"],
  "ant-design": ["youtube-filled"],
  "akar-icons": ["link-chain"],
  "heroicons-solid": ["menu-alt-3"],
};

const collections = Object.entries(ICONS).map(([prefix, names]) => {
  const url = new URL(`../node_modules/@iconify-json/${prefix}/icons.json`, import.meta.url);
  const subset = getIcons(JSON.parse(readFileSync(url, "utf8")), names);
  const missing = names.filter((name) => !subset?.icons[name]);
  if (missing.length) throw new Error(`Unknown icons in ${prefix}: ${missing.join(", ")}`);
  return subset;
});

writeFileSync(new URL("../src/assets/icons.json", import.meta.url), JSON.stringify(collections));
console.log(`Wrote ${collections.length} icon sets to src/assets/icons.json`);
