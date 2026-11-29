import { Metadata } from "next/types";
import { ProductPageTemplate } from "@/components/molecules/ProductPage";
import type { ProductPageData } from "@/components/molecules/ProductPage";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.nutti.co"),
  title: "Crema de Maranon 100% Natural | Sin Azucar ni Aditivos | Nutti",
  description: "Crema de maranon Nutti, hecha con nueces de maranon 100% naturales. Sin sal, sin azucar, sin conservantes ni aceites anadidos. Rica en proteina, hierro y grasas saludables. Disponible en vidrio y sachet.",
  keywords: ["crema de maranon", "mantequilla de maranon", "crema de cajun", "maranon natural", "nutti maranon", "crema de anacardo", "maranon sin azucar", "crema de maranon colombia"],
  openGraph: {
    title: "Crema de Maranon 100% Natural | Nutti",
    description: "Solo maranon. Sin sal, sin azucar, sin conservantes. El sabor unico del maranon en cada cucharada.",
    images: ["/products/vidrio-maranon.png"],
    type: "website", locale: "es_CO", siteName: "Nutti",
  },
  alternates: { canonical: "https://www.nutti.co/productos/maranon" },
};

const data: ProductPageData = {
  slug: "maranon",
  name: "Maranon",
  fullName: "Crema de Maranon",
  tagline: "El tesoro tropical",
  heroDescription: "El sabor unico y cremoso del maranon en una crema 100% natural. Sin sal, sin azucar, sin conservantes ni aceites anadidos.",
  gradientFrom: "b-pink",
  gradientTo: "b-blue-light",
  tags: ["Sin azucar", "Sin sal", "Sin conservantes", "Sin aceites anadidos", "Vegana", "Sin gluten"],
  heroImage: "/products/vidrio-maranon.png",
  heroImageAlt: "Crema de Maranon Nutti - Vidrio 230g",
  secondaryImage: "/products/sachet-maranon.png",
  secondaryImageAlt: "Crema de Maranon Nutti - Sachet flexible 100g",
  aboutTitle: "El tesoro tropical",
  aboutParagraphs: [
    "El maranon, tambien conocido como anacardo o cajun, es una nuez tropical con un sabor unico: cremoso, ligeramente dulce y con un toque mantecoso que lo hace irresistible.",
    "Nuestra crema de maranon se elabora con nueces de maranon cuidadosamente seleccionadas, tostadas y molidas lentamente para conservar todo su sabor y propiedades. Sin agregar absolutamente nada mas.",
    "El resultado es la crema favorita de nuestros clientes: una textura increiblemente suave y un sabor adictivo que conquista desde la primera cucharada.",
  ],
  ingredients: "Maranon",
  benefits: [
    { title: "Alta en proteina", description: "Con 15g de proteina por cada 100g, el maranon es una de las nueces con mayor aporte proteico, ideal para deportistas y dietas plant-based.", color: "from-b-pink to-b-blue-light", emoji: "💪" },
    { title: "Rico en hierro", description: "El maranon es una fuente natural de hierro, mineral esencial para el transporte de oxigeno en la sangre y la prevencion de la anemia.", color: "from-b-purple to-b-blue-light", emoji: "🩸" },
    { title: "Grasas cardiosaludables", description: "Contiene grasas monoinsaturadas y poliinsaturadas que favorecen la salud del corazon y ayudan a mantener niveles saludables de colesterol.", color: "from-b-teal to-b-green-light", emoji: "❤️" },
    { title: "Zinc y magnesio", description: "Rico en zinc (sistema inmune) y magnesio (funcion muscular y nerviosa), dos minerales fundamentales para el bienestar general.", color: "from-b-yellow to-b-teal-light", emoji: "🛡️" },
    { title: "Fuente de cobre", description: "El maranon es una de las mejores fuentes naturales de cobre, mineral esencial para la formacion de colageno y la absorcion del hierro.", color: "from-b-blue to-b-purple-light", emoji: "✨" },
    { title: "Versatilidad culinaria", description: "Su sabor suave y cremoso lo hace perfecto para preparaciones dulces y saladas, desde salsas hasta postres.", color: "from-b-green to-b-teal-light", emoji: "👩‍🍳" },
  ],
  nutritionRows: [
    { label: "Calorias", per100: "574", perServing: "115" },
    { label: "Grasa total", per100: "47g", perServing: "9.4g" },
    { label: "Grasa saturada", per100: "9.3g", perServing: "1.9g", indent: true },
    { label: "Grasa trans", per100: "0mg", perServing: "0mg", indent: true },
    { label: "Carbohidratos", per100: "23g", perServing: "4.6g" },
    { label: "Fibra dietaria", per100: "3.1g", perServing: "0.6g", indent: true },
    { label: "Azucares", per100: "5g", perServing: "1g", indent: true },
    { label: "Proteina", per100: "15g", perServing: "3g" },
    { label: "Sodio", per100: "16mg", perServing: "3.2mg" },
  ],
  servingSize: "2 cucharadas (20g)",
  servingsPerContainer: "12",
  labelImage: "/labels/Etiquetas-para-web-5.jpg",
  labelWeight: "240g",
  uses: [
    { title: "Untada en pan o tostadas", description: "Su textura ultra cremosa la hace perfecta para untar. Es como mantequilla, pero de nueces.", emoji: "\uD83C\uDF5E" },
    { title: "Base para salsas", description: "Ideal para preparar salsas cremosas, quesos veganos y aderezos plant-based de sabor espectacular.", emoji: "\uD83E\uDD58" },
    { title: "Postres y reposteria", description: "Perfecta para cheesecakes veganos, helados caseros y cualquier postre que necesite cremosidad natural.", emoji: "\uD83C\uDF70" },
    { title: "Directo de la cuchara", description: "La favorita de nuestros clientes. Su sabor adictivo te hara volver por mas.", emoji: "\uD83E\uDD44" },
  ],
  recipeSlug: "crema-de-maranon-nutti",
  presentations: [
    { type: "vidrio", image: "/products/vidrio-maranon.png", alt: "Crema de Maranon Nutti en vidrio 240g", weight: "240g", servings: "12", description: "Presentacion clasica en frasco de vidrio. Ideal para tener en casa. Aproximadamente 12 porciones." },
    { type: "sachet", image: "/products/sachet-maranon.png", alt: "Crema de Maranon Nutti sachet 100g", weight: "100g", servings: "5", description: "Presentacion flexible y portatil. Perfecta para llevar a cualquier lugar." },
  ],
  testimonials: [
    { name: "silviadelgadop_", text: "Estoy obsesionada con la crema de maranon", img: "/profiles/silviadelgadop_.jpg" },
    { name: "pilimart", text: "Despues de esa crema de Maranon no hay mas", img: "/profiles/pilimart.jpg" },
    { name: "natalia_sorzano", text: "Son las mas ricas de todas!! Soy adicta a la de Maranon" },
    { name: "cristi.titi2312", text: "Destaparla y sentir esa aroma y luego sentir su suave textura al probarla, es lo maximo." },
    { name: "drcarlosjaramillo", text: "Hermoso proyecto de coherencia y productos maravillosos", img: "/profiles/drcarlosjaramillo.jpg" },
    { name: "ceciliagomez24037", text: "Son las mejores que he probado tanto en textura como en sabor." },
  ],
  faqs: [
    { question: "De que esta hecha la crema de maranon Nutti?", answer: "Nuestra crema de maranon esta hecha unicamente de nueces de maranon (tambien conocidas como anacardos o cajun). No contiene sal, azucar, endulzantes, conservantes ni aceites anadidos." },
    { question: "Es apta para veganos y celiacos?", answer: "Si. La crema de maranon Nutti es 100% vegetal y no contiene gluten. Se procesa en instalaciones que tambien manejan otros frutos secos." },
    { question: "Por que la crema de maranon es la favorita de los clientes?", answer: "El maranon tiene una textura naturalmente cremosa y un sabor ligeramente dulce y mantecoso que la hace irresistible. Es la crema mas versatil para cocinar y la mas adictiva para comer sola." },
    { question: "Como debo conservar la crema?", answer: "Conserva tu crema en un lugar fresco y seco. Es normal que se separe el aceite natural; mezcla bien antes de usar." },
    { question: "Cuantas calorias tiene una porcion?", answer: "Una porcion de 20g (2 cucharadas) contiene 115 calorias, 9.4g de grasa total, 3g de proteina y 0.6g de fibra." },
    { question: "Donde puedo comprarla?", answer: "Puedes encontrar nuestras cremas en mercados saludables del pais. Visita distribuidores o escribenos por WhatsApp." },
    { question: "En que presentaciones viene?", answer: "Disponible en vidrio de 240g (aprox. 12 porciones) y sachet flexible de 100g (aprox. 5 porciones)." },
  ],
  whatsappProduct: "Crema%20de%20Maranon",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Crema de Maranon Nutti",
  image: ["https://www.nutti.co/products/vidrio-maranon.png", "https://www.nutti.co/products/sachet-maranon.png"],
  description: "Crema de maranon 100% natural. Hecha unicamente con nueces de maranon, sin sal, sin azucar, sin conservantes ni aceites anadidos.",
  brand: { "@type": "Brand", name: "Nutti" },
  offers: { "@type": "AggregateOffer", priceCurrency: "COP", availability: "https://schema.org/InStock" },
  nutrition: { "@type": "NutritionInformation", calories: "115 cal", fatContent: "9.4g", proteinContent: "3g", fiberContent: "0.6g", sodiumContent: "3.2mg", sugarContent: "1g" },
};

export default function MaranonProductPage() {
  return <ProductPageTemplate data={data} jsonLd={jsonLd} />;
}
