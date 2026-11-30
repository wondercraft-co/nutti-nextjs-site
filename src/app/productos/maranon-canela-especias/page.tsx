import { Metadata } from "next/types";
import { ProductPageTemplate } from "@/components/molecules/ProductPage";
import type { ProductPageData } from "@/components/molecules/ProductPage";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.nutti.co"),
  title: "Crema de Marañón Canela y Especias | Sin Azúcar | Nutti",
  description: "Crema de marañón con canela y especias Nutti. La combinación de marañón con canela y especias naturales. Sin azúcar, sin conservantes ni aceites añadidos. Rica en proteína y propiedades antiinflamatorias.",
  keywords: ["crema de maranon canela", "maranon canela especias", "nutti canela", "crema de maranon con canela", "maranon especias", "crema saludable canela", "crema de maranon colombia"],
  openGraph: {
    title: "Crema de Marañón Canela y Especias | Nutti",
    description: "Marañón con canela y especias. El sabor cálido de la canela con la cremosidad del marañón, sin azúcar.",
    images: ["/products/vidrio-canela.png"],
    type: "website", locale: "es_CO", siteName: "Nutti",
  },
  alternates: { canonical: "https://www.nutti.co/productos/maranon-canela-especias" },
};

const data: ProductPageData = {
  slug: "maranon-canela-especias",
  name: "Canela y Especias",
  fullName: "Crema de Marañón Canela y Especias",
  tagline: "Calor en cada cucharada",
  heroDescription: "La cremosidad del marañón aromatizada con canela y especias naturales. Un sabor cálido y reconfortante, sin azúcar ni aditivos.",
  gradientFrom: "b-yellow",
  gradientTo: "b-teal-light",
  tags: ["Sin azúcar", "Sin conservantes", "Con canela", "Con especias", "Vegana", "Sin gluten"],
  heroImage: "/products/vidrio-canela.png",
  heroImageAlt: "Crema de Marañón Canela y Especias Nutti - Vidrio 230g",
  secondaryImage: "/products/sachet-canela.png",
  secondaryImageAlt: "Crema de Marañón Canela y Especias Nutti - Sachet 100g",
  aboutTitle: "Calor en cada cucharada",
  aboutParagraphs: [
    "La canela es una especia milenaria valorada tanto por su sabor como por sus propiedades medicinales. Al combinarla con la cremosidad del marañón y otras especias seleccionadas, creamos una crema cálida y reconfortante.",
    "El marañón aporta su textura suave y mantecosa, la canela da ese sabor cálido y aromático que nos transporta a momentos de comfort, y las especias complementan el perfil de sabor con notas sutiles y complejas.",
    "El resultado es nuestra crema más aromática y acogedora. Perfecta para los días fríos, para el desayuno o para cualquier momento en que necesites un abrazo en forma de crema.",
  ],
  ingredients: "Marañón, Canela Ceylán, Vainilla y Nuez Moscada",
  benefits: [
    { title: "Canela antiinflamatoria", description: "La canela contiene cinamaldehído, un compuesto con potentes propiedades antiinflamatorias y antimicrobianas que contribuyen al bienestar general.", color: "from-b-yellow to-b-teal-light", emoji: "🔥" },
    { title: "Control de glucosa", description: "La canela ha sido estudiada por su capacidad de ayudar a mejorar la sensibilidad a la insulina y regular los niveles de azúcar en sangre.", color: "from-b-teal to-b-green-light", emoji: "⚖️" },
    { title: "Alta en proteína", description: "Con la base de marañón que aporta 15g de proteína por 100g, esta crema es una excelente fuente de proteína vegetal.", color: "from-b-pink to-b-purple-light", emoji: "💪" },
    { title: "Rica en hierro", description: "El marañón es fuente natural de hierro, y las especias complementan con minerales adicionales para una nutrición más completa.", color: "from-b-purple to-b-blue-light", emoji: "🩸" },
    { title: "Propiedades digestivas", description: "La canela y las especias naturales favorecen la digestión, ayudan a reducir la hinchazón y contribuyen al bienestar gastrointestinal.", color: "from-b-blue to-b-purple-light", emoji: "🌿" },
    { title: "Antioxidantes naturales", description: "La canela ocupa el segundo lugar entre las especias más ricas en antioxidantes, protegiendo las células del estrés oxidativo.", color: "from-b-green to-b-teal-light", emoji: "🛡️" },
  ],
  nutritionRows: [
    { label: "Calorías", per100: "560", perServing: "112" },
    { label: "Grasa total", per100: "45g", perServing: "9g" },
    { label: "Grasa saturada", per100: "9g", perServing: "1.8g", indent: true },
    { label: "Grasa trans", per100: "0mg", perServing: "0mg", indent: true },
    { label: "Carbohidratos", per100: "24g", perServing: "4.8g" },
    { label: "Fibra dietaria", per100: "3.5g", perServing: "0.7g", indent: true },
    { label: "Azúcares", per100: "5g", perServing: "1g", indent: true },
    { label: "Proteína", per100: "15g", perServing: "3g" },
    { label: "Sodio", per100: "15mg", perServing: "3mg" },
  ],
  servingSize: "2 cucharadas (20g)",
  servingsPerContainer: "12",
  labelImage: "/labels/Etiquetas-para-web-9.jpg",
  labelWeight: "240g",
  uses: [
    { title: "Chai latte cremoso", description: "Mezcla una cucharada con leche caliente para un chai latte natural, cremoso y sin azúcar. El comfort en una taza.", emoji: "\u2615" },
    { title: "En avena caliente", description: "Agrega a tu avena del desayuno para un sabor a canela increíble y un aporte extra de proteína y grasas saludables.", emoji: "\uD83E\uDD63" },
    { title: "Untada en pan o waffles", description: "Transforma un simple pan tostado o waffle en un desayuno aromático y reconfortante.", emoji: "\uD83E\uDDC7" },
    { title: "En repostería", description: "Base ideal para roles de canela, galletas speculoos y postres especiados saludables.", emoji: "\uD83C\uDF70" },
  ],
  recipeSlug: "crema-de-maranon-canela-and-especias-nutti",
  presentations: [
    { type: "vidrio", image: "/products/vidrio-canela.png", alt: "Crema de Marañón Canela y Especias Nutti vidrio 240g", weight: "240g", servings: "12", description: "Presentación en frasco de vidrio. Ideal para disfrutar su aroma y sabor cálido a diario. Aproximadamente 12 porciones." },
    { type: "sachet", image: "/products/sachet-canela.png", alt: "Crema de Marañón Canela y Especias Nutti sachet 100g", weight: "100g", servings: "5", description: "Presentación flexible y portátil. Lleva el calor de la canela a cualquier lugar." },
  ],
  testimonials: [
    { name: "cristi.titi2312", text: "Destaparla y sentir esa aroma a canela y luego sentir su suave textura al probarla, es lo máximo. Súper recomendada." },
    { name: "drcarlosjaramillo", text: "Hermoso proyecto de coherencia y productos maravillosos", img: "/profiles/drcarlosjaramillo.jpg" },
    { name: "ceciliagomez24037", text: "Son las mejores que he probado tanto en textura como en sabor." },
    { name: "cuidartebynatalia", text: "Nos hacen muy felices porque son DELICIOSAS." },
    { name: "javierprieto.t", text: "Cuando me preguntan por buenas cremas de nueces siempre los recomiendo!" },
  ],
  faqs: [
    { question: "¿Qué es la crema de marañón canela y especias?", answer: "Es una crema a base de marañón (anacardo) aromatizada con canela Ceylán, vainilla y nuez moscada. Un sabor cálido y reconfortante sin azúcar, sin conservantes ni aceites añadidos." },
    { question: "¿Tiene azúcar añadida?", answer: "No. Los únicos azúcares presentes son los naturales del marañón. No añadimos azúcar, endulzantes ni ningún otro aditivo." },
    { question: "¿La canela ayuda a regular el azúcar en sangre?", answer: "Estudios sugieren que la canela puede ayudar a mejorar la sensibilidad a la insulina. Sin embargo, nuestra crema es un alimento, no un suplemento medicinal." },
    { question: "¿Es apta para veganos y celíacos?", answer: "Sí. Es 100% vegetal y no contiene gluten. Se procesa en instalaciones que también manejan otros frutos secos." },
    { question: "¿Cómo debo conservar la crema?", answer: "Conserva tu crema en un lugar fresco y seco. Es normal que se separe el aceite; mezcla bien antes de usar." },
    { question: "¿Cuántas calorías tiene una porción?", answer: "Una porción de 20g (2 cucharadas) contiene 112 calorías, 9g de grasa total, 3g de proteína y 0.7g de fibra." },
    { question: "¿Dónde puedo comprarla?", answer: "Puedes encontrar nuestras cremas en mercados saludables del país. Visita distribuidores o escríbenos por WhatsApp." },
    { question: "¿En qué presentaciones viene?", answer: "Disponible en vidrio de 240g (aprox. 12 porciones) y sachet flexible de 100g (aprox. 5 porciones)." },
  ],
  whatsappProduct: "Crema%20de%20Mara%C3%B1%C3%B3n%20Canela%20y%20Especias",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Crema de Marañón Canela y Especias Nutti",
  image: ["https://www.nutti.co/products/vidrio-canela.png", "https://www.nutti.co/products/sachet-canela.png"],
  description: "Crema de marañón con canela y especias. Sin azúcar, sin conservantes ni aceites añadidos.",
  brand: { "@type": "Brand", name: "Nutti" },
  offers: { "@type": "AggregateOffer", priceCurrency: "COP", availability: "https://schema.org/InStock" },
  nutrition: { "@type": "NutritionInformation", calories: "112 cal", fatContent: "9g", proteinContent: "3g", fiberContent: "0.7g", sodiumContent: "3mg", sugarContent: "1g" },
};

export default function CanelaEspeciasProductPage() {
  return <ProductPageTemplate data={data} jsonLd={jsonLd} />;
}
