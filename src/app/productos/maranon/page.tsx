import { Metadata } from "next/types";
import { ProductPageTemplate } from "@/components/molecules/ProductPage";
import type { ProductPageData } from "@/components/molecules/ProductPage";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.nutti.co"),
  title: "Crema de Marañón 100% Natural | Sin Azúcar ni Aditivos | Nutti",
  description: "Crema de marañón Nutti, hecha con nueces de marañón 100% naturales. Sin sal, sin azúcar, sin conservantes ni aceites añadidos. Rica en proteína, hierro y grasas saludables. Disponible en vidrio y sachet.",
  keywords: ["crema de maranon", "crema de marañón", "mantequilla de maranon", "crema de cajun", "maranon natural", "nutti maranon", "crema de anacardo", "maranon sin azucar", "crema de maranon colombia"],
  openGraph: {
    title: "Crema de Marañón 100% Natural | Nutti",
    description: "Solo marañón. Sin sal, sin azúcar, sin conservantes. El sabor único del marañón en cada cucharada.",
    images: ["/products/vidrio-maranon.png"],
    type: "website", locale: "es_CO", siteName: "Nutti",
  },
  alternates: { canonical: "https://www.nutti.co/productos/maranon" },
};

const data: ProductPageData = {
  slug: "maranon",
  name: "Marañón",
  fullName: "Crema de Marañón",
  tagline: "El tesoro tropical",
  heroDescription: "El sabor único y cremoso del marañón en una crema 100% natural. Sin sal, sin azúcar, sin conservantes ni aceites añadidos.",
  gradientFrom: "b-pink",
  gradientTo: "b-blue-light",
  tags: ["Sin azúcar", "Sin sal", "Sin conservantes", "Sin aceites añadidos", "Vegana", "Sin gluten"],
  heroImage: "/products/vidrio-maranon.png",
  heroImageAlt: "Crema de Marañón Nutti - Vidrio 230g",
  secondaryImage: "/products/sachet-maranon.png",
  secondaryImageAlt: "Crema de Marañón Nutti - Sachet flexible 100g",
  aboutTitle: "El tesoro tropical",
  aboutParagraphs: [
    "El marañón, también conocido como anacardo o cajun, es una nuez tropical con un sabor único: cremoso, ligeramente dulce y con un toque mantecoso que lo hace irresistible.",
    "Nuestra crema de marañón se elabora con nueces de marañón cuidadosamente seleccionadas, tostadas y molidas lentamente para conservar todo su sabor y propiedades. Sin agregar absolutamente nada más.",
    "El resultado es la crema favorita de nuestros clientes: una textura increíblemente suave y un sabor adictivo que conquista desde la primera cucharada.",
  ],
  ingredients: "Marañón",
  benefits: [
    { title: "Alta en proteína", description: "Con 15g de proteína por cada 100g, el marañón es una de las nueces con mayor aporte proteico, ideal para deportistas y dietas plant-based.", color: "from-b-pink to-b-blue-light", emoji: "💪" },
    { title: "Rico en hierro", description: "El marañón es una fuente natural de hierro, mineral esencial para el transporte de oxígeno en la sangre y la prevención de la anemia.", color: "from-b-purple to-b-blue-light", emoji: "🩸" },
    { title: "Grasas cardiosaludables", description: "Contiene grasas monoinsaturadas y poliinsaturadas que favorecen la salud del corazón y ayudan a mantener niveles saludables de colesterol.", color: "from-b-teal to-b-green-light", emoji: "❤️" },
    { title: "Zinc y magnesio", description: "Rico en zinc (sistema inmune) y magnesio (función muscular y nerviosa), dos minerales fundamentales para el bienestar general.", color: "from-b-yellow to-b-teal-light", emoji: "🛡️" },
    { title: "Fuente de cobre", description: "El marañón es una de las mejores fuentes naturales de cobre, mineral esencial para la formación de colageno y la absorción del hierro.", color: "from-b-blue to-b-purple-light", emoji: "✨" },
    { title: "Versatilidad culinaria", description: "Su sabor suave y cremoso lo hace perfecto para preparaciones dulces y saladas, desde salsas hasta postres.", color: "from-b-green to-b-teal-light", emoji: "👩‍🍳" },
  ],
  nutritionRows: [
    { label: "Calorías", per100: "574", perServing: "115" },
    { label: "Grasa total", per100: "47g", perServing: "9.4g" },
    { label: "Grasa saturada", per100: "9.3g", perServing: "1.9g", indent: true },
    { label: "Grasa trans", per100: "0mg", perServing: "0mg", indent: true },
    { label: "Carbohidratos", per100: "23g", perServing: "4.6g" },
    { label: "Fibra dietaria", per100: "3.1g", perServing: "0.6g", indent: true },
    { label: "Azúcares", per100: "5g", perServing: "1g", indent: true },
    { label: "Proteína", per100: "15g", perServing: "3g" },
    { label: "Sodio", per100: "16mg", perServing: "3.2mg" },
  ],
  servingSize: "2 cucharadas (20g)",
  servingsPerContainer: "12",
  labelImage: "/labels/Etiquetas-para-web-5.jpg",
  labelWeight: "240g",
  uses: [
    { title: "Untada en pan o tostadas", description: "Su textura ultra cremosa la hace perfecta para untar. Es como mantequilla, pero de nueces.", emoji: "\uD83C\uDF5E" },
    { title: "Base para salsas", description: "Ideal para preparar salsas cremosas, quesos veganos y aderezos plant-based de sabor espectacular.", emoji: "\uD83E\uDD58" },
    { title: "Postres y repostería", description: "Perfecta para cheesecakes veganos, helados caseros y cualquier postre que necesite cremosidad natural.", emoji: "\uD83C\uDF70" },
    { title: "Directo de la cuchara", description: "La favorita de nuestros clientes. Su sabor adictivo te hará volver por más.", emoji: "\uD83E\uDD44" },
  ],
  recipeSlug: "crema-de-maranon-nutti",
  presentations: [
    { type: "vidrio", image: "/products/vidrio-maranon.png", alt: "Crema de Marañón Nutti en vidrio 240g", weight: "240g", servings: "12", description: "Presentación clásica en frasco de vidrio. Ideal para tener en casa. Aproximadamente 12 porciones." },
    { type: "sachet", image: "/products/sachet-maranon.png", alt: "Crema de Marañón Nutti sachet 100g", weight: "100g", servings: "5", description: "Presentación flexible y portátil. Perfecta para llevar a cualquier lugar." },
  ],
  testimonials: [
    { name: "silviadelgadop_", text: "Estoy obsesionada con la crema de marañón", img: "/profiles/silviadelgadop_.jpg" },
    { name: "pilimart", text: "Después de esa crema de Marañón no hay más", img: "/profiles/pilimart.jpg" },
    { name: "natalia_sorzano", text: "Son las más ricas de todas!! Soy adicta a la de Marañón" },
    { name: "cristi.titi2312", text: "Destaparla y sentir esa aroma y luego sentir su suave textura al probarla, es lo máximo." },
    { name: "drcarlosjaramillo", text: "Hermoso proyecto de coherencia y productos maravillosos", img: "/profiles/drcarlosjaramillo.jpg" },
    { name: "ceciliagomez24037", text: "Son las mejores que he probado tanto en textura como en sabor." },
  ],
  faqs: [
    { question: "¿De qué está hecha la crema de marañón Nutti?", answer: "Nuestra crema de marañón está hecha únicamente de nueces de marañón (también conocidas como anacardos o cajun). No contiene sal, azúcar, endulzantes, conservantes ni aceites añadidos." },
    { question: "¿Es apta para veganos y celíacos?", answer: "Sí. La crema de marañón Nutti es 100% vegetal y no contiene gluten. Se procesa en instalaciones que también manejan otros frutos secos." },
    { question: "¿Por qué la crema de marañón es la favorita de los clientes?", answer: "El marañón tiene una textura naturalmente cremosa y un sabor ligeramente dulce y mantecoso que la hace irresistible. Es la crema más versátil para cocinar y la más adictiva para comer sola." },
    { question: "¿Cómo debo conservar la crema?", answer: "Conserva tu crema en un lugar fresco y seco. Es normal que se separe el aceite natural; mezcla bien antes de usar." },
    { question: "¿Cuántas calorías tiene una porción?", answer: "Una porción de 20g (2 cucharadas) contiene 115 calorías, 9.4g de grasa total, 3g de proteína y 0.6g de fibra." },
    { question: "¿Dónde puedo comprarla?", answer: "Puedes encontrar nuestras cremas en mercados saludables del país. Visita distribuidores o escríbenos por WhatsApp." },
    { question: "¿En qué presentaciones viene?", answer: "Disponible en vidrio de 240g (aprox. 12 porciones) y sachet flexible de 100g (aprox. 5 porciones)." },
  ],
  whatsappProduct: "Crema%20de%20Mara%C3%B1%C3%B3n",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Crema de Marañón Nutti",
  image: ["https://www.nutti.co/products/vidrio-maranon.png", "https://www.nutti.co/products/sachet-maranon.png"],
  description: "Crema de marañón 100% natural. Hecha únicamente con nueces de marañón, sin sal, sin azúcar, sin conservantes ni aceites añadidos.",
  brand: { "@type": "Brand", name: "Nutti" },
  offers: { "@type": "AggregateOffer", priceCurrency: "COP", availability: "https://schema.org/InStock" },
  nutrition: { "@type": "NutritionInformation", calories: "115 cal", fatContent: "9.4g", proteinContent: "3g", fiberContent: "0.6g", sodiumContent: "3.2mg", sugarContent: "1g" },
};

export default function MaranonProductPage() {
  return <ProductPageTemplate data={data} jsonLd={jsonLd} />;
}
