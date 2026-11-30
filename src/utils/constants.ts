export const navigationItems = [
  { name: "Productos", href: "/", target: "" },
  { name: "Recetas", href: "/recetas", target: "" },
  { name: "Distribuidores", href: "/distribuidores", target: "" },
  {
    name: "Contáctanos",
    href: "https://api.whatsapp.com/send?phone=573158006083&text=",
    target: "_blank",
  },
];



// Recipe filter tags (Sanity ingredient slugs) and the product page each one belongs to
export const recipesIngredients = [
  { name: "Maní", slug: "crema-mani", productSlug: "mani", label: "crema de maní" },
  { name: "Almendra", slug: "crema-de-almendra-nutti", productSlug: "almendra", label: "crema de almendra" },
  { name: "Marañón", slug: "crema-de-maranon-nutti", productSlug: "maranon", label: "crema de marañón" },
  { name: "Macadamia", slug: "crema-de-macadamia-nutti", productSlug: "macadamia", label: "crema de macadamia" },
  { name: "Marañón Cocoa & Especias", slug: "crema-maranon-cocoa-especias", productSlug: "maranon-cocoa-especias", label: "crema de marañón cocoa y especias" },
  { name: "Marañón Canela & Especias", slug: "crema-de-maranon-canela-and-especias-nutti", productSlug: "maranon-canela-especias", label: "crema de marañón canela y especias" },
  { name: "Macadamia Pitaya Rosada", slug: "crema-de-macadamia-pitaya-rosada", productSlug: "macadamia-pink-fud", label: "crema de macadamia Pink Fud" },
  { name: "Macadamia Golden Mix", slug: "crema-de-macadamia-curcuma-y-especias-nutti", productSlug: "macadamia-golden-mix", label: "crema de macadamia Golden Mix" },
  { name: "Macadamia Matchacha", slug: "crema-de-macadamia-te-matcha-nutti", productSlug: "macadamia-matchacha", label: "crema de macadamia Matchacha" },
  { name: "Pistacho", slug: "crema-de-pistacho-nutti", productSlug: "pistacho", label: "crema de pistacho" },
];

// Sanity has a second ingredient document for cocoa; it belongs to the same product
export const ingredientSlugAliases: Record<string, string> = {
  "crema-de-maranon-cocoa-and-especias-nutti": "crema-maranon-cocoa-especias",
};
