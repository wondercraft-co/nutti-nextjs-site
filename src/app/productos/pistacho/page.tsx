import { Metadata } from "next/types";
import { ProductPageTemplate } from "@/components/molecules/ProductPage";
import type { ProductPageData } from "@/components/molecules/ProductPage";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.nutti.co"),
  title: "Crema de Pistacho 100% Natural | Sin Azucar ni Aditivos | Nutti",
  description: "Crema de pistacho Nutti, hecha con pistachos 100% naturales. Sin sal, sin azucar, sin conservantes ni aceites anadidos. Rica en proteina, antioxidantes y grasas saludables. Sachet de 100g.",
  keywords: ["crema de pistacho", "mantequilla de pistacho", "pistacho natural", "nutti pistacho", "pistacho sin azucar", "crema de pistacho colombia", "pistacho 100 natural"],
  openGraph: {
    title: "Crema de Pistacho 100% Natural | Nutti",
    description: "Solo pistachos. Sin sal, sin azucar, sin conservantes. El sabor unico del pistacho en cada cucharada.",
    images: ["/products/sachet-pistacho.png"],
    type: "website", locale: "es_CO", siteName: "Nutti",
  },
  alternates: { canonical: "https://www.nutti.co/productos/pistacho" },
};

const data: ProductPageData = {
  slug: "pistacho",
  name: "Pistacho",
  fullName: "Crema de Pistacho",
  tagline: "El lujo verde",
  heroDescription: "El sabor sofisticado del pistacho en una crema 100% natural. Sin sal, sin azucar, sin conservantes ni aceites anadidos.",
  gradientFrom: "b-purple",
  gradientTo: "b-yellow-light",
  tags: ["Sin azucar", "Sin sal", "Sin conservantes", "Sin aceites anadidos", "Vegana", "Sin gluten"],
  heroImage: "/products/sachet-pistacho.png",
  heroImageAlt: "Crema de Pistacho Nutti - Sachet 100g",
  secondaryImage: undefined,
  secondaryImageAlt: undefined,
  aboutTitle: "El lujo verde",
  aboutParagraphs: [
    "El pistacho es una de las nueces mas exclusivas y apreciadas en la gastronomia mundial. Su color verde vibrante, su sabor unico y su perfil nutricional excepcional lo convierten en un ingrediente de lujo.",
    "Nuestra crema de pistacho esta hecha unicamente con pistachos de primera calidad, molidos lentamente para preservar su color, sabor y nutrientes. Sin agregar absolutamente nada mas.",
    "El resultado es una crema con un sabor sofisticado, ligeramente dulce y con ese toque distintivo que solo el pistacho puede ofrecer. Una experiencia gourmet en cada cucharada.",
  ],
  ingredients: "Pistacho",
  benefits: [
    { title: "Antioxidantes unicos", description: "El pistacho es rico en luteina y zeaxantina, antioxidantes que protegen la vision y la salud ocular, ademas de vitamina E y polifenoles.", color: "from-b-purple to-b-yellow-light", emoji: "👁️" },
    { title: "Alta en proteina", description: "Con un alto contenido proteico, el pistacho aporta aminoacidos esenciales que contribuyen al mantenimiento de la masa muscular.", color: "from-b-teal to-b-green-light", emoji: "💪" },
    { title: "Rica en vitamina B6", description: "El pistacho es una de las mejores fuentes de vitamina B6, esencial para el metabolismo energetico y la formacion de hemoglobina.", color: "from-b-pink to-b-purple-light", emoji: "✨" },
    { title: "Potasio y fosforo", description: "Rico en potasio (mas que un platano por porcion) y fosforo, minerales clave para la funcion muscular y la salud osea.", color: "from-b-yellow to-b-teal-light", emoji: "🦴" },
    { title: "Menos calorias por nuez", description: "De todas las nueces, el pistacho es una de las que tiene menos calorias por unidad, lo que lo hace ideal para quienes cuidan su ingesta calorica.", color: "from-b-blue to-b-purple-light", emoji: "🪶" },
    { title: "Fibra prebiotica", description: "La fibra del pistacho tiene propiedades prebioticas que alimentan las bacterias beneficas del intestino y favorecen la salud digestiva.", color: "from-b-green to-b-teal-light", emoji: "🌿" },
  ],
  nutritionRows: [
    { label: "Calorias", per100: "771", perServing: "154" },
    { label: "Grasa total", per100: "77g", perServing: "15.4g" },
    { label: "Grasa saturada", per100: "12g", perServing: "2.4g", indent: true },
    { label: "Grasa trans", per100: "0mg", perServing: "0mg", indent: true },
    { label: "Carbohidratos", per100: "11g", perServing: "2.2g" },
    { label: "Fibra dietetica", per100: "7g", perServing: "1.4g", indent: true },
    { label: "Azucares", per100: "2.3g", perServing: "0.46g", indent: true },
    { label: "Proteina", per100: "9g", perServing: "1.8g" },
    { label: "Sodio", per100: "37mg", perServing: "7.4mg" },
  ],
  servingSize: "2 cucharadas (20g)",
  servingsPerContainer: "5",
  labelImage: "/labels/Etiquetas-para-web-14.jpg",
  labelWeight: "100g",
  uses: [
    { title: "Untada en pan o croissants", description: "Transforma un simple croissant en una experiencia gourmet con el sabor unico del pistacho.", emoji: "\uD83E\uDD50" },
    { title: "En reposteria", description: "Base perfecta para helados, mousses, macarons y postres de pistacho de nivel profesional.", emoji: "\uD83C\uDF70" },
    { title: "En smoothie bowls", description: "Agrega una cucharada a tus bowls para un toque de color, sabor y nutrientes adicionales.", emoji: "\uD83E\uDD64" },
    { title: "Directo de la cuchara", description: "Una experiencia de sabor unica. El pistacho puro es un placer que hay que probar.", emoji: "\uD83E\uDD44" },
  ],
  recipeSlug: "crema-de-pistacho-nutti",
  presentations: [
    { type: "sachet", image: "/products/sachet-pistacho.png", alt: "Crema de Pistacho Nutti sachet 100g", weight: "100g", servings: "5", description: "Presentacion flexible de 100g. Perfecta para probar y para llevar a cualquier lugar. Presiona, mezcla bien y disfruta." },
  ],
  testimonials: [
    { name: "drcarlosjaramillo", text: "Hermoso proyecto de coherencia y productos maravillosos" },
    { name: "ceciliagomez24037", text: "Son las mejores que he probado tanto en textura como en sabor." },
    { name: "cuidartebynatalia", text: "Nos hacen muy felices porque son DELICIOSAS." },
    { name: "javierprieto.t", text: "Cuando me preguntan por buenas cremas de nueces siempre los recomiendo! Buenisimas!" },
  ],
  faqs: [
    { question: "De que esta hecha la crema de pistacho Nutti?", answer: "Nuestra crema de pistacho esta hecha unicamente de pistachos. No contiene sal, azucar, endulzantes, conservantes, aceites anadidos ni ningun otro aditivo." },
    { question: "Es apta para veganos y celiacos?", answer: "Si. Es 100% vegetal y no contiene gluten. Se procesa en instalaciones que tambien manejan otros frutos secos." },
    { question: "Por que solo viene en sachet?", answer: "La crema de pistacho es una de nuestras presentaciones mas exclusivas. Actualmente esta disponible en sachet flexible de 100g, perfecto para probar y disfrutar." },
    { question: "Como debo conservar la crema?", answer: "Conserva tu crema en un lugar fresco y seco. Es normal que se separe el aceite natural; mezcla bien antes de usar." },
    { question: "Cuantas calorias tiene una porcion?", answer: "Una porcion de 20g (2 cucharadas) contiene 154 calorias, 15.4g de grasa total, 1.8g de proteina y 1.4g de fibra." },
    { question: "Donde puedo comprarla?", answer: "Puedes encontrar nuestras cremas en mercados saludables del pais. Visita distribuidores o escribenos por WhatsApp." },
  ],
  whatsappProduct: "Crema%20de%20Pistacho",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Crema de Pistacho Nutti",
  image: ["https://www.nutti.co/products/sachet-pistacho.png"],
  description: "Crema de pistacho 100% natural. Hecha unicamente con pistachos, sin sal, sin azucar, sin conservantes ni aceites anadidos.",
  brand: { "@type": "Brand", name: "Nutti" },
  offers: { "@type": "AggregateOffer", priceCurrency: "COP", availability: "https://schema.org/InStock" },
  nutrition: { "@type": "NutritionInformation", calories: "154 cal", fatContent: "15.4g", proteinContent: "1.8g", fiberContent: "1.4g", sodiumContent: "7.4mg", sugarContent: "0.46g" },
};

export default function PistachoProductPage() {
  return <ProductPageTemplate data={data} jsonLd={jsonLd} />;
}
