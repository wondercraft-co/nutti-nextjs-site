import { Metadata } from "next/types";
import { ProductPageTemplate } from "@/components/molecules/ProductPage";
import type { ProductPageData } from "@/components/molecules/ProductPage";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.nutti.co"),
  title: "Crema de Macadamia Matchacha con Te Matcha | Nutti",
  description: "Crema de macadamia Matchacha Nutti con te matcha. La fusion de macadamia con te matcha japones. Sin azucar, sin conservantes ni aceites anadidos. Rica en antioxidantes y L-teanina.",
  keywords: ["crema de macadamia matcha", "macadamia matchacha", "nutti matchacha", "macadamia te matcha", "crema matcha", "matcha colombia", "crema de nueces matcha"],
  openGraph: {
    title: "Crema de Macadamia Matchacha | Nutti",
    description: "Macadamia con te matcha japones. Antioxidantes, L-teanina y el sabor unico del matcha en cada cucharada.",
    images: ["/products/vidrio-matcha.png"],
    type: "website", locale: "es_CO", siteName: "Nutti",
  },
  alternates: { canonical: "https://www.nutti.co/productos/macadamia-matchacha" },
};

const data: ProductPageData = {
  slug: "macadamia-matchacha",
  name: "Matchacha",
  fullName: "Crema de Macadamia Matchacha",
  tagline: "Zen en cada cucharada",
  heroDescription: "La fusion perfecta entre la cremosidad de la macadamia y el te matcha japones. Rica en antioxidantes, sin azucar ni aditivos.",
  gradientFrom: "b-purple",
  gradientTo: "b-teal-light",
  tags: ["Sin azucar", "Sin conservantes", "Con te matcha", "Antioxidante", "Vegana", "Sin gluten"],
  heroImage: "/products/vidrio-matcha.png",
  heroImageAlt: "Crema de Macadamia Matchacha Nutti - Vidrio 230g",
  secondaryImage: undefined,
  secondaryImageAlt: undefined,
  aboutTitle: "Zen en cada cucharada",
  aboutParagraphs: [
    "El te matcha es un tesoro de la cultura japonesa con mas de 800 anos de tradicion. Reconocido por su altisimo contenido de antioxidantes y su capacidad de ofrecer energia tranquila y enfocada gracias a la L-teanina.",
    "Nuestra crema Matchacha fusiona la suavidad de la macadamia con te matcha de calidad, creando una experiencia de sabor unica: terroso, ligeramente dulce y con esa profundidad que solo el matcha puede dar.",
    "Las grasas saludables de la macadamia potencian la absorcion de los catequinas del matcha, maximizando sus beneficios antioxidantes. Es la forma mas deliciosa de incorporar matcha a tu rutina diaria.",
  ],
  ingredients: "Macadamia, Te Matcha y Stevia",
  benefits: [
    { title: "Superalimento antioxidante", description: "El te matcha contiene hasta 137 veces mas catequinas (EGCG) que el te verde regular, combinado con la vitamina E de la macadamia para una potente proteccion antioxidante.", color: "from-b-purple to-b-teal-light", emoji: "🍵" },
    { title: "Energia enfocada", description: "La L-teanina del matcha promueve un estado de calma alertal, proporcionando energia sostenida sin los picos y bajones de la cafeina del cafe.", color: "from-b-teal to-b-green-light", emoji: "🧘" },
    { title: "Metabolismo activo", description: "Los catequinas del matcha pueden ayudar a acelerar el metabolismo y la oxidacion de grasas, complementado con las grasas saludables de la macadamia.", color: "from-b-pink to-b-purple-light", emoji: "⚡" },
    { title: "Grasas saludables", description: "La base de macadamia aporta acido oleico y palmitoleico, grasas monoinsaturadas que favorecen la salud cardiovascular.", color: "from-b-yellow to-b-teal-light", emoji: "❤️" },
    { title: "Absorcion potenciada", description: "Las grasas de la macadamia mejoran la biodisponibilidad de los catequinas del matcha, haciendo esta combinacion mas efectiva que el matcha solo.", color: "from-b-blue to-b-purple-light", emoji: "🧬" },
    { title: "Apoyo cognitivo", description: "La combinacion de L-teanina y cafeina del matcha con los acidos grasos de la macadamia favorece la funcion cognitiva, la memoria y la concentracion.", color: "from-b-green to-b-teal-light", emoji: "🧠" },
  ],
  nutritionRows: [
    { label: "Calorias", per100: "711", perServing: "142" },
    { label: "Grasa total", per100: "69g", perServing: "13.8g" },
    { label: "Grasa saturada", per100: "12g", perServing: "2.4g", indent: true },
    { label: "Grasa trans", per100: "0mg", perServing: "0mg", indent: true },
    { label: "Carbohidratos", per100: "15g", perServing: "3g" },
    { label: "Fibra dietaria", per100: "8.5g", perServing: "1.7g", indent: true },
    { label: "Azucares", per100: "4g", perServing: "0.8g", indent: true },
    { label: "Proteina", per100: "7.6g", perServing: "1.5g" },
    { label: "Sodio", per100: "4.2mg", perServing: "0.8mg" },
  ],
  servingSize: "2 cucharadas (20g)",
  servingsPerContainer: "12",
  labelImage: "/labels/Etiquetas-para-web-3.jpg",
  labelWeight: "230g",
  uses: [
    { title: "Matcha latte cremoso", description: "Mezcla una cucharada con leche caliente para un matcha latte naturalmente cremoso sin necesidad de azucar.", emoji: "\uD83C\uDF75" },
    { title: "En smoothie bowls", description: "Agrega a tus bowls para un boost de antioxidantes, un color verde hermoso y un sabor unico.", emoji: "\uD83E\uDD64" },
    { title: "Reposteria con matcha", description: "Base perfecta para galletas, brownies y postres con el sabor unico del matcha y la cremosidad de la macadamia.", emoji: "\uD83C\uDF70" },
    { title: "Directo de la cuchara", description: "Una experiencia de sabor zen. El matcha combinado con macadamia es un viaje sensorial unico.", emoji: "\uD83E\uDD44" },
  ],
  recipeSlug: "crema-de-macadamia-te-matcha-nutti",
  presentations: [
    { type: "vidrio", image: "/products/vidrio-matcha.png", alt: "Crema de Macadamia Matchacha Nutti en vidrio 230g", weight: "230g", servings: "12", description: "Presentacion en frasco de vidrio. Ideal para tu ritual diario de bienestar. Aproximadamente 12 porciones." },
  ],
  testimonials: [
    { name: "drcarlosjaramillo", text: "Hermoso proyecto de coherencia y productos maravillosos", img: "/profiles/drcarlosjaramillo.jpg" },
    { name: "ceciliagomez24037", text: "Son las mejores que he probado tanto en textura como en sabor." },
    { name: "cuidartebynatalia", text: "Nos hacen muy felices porque son DELICIOSAS." },
    { name: "cami_marcas", text: "No necesito mas!! Los amo, parte de mis dias siempre." },
  ],
  faqs: [
    { question: "Que es la crema de macadamia Matchacha?", answer: "Es una crema de macadamia enriquecida con te matcha japones. Combina la cremosidad de la macadamia con los antioxidantes y la L-teanina del matcha." },
    { question: "Contiene cafeina?", answer: "Si, el te matcha contiene cafeina de forma natural, pero en menor cantidad que el cafe. Ademas, la L-teanina del matcha produce un efecto de energia tranquila, sin picos ni ansiedad." },
    { question: "Es apta para veganos y celiacos?", answer: "Si. Es 100% vegetal y no contiene gluten. Se procesa en instalaciones que tambien manejan otros frutos secos." },
    { question: "Como debo conservar la crema?", answer: "Conserva tu crema en un lugar fresco y seco, protegida de la luz para preservar los antioxidantes del matcha. Es normal que se separe el aceite; mezcla bien antes de usar." },
    { question: "Cuantas calorias tiene una porcion?", answer: "Una porcion de 20g (2 cucharadas) contiene 142 calorias, 13.8g de grasa total, 1.5g de proteina y 1.7g de fibra." },
    { question: "Donde puedo comprarla?", answer: "Puedes encontrar nuestras cremas en mercados saludables del pais. Visita distribuidores o escribenos por WhatsApp." },
  ],
  whatsappProduct: "Crema%20de%20Macadamia%20Matchacha",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Crema de Macadamia Matchacha Nutti",
  image: ["https://www.nutti.co/products/vidrio-matcha.png"],
  description: "Crema de macadamia con te matcha. Sin azucar, sin conservantes ni aceites anadidos.",
  brand: { "@type": "Brand", name: "Nutti" },
  offers: { "@type": "AggregateOffer", priceCurrency: "COP", availability: "https://schema.org/InStock" },
  nutrition: { "@type": "NutritionInformation", calories: "142 cal", fatContent: "13.8g", proteinContent: "1.5g", fiberContent: "1.7g", sodiumContent: "0.8mg", sugarContent: "0.8g" },
};

export default function MatchachaProductPage() {
  return <ProductPageTemplate data={data} jsonLd={jsonLd} />;
}
