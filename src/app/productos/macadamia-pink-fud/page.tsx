import { Metadata } from "next/types";
import { ProductPageTemplate } from "@/components/molecules/ProductPage";
import type { ProductPageData } from "@/components/molecules/ProductPage";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.nutti.co"),
  title: "Crema de Macadamia Pink Fud con Pitaya Rosada | Nutti",
  description: "Crema de macadamia Pink Fud Nutti con pitaya rosada en polvo. La combinacion irresistible de macadamia con pitaya rosada natural. Sin azucar anadida, sin conservantes ni aceites anadidos.",
  keywords: ["crema de macadamia pitaya", "macadamia pink fud", "nutti pink fud", "macadamia pitaya rosada", "crema de macadamia rosada", "pitaya rosada", "dragon fruit", "crema saludable pitaya", "crema de macadamia colombia"],
  openGraph: {
    title: "Crema de Macadamia Pink Fud | Nutti",
    description: "Macadamia con pitaya rosada. Una explosion de sabor rosado, sin azucar ni conservantes.",
    images: ["/products/sachet-pink.png"],
    type: "website", locale: "es_CO", siteName: "Nutti",
  },
  alternates: { canonical: "https://www.nutti.co/productos/macadamia-pink-fud" },
};

const data: ProductPageData = {
  slug: "macadamia-pink-fud",
  name: "Pink Fud",
  fullName: "Crema de Macadamia Pink Fud",
  tagline: "El lado rosa de la macadamia",
  heroDescription: "La irresistible combinacion de macadamia con pitaya rosada natural. Todo el sabor sin azucar anadida, sin conservantes ni aceites anadidos.",
  gradientFrom: "b-teal",
  gradientTo: "b-teal-light",
  tags: ["Sin azucar anadida", "Sin conservantes", "Con pitaya rosada", "Sin aceites anadidos", "Vegana", "Sin gluten"],
  heroImage: "/products/sachet-pink.png",
  heroImageAlt: "Crema de Macadamia Pink Fud Nutti - Sachet 100g",
  secondaryImage: "/products/vidrio-pink.png",
  secondaryImageAlt: "Crema de Macadamia Pink Fud Nutti - Vidrio",
  aboutTitle: "El lado rosa de la macadamia",
  aboutParagraphs: [
    "Pink Fud nace de la idea de crear una crema de nueces que fuera tan deliciosa como un postre, pero sin azucar, sin conservantes y sin ningun aditivo. El resultado: la combinacion perfecta de macadamia y pitaya rosada en polvo.",
    "La pitaya rosada aporta su color vibrante, frescura y un toque frutal unico, mientras la macadamia une todo con su cremosidad y suavidad inigualables. Juntas crean una experiencia de sabor que no se parece a nada mas.",
    "Es nuestra version saludable de un placer indulgente. Sabe a postre, nutre como un superalimento. Perfecta para quienes quieren disfrutar sin culpa.",
  ],
  ingredients: "Macadamia y Pitaya Rosada en Polvo",
  benefits: [
    { title: "Betalainas de la pitaya", description: "La pitaya rosada es rica en betalainas, pigmentos naturales con potente accion antioxidante y antiinflamatoria que le dan su color rosado caracteristico.", color: "from-b-pink to-b-purple-light", emoji: "\uD83C\uDF3A" },
    { title: "Grasas saludables de macadamia", description: "La base de macadamia aporta acido oleico y palmitoleico, grasas monoinsaturadas que favorecen la salud cardiovascular.", color: "from-b-blue to-b-purple-light", emoji: "\u2764\uFE0F" },
    { title: "Vitamina C natural", description: "La pitaya rosada es fuente de vitamina C, esencial para el sistema inmunologico, la produccion de colageno y la absorcion de hierro.", color: "from-b-teal to-b-teal-light", emoji: "\uD83C\uDF1F" },
    { title: "Placer sin culpa", description: "Todo el sabor de un postre rosado y cremoso, pero sin azucar anadida, sin conservantes y con los beneficios nutricionales de la macadamia.", color: "from-b-yellow to-b-teal-light", emoji: "\uD83D\uDE0B" },
    { title: "Fibra y proteina", description: "La combinacion de macadamia y pitaya rosada aporta fibra y proteina vegetal, contribuyendo a la saciedad y el equilibrio nutricional.", color: "from-b-green to-b-teal-light", emoji: "\uD83D\uDCAA" },
    { title: "Minerales esenciales", description: "La macadamia aporta magnesio y manganeso, mientras la pitaya complementa con hierro y calcio. Una combinacion mineral completa.", color: "from-b-purple to-b-blue-light", emoji: "\u2728" },
  ],
  nutritionRows: [
    { label: "Calorias", per100: "697", perServing: "139" },
    { label: "Grasa total", per100: "67g", perServing: "13.4g" },
    { label: "Grasa saturada", per100: "11g", perServing: "2.2g", indent: true },
    { label: "Grasa trans", per100: "0mg", perServing: "0mg", indent: true },
    { label: "Carbohidratos", per100: "16g", perServing: "3.2g" },
    { label: "Fibra dietaria", per100: "8.1g", perServing: "1.6g", indent: true },
    { label: "Azucares", per100: "7.4g", perServing: "1.5g", indent: true },
    { label: "Proteina", per100: "7.7g", perServing: "1.5g" },
    { label: "Sodio", per100: "3.7mg", perServing: "0.7mg" },
  ],
  servingSize: "2 cucharadas (20g)",
  servingsPerContainer: "5",
  labelImage: "/labels/Etiquetas-para-web-2.jpg",
  labelWeight: "100g",
  uses: [
    { title: "Como postre saludable", description: "Disfruta directamente como un postre sin culpa. La cremosidad de la macadamia con el toque frutal de la pitaya es irresistible.", emoji: "\uD83C\uDF70" },
    { title: "Con frutas frescas", description: "Unta sobre rodajas de banana, fresas o manzana para un snack rosado que sabe a postre gourmet.", emoji: "\uD83C\uDF4C" },
    { title: "En avena o granola", description: "Agrega una cucharada a tu bowl de avena o granola para un desayuno indulgente y nutritivo con un color hermoso.", emoji: "\uD83E\uDD63" },
    { title: "En smoothies rosas", description: "Mezcla con leche y banana congelada para un smoothie rosa cremoso, delicioso y lleno de antioxidantes.", emoji: "\uD83E\uDD64" },
  ],
  recipeSlug: "crema-de-macadamia-pitaya-rosada",
  presentations: [
    { type: "vidrio", image: "/products/vidrio-pink.png", alt: "Crema de Macadamia Pink Fud Nutti vidrio", weight: "230g", servings: "12", description: "Presentacion en frasco de vidrio. Ideal para tener en casa y disfrutar a diario." },
    { type: "sachet", image: "/products/sachet-pink.png", alt: "Crema de Macadamia Pink Fud Nutti sachet 100g", weight: "100g", servings: "5", description: "Presentacion flexible y portatil. Perfecta para llevar tu snack rosado a todas partes." },
  ],
  testimonials: [
    { name: "drcarlosjaramillo", text: "Hermoso proyecto de coherencia y productos maravillosos", img: "/profiles/drcarlosjaramillo.jpg" },
    { name: "rossicocina", text: "Las quiero todas", img: "/profiles/rossicocina.jpg" },
    { name: "ceciliagomez24037", text: "Son las mejores que he probado tanto en textura como en sabor." },
    { name: "cuidartebynatalia", text: "Nos hacen muy felices porque son DELICIOSAS." },
  ],
  faqs: [
    { question: "Que es la crema de macadamia Pink Fud?", answer: "Es una crema de macadamia con pitaya rosada en polvo. Tiene un sabor cremoso con un toque frutal y rosado unico, sin azucar anadida, sin conservantes ni aceites anadidos." },
    { question: "Que es la pitaya rosada?", answer: "La pitaya rosada, tambien conocida como dragon fruit, es una fruta tropical rica en betalainas (antioxidantes naturales), vitamina C y fibra. Es la que le da el color rosado caracteristico a esta crema." },
    { question: "Tiene azucar anadida?", answer: "No. Los unicos azucares presentes son los naturales de la macadamia y la pitaya rosada. No anadimos azucar, endulzantes ni ningun otro aditivo." },
    { question: "Es apta para veganos y celiacos?", answer: "Si. Es 100% vegetal y no contiene gluten. Se procesa en instalaciones que tambien manejan otros frutos secos." },
    { question: "A que sabe?", answer: "Tiene el sabor cremoso y suave de la macadamia con un toque frutal fresco y ligeramente dulce de la pitaya rosada. Es una combinacion unica y deliciosa." },
    { question: "Como debo conservar la crema?", answer: "Conserva tu crema en un lugar fresco y seco. Es normal que se separe el aceite; mezcla bien antes de usar." },
    { question: "Donde puedo comprarla?", answer: "Puedes encontrar nuestras cremas en mercados saludables del pais. Visita distribuidores o escribenos por WhatsApp." },
  ],
  whatsappProduct: "Crema%20de%20Macadamia%20Pink%20Fud",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Crema de Macadamia Pink Fud Nutti",
  image: ["https://www.nutti.co/products/sachet-pink.png", "https://www.nutti.co/products/vidrio-pink.png"],
  description: "Crema de macadamia con pitaya rosada en polvo. Sin azucar anadida, sin conservantes ni aceites anadidos.",
  brand: { "@type": "Brand", name: "Nutti" },
  offers: { "@type": "AggregateOffer", priceCurrency: "COP", availability: "https://schema.org/InStock" },
  nutrition: { "@type": "NutritionInformation", calories: "139 cal", fatContent: "13.4g", proteinContent: "1.5g", fiberContent: "1.6g", sodiumContent: "0.7mg", sugarContent: "1.5g" },
};

export default function PinkFudProductPage() {
  return <ProductPageTemplate data={data} jsonLd={jsonLd} />;
}
