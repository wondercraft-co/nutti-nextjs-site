import { Metadata } from "next/types";
import { ProductPageTemplate } from "@/components/molecules/ProductPage";
import type { ProductPageData } from "@/components/molecules/ProductPage";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.nutti.co"),
  title: "Crema de Macadamia Matchacha con Té Matcha | Nutti",
  description: "Crema de macadamia Matchacha Nutti con té matcha. La fusión de macadamia con té matcha japonés. Sin azúcar, sin conservantes ni aceites añadidos. Rica en antioxidantes y L-teanina.",
  keywords: ["crema de macadamia matcha", "macadamia matchacha", "nutti matchacha", "macadamia te matcha", "macadamia té matcha", "crema matcha", "matcha colombia", "crema de nueces matcha"],
  openGraph: {
    title: "Crema de Macadamia Matchacha | Nutti",
    description: "Macadamia con té matcha japonés. Antioxidantes, L-teanina y el sabor único del matcha en cada cucharada.",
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
  heroDescription: "La fusión perfecta entre la cremosidad de la macadamia y el té matcha japonés. Rica en antioxidantes, sin azúcar ni aditivos.",
  gradientFrom: "b-purple",
  gradientTo: "b-teal-light",
  tags: ["Sin azúcar", "Sin conservantes", "Con té matcha", "Antioxidante", "Vegana", "Sin gluten"],
  heroImage: "/products/vidrio-matcha.png",
  heroImageAlt: "Crema de Macadamia Matchacha Nutti - Vidrio 230g",
  secondaryImage: undefined,
  secondaryImageAlt: undefined,
  aboutTitle: "Zen en cada cucharada",
  aboutParagraphs: [
    "El té matcha es un tesoro de la cultura japonesa con más de 800 años de tradición. Reconocido por su altísimo contenido de antioxidantes y su capacidad de ofrecer energía tranquila y enfocada gracias a la L-teanina.",
    "Nuestra crema Matchacha fusiona la suavidad de la macadamia con té matcha de calidad, creando una experiencia de sabor única: terroso, ligeramente dulce y con esa profundidad que solo el matcha puede dar.",
    "Las grasas saludables de la macadamia potencian la absorción de las catequinas del matcha, maximizando sus beneficios antioxidantes. Es la forma más deliciosa de incorporar matcha a tu rutina diaria.",
  ],
  ingredients: "Macadamia, Té Matcha y Stevia",
  benefits: [
    { title: "Superalimento antioxidante", description: "El té matcha contiene hasta 137 veces más catequinas (EGCG) que el té verde regular, combinado con la vitamina E de la macadamia para una potente protección antioxidante.", color: "from-b-purple to-b-teal-light", emoji: "🍵" },
    { title: "Energía enfocada", description: "La L-teanina del matcha promueve un estado de calma alerta, proporcionando energía sostenida sin los picos y bajones de la cafeína del café.", color: "from-b-teal to-b-green-light", emoji: "🧘" },
    { title: "Metabolismo activo", description: "Los catequinas del matcha pueden ayudar a acelerar el metabolismo y la oxidación de grasas, complementado con las grasas saludables de la macadamia.", color: "from-b-pink to-b-purple-light", emoji: "⚡" },
    { title: "Grasas saludables", description: "La base de macadamia aporta ácido oleico y palmitoleico, grasas monoinsaturadas que favorecen la salud cardiovascular.", color: "from-b-yellow to-b-teal-light", emoji: "❤️" },
    { title: "Absorción potenciada", description: "Las grasas de la macadamia mejoran la biodisponibilidad de las catequinas del matcha, haciendo esta combinación más efectiva que el matcha solo.", color: "from-b-blue to-b-purple-light", emoji: "🧬" },
    { title: "Apoyo cognitivo", description: "La combinación de L-teanina y cafeína del matcha con los ácidos grasos de la macadamia favorece la función cognitiva, la memoria y la concentración.", color: "from-b-green to-b-teal-light", emoji: "🧠" },
  ],
  nutritionRows: [
    { label: "Calorías", per100: "711", perServing: "142" },
    { label: "Grasa total", per100: "69g", perServing: "13.8g" },
    { label: "Grasa saturada", per100: "12g", perServing: "2.4g", indent: true },
    { label: "Grasa trans", per100: "0mg", perServing: "0mg", indent: true },
    { label: "Carbohidratos", per100: "15g", perServing: "3g" },
    { label: "Fibra dietaria", per100: "8.5g", perServing: "1.7g", indent: true },
    { label: "Azúcares", per100: "4g", perServing: "0.8g", indent: true },
    { label: "Proteína", per100: "7.6g", perServing: "1.5g" },
    { label: "Sodio", per100: "4.2mg", perServing: "0.8mg" },
  ],
  servingSize: "2 cucharadas (20g)",
  servingsPerContainer: "12",
  labelImage: "/labels/Etiquetas-para-web-3.jpg",
  labelWeight: "230g",
  uses: [
    { title: "Matcha latte cremoso", description: "Mezcla una cucharada con leche caliente para un matcha latte naturalmente cremoso sin necesidad de azúcar.", emoji: "\uD83C\uDF75" },
    { title: "En smoothie bowls", description: "Agrega a tus bowls para un boost de antioxidantes, un color verde hermoso y un sabor único.", emoji: "\uD83E\uDD64" },
    { title: "Repostería con matcha", description: "Base perfecta para galletas, brownies y postres con el sabor único del matcha y la cremosidad de la macadamia.", emoji: "\uD83C\uDF70" },
    { title: "Directo de la cuchara", description: "Una experiencia de sabor zen. El matcha combinado con macadamia es un viaje sensorial único.", emoji: "\uD83E\uDD44" },
  ],
  recipeSlug: "crema-de-macadamia-te-matcha-nutti",
  presentations: [
    { type: "vidrio", image: "/products/vidrio-matcha.png", alt: "Crema de Macadamia Matchacha Nutti en vidrio 230g", weight: "230g", servings: "12", description: "Presentación en frasco de vidrio. Ideal para tu ritual diario de bienestar. Aproximadamente 12 porciones." },
  ],
  testimonials: [
    { name: "drcarlosjaramillo", text: "Hermoso proyecto de coherencia y productos maravillosos", img: "/profiles/drcarlosjaramillo.jpg" },
    { name: "ceciliagomez24037", text: "Son las mejores que he probado tanto en textura como en sabor." },
    { name: "cuidartebynatalia", text: "Nos hacen muy felices porque son DELICIOSAS." },
    { name: "cami_marcas", text: "No necesito más!! Los amo, parte de mis días siempre." },
  ],
  faqs: [
    { question: "¿Qué es la crema de macadamia Matchacha?", answer: "Es una crema de macadamia enriquecida con té matcha japonés. Combina la cremosidad de la macadamia con los antioxidantes y la L-teanina del matcha." },
    { question: "¿Contiene cafeína?", answer: "Sí, el té matcha contiene cafeína de forma natural, pero en menor cantidad que el café. Además, la L-teanina del matcha produce un efecto de energía tranquila, sin picos ni ansiedad." },
    { question: "¿Es apta para veganos y celíacos?", answer: "Sí. Es 100% vegetal y no contiene gluten. Se procesa en instalaciones que también manejan otros frutos secos." },
    { question: "¿Cómo debo conservar la crema?", answer: "Conserva tu crema en un lugar fresco y seco, protegida de la luz para preservar los antioxidantes del matcha. Es normal que se separe el aceite; mezcla bien antes de usar." },
    { question: "¿Cuántas calorías tiene una porción?", answer: "Una porción de 20g (2 cucharadas) contiene 142 calorías, 13.8g de grasa total, 1.5g de proteína y 1.7g de fibra." },
    { question: "¿Dónde puedo comprarla?", answer: "Puedes encontrar nuestras cremas en mercados saludables del país. Visita distribuidores o escríbenos por WhatsApp." },
  ],
  whatsappProduct: "Crema%20de%20Macadamia%20Matchacha",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Crema de Macadamia Matchacha Nutti",
  image: ["https://www.nutti.co/products/vidrio-matcha.png"],
  description: "Crema de macadamia con té matcha. Sin azúcar, sin conservantes ni aceites añadidos.",
  brand: { "@type": "Brand", name: "Nutti" },
  offers: { "@type": "AggregateOffer", priceCurrency: "COP", availability: "https://schema.org/InStock" },
  nutrition: { "@type": "NutritionInformation", calories: "142 cal", fatContent: "13.8g", proteinContent: "1.5g", fiberContent: "1.7g", sodiumContent: "0.8mg", sugarContent: "0.8g" },
};

export default function MatchachaProductPage() {
  return <ProductPageTemplate data={data} jsonLd={jsonLd} />;
}
