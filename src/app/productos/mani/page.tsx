import { Metadata } from "next/types";
import { ProductPageTemplate } from "@/components/molecules/ProductPage";
import type { ProductPageData } from "@/components/molecules/ProductPage";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.nutti.co"),
  title: "Crema de Maní 100% Natural | Sin Azúcar ni Aditivos | Nutti",
  description: "Crema de maní Nutti, hecha con maní 100% natural. Sin sal, sin azúcar, sin conservantes ni aceites añadidos. Rica en proteína, fibra y grasas saludables. Disponible en vidrio de 230g y sachet de 100g.",
  keywords: ["crema de mani", "crema de maní", "mantequilla de mani", "mani natural", "crema de mani sin azucar", "nutti mani", "mani 100 natural", "crema de mani colombia", "mani proteina"],
  openGraph: {
    title: "Crema de Maní 100% Natural | Nutti",
    description: "Solo maní. Sin sal, sin azúcar, sin conservantes. Todo el sabor y la proteína del maní en cada cucharada.",
    images: ["/products/vidrio-mani.png"],
    type: "website", locale: "es_CO", siteName: "Nutti",
  },
  alternates: { canonical: "https://www.nutti.co/productos/mani" },
};

const data: ProductPageData = {
  slug: "mani",
  name: "Maní",
  fullName: "Crema de Maní",
  tagline: "El clásico reinventado",
  heroDescription: "Todo el sabor y la proteína del maní en una crema 100% natural. Sin sal, sin azúcar, sin conservantes ni aceites añadidos.",
  gradientFrom: "b-yellow",
  gradientTo: "b-yellow-light",
  tags: ["Sin azúcar", "Sin sal", "Sin conservantes", "Sin aceites añadidos", "Vegana", "Sin gluten"],
  heroImage: "/products/vidrio-mani.png",
  heroImageAlt: "Crema de Maní Nutti - Vidrio 230g",
  secondaryImage: "/products/sachet-mani.png",
  secondaryImageAlt: "Crema de Maní Nutti - Sachet flexible 100g",
  aboutTitle: "El clásico reinventado",
  aboutParagraphs: [
    "La crema de maní es uno de los alimentos más queridos del mundo, pero la mayoría de las versiones comerciales están llenas de azúcar, sal y aceites añadidos. En Nutti hacemos las cosas diferente.",
    "Nuestra crema de maní está hecha únicamente con maní de la mejor calidad, tostado y molido lentamente hasta obtener una textura cremosa y un sabor intenso. Sin agregar absolutamente nada más.",
    "El resultado es una crema con el verdadero sabor del maní: rico, intenso y satisfactorio. Perfecta para quienes buscan una opción natural sin sacrificar el sabor que tanto aman.",
  ],
  ingredients: "Maní",
  benefits: [
    { title: "Alta en proteína", description: "Con 11g de proteína por cada 100g, la crema de maní es una excelente fuente de proteína vegetal para deportistas y personas activas.", color: "from-b-yellow to-b-teal-light", emoji: "💪" },
    { title: "Rica en grasas saludables", description: "Contiene grasas monoinsaturadas y poliinsaturadas que contribuyen a la salud cardiovascular y ayudan a mantener niveles saludables de colesterol.", color: "from-b-pink to-b-purple-light", emoji: "❤️" },
    { title: "Fuente de fibra", description: "Con 6g de fibra por cada 100g, favorece la digestión y promueve la saciedad, ayudando a controlar el apetito entre comidas.", color: "from-b-teal to-b-green-light", emoji: "🌿" },
    { title: "Niacina y ácido fólico", description: "El maní es fuente natural de vitaminas del complejo B, especialmente niacina (B3) y ácido fólico, esenciales para el metabolismo energético.", color: "from-b-purple to-b-blue-light", emoji: "✨" },
    { title: "Minerales esenciales", description: "Rico en magnesio, fósforo, zinc y potasio, minerales fundamentales para la función muscular, ósea y del sistema inmunológico.", color: "from-b-blue to-b-purple-light", emoji: "⚡" },
    { title: "Mínimo contenido de sodio", description: "Con solo 10mg de sodio por 100g, nuestra crema de maní es ideal para quienes cuidan su ingesta de sal.", color: "from-b-green to-b-teal-light", emoji: "💧" },
  ],
  nutritionRows: [
    { label: "Calorías", per100: "717", perServing: "143" },
    { label: "Grasa total", per100: "70g", perServing: "14g" },
    { label: "Grasa saturada", per100: "12g", perServing: "2.4g", indent: true },
    { label: "Grasa trans", per100: "0mg", perServing: "0mg", indent: true },
    { label: "Carbohidratos", per100: "11g", perServing: "2.2g" },
    { label: "Fibra dietaria", per100: "6g", perServing: "1.2g", indent: true },
    { label: "Azúcares", per100: "3g", perServing: "0.6g", indent: true },
    { label: "Proteína", per100: "11g", perServing: "2.2g" },
    { label: "Sodio", per100: "10mg", perServing: "2mg" },
  ],
  servingSize: "2 cucharadas (20g)",
  servingsPerContainer: "12",
  labelImage: "/labels/Etiquetas-para-web-6.jpg",
  labelWeight: "230g",
  uses: [
    { title: "Untada en pan o tostadas", description: "El clásico desayuno con crema de maní: nutritivo, delicioso y lleno de energía para empezar el día.", emoji: "\uD83C\uDF5E" },
    { title: "Batidos proteicos", description: "Añade una cucharada a tu batido post-entrenamiento para un boost de proteína vegetal y sabor increíble.", emoji: "\uD83E\uDD64" },
    { title: "Salsas asiáticas", description: "Base perfecta para pad thai, satay y salsas de maní. Dale un toque gourmet a tus platos asiáticos.", emoji: "\uD83C\uDF5C" },
    { title: "Snack directo", description: "Perfecta para disfrutar sola, con frutas, con apio o con galletas integrales.", emoji: "\uD83E\uDD44" },
  ],
  recipeSlug: "crema-mani",
  presentations: [
    { type: "vidrio", image: "/products/vidrio-mani.png", alt: "Crema de Maní Nutti en vidrio 230g", weight: "230g", servings: "12", description: "Presentación clásica en frasco de vidrio. Ideal para tener en casa. Aproximadamente 12 porciones." },
    { type: "sachet", image: "/products/sachet-mani.png", alt: "Crema de Maní Nutti sachet 100g", weight: "100g", servings: "5", description: "Presentación flexible y portátil. Perfecta para llevar al gimnasio o la oficina." },
  ],
  testimonials: [
    { name: "brenda.mazutier22", text: "Maní deliciosa, suave y lo mejor sin azúcar", img: "/profiles/brendamazutier.jpg" },
    { name: "javierprieto.t", text: "Cuando me preguntan por buenas cremas de nueces siempre los recomiendo! Buenísimas!" },
    { name: "luisa_rueda05", text: "Llevo un mes probándola, excelente producto" },
    { name: "drcarlosjaramillo", text: "Hermoso proyecto de coherencia y productos maravillosos", img: "/profiles/drcarlosjaramillo.jpg" },
    { name: "ceciliagomez24037", text: "Son las mejores que he probado tanto en textura como en sabor." },
    { name: "laurapadillaconsultorjust", text: "Y las más ricas de todo el mercado." },
  ],
  faqs: [
    { question: "¿De qué está hecha la crema de maní Nutti?", answer: "Nuestra crema de maní está hecha únicamente de maní. No contiene sal, azúcar, endulzantes artificiales, conservantes, aceites añadidos ni ningún otro aditivo." },
    { question: "¿En qué se diferencia de otras cremas de maní?", answer: "La mayoría de cremas de maní comerciales contienen azúcar, sal, aceites hidrogenados y conservantes. Nuestra crema es 100% maní puro, sin ningún aditivo." },
    { question: "¿Es buena para deportistas?", answer: "Excelente. Con 11g de proteína y grasas saludables por cada 100g, es ideal como snack pre o post-entrenamiento." },
    { question: "¿Cómo debo conservar la crema?", answer: "Conserva tu crema en un lugar fresco y seco. Es normal que se separe el aceite natural; simplemente mezcla bien antes de usar." },
    { question: "¿Cuántas calorías tiene una porción?", answer: "Una porción de 20g (2 cucharadas) contiene 143 calorías, 14g de grasa total, 2.2g de proteína y 1.2g de fibra." },
    { question: "¿Dónde puedo comprarla?", answer: "Puedes encontrar nuestras cremas en mercados saludables del país. Visita nuestra sección de distribuidores o escríbenos por WhatsApp." },
    { question: "¿En qué presentaciones viene?", answer: "La crema de maní está disponible en vidrio de 230g (aprox. 12 porciones) y sachet flexible de 100g (aprox. 5 porciones)." },
  ],
  whatsappProduct: "Crema%20de%20Man%C3%AD",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Crema de Maní Nutti",
  image: ["https://www.nutti.co/products/vidrio-mani.png", "https://www.nutti.co/products/sachet-mani.png"],
  description: "Crema de maní 100% natural. Hecha únicamente con maní, sin sal, sin azúcar, sin conservantes ni aceites añadidos.",
  brand: { "@type": "Brand", name: "Nutti" },
  offers: { "@type": "AggregateOffer", priceCurrency: "COP", availability: "https://schema.org/InStock" },
  nutrition: { "@type": "NutritionInformation", calories: "143 cal", fatContent: "14g", proteinContent: "2.2g", fiberContent: "1.2g", sodiumContent: "2mg", sugarContent: "0.6g" },
};

export default function ManiProductPage() {
  return <ProductPageTemplate data={data} jsonLd={jsonLd} />;
}
