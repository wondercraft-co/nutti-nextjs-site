/**
 * Builds the Open Graph share images in public/og/ (1200x630 JPG): maroon band, cream text,
 * the flex on the flavor's gradient. Rerun after adding a flavor or changing product photos:
 *   pnpm og:images
 * WhatsApp drops preview images over ~300KB, so the script fails any output above that.
 */
import { mkdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og.js";
import sharp from "sharp";
import { catalogFor, productCatalog, productImage, productSlug, type CatalogEntry } from "../src/components/molecules/ProductPage/catalog.ts";

const root = join(import.meta.dirname, "..");
const pub = (p: string) => join(root, "public", p.replace(/^\//, ""));
const W = 1200;
const H = 630;
const MAX_BYTES = 300_000;

const css = await readFile(join(root, "src/app/globals.css"), "utf8");
const color = (name: string) => {
  const hex = css.match(new RegExp(`--color-${name}:\\s*(#[0-9a-f]{6})`, "i"))?.[1];
  if (!hex) throw new Error(`No --color-${name} in globals.css`);
  return hex;
};
const RED = color("b-red-dark");
const CREAM = color("b-back");

const fonts = [
  { name: "Bricolage", weight: 500 as const, data: await readFile(join(import.meta.dirname, "assets/fonts/Bricolage-500.ttf")) },
  { name: "Bricolage", weight: 800 as const, data: await readFile(join(import.meta.dirname, "assets/fonts/Bricolage-800.ttf")) },
];

// Satori takes plain element objects; no JSX in a Node script
type Node = { type: string; props: Record<string, unknown> };
const el = (type: string, style: Record<string, unknown>, children?: unknown, extra: Record<string, unknown> = {}): Node => ({
  type,
  props: { style: { display: "flex", ...style }, children, ...extra },
});

const dataUri = (buf: Buffer) => `data:image/png;base64,${buf.toString("base64")}`;
// White logo: the PNG is dark ink on transparent
const logo = dataUri(await sharp(pub("nutti-logo-og.png")).resize({ width: 190 }).negate({ alpha: false }).png().toBuffer());
// Product PNGs are multi-MB with transparent padding; trim + shrink before embedding
const photo = async (src: string, maxHeight: number, maxWidth: number) => {
  const buf = await sharp(pub(src)).trim().resize({ height: maxHeight, width: maxWidth, fit: "inside" }).png().toBuffer();
  const { width = 0, height = 0 } = await sharp(buf).metadata();
  return { uri: dataUri(buf), width, height };
};

async function render(left: Node[], circle: { from: string; to: string }, images: Awaited<ReturnType<typeof photo>>[], file: string) {
  const fan = images.length > 1;
  const tree = el("div", { width: W, height: H, background: RED, fontFamily: "Bricolage", color: CREAM, position: "relative" }, [
    el("div", { flexDirection: "column", position: "absolute", left: 72, top: 64, width: 500, height: H - 128 }, [
      el("img", {}, undefined, { src: logo, width: 190, height: 70 }),
      el("div", { flexDirection: "column", marginTop: "auto", marginBottom: "auto" }, left),
    ]),
    el("div", {
      position: "absolute", left: 590, top: 45, width: 540, height: 540, borderRadius: 9999,
      backgroundImage: `linear-gradient(135deg, ${circle.from}, ${circle.to})`,
    }),
    ...images.map((img, i) => {
      const offset = fan ? (i - (images.length - 1) / 2) * 120 : 0;
      return el("img", {
        position: "absolute",
        left: 870 - img.width / 2 + offset,
        top: (H - img.height) / 2 + (fan && i !== 1 ? 30 : 0),
        transform: `rotate(${fan ? (i - 1) * 8 : 6}deg)`,
      }, undefined, { src: img.uri, width: img.width, height: img.height });
    }),
  ]);

  const png = Buffer.from(await new ImageResponse(tree, { width: W, height: H, fonts }).arrayBuffer());
  const info = await sharp(png).jpeg({ quality: 82, mozjpeg: true }).toFile(file);
  if (info.size > MAX_BYTES) throw new Error(`${file} is ${info.size} bytes, over ${MAX_BYTES}`);
  console.log(`${file.replace(root, "")}  ${Math.round(info.size / 1024)}KB`);
}

const line = (text: string, size: number, weight: 500 | 800, extra: Record<string, unknown> = {}) =>
  el("div", { fontSize: size, fontWeight: weight, lineHeight: 1.02, ...extra }, text);

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

function productText(p: CatalogEntry) {
  // Mixes are named after their flavor; the base nut goes in the first line ("Crema de marañón")
  const lead = p.group === "mezcla" ? `Crema de ${p.ingredients[0]}` : "Crema de";
  const name = p.group === "mezcla" ? p.name : capitalize(p.ingredients[0]);
  const size = name.length > 14 ? 68 : name.length > 8 ? 80 : 96;
  const claims = p.group === "clasica" ? "100% natural · sin azúcar · sin sal" : "Sin azúcar · sin conservantes";
  return [line(lead, 44, 500), line(name, size, 800, { marginTop: 6 }), line(claims, 26, 500, { marginTop: 28, opacity: 0.85 })];
}

// English: blends lead with "Cashew butter" and show the flavor; classics show "<Nut> butter"
function productTextEn(p: CatalogEntry) {
  const lead = p.group === "mezcla" ? "Cashew butter" : "Just one ingredient";
  const name = p.group === "mezcla" ? p.name : `${p.name} butter`;
  const size = name.length > 14 ? 68 : name.length > 8 ? 80 : 96;
  const claims = p.group === "clasica" ? "100% natural · no added sugar · no salt" : "No added sugar · no preservatives";
  return [line(lead, 44, 500), line(name, size, 800, { marginTop: 6 }), line(claims, 26, 500, { marginTop: 28, opacity: 0.85 })];
}

await mkdir(pub("og/productos"), { recursive: true });
await mkdir(pub("og/en/products"), { recursive: true });

for (const p of catalogFor("en")) {
  await render(productTextEn(p), { from: color(p.tint), to: color(p.accent) }, [await photo(productImage(p), 500, 400)], pub(`og/en/products/${productSlug(p, "en")}.jpg`));
}

for (const p of productCatalog) {
  await render(productText(p), { from: color(p.tint), to: color(p.accent) }, [await photo(productImage(p), 500, 400)], pub(`og/productos/${p.slug}.jpg`));
}

// Default for every non-product page: three flexes fanned on the brand gradient
const fanSlugs = ["mani", "almendra", "macadamia"];
const fanImages = await Promise.all(
  fanSlugs.map((s) => {
    const p = productCatalog.find((c) => c.slug === s);
    if (!p) throw new Error(`Unknown flavor ${s}`);
    return photo(productImage(p), 380, 260);
  })
);
await render(
  [line("Cremas de nueces", 58, 800), line("100% naturales", 58, 800), line("Sin sal · sin azúcar · sin conservantes", 26, 500, { marginTop: 28, opacity: 0.85 })],
  { from: color("b-teal-light"), to: color("b-pink") },
  fanImages,
  pub("og/default.jpg")
);

// English default: the four US flavors' base, cashew and pistachio, plus a blend
const fanSlugsEn = ["maranon", "pistacho", "maranon-cocoa-especias"];
const fanImagesEn = await Promise.all(
  fanSlugsEn.map((s) => {
    const p = productCatalog.find((c) => c.slug === s);
    if (!p) throw new Error(`Unknown flavor ${s}`);
    return photo(productImage(p), 380, 260);
  })
);
await render(
  [line("Nut butters", 58, 800), line("100% natural", 58, 800), line("No salt · no added sugar · no preservatives", 26, 500, { marginTop: 28, opacity: 0.85 })],
  { from: color("b-teal-light"), to: color("b-pink") },
  fanImagesEn,
  pub("og/en/default.jpg")
);
