import { Metadata } from "next/types";
import { ProductPageTemplate } from "@/components/molecules/ProductPage";
import type { ProductPageData } from "@/components/molecules/ProductPage";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.nutti.co"),
  title: "Crema de Marañón Cocoa y Especias | Sin Azúcar | Nutti",
  description: "Crema de marañón con cacao y especias Nutti. La combinación de marañón con cacao y especias naturales. Sin azúcar, sin conservantes ni aceites añadidos. Rica en proteína y antioxidantes.",
  keywords: ["crema de maranon cacao", "maranon cocoa especias", "nutti cocoa", "crema de maranon chocolate", "maranon con cacao", "crema saludable cacao", "crema de maranon colombia"],
  openGraph: {
    title: "Crema de Marañón Cocoa y Especias | Nutti",
    description: "Marañón con cacao y especias. Todo el sabor del cacao combinado con la cremosidad del marañón, sin azúcar.",
    images: ["/products/vidrio-cocoa.png"],
    type: "website", locale: "es_CO", siteName: "Nutti",
  },
  alternates: { canonical: "https://www.nutti.co/productos/maranon-cocoa-especias" },
};

const data: ProductPageData = {
  slug: "maranon-cocoa-especias",
  name: "Cocoa y Especias",
  fullName: "Crema de Marañón Cocoa y Especias",
  tagline: "El abrazo del cacao",
  heroDescription: "La cremosidad del marañón combinada con cacao y especias naturales. Un sabor profundo y reconfortante, sin azúcar ni aditivos.",
  gradientFrom: "b-green",
  gradientTo: "b-teal-light",
  tags: ["Sin azúcar", "Sin conservantes", "Con cacao", "Con especias", "Vegana", "Sin gluten"],
  heroImage: "/products/vidrio-cocoa.png",
  heroImageAlt: "Crema de Marañón Cocoa y Especias Nutti - Vidrio 230g",
  secondaryImage: "/products/sachet-cocoa.png",
  secondaryImageAlt: "Crema de Marañón Cocoa y Especias Nutti - Sachet 100g",
  aboutTitle: "El abrazo del cacao",
  aboutParagraphs: [
    "El cacao es uno de los superalimentos más poderosos de la naturaleza. Combinado con la cremosidad del marañón y especias cuidadosamente seleccionadas, creamos una crema que sabe a chocolate artesanal pero sin azúcar ni aditivos.",
    "El marañón aporta su textura ultra cremosa y sabor mantecoso, el cacao da profundidad y un toque ligeramente amargo, y las especias redondean el sabor con notas cálidas y aromáticas.",
    "Es la crema perfecta para los amantes del chocolate que buscan una alternativa saludable. Todo el placer, todos los antioxidantes del cacao, sin la culpa del azúcar.",
  ],
  ingredients: "Marañón, Cacao y Especias",
  benefits: [
    { title: "Antioxidantes del cacao", description: "El cacao es una de las fuentes más concentradas de flavonoides y polifenoles, antioxidantes que protegen las células y favorecen la salud cardiovascular.", color: "from-b-green to-b-teal-light", emoji: "🍫" },
    { title: "Alta en proteína", description: "Con 15g de proteína por 100g del marañón como base, esta crema aporta una cantidad significativa de proteína vegetal.", color: "from-b-purple to-b-blue-light", emoji: "💪" },
    { title: "Mejora el ánimo", description: "El cacao contiene feniletilamina, anandamida y triptófano, compuestos que favorecen la producción de serotonina y endorfinas.", color: "from-b-pink to-b-purple-light", emoji: "😊" },
    { title: "Minerales del cacao y marañón", description: "Combinación rica en hierro, zinc, magnesio y cobre. Minerales esenciales para la energía, el sistema inmune y la función muscular.", color: "from-b-yellow to-b-teal-light", emoji: "✨" },
    { title: "Especias digestivas", description: "Las especias naturales incluidas favorecen la digestión y aportan compuestos bioactivos adicionales que complementan los beneficios del cacao.", color: "from-b-teal to-b-green-light", emoji: "🌿" },
    { title: "Energía y concentración", description: "La teobromina del cacao proporciona un estímulo suave y sostenido, diferente a la cafeína, ideal para mantener la concentración.", color: "from-b-blue to-b-purple-light", emoji: "🧠" },
  ],
  nutritionRows: [
    { label: "Calorías", per100: "717", perServing: "143" },
    { label: "Grasa total", per100: "68g", perServing: "13.6g" },
    { label: "Grasa saturada", per100: "13g", perServing: "2.6g", indent: true },
    { label: "Grasa trans", per100: "0mg", perServing: "0mg", indent: true },
    { label: "Carbohidratos", per100: "16g", perServing: "3.2g" },
    { label: "Fibra dietaria", per100: "3.1g", perServing: "0.62g", indent: true },
    { label: "Azúcares", per100: "5.5g", perServing: "1.1g", indent: true },
    { label: "Proteína", per100: "15g", perServing: "3g" },
    { label: "Sodio", per100: "152mg", perServing: "30.4mg" },
  ],
  servingSize: "2 cucharadas (20g)",
  servingsPerContainer: "12",
  labelImage: "/labels/Etiquetas-para-web-8.jpg",
  labelWeight: "230g",
  uses: [
    { title: "Como chocolate saludable", description: "Disfruta directamente como alternativa al chocolate. Todo el sabor del cacao sin azúcar ni aditivos.", emoji: "\uD83C\uDF6B" },
    { title: "Hot chocolate cremoso", description: "Mezcla una cucharada con leche caliente para un chocolate caliente cremoso y natural, sin azúcar añadida.", emoji: "\u2615" },
    { title: "En avena y granola", description: "Transforma tu bowl de avena en un desayuno sabor a chocolate con proteína extra del marañón.", emoji: "\uD83E\uDD63" },
    { title: "Repostería saludable", description: "Base perfecta para brownies, trufas y postres de chocolate sin azúcar con un toque de especias.", emoji: "\uD83C\uDF70" },
  ],
  recipeSlug: "crema-maranon-cocoa-especias",
  presentations: [
    { type: "vidrio", image: "/products/vidrio-cocoa.png", alt: "Crema de Marañón Cocoa y Especias Nutti vidrio 230g", weight: "230g", servings: "12", description: "Presentación en frasco de vidrio. Ideal para los amantes del chocolate saludable. Aproximadamente 12 porciones." },
    { type: "sachet", image: "/products/sachet-cocoa.png", alt: "Crema de Marañón Cocoa y Especias Nutti sachet 100g", weight: "100g", servings: "5", description: "Presentación flexible y portátil. Tu dosis de cacao saludable para llevar a todas partes." },
  ],
  testimonials: [
    { name: "drcarlosjaramillo", text: "Hermoso proyecto de coherencia y productos maravillosos", img: "/profiles/drcarlosjaramillo.jpg" },
    { name: "cristi.titi2312", text: "Todas son deliciosas, súper recomendadas." },
    { name: "ceciliagomez24037", text: "Son las mejores que he probado tanto en textura como en sabor." },
    { name: "rossicocina", text: "Las quiero todas", img: "/profiles/rossicocina.jpg" },
    { name: "cuidartebynatalia", text: "Nos hacen muy felices porque son DELICIOSAS." },
  ],
  faqs: [
    { question: "¿Qué es la crema de marañón cocoa y especias?", answer: "Es una crema a base de marañón (anacardo) enriquecida con cacao y especias naturales. Sabe a chocolate artesanal pero sin azúcar, sin conservantes ni aceites añadidos." },
    { question: "¿Tiene azúcar añadida?", answer: "No. Los únicos azúcares presentes son los naturales del marañón y el cacao. No añadimos azúcar, endulzantes ni ningún otro aditivo." },
    { question: "¿Es apta para veganos y celíacos?", answer: "Sí. Es 100% vegetal y no contiene gluten. Se procesa en instalaciones que también manejan otros frutos secos." },
    { question: "¿Sabe a chocolate?", answer: "Sí, tiene un sabor que recuerda al chocolate artesanal gracias al cacao, pero sin la dulzura empalagosa del azúcar. Las especias le dan un toque cálido y aromático." },
    { question: "¿Cómo debo conservar la crema?", answer: "Conserva tu crema en un lugar fresco y seco. Es normal que se separe el aceite; mezcla bien antes de usar." },
    { question: "¿Dónde puedo comprarla?", answer: "Puedes encontrar nuestras cremas en mercados saludables del país. Visita distribuidores o escríbenos por WhatsApp." },
    { question: "¿En qué presentaciones viene?", answer: "Disponible en vidrio de 230g (aprox. 12 porciones) y sachet flexible de 100g (aprox. 5 porciones)." },
  ],
  whatsappProduct: "Crema%20de%20Mara%C3%B1%C3%B3n%20Cocoa%20y%20Especias",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Crema de Marañón Cocoa y Especias Nutti",
  image: ["https://www.nutti.co/products/vidrio-cocoa.png", "https://www.nutti.co/products/sachet-cocoa.png"],
  description: "Crema de marañón con cacao y especias. Sin azúcar, sin conservantes ni aceites añadidos.",
  brand: { "@type": "Brand", name: "Nutti" },
  offers: { "@type": "AggregateOffer", priceCurrency: "COP", availability: "https://schema.org/InStock" },
  nutrition: { "@type": "NutritionInformation", calories: "143 cal", fatContent: "13.6g", proteinContent: "3g", fiberContent: "0.62g", sodiumContent: "30.4mg", sugarContent: "1.1g" },
};

export default function CocoaEspeciasProductPage() {
  return <ProductPageTemplate data={data} jsonLd={jsonLd} />;
}
