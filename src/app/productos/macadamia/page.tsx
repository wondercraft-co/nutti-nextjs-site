import { Metadata } from "next/types";
import { ProductPageTemplate } from "@/components/molecules/ProductPage";
import type { ProductPageData } from "@/components/molecules/ProductPage";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.nutti.co"),
  title: "Crema de Macadamia 100% Natural | Sin Azucar ni Aditivos | Nutti",
  description:
    "Crema de macadamia Nutti, hecha con nueces de macadamia 100% naturales. Sin sal, sin azucar, sin conservantes ni aceites anadidos. Rica en grasas saludables, fibra y proteina. Disponible en vidrio de 230g y sachet de 100g.",
  keywords: [
    "crema de macadamia",
    "mantequilla de macadamia",
    "macadamia natural",
    "crema de nueces",
    "nutti macadamia",
    "macadamia sin azucar",
    "macadamia 100 natural",
    "snack saludable",
    "crema de macadamia colombia",
  ],
  openGraph: {
    title: "Crema de Macadamia 100% Natural | Nutti",
    description:
      "Solo macadamia. Sin sal, sin azucar, sin conservantes. El sabor puro de la nuez de macadamia en cada cucharada.",
    images: ["/products/vidrio-macadamia.png"],
    type: "website",
    locale: "es_CO",
    siteName: "Nutti",
  },
  alternates: { canonical: "https://www.nutti.co/productos/macadamia" },
};

const data: ProductPageData = {
  slug: "macadamia",
  name: "Macadamia",
  fullName: "Crema de Macadamia",
  tagline: "La reina de las nueces",
  heroDescription:
    "El sabor puro de la nuez de macadamia en cada cucharada. 100% natural, sin sal, sin azucar, sin conservantes ni aceites anadidos.",
  gradientFrom: "b-blue",
  gradientTo: "b-purple-light",
  tags: ["Sin azucar", "Sin sal", "Sin conservantes", "Sin aceites anadidos", "Vegana", "Sin gluten"],
  heroImage: "/products/vidrio-macadamia.png",
  heroImageAlt: "Crema de Macadamia Nutti - Vidrio 230g",
  secondaryImage: "/products/sachet-macadamia.png",
  secondaryImageAlt: "Crema de Macadamia Nutti - Sachet flexible 100g",
  aboutTitle: "La reina de las nueces",
  aboutParagraphs: [
    "La macadamia es considerada una de las nueces mas exclusivas y deliciosas del mundo. Originaria de Australia, hoy se cultiva en regiones tropicales como Colombia, donde las condiciones climaticas permiten obtener nueces de calidad excepcional.",
    "Nuestra crema de macadamia conserva todo el sabor y las propiedades naturales de esta nuez premium. Seleccionamos las mejores nueces de macadamia y las molemos lentamente hasta obtener una crema suave y untuosa, sin agregar absolutamente nada mas.",
    "El resultado es una crema con textura sedosa, sabor delicado y ligeramente dulce de forma natural — perfecta para untar, cocinar o disfrutar directamente de la cuchara.",
  ],
  ingredients: "Macadamia",
  benefits: [
    { title: "Rica en grasas saludables", description: "Alto contenido de acido oleico (omega-9) y acido palmitoleico (omega-7), que contribuyen a la salud cardiovascular y ayudan a mantener niveles saludables de colesterol.", color: "from-b-blue to-b-purple-light", emoji: "\u2764\uFE0F" },
    { title: "Fuente de fibra", description: "La fibra natural de la macadamia favorece la digestion, promueve la saciedad y contribuye al bienestar del sistema digestivo.", color: "from-b-purple to-b-blue-light", emoji: "\uD83C\uDF3F" },
    { title: "Proteina vegetal", description: "Aporta proteina de origen vegetal que contribuye al mantenimiento de la masa muscular y al funcionamiento normal del organismo.", color: "from-b-teal to-b-green-light", emoji: "\uD83D\uDCAA" },
    { title: "Antioxidantes naturales", description: "Contiene vitamina E, flavonoides y tocotrienoles que protegen las celulas del estres oxidativo y apoyan el sistema inmunologico.", color: "from-b-pink to-b-purple-light", emoji: "\uD83D\uDEE1\uFE0F" },
    { title: "Minerales esenciales", description: "Fuente natural de magnesio, manganeso, hierro y fosforo, minerales clave para la salud osea, la energia y las funciones metabolicas.", color: "from-b-yellow to-b-teal-light", emoji: "\u2728" },
    { title: "Energia sostenida", description: "La combinacion de grasas saludables, proteina y fibra proporciona energia de liberacion lenta, ideal para mantener un rendimiento constante.", color: "from-b-green to-b-teal-light", emoji: "\u26A1" },
  ],
  nutritionRows: [
    { label: "Calorias", per100: "718", perServing: "144" },
    { label: "Grasa total", per100: "65g", perServing: "13g" },
    { label: "Grasa saturada", per100: "12g", perServing: "2.4g", indent: true },
    { label: "Grasa trans", per100: "0mg", perServing: "0mg", indent: true },
    { label: "Carbohidratos", per100: "13g", perServing: "2.6g" },
    { label: "Fibra dietaria", per100: "8g", perServing: "1.6g", indent: true },
    { label: "Azucares", per100: "4.1g", perServing: "0.8g", indent: true },
    { label: "Proteina", per100: "7.8g", perServing: "1.6g" },
    { label: "Sodio", per100: "0mg", perServing: "0mg" },
  ],
  servingSize: "2 cucharadas (20g)",
  servingsPerContainer: "12",
  labelImage: "/labels/Etiquetas-para-web-4.jpg",
  labelWeight: "230g",
  uses: [
    { title: "Untada en pan o tostadas", description: "Perfecta para el desayuno. Su textura suave y cremosa la hace ideal para untar sobre pan artesanal, tostadas o pancakes.", emoji: "\uD83C\uDF5E" },
    { title: "En smoothies y batidos", description: "Agrega una cucharada a tu batido favorito para darle cremosidad y un aporte extra de grasas saludables.", emoji: "\uD83E\uDD64" },
    { title: "En recetas de cocina", description: "Ideal para salsas, aderezos, postres y reposteria. Le da un toque gourmet unico a cualquier preparacion.", emoji: "\uD83D\uDC69\u200D\uD83C\uDF73" },
    { title: "Directo de la cuchara", description: "La forma mas pura de disfrutarla. Simplemente abre el frasco, toma una cuchara y disfruta ese sabor inigualable.", emoji: "\uD83E\uDD44" },
  ],
  recipeSlug: "crema-de-macadamia-nutti",
  presentations: [
    { type: "vidrio", image: "/products/vidrio-macadamia.png", alt: "Crema de Macadamia Nutti en vidrio 230g", weight: "230g", servings: "12", description: "Presentacion clasica en frasco de vidrio. Ideal para tener en casa. Aproximadamente 12 porciones." },
    { type: "sachet", image: "/products/sachet-macadamia.png", alt: "Crema de Macadamia Nutti sachet 100g", weight: "100g", servings: "5", description: "Presentacion flexible y portatil. Perfecta para llevar a cualquier lugar. Presiona, mezcla bien y disfruta." },
  ],
  testimonials: [
    { name: "montessori.omw", text: "Macadamia 100%%%%%%%%", img: "/profiles/montessori.jpg" },
    { name: "tedeterricola", text: "Y de macadamia que es la mas deliciosa del mundo!", img: "/profiles/tedeterricola.jpg" },
    { name: "drcarlosjaramillo", text: "Hermoso proyecto de coherencia y productos maravillosos", img: "/profiles/drcarlosjaramillo.jpg" },
    { name: "cristi.titi2312", text: "Es super hiper mega deliciosaaaaa la amo. Destaparla y sentir esa aroma, y luego sentir su suave textura al probarla, es lo maximo." },
    { name: "ceciliagomez24037", text: "Son las mejores que he probado tanto en textura como en sabor." },
    { name: "cuidartebynatalia", text: "Nos hacen muy felices porque son DELICIOSAS." },
  ],
  faqs: [
    { question: "De que esta hecha la crema de macadamia Nutti?", answer: "Nuestra crema de macadamia esta hecha unicamente de nueces de macadamia. No contiene sal, azucar, endulzantes artificiales, conservantes, aceites anadidos ni ningun otro aditivo. Es 100% macadamia pura." },
    { question: "Es apta para veganos y celiacos?", answer: "Si. La crema de macadamia Nutti es 100% vegetal y no contiene gluten. Sin embargo, se procesa en instalaciones que tambien manejan otros frutos secos." },
    { question: "Como debo conservar la crema de macadamia?", answer: "Conserva tu crema en un lugar fresco y seco, alejada de la luz directa del sol. Una vez abierta, puedes refrigerarla para extender su frescura. Es normal que se separe el aceite natural; simplemente mezcla bien antes de usar." },
    { question: "Por que se separa el aceite en la crema?", answer: "La separacion del aceite es completamente natural y es una senal de que nuestra crema no contiene emulsificantes ni aditivos. Simplemente mezcla bien antes de usar y disfruta." },
    { question: "Cuantas calorias tiene una porcion?", answer: "Una porcion de 20g (aproximadamente 2 cucharadas) contiene 144 calorias, 13g de grasa total (principalmente grasas monoinsaturadas saludables), 1.6g de proteina y 1.6g de fibra." },
    { question: "Donde puedo comprar la crema de macadamia Nutti?", answer: "Puedes encontrar nuestras cremas en mercados saludables de todo el pais. Visita nuestra seccion de distribuidores para encontrar el punto de venta mas cercano, o escribenos por WhatsApp." },
    { question: "En que presentaciones viene?", answer: "La crema de macadamia Nutti esta disponible en vidrio de 230g (aprox. 12 porciones) y sachet flexible de 100g (aprox. 5 porciones)." },
  ],
  whatsappProduct: "Crema%20de%20Macadamia",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Crema de Macadamia Nutti",
  image: ["https://www.nutti.co/products/vidrio-macadamia.png", "https://www.nutti.co/products/sachet-macadamia.png"],
  description: "Crema de macadamia 100% natural. Hecha unicamente con nueces de macadamia, sin sal, sin azucar, sin conservantes ni aceites anadidos.",
  brand: { "@type": "Brand", name: "Nutti" },
  offers: { "@type": "AggregateOffer", priceCurrency: "COP", availability: "https://schema.org/InStock" },
  nutrition: { "@type": "NutritionInformation", calories: "144 cal", fatContent: "13g", proteinContent: "1.6g", fiberContent: "1.6g", sodiumContent: "0mg", sugarContent: "0.8g" },
};

export default function MacadamiaProductPage() {
  return <ProductPageTemplate data={data} jsonLd={jsonLd} />;
}
