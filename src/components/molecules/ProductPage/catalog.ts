export type CatalogEntry = {
  slug: string;
  name: string;
  image: string;
  sachetImage?: string;
  accent: string;
  tint: string;
  group: "clasica" | "mezcla";
  // Exactly as printed on the product label, in label order
  ingredients: string[];
};

// Order shown in the flavor switcher and "Más sabores"
export const productCatalog: CatalogEntry[] = [
  { slug: "almendra", name: "Almendra", image: "/products/vidrio-almendras.png", sachetImage: "/products/sachet-almendra.png", accent: "b-pink", tint: "b-green-light", group: "clasica", ingredients: ["almendra"] },
  { slug: "mani", name: "Maní", image: "/products/vidrio-mani.png", sachetImage: "/products/sachet-mani.png", accent: "b-yellow", tint: "b-yellow-light", group: "clasica", ingredients: ["maní"] },
  { slug: "maranon", name: "Marañón", image: "/products/vidrio-maranon.png", sachetImage: "/products/sachet-maranon.png", accent: "b-pink", tint: "b-blue-light", group: "clasica", ingredients: ["marañón"] },
  { slug: "macadamia", name: "Macadamia", image: "/products/vidrio-macadamia.png", sachetImage: "/products/sachet-macadamia.png", accent: "b-blue", tint: "b-purple-light", group: "clasica", ingredients: ["macadamia"] },
  { slug: "pistacho", name: "Pistacho", image: "/products/sachet-pistacho.png", sachetImage: "/products/sachet-pistacho.png", accent: "b-purple", tint: "b-yellow-light", group: "clasica", ingredients: ["pistacho"] },
  { slug: "maranon-canela-especias", name: "Canela & Especias", image: "/products/vidrio-canela.png", sachetImage: "/products/sachet-canela.png", accent: "b-yellow", tint: "b-teal-light", group: "mezcla", ingredients: ["marañón", "canela Ceylán", "vainilla", "nuez moscada"] },
  { slug: "maranon-cocoa-especias", name: "Cocoa & Especias", image: "/products/vidrio-cocoa.png", sachetImage: "/products/sachet-cocoa.png", accent: "b-green", tint: "b-teal-light", group: "mezcla", ingredients: ["marañón", "cocoa", "canela Ceylán", "vainilla", "jengibre", "pimienta de Jamaica"] },
  { slug: "macadamia-pink-fud", name: "Pinkfud", image: "/products/sachet-pink.png", sachetImage: "/products/sachet-pink.png", accent: "b-teal", tint: "b-teal-light", group: "mezcla", ingredients: ["macadamia", "pitaya rosada en polvo"] },
  { slug: "macadamia-matchacha", name: "Matchacha", image: "/products/vidrio-matcha.png", accent: "b-purple", tint: "b-teal-light", group: "mezcla", ingredients: ["macadamia", "té matcha", "stevia"] },
  { slug: "macadamia-golden-mix", name: "Golden Mix", image: "/products/vidrio-golden.png", accent: "b-yellow", tint: "b-teal-light", group: "mezcla", ingredients: ["macadamia", "aceite de coco", "cúrcuma", "jengibre", "maca", "cardamomo", "betaglucanos de Ganoderma", "canela", "pimienta negra"] },
];

/** Default product photo: the flex (sachet); the jar only for flavors without one */
export const productImage = (p: Pick<CatalogEntry, "image" | "sachetImage">) => p.sachetImage ?? p.image;

export function getCatalogEntry(slug: string): CatalogEntry {
  const entry = productCatalog.find((p) => p.slug === slug);
  if (!entry) throw new Error(`Unknown product slug: ${slug}`);
  return entry;
}

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

// "Marañón, cocoa, vainilla y jengibre"
export function formatIngredients(ingredients: string[]): string {
  const list = ingredients.length > 1
    ? `${ingredients.slice(0, -1).join(", ")} y ${ingredients[ingredients.length - 1]}`
    : (ingredients[0] ?? "");
  return capitalize(list);
}

// First item capitalized, for display as a standalone list
export function ingredientList(ingredients: string[]): string[] {
  return ingredients.map((i, k) => (k === 0 ? capitalize(i) : i));
}

export function ingredientSummary(entry: CatalogEntry): string {
  return entry.ingredients.length === 1 ? `100% ${entry.ingredients[0]}` : formatIngredients(entry.ingredients);
}

export const themeStyle = (accent: string, tint: string) => {
  const style: React.CSSProperties & Record<`--${string}`, string> = {
    "--accent": `var(--color-${accent})`,
    "--tint": `var(--color-${tint})`,
  };
  return style;
};
