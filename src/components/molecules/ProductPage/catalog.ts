export type CatalogEntry = {
  slug: string;
  name: string;
  image: string;
  accent: string;
  tint: string;
};

// Order shown in the flavor switcher and "Más sabores"
export const productCatalog: CatalogEntry[] = [
  { slug: "almendra", name: "Almendra", image: "/products/vidrio-almendras.png", accent: "b-pink", tint: "b-green-light" },
  { slug: "mani", name: "Maní", image: "/products/vidrio-mani.png", accent: "b-yellow", tint: "b-yellow-light" },
  { slug: "maranon", name: "Marañón", image: "/products/vidrio-maranon.png", accent: "b-pink", tint: "b-blue-light" },
  { slug: "macadamia", name: "Macadamia", image: "/products/vidrio-macadamia.png", accent: "b-blue", tint: "b-purple-light" },
  { slug: "pistacho", name: "Pistacho", image: "/products/sachet-pistacho.png", accent: "b-purple", tint: "b-yellow-light" },
  { slug: "maranon-canela-especias", name: "Canela y especias", image: "/products/vidrio-canela.png", accent: "b-yellow", tint: "b-teal-light" },
  { slug: "maranon-cocoa-especias", name: "Cocoa y especias", image: "/products/vidrio-cocoa.png", accent: "b-green", tint: "b-teal-light" },
  { slug: "macadamia-matchacha", name: "Matchacha", image: "/products/vidrio-matcha.png", accent: "b-purple", tint: "b-teal-light" },
  { slug: "macadamia-pink-fud", name: "Pink Fud", image: "/products/vidrio-pink.png", accent: "b-teal", tint: "b-teal-light" },
  { slug: "macadamia-golden-mix", name: "Golden Mix", image: "/products/vidrio-golden.png", accent: "b-yellow", tint: "b-teal-light" },
];

export const themeStyle = (accent: string, tint: string) => {
  const style: React.CSSProperties & Record<`--${string}`, string> = {
    "--accent": `var(--color-${accent})`,
    "--tint": `var(--color-${tint})`,
  };
  return style;
};
