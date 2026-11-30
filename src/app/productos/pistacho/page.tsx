import { Metadata } from "next/types";
import { ProductPageTemplate } from "@/components/molecules/ProductPage";
import type { ProductPageData } from "@/components/molecules/ProductPage";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.nutti.co"),
  title: "Crema de Pistacho 100% Natural | Sin Azúcar ni Aditivos | Nutti",
  description: "Crema de pistacho Nutti, hecha con pistachos 100% naturales. Sin sal, sin azúcar, sin conservantes ni aceites añadidos. Rica en proteína, antioxidantes y grasas saludables. Sachet de 100g.",
  keywords: ["crema de pistacho", "mantequilla de pistacho", "pistacho natural", "nutti pistacho", "pistacho sin azucar", "crema de pistacho colombia", "pistacho 100 natural"],
  openGraph: {
    title: "Crema de Pistacho 100% Natural | Nutti",
    description: "Solo pistachos. Sin sal, sin azúcar, sin conservantes. El sabor único del pistacho en cada cucharada.",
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
  heroDescription: "El sabor sofisticado del pistacho en una crema 100% natural. Sin sal, sin azúcar, sin conservantes ni aceites añadidos.",
  gradientFrom: "b-purple",
  gradientTo: "b-yellow-light",
  tags: ["Sin azúcar", "Sin sal", "Sin conservantes", "Sin aceites añadidos", "Vegana", "Sin gluten"],
  heroImage: "/products/sachet-pistacho.png",
  heroImageAlt: "Crema de Pistacho Nutti - Sachet 100g",
  secondaryImage: undefined,
  secondaryImageAlt: undefined,
  aboutTitle: "El lujo verde",
  aboutParagraphs: [
    "El pistacho es una de las nueces más exclusivas y apreciadas en la gastronomía mundial. Su color verde vibrante, su sabor único y su perfil nutricional excepcional lo convierten en un ingrediente de lujo.",
    "Nuestra crema de pistacho está hecha únicamente con pistachos de primera calidad, molidos lentamente para preservar su color, sabor y nutrientes. Sin agregar absolutamente nada más.",
    "El resultado es una crema con un sabor sofisticado, ligeramente dulce y con ese toque distintivo que solo el pistacho puede ofrecer. Una experiencia gourmet en cada cucharada.",
  ],
  ingredients: "Pistacho",
  benefits: [
    { title: "Antioxidantes únicos", description: "El pistacho es rico en luteína y zeaxantina, antioxidantes que protegen la visión y la salud ocular, además de vitamina E y polifenoles.", color: "from-b-purple to-b-yellow-light", emoji: "👁️" },
    { title: "Alta en proteína", description: "Con un alto contenido proteico, el pistacho aporta aminoácidos esenciales que contribuyen al mantenimiento de la masa muscular.", color: "from-b-teal to-b-green-light", emoji: "💪" },
    { title: "Rica en vitamina B6", description: "El pistacho es una de las mejores fuentes de vitamina B6, esencial para el metabolismo energético y la formación de hemoglobina.", color: "from-b-pink to-b-purple-light", emoji: "✨" },
    { title: "Potasio y fósforo", description: "Rico en potasio y fósforo, minerales clave para la función muscular y la salud ósea.", color: "from-b-yellow to-b-teal-light", emoji: "🦴" },
    { title: "Menos calorías por nuez", description: "De todas las nueces, el pistacho es una de las que tiene menos calorías por unidad, lo que lo hace ideal para quienes cuidan su ingesta calórica.", color: "from-b-blue to-b-purple-light", emoji: "🪶" },
    { title: "Fibra prebiótica", description: "La fibra del pistacho tiene propiedades prebióticas que alimentan las bacterias benéficas del intestino y favorecen la salud digestiva.", color: "from-b-green to-b-teal-light", emoji: "🌿" },
  ],
  nutritionRows: [
    { label: "Calorías", per100: "571", perServing: "114" },
    { label: "Grasa total", per100: "45g", perServing: "9g" },
    { label: "Grasa saturada", per100: "5.9g", perServing: "1.2g", indent: true },
    { label: "Grasa trans", per100: "0mg", perServing: "0mg", indent: true },
    { label: "Carbohidratos", per100: "27g", perServing: "5.4g" },
    { label: "Fibra dietaria", per100: "10g", perServing: "2g", indent: true },
    { label: "Azúcares", per100: "7.7g", perServing: "1.5g", indent: true },
    { label: "Proteína", per100: "20g", perServing: "4g" },
    { label: "Sodio", per100: "0mg", perServing: "0mg" },
  ],
  servingSize: "2 cucharadas (20g)",
  servingsPerContainer: "5",
  labelImage: "/labels/Etiquetas-para-web-14.jpg",
  labelWeight: "100g",
  uses: [
    { title: "Untada en pan o croissants", description: "Transforma un simple croissant en una experiencia gourmet con el sabor único del pistacho.", emoji: "\uD83E\uDD50" },
    { title: "En repostería", description: "Base perfecta para helados, mousses, macarons y postres de pistacho de nivel profesional.", emoji: "\uD83C\uDF70" },
    { title: "En smoothie bowls", description: "Agrega una cucharada a tus bowls para un toque de color, sabor y nutrientes adicionales.", emoji: "\uD83E\uDD64" },
    { title: "Directo de la cuchara", description: "Una experiencia de sabor única. El pistacho puro es un placer que hay que probar.", emoji: "\uD83E\uDD44" },
  ],
  recipeSlug: "crema-de-pistacho-nutti",
  presentations: [
    { type: "sachet", image: "/products/sachet-pistacho.png", alt: "Crema de Pistacho Nutti sachet 100g", weight: "100g", servings: "5", description: "Presentación flexible de 100g. Perfecta para probar y para llevar a cualquier lugar. Presiona, mezcla bien y disfruta." },
  ],
  testimonials: [
    { name: "drcarlosjaramillo", text: "Hermoso proyecto de coherencia y productos maravillosos", img: "/profiles/drcarlosjaramillo.jpg" },
    { name: "ceciliagomez24037", text: "Son las mejores que he probado tanto en textura como en sabor." },
    { name: "cuidartebynatalia", text: "Nos hacen muy felices porque son DELICIOSAS." },
    { name: "javierprieto.t", text: "Cuando me preguntan por buenas cremas de nueces siempre los recomiendo! Buenísimas!" },
  ],
  faqs: [
    { question: "¿De qué está hecha la crema de pistacho Nutti?", answer: "Nuestra crema de pistacho está hecha únicamente de pistachos. No contiene sal, azúcar, endulzantes, conservantes, aceites añadidos ni ningún otro aditivo." },
    { question: "¿Es apta para veganos y celíacos?", answer: "Sí. Es 100% vegetal y no contiene gluten. Se procesa en instalaciones que también manejan otros frutos secos." },
    { question: "¿Por qué solo viene en sachet?", answer: "La crema de pistacho es una de nuestras presentaciones más exclusivas. Actualmente está disponible en sachet flexible de 100g, perfecto para probar y disfrutar." },
    { question: "¿Cómo debo conservar la crema?", answer: "Conserva tu crema en un lugar fresco y seco. Es normal que se separe el aceite natural; mezcla bien antes de usar." },
    { question: "¿Cuántas calorías tiene una porción?", answer: "Una porción de 20g (2 cucharadas) contiene 114 calorías, 9g de grasa total, 4g de proteína y 2g de fibra." },
    { question: "¿Dónde puedo comprarla?", answer: "Puedes encontrar nuestras cremas en mercados saludables del país. Visita distribuidores o escríbenos por WhatsApp." },
  ],
  whatsappProduct: "Crema%20de%20Pistacho",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Crema de Pistacho Nutti",
  image: ["https://www.nutti.co/products/sachet-pistacho.png"],
  description: "Crema de pistacho 100% natural. Hecha únicamente con pistachos, sin sal, sin azúcar, sin conservantes ni aceites añadidos.",
  brand: { "@type": "Brand", name: "Nutti" },
  offers: { "@type": "AggregateOffer", priceCurrency: "COP", availability: "https://schema.org/InStock" },
  nutrition: { "@type": "NutritionInformation", calories: "114 cal", fatContent: "9g", proteinContent: "4g", fiberContent: "2g", sodiumContent: "0mg", sugarContent: "1.5g" },
};

export default function PistachoProductPage() {
  return <ProductPageTemplate data={data} jsonLd={jsonLd} />;
}
