import { Metadata } from "next/types";
import { ProductPageTemplate } from "@/components/molecules/ProductPage";
import type { ProductPageData } from "@/components/molecules/ProductPage";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.nutti.co"),
  title: "Crema de Mani 100% Natural | Sin Azucar ni Aditivos | Nutti",
  description: "Crema de mani Nutti, hecha con mani 100% natural. Sin sal, sin azucar, sin conservantes ni aceites anadidos. Rica en proteina, fibra y grasas saludables. Disponible en vidrio de 230g y sachet de 100g.",
  keywords: ["crema de mani", "mantequilla de mani", "mani natural", "crema de mani sin azucar", "nutti mani", "mani 100 natural", "crema de mani colombia", "mani proteina"],
  openGraph: {
    title: "Crema de Mani 100% Natural | Nutti",
    description: "Solo mani. Sin sal, sin azucar, sin conservantes. Todo el sabor y la proteina del mani en cada cucharada.",
    images: ["/products/vidrio-mani.png"],
    type: "website", locale: "es_CO", siteName: "Nutti",
  },
  alternates: { canonical: "https://www.nutti.co/productos/mani" },
};

const data: ProductPageData = {
  slug: "mani",
  name: "Mani",
  fullName: "Crema de Mani",
  tagline: "El clasico reinventado",
  heroDescription: "Todo el sabor y la proteina del mani en una crema 100% natural. Sin sal, sin azucar, sin conservantes ni aceites anadidos.",
  gradientFrom: "b-yellow",
  gradientTo: "b-yellow-light",
  tags: ["Sin azucar", "Sin sal", "Sin conservantes", "Sin aceites anadidos", "Vegana", "Sin gluten"],
  heroImage: "/products/vidrio-mani.png",
  heroImageAlt: "Crema de Mani Nutti - Vidrio 230g",
  secondaryImage: "/products/sachet-mani.png",
  secondaryImageAlt: "Crema de Mani Nutti - Sachet flexible 100g",
  aboutTitle: "El clasico reinventado",
  aboutParagraphs: [
    "La crema de mani es uno de los alimentos mas queridos del mundo, pero la mayoria de las versiones comerciales estan llenas de azucar, sal y aceites anadidos. En Nutti hacemos las cosas diferente.",
    "Nuestra crema de mani esta hecha unicamente con mani de la mejor calidad, tostado y molido lentamente hasta obtener una textura cremosa y un sabor intenso. Sin agregar absolutamente nada mas.",
    "El resultado es una crema con el verdadero sabor del mani: rico, intenso y satisfactorio. Perfecta para quienes buscan una opcion natural sin sacrificar el sabor que tanto aman.",
  ],
  ingredients: "Mani",
  benefits: [
    { title: "Alta en proteina", description: "Con 11g de proteina por cada 100g, la crema de mani es una excelente fuente de proteina vegetal para deportistas y personas activas.", color: "from-b-yellow to-b-teal-light", emoji: "💪" },
    { title: "Rica en grasas saludables", description: "Contiene grasas monoinsaturadas y poliinsaturadas que contribuyen a la salud cardiovascular y ayudan a mantener niveles saludables de colesterol.", color: "from-b-pink to-b-purple-light", emoji: "❤️" },
    { title: "Fuente de fibra", description: "Con 6g de fibra por cada 100g, favorece la digestion y promueve la saciedad, ayudando a controlar el apetito entre comidas.", color: "from-b-teal to-b-green-light", emoji: "🌿" },
    { title: "Niacina y acido folico", description: "El mani es fuente natural de vitaminas del complejo B, especialmente niacina (B3) y acido folico, esenciales para el metabolismo energetico.", color: "from-b-purple to-b-blue-light", emoji: "✨" },
    { title: "Minerales esenciales", description: "Rico en magnesio, fosforo, zinc y potasio, minerales fundamentales para la funcion muscular, osea y del sistema inmunologico.", color: "from-b-blue to-b-purple-light", emoji: "⚡" },
    { title: "Minimo contenido de sodio", description: "Con solo 10mg de sodio por 100g, nuestra crema de mani es ideal para quienes cuidan su ingesta de sal.", color: "from-b-green to-b-teal-light", emoji: "💧" },
  ],
  nutritionRows: [
    { label: "Calorias", per100: "717", perServing: "143" },
    { label: "Grasa total", per100: "70g", perServing: "14g" },
    { label: "Grasa saturada", per100: "12g", perServing: "2.4g", indent: true },
    { label: "Grasa trans", per100: "0mg", perServing: "0mg", indent: true },
    { label: "Carbohidratos", per100: "11g", perServing: "2.2g" },
    { label: "Fibra dietaria", per100: "6g", perServing: "1.2g", indent: true },
    { label: "Azucares", per100: "3g", perServing: "0.6g", indent: true },
    { label: "Proteina", per100: "11g", perServing: "2.2g" },
    { label: "Sodio", per100: "10mg", perServing: "2mg" },
  ],
  servingSize: "2 cucharadas (20g)",
  servingsPerContainer: "12",
  labelImage: "/labels/Etiquetas-para-web-6.jpg",
  labelWeight: "230g",
  uses: [
    { title: "Untada en pan o tostadas", description: "El clasico desayuno con crema de mani: nutritivo, delicioso y lleno de energia para empezar el dia.", emoji: "\uD83C\uDF5E" },
    { title: "Batidos proteicos", description: "Anade una cucharada a tu batido post-entrenamiento para un boost de proteina vegetal y sabor increible.", emoji: "\uD83E\uDD64" },
    { title: "Salsas asiaticas", description: "Base perfecta para pad thai, satay y salsas de mani. Dale un toque gourmet a tus platos asiaticos.", emoji: "\uD83C\uDF5C" },
    { title: "Snack directo", description: "Perfecta para disfrutar sola, con frutas, con apio o con galletas integrales.", emoji: "\uD83E\uDD44" },
  ],
  recipeSlug: "crema-mani",
  presentations: [
    { type: "vidrio", image: "/products/vidrio-mani.png", alt: "Crema de Mani Nutti en vidrio 230g", weight: "230g", servings: "12", description: "Presentacion clasica en frasco de vidrio. Ideal para tener en casa. Aproximadamente 12 porciones." },
    { type: "sachet", image: "/products/sachet-mani.png", alt: "Crema de Mani Nutti sachet 100g", weight: "100g", servings: "5", description: "Presentacion flexible y portatil. Perfecta para llevar al gimnasio o la oficina." },
  ],
  testimonials: [
    { name: "brenda.mazutier22", text: "Mani deliciosa, suave y lo mejor sin azucar", img: "/profiles/brendamazutier.jpg" },
    { name: "javierprieto.t", text: "Cuando me preguntan por buenas cremas de nueces siempre los recomiendo! Buenisimas!" },
    { name: "luisa_rueda05", text: "Llevo un mes probandola, excelente producto" },
    { name: "drcarlosjaramillo", text: "Hermoso proyecto de coherencia y productos maravillosos", img: "/profiles/drcarlosjaramillo.jpg" },
    { name: "ceciliagomez24037", text: "Son las mejores que he probado tanto en textura como en sabor." },
    { name: "laurapadillaconsultorjust", text: "Y las mas ricas de todo el mercado." },
  ],
  faqs: [
    { question: "De que esta hecha la crema de mani Nutti?", answer: "Nuestra crema de mani esta hecha unicamente de mani. No contiene sal, azucar, endulzantes artificiales, conservantes, aceites anadidos ni ningun otro aditivo." },
    { question: "En que se diferencia de otras cremas de mani?", answer: "La mayoria de cremas de mani comerciales contienen azucar, sal, aceites hidrogenados y conservantes. Nuestra crema es 100% mani puro, sin ningun aditivo." },
    { question: "Es buena para deportistas?", answer: "Excelente. Con 11g de proteina y grasas saludables por cada 100g, es ideal como snack pre o post-entrenamiento." },
    { question: "Como debo conservar la crema?", answer: "Conserva tu crema en un lugar fresco y seco. Es normal que se separe el aceite natural; simplemente mezcla bien antes de usar." },
    { question: "Cuantas calorias tiene una porcion?", answer: "Una porcion de 20g (2 cucharadas) contiene 143 calorias, 14g de grasa total, 2.2g de proteina y 1.2g de fibra." },
    { question: "Donde puedo comprarla?", answer: "Puedes encontrar nuestras cremas en mercados saludables del pais. Visita nuestra seccion de distribuidores o escribenos por WhatsApp." },
    { question: "En que presentaciones viene?", answer: "La crema de mani esta disponible en vidrio de 230g (aprox. 12 porciones) y sachet flexible de 100g (aprox. 5 porciones)." },
  ],
  whatsappProduct: "Crema%20de%20Mani",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Crema de Mani Nutti",
  image: ["https://www.nutti.co/products/vidrio-mani.png", "https://www.nutti.co/products/sachet-mani.png"],
  description: "Crema de mani 100% natural. Hecha unicamente con mani, sin sal, sin azucar, sin conservantes ni aceites anadidos.",
  brand: { "@type": "Brand", name: "Nutti" },
  offers: { "@type": "AggregateOffer", priceCurrency: "COP", availability: "https://schema.org/InStock" },
  nutrition: { "@type": "NutritionInformation", calories: "143 cal", fatContent: "14g", proteinContent: "2.2g", fiberContent: "1.2g", sodiumContent: "2mg", sugarContent: "0.6g" },
};

export default function ManiProductPage() {
  return <ProductPageTemplate data={data} jsonLd={jsonLd} />;
}
