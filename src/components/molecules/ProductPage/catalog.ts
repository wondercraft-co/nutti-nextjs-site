export type CatalogEntry = {
  slug: string;
  name: string;
  image: string;
  accent: string;
  tint: string;
  group: "clasica" | "mezcla";
  description: string;
};

// Order shown in the flavor switcher and "Más sabores"
export const productCatalog: CatalogEntry[] = [
  { slug: "almendra", name: "Almendra", image: "/products/vidrio-almendras.png", accent: "b-pink", tint: "b-green-light", group: "clasica", description: "100% almendra" },
  { slug: "mani", name: "Maní", image: "/products/vidrio-mani.png", accent: "b-yellow", tint: "b-yellow-light", group: "clasica", description: "100% maní" },
  { slug: "maranon", name: "Marañón", image: "/products/vidrio-maranon.png", accent: "b-pink", tint: "b-blue-light", group: "clasica", description: "100% marañón" },
  { slug: "macadamia", name: "Macadamia", image: "/products/vidrio-macadamia.png", accent: "b-blue", tint: "b-purple-light", group: "clasica", description: "100% macadamia" },
  { slug: "pistacho", name: "Pistacho", image: "/products/sachet-pistacho.png", accent: "b-purple", tint: "b-yellow-light", group: "clasica", description: "100% pistacho" },
  { slug: "maranon-canela-especias", name: "Canela y especias", image: "/products/vidrio-canela.png", accent: "b-yellow", tint: "b-teal-light", group: "mezcla", description: "Marañón, canela Ceylán, vainilla y nuez moscada" },
  { slug: "maranon-cocoa-especias", name: "Cocoa y especias", image: "/products/vidrio-cocoa.png", accent: "b-green", tint: "b-teal-light", group: "mezcla", description: "Marañón, cacao y especias" },
  { slug: "macadamia-matchacha", name: "Matchacha", image: "/products/vidrio-matcha.png", accent: "b-purple", tint: "b-teal-light", group: "mezcla", description: "Macadamia, té matcha y stevia" },
  { slug: "macadamia-pink-fud", name: "Pink Fud", image: "/products/vidrio-pink.png", accent: "b-teal", tint: "b-teal-light", group: "mezcla", description: "Macadamia y pitaya rosada" },
  { slug: "macadamia-golden-mix", name: "Golden Mix", image: "/products/vidrio-golden.png", accent: "b-yellow", tint: "b-teal-light", group: "mezcla", description: "Macadamia, cúrcuma, jengibre y especias" },
];

export const themeStyle = (accent: string, tint: string) => {
  const style: React.CSSProperties & Record<`--${string}`, string> = {
    "--accent": `var(--color-${accent})`,
    "--tint": `var(--color-${tint})`,
  };
  return style;
};
