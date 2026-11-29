import { Metadata } from "next/types";
import { ProductPageTemplate } from "@/components/molecules/ProductPage";
import type { ProductPageData } from "@/components/molecules/ProductPage";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.nutti.co"),
  title: "Crema de Maranon Canela y Especias | Sin Azucar | Nutti",
  description: "Crema de maranon con canela y especias Nutti. La combinacion de maranon con canela y especias naturales. Sin azucar, sin conservantes ni aceites anadidos. Rica en proteina y propiedades antiinflamatorias.",
  keywords: ["crema de maranon canela", "maranon canela especias", "nutti canela", "crema de maranon con canela", "maranon especias", "crema saludable canela", "crema de maranon colombia"],
  openGraph: {
    title: "Crema de Maranon Canela y Especias | Nutti",
    description: "Maranon con canela y especias. El sabor calido de la canela con la cremosidad del maranon, sin azucar.",
    images: ["/products/vidrio-canela.png"],
    type: "website", locale: "es_CO", siteName: "Nutti",
  },
  alternates: { canonical: "https://www.nutti.co/productos/maranon-canela-especias" },
};

const data: ProductPageData = {
  slug: "maranon-canela-especias",
  name: "Canela y Especias",
  fullName: "Crema de Maranon Canela y Especias",
  tagline: "Calor en cada cucharada",
  heroDescription: "La cremosidad del maranon aromatizada con canela y especias naturales. Un sabor calido y reconfortante, sin azucar ni aditivos.",
  gradientFrom: "b-yellow",
  gradientTo: "b-teal-light",
  tags: ["Sin azucar", "Sin conservantes", "Con canela", "Con especias", "Vegana", "Sin gluten"],
  heroImage: "/products/vidrio-canela.png",
  heroImageAlt: "Crema de Maranon Canela y Especias Nutti - Vidrio 230g",
  secondaryImage: "/products/sachet-canela.png",
  secondaryImageAlt: "Crema de Maranon Canela y Especias Nutti - Sachet 100g",
  aboutTitle: "Calor en cada cucharada",
  aboutParagraphs: [
    "La canela es una especia milenaria valorada tanto por su sabor como por sus propiedades medicinales. Al combinarla con la cremosidad del maranon y otras especias seleccionadas, creamos una crema calida y reconfortante.",
    "El maranon aporta su textura suave y mantecosa, la canela da ese sabor calido y aromatico que nos transporta a momentos de comfort, y las especias complementan el perfil de sabor con notas sutiles y complejas.",
    "El resultado es nuestra crema mas aromatica y acogedora. Perfecta para los dias frios, para el desayuno o para cualquier momento en que necesites un abrazo en forma de crema.",
  ],
  ingredients: "Maranon, Canela Ceylan, Vainilla y Nuez Moscada",
  benefits: [
    { title: "Canela antiinflamatoria", description: "La canela contiene cinamaldehido, un compuesto con potentes propiedades antiinflamatorias y antimicrobianas que contribuyen al bienestar general.", color: "from-b-yellow to-b-teal-light", emoji: "🔥" },
    { title: "Control de glucosa", description: "La canela ha sido estudiada por su capacidad de ayudar a mejorar la sensibilidad a la insulina y regular los niveles de azucar en sangre.", color: "from-b-teal to-b-green-light", emoji: "⚖️" },
    { title: "Alta en proteina", description: "Con la base de maranon que aporta 15g de proteina por 100g, esta crema es una excelente fuente de proteina vegetal.", color: "from-b-pink to-b-purple-light", emoji: "💪" },
    { title: "Rica en hierro", description: "El maranon es fuente natural de hierro, y las especias complementan con minerales adicionales para una nutricion mas completa.", color: "from-b-purple to-b-blue-light", emoji: "🩸" },
    { title: "Propiedades digestivas", description: "La canela y las especias naturales favorecen la digestion, ayudan a reducir la hinchazon y contribuyen al bienestar gastrointestinal.", color: "from-b-blue to-b-purple-light", emoji: "🌿" },
    { title: "Antioxidantes naturales", description: "La canela ocupa el segundo lugar entre las especias mas ricas en antioxidantes, protegiendo las celulas del estres oxidativo.", color: "from-b-green to-b-teal-light", emoji: "🛡️" },
  ],
  nutritionRows: [
    { label: "Calorias", per100: "560", perServing: "112" },
    { label: "Grasa total", per100: "45g", perServing: "9g" },
    { label: "Grasa saturada", per100: "9g", perServing: "1.8g", indent: true },
    { label: "Grasa trans", per100: "0mg", perServing: "0mg", indent: true },
    { label: "Carbohidratos", per100: "24g", perServing: "4.8g" },
    { label: "Fibra dietaria", per100: "3.5g", perServing: "0.7g", indent: true },
    { label: "Azucares", per100: "5g", perServing: "1g", indent: true },
    { label: "Proteina", per100: "15g", perServing: "3g" },
    { label: "Sodio", per100: "15mg", perServing: "3mg" },
  ],
  servingSize: "2 cucharadas (20g)",
  servingsPerContainer: "12",
  labelImage: "/labels/Etiquetas-para-web-9.jpg",
  labelWeight: "240g",
  uses: [
    { title: "Chai latte cremoso", description: "Mezcla una cucharada con leche caliente para un chai latte natural, cremoso y sin azucar. El comfort en una taza.", emoji: "\u2615" },
    { title: "En avena caliente", description: "Agrega a tu avena del desayuno para un sabor a canela increible y un aporte extra de proteina y grasas saludables.", emoji: "\uD83E\uDD63" },
    { title: "Untada en pan o waffles", description: "Transforma un simple pan tostado o waffle en un desayuno aromatico y reconfortante.", emoji: "\uD83E\uDDC7" },
    { title: "En reposteria", description: "Base ideal para roles de canela, galletas speculoos y postres especiados saludables.", emoji: "\uD83C\uDF70" },
  ],
  recipeSlug: "crema-de-maranon-canela-and-especias-nutti",
  presentations: [
    { type: "vidrio", image: "/products/vidrio-canela.png", alt: "Crema de Maranon Canela y Especias Nutti vidrio 240g", weight: "240g", servings: "12", description: "Presentacion en frasco de vidrio. Ideal para disfrutar su aroma y sabor calido a diario. Aproximadamente 12 porciones." },
    { type: "sachet", image: "/products/sachet-canela.png", alt: "Crema de Maranon Canela y Especias Nutti sachet 100g", weight: "100g", servings: "5", description: "Presentacion flexible y portatil. Lleva el calor de la canela a cualquier lugar." },
  ],
  testimonials: [
    { name: "cristi.titi2312", text: "Destaparla y sentir esa aroma a canela y luego sentir su suave textura al probarla, es lo maximo. Super recomendada." },
    { name: "drcarlosjaramillo", text: "Hermoso proyecto de coherencia y productos maravillosos", img: "/profiles/drcarlosjaramillo.jpg" },
    { name: "ceciliagomez24037", text: "Son las mejores que he probado tanto en textura como en sabor." },
    { name: "cuidartebynatalia", text: "Nos hacen muy felices porque son DELICIOSAS." },
    { name: "javierprieto.t", text: "Cuando me preguntan por buenas cremas de nueces siempre los recomiendo!" },
  ],
  faqs: [
    { question: "Que es la crema de maranon canela y especias?", answer: "Es una crema a base de maranon (anacardo) aromatizada con canela ceylan, vainilla y nuez moscada. Un sabor calido y reconfortante sin azucar, sin conservantes ni aceites anadidos." },
    { question: "Tiene azucar anadida?", answer: "No. Los unicos azucares presentes son los naturales del maranon. No anadimos azucar, endulzantes ni ningun otro aditivo." },
    { question: "La canela ayuda a regular el azucar en sangre?", answer: "Estudios sugieren que la canela puede ayudar a mejorar la sensibilidad a la insulina. Sin embargo, nuestra crema es un alimento, no un suplemento medicinal." },
    { question: "Es apta para veganos y celiacos?", answer: "Si. Es 100% vegetal y no contiene gluten. Se procesa en instalaciones que tambien manejan otros frutos secos." },
    { question: "Como debo conservar la crema?", answer: "Conserva tu crema en un lugar fresco y seco. Es normal que se separe el aceite; mezcla bien antes de usar." },
    { question: "Cuantas calorias tiene una porcion?", answer: "Una porcion de 20g (2 cucharadas) contiene 112 calorias, 9g de grasa total, 3g de proteina y 0.7g de fibra." },
    { question: "Donde puedo comprarla?", answer: "Puedes encontrar nuestras cremas en mercados saludables del pais. Visita distribuidores o escribenos por WhatsApp." },
    { question: "En que presentaciones viene?", answer: "Disponible en vidrio de 240g (aprox. 12 porciones) y sachet flexible de 100g (aprox. 5 porciones)." },
  ],
  whatsappProduct: "Crema%20de%20Maranon%20Canela%20y%20Especias",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Crema de Maranon Canela y Especias Nutti",
  image: ["https://www.nutti.co/products/vidrio-canela.png", "https://www.nutti.co/products/sachet-canela.png"],
  description: "Crema de maranon con canela y especias. Sin azucar, sin conservantes ni aceites anadidos.",
  brand: { "@type": "Brand", name: "Nutti" },
  offers: { "@type": "AggregateOffer", priceCurrency: "COP", availability: "https://schema.org/InStock" },
  nutrition: { "@type": "NutritionInformation", calories: "112 cal", fatContent: "9g", proteinContent: "3g", fiberContent: "0.7g", sodiumContent: "3mg", sugarContent: "1g" },
};

export default function CanelaEspeciasProductPage() {
  return <ProductPageTemplate data={data} jsonLd={jsonLd} />;
}
