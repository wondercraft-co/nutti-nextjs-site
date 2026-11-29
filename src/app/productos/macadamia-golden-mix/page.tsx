import { Metadata } from "next/types";
import { ProductPageTemplate } from "@/components/molecules/ProductPage";
import type { ProductPageData } from "@/components/molecules/ProductPage";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.nutti.co"),
  title: "Crema de Macadamia Golden Mix con Curcuma | Nutti",
  description: "Crema de macadamia Golden Mix Nutti con curcuma y especias. La combinacion perfecta de macadamia con curcuma y especias naturales. Sin azucar, sin conservantes ni aceites anadidos.",
  keywords: ["crema de macadamia curcuma", "macadamia golden mix", "nutti golden mix", "macadamia especias", "crema de macadamia con curcuma", "golden milk macadamia", "crema antiinflamatoria"],
  openGraph: {
    title: "Crema de Macadamia Golden Mix | Nutti",
    description: "Macadamia con curcuma y especias. Una combinacion unica con propiedades antiinflamatorias naturales.",
    images: ["/products/vidrio-golden.png"],
    type: "website", locale: "es_CO", siteName: "Nutti",
  },
  alternates: { canonical: "https://www.nutti.co/productos/macadamia-golden-mix" },
};

const data: ProductPageData = {
  slug: "macadamia-golden-mix",
  name: "Golden Mix",
  fullName: "Crema de Macadamia Golden Mix",
  tagline: "El poder dorado",
  heroDescription: "La exclusividad de la macadamia combinada con curcuma y especias naturales. Un superalimento en forma de crema, sin azucar ni aditivos.",
  gradientFrom: "b-yellow",
  gradientTo: "b-teal-light",
  tags: ["Sin azucar", "Sin conservantes", "Con curcuma", "Antiinflamatoria", "Vegana", "Sin gluten"],
  heroImage: "/products/vidrio-golden.png",
  heroImageAlt: "Crema de Macadamia Golden Mix Nutti - Vidrio 230g",
  secondaryImage: undefined,
  secondaryImageAlt: undefined,
  aboutTitle: "El poder dorado",
  aboutParagraphs: [
    "Inspirada en la milenaria tradicion del Golden Milk, nuestra crema de macadamia Golden Mix combina la suavidad de la macadamia con el poder de la curcuma y especias cuidadosamente seleccionadas.",
    "La curcuma es reconocida mundialmente por sus propiedades antiinflamatorias y antioxidantes. Al combinarla con las grasas saludables de la macadamia, potenciamos su absorcion y biodisponibilidad.",
    "El resultado es una crema con un sabor calido y especiado, ligeramente dulce y con un color dorado hermoso. Perfecta para quienes buscan no solo sabor, sino tambien beneficios funcionales en cada cucharada.",
  ],
  ingredients: "Macadamia, Aceite de Coco, Curcuma, Jengibre, Maca, Cardamomo, Betaglucanos de Ganoderma, Canela y Pimienta Negra",
  benefits: [
    { title: "Propiedades antiinflamatorias", description: "La curcumina, compuesto activo de la curcuma, tiene potentes propiedades antiinflamatorias naturales que ayudan a reducir la inflamacion cronica.", color: "from-b-yellow to-b-teal-light", emoji: "🔥" },
    { title: "Antioxidante potente", description: "La combinacion de curcuma con las grasas de la macadamia potencia la absorcion de curcumina, un poderoso antioxidante que protege las celulas.", color: "from-b-pink to-b-purple-light", emoji: "🛡️" },
    { title: "Grasas saludables de macadamia", description: "La base de macadamia aporta acido oleico y palmitoleico, grasas monoinsaturadas que favorecen la salud cardiovascular.", color: "from-b-blue to-b-purple-light", emoji: "❤️" },
    { title: "Apoyo digestivo", description: "Las especias naturales incluidas favorecen la digestion y contribuyen al bienestar del sistema gastrointestinal.", color: "from-b-teal to-b-green-light", emoji: "🌿" },
    { title: "Biodisponibilidad mejorada", description: "Las grasas de la macadamia mejoran la absorcion de la curcumina, haciendola mas efectiva que consumir curcuma sola.", color: "from-b-purple to-b-blue-light", emoji: "🧬" },
    { title: "Sabor calido y reconfortante", description: "El perfil de sabor calido, especiado y ligeramente dulce la hace perfecta para momentos de bienestar y autocuidado.", color: "from-b-green to-b-teal-light", emoji: "☀️" },
  ],
  nutritionRows: [
    { label: "Calorias", per100: "697", perServing: "139" },
    { label: "Grasa total", per100: "67g", perServing: "13.4g" },
    { label: "Grasa saturada", per100: "11g", perServing: "2.2g", indent: true },
    { label: "Grasa trans", per100: "0mg", perServing: "0mg", indent: true },
    { label: "Carbohidratos", per100: "16g", perServing: "3.2g" },
    { label: "Fibra dietaria", per100: "8.1g", perServing: "1.6g", indent: true },
    { label: "Azucares", per100: "7.4g", perServing: "1.5g", indent: true },
    { label: "Proteina", per100: "7.5g", perServing: "1.5g" },
    { label: "Sodio", per100: "3.7mg", perServing: "0.7mg" },
  ],
  servingSize: "2 cucharadas (20g)",
  servingsPerContainer: "12",
  labelImage: "/labels/Etiquetas-para-web-1.jpg",
  labelWeight: "230g",
  uses: [
    { title: "Golden milk latte", description: "Mezcla una cucharada con leche caliente para un golden milk cremoso y delicioso, lleno de propiedades antiinflamatorias.", emoji: "\u2615" },
    { title: "En smoothies", description: "Agrega a tus batidos para un boost antiinflamatorio con sabor calido y especiado.", emoji: "\uD83E\uDD64" },
    { title: "Untada en pan o tostadas", description: "Un desayuno funcional y delicioso. El sabor especiado transforma una simple tostada en un momento gourmet.", emoji: "\uD83C\uDF5E" },
    { title: "Directo de la cuchara", description: "Disfruta una cucharada como ritual de bienestar. Sabor calido y reconfortante en cualquier momento.", emoji: "\uD83E\uDD44" },
  ],
  recipeSlug: "crema-de-macadamia-curcuma-y-especias-nutti",
  presentations: [
    { type: "vidrio", image: "/products/vidrio-golden.png", alt: "Crema de Macadamia Golden Mix Nutti en vidrio 230g", weight: "230g", servings: "12", description: "Presentacion en frasco de vidrio. Ideal para incorporar a tu rutina diaria de bienestar. Aproximadamente 12 porciones." },
  ],
  testimonials: [
    { name: "drcarlosjaramillo", text: "Hermoso proyecto de coherencia y productos maravillosos", img: "/profiles/drcarlosjaramillo.jpg" },
    { name: "ceciliagomez24037", text: "Son las mejores que he probado tanto en textura como en sabor." },
    { name: "cuidartebynatalia", text: "Nos hacen muy felices porque son DELICIOSAS." },
    { name: "javierprieto.t", text: "Cuando me preguntan por buenas cremas de nueces siempre los recomiendo! Buenisimas!" },
  ],
  faqs: [
    { question: "Que es la crema de macadamia Golden Mix?", answer: "Es una crema de macadamia con aceite de coco, curcuma, jengibre, maca, cardamomo, betaglucanos de ganoderma, canela y pimienta negra. Inspirada en la tradicion del Golden Milk, combina el sabor de la macadamia con las propiedades antiinflamatorias de la curcuma." },
    { question: "Es apta para veganos y celiacos?", answer: "Si. Es 100% vegetal y no contiene gluten. Se procesa en instalaciones que tambien manejan otros frutos secos." },
    { question: "La curcuma se absorbe mejor con grasas?", answer: "Si. La curcumina es liposoluble, lo que significa que las grasas saludables de la macadamia mejoran significativamente su absorcion y biodisponibilidad en el cuerpo." },
    { question: "Como debo conservar la crema?", answer: "Conserva tu crema en un lugar fresco y seco. Es normal que se separe el aceite natural; mezcla bien antes de usar." },
    { question: "Cuantas calorias tiene una porcion?", answer: "Una porcion de 20g (2 cucharadas) contiene 139 calorias, 13.4g de grasa total, 1.5g de proteina y 1.6g de fibra." },
    { question: "Donde puedo comprarla?", answer: "Puedes encontrar nuestras cremas en mercados saludables del pais. Visita distribuidores o escribenos por WhatsApp." },
  ],
  whatsappProduct: "Crema%20de%20Macadamia%20Golden%20Mix",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Crema de Macadamia Golden Mix Nutti",
  image: ["https://www.nutti.co/products/vidrio-golden.png"],
  description: "Crema de macadamia con curcuma y especias. Sin azucar, sin conservantes ni aceites anadidos.",
  brand: { "@type": "Brand", name: "Nutti" },
  offers: { "@type": "AggregateOffer", priceCurrency: "COP", availability: "https://schema.org/InStock" },
  nutrition: { "@type": "NutritionInformation", calories: "139 cal", fatContent: "13.4g", proteinContent: "1.5g", fiberContent: "1.6g", sodiumContent: "0.7mg", sugarContent: "1.5g" },
};

export default function GoldenMixProductPage() {
  return <ProductPageTemplate data={data} jsonLd={jsonLd} />;
}
