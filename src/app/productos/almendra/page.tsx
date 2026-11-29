import { Metadata } from "next/types";
import { ProductPageTemplate } from "@/components/molecules/ProductPage";
import type { ProductPageData } from "@/components/molecules/ProductPage";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.nutti.co"),
  title: "Crema de Almendra 100% Natural | Sin Azucar ni Aditivos | Nutti",
  description: "Crema de almendra Nutti, hecha con almendras 100% naturales. Sin sal, sin azucar, sin conservantes ni aceites anadidos. Rica en vitamina E, fibra y proteina. Disponible en vidrio de 230g y sachet de 100g.",
  keywords: ["crema de almendra", "mantequilla de almendra", "almendra natural", "crema de nueces", "nutti almendra", "almendra sin azucar", "almendra 100 natural", "snack saludable", "crema de almendra colombia"],
  openGraph: {
    title: "Crema de Almendra 100% Natural | Nutti",
    description: "Solo almendras. Sin sal, sin azucar, sin conservantes. El sabor puro de la almendra en cada cucharada.",
    images: ["/products/vidrio-almendras.png"],
    type: "website", locale: "es_CO", siteName: "Nutti",
  },
  alternates: { canonical: "https://www.nutti.co/productos/almendra" },
};

const data: ProductPageData = {
  slug: "almendra",
  name: "Almendra",
  fullName: "Crema de Almendra",
  tagline: "Pura almendra, puro bienestar",
  heroDescription: "La suavidad y el sabor delicado de las mejores almendras en una crema 100% natural. Sin sal, sin azucar, sin conservantes ni aceites anadidos.",
  gradientFrom: "b-pink",
  gradientTo: "b-green-light",
  tags: ["Sin azucar", "Sin sal", "Sin conservantes", "Sin aceites anadidos", "Vegana", "Sin gluten"],
  heroImage: "/products/vidrio-almendras.png",
  heroImageAlt: "Crema de Almendra Nutti - Vidrio 230g",
  secondaryImage: "/products/sachet-almendra.png",
  secondaryImageAlt: "Crema de Almendra Nutti - Sachet flexible 100g",
  aboutTitle: "La nuez mas versatil",
  aboutParagraphs: [
    "La almendra es una de las nueces mas populares y nutritivas del mundo. Apreciada desde la antiguedad por su sabor delicado y sus propiedades, es un pilar de la alimentacion saludable.",
    "Nuestra crema de almendra se elabora seleccionando las mejores almendras y moliendolas lentamente hasta obtener una textura suave y cremosa. Sin agregar absolutamente nada mas: ni sal, ni azucar, ni aceites, ni conservantes.",
    "El resultado es una crema versatil con un sabor suave y ligeramente dulce que se adapta perfectamente a cualquier preparacion, desde el desayuno hasta postres gourmet.",
  ],
  ingredients: "Almendra",
  benefits: [
    { title: "Rica en vitamina E", description: "La almendra es una de las fuentes naturales mas ricas en vitamina E, un potente antioxidante que protege las celulas y contribuye a la salud de la piel.", color: "from-b-pink to-b-green-light", emoji: "☀️" },
    { title: "Proteina vegetal de calidad", description: "Con 21g de proteina por cada 100g, la almendra es una de las nueces con mayor aporte proteico, contribuyendo al mantenimiento de la masa muscular.", color: "from-b-purple to-b-blue-light", emoji: "💪" },
    { title: "Baja en grasas saturadas", description: "De todas nuestras cremas, la de almendra tiene el menor contenido de grasa saturada (solo 5.6g por 100g), siendo mayoritariamente grasas monoinsaturadas saludables.", color: "from-b-teal to-b-green-light", emoji: "💚" },
    { title: "Fuente de fibra", description: "Con 11.2g de fibra por cada 100g, favorece la digestion y promueve la sensacion de saciedad, ideal para controlar el apetito.", color: "from-b-yellow to-b-teal-light", emoji: "🌿" },
    { title: "Calcio y magnesio", description: "La almendra es fuente natural de calcio y magnesio, minerales esenciales para la salud osea y el funcionamiento muscular.", color: "from-b-blue to-b-purple-light", emoji: "🦴" },
    { title: "Energia equilibrada", description: "Gracias a su perfil de grasas saludables, proteina y fibra, proporciona energia sostenida sin picos de azucar en sangre.", color: "from-b-green to-b-teal-light", emoji: "⚡" },
  ],
  nutritionRows: [
    { label: "Calorias", per100: "598", perServing: "120" },
    { label: "Grasa total", per100: "51g", perServing: "10.2g" },
    { label: "Grasa saturada", per100: "5.6g", perServing: "1.1g", indent: true },
    { label: "Grasa trans", per100: "0mg", perServing: "0mg", indent: true },
    { label: "Carbohidratos", per100: "21.1g", perServing: "4.2g" },
    { label: "Fibra dietaria", per100: "11.2g", perServing: "2.2g", indent: true },
    { label: "Azucares", per100: "4.4g", perServing: "0.9g", indent: true },
    { label: "Proteina", per100: "21g", perServing: "4.2g" },
    { label: "Sodio", per100: "0mg", perServing: "0mg" },
  ],
  servingSize: "2 cucharadas (20g)",
  servingsPerContainer: "12",
  labelImage: "/labels/Etiquetas-para-web-7.jpg",
  labelWeight: "230g",
  uses: [
    { title: "Untada en pan o tostadas", description: "Su sabor suave la hace perfecta para el desayuno sobre pan, waffles o pancakes.", emoji: "\uD83C\uDF5E" },
    { title: "En smoothies y bowls", description: "Agrega cremosidad y proteina a tus batidos y acai bowls favoritos.", emoji: "\uD83E\uDD64" },
    { title: "Reposteria saludable", description: "Base perfecta para brownies, galletas y postres saludables sin harinas refinadas.", emoji: "\uD83C\uDF70" },
    { title: "Directo de la cuchara", description: "Disfrutala sola para un snack nutritivo y satisfactorio en cualquier momento del dia.", emoji: "\uD83E\uDD44" },
  ],
  recipeSlug: "crema-de-almendra-nutti",
  presentations: [
    { type: "vidrio", image: "/products/vidrio-almendras.png", alt: "Crema de Almendra Nutti en vidrio 230g", weight: "230g", servings: "12", description: "Presentacion clasica en frasco de vidrio. Ideal para tener en casa. Aproximadamente 12 porciones." },
    { type: "sachet", image: "/products/sachet-almendra.png", alt: "Crema de Almendra Nutti sachet 100g", weight: "100g", servings: "5", description: "Presentacion flexible y portatil. Perfecta para llevar a cualquier lugar. Presiona, mezcla bien y disfruta." },
  ],
  testimonials: [
    { name: "ale.prietoo", text: "Amo la de almendras", img: "/profiles/aleprietoo.jpg" },
    { name: "javierprieto.t", text: "Cuando me preguntan por buenas cremas de nueces siempre los recomiendo! Buenisimas!" },
    { name: "luisa_rueda05", text: "Llevo un mes probandola, excelente producto" },
    { name: "ceciliagomez24037", text: "Son las mejores que he probado tanto en textura como en sabor." },
    { name: "laurapadillaconsultorjust", text: "Y las mas ricas de todo el mercado." },
    { name: "cami_marcas", text: "No necesito mas!! Los amo, parte de mis dias siempre." },
  ],
  faqs: [
    { question: "De que esta hecha la crema de almendra Nutti?", answer: "Nuestra crema de almendra esta hecha unicamente de almendras. No contiene sal, azucar, endulzantes artificiales, conservantes, aceites anadidos ni ningun otro aditivo." },
    { question: "Es apta para veganos y celiacos?", answer: "Si. La crema de almendra Nutti es 100% vegetal y no contiene gluten. Sin embargo, se procesa en instalaciones que tambien manejan otros frutos secos." },
    { question: "La crema de almendra tiene menos grasa saturada que otras cremas?", answer: "Si. De todas nuestras cremas, la de almendra tiene el menor contenido de grasa saturada (solo 5.6g por 100g), siendo la mayor parte grasas monoinsaturadas saludables." },
    { question: "Como debo conservar la crema?", answer: "Conserva tu crema en un lugar fresco y seco. Una vez abierta, puedes refrigerarla. Es normal que se separe el aceite natural; simplemente mezcla bien antes de usar." },
    { question: "Cuantas calorias tiene una porcion?", answer: "Una porcion de 20g (2 cucharadas) contiene 120 calorias, 10.2g de grasa total, 4.2g de proteina y 2.2g de fibra." },
    { question: "Donde puedo comprarla?", answer: "Puedes encontrar nuestras cremas en mercados saludables de todo el pais. Visita nuestra seccion de distribuidores o escribenos por WhatsApp." },
    { question: "En que presentaciones viene?", answer: "La crema de almendra esta disponible en vidrio de 230g (aprox. 12 porciones) y sachet flexible de 100g (aprox. 5 porciones)." },
  ],
  whatsappProduct: "Crema%20de%20Almendra",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Crema de Almendra Nutti",
  image: ["https://www.nutti.co/products/vidrio-almendras.png", "https://www.nutti.co/products/sachet-almendra.png"],
  description: "Crema de almendra 100% natural. Hecha unicamente con almendras, sin sal, sin azucar, sin conservantes ni aceites anadidos.",
  brand: { "@type": "Brand", name: "Nutti" },
  offers: { "@type": "AggregateOffer", priceCurrency: "COP", availability: "https://schema.org/InStock" },
  nutrition: { "@type": "NutritionInformation", calories: "120 cal", fatContent: "10.2g", proteinContent: "4.2g", fiberContent: "2.2g", sodiumContent: "0mg", sugarContent: "0.9g" },
};

export default function AlmendraProductPage() {
  return <ProductPageTemplate data={data} jsonLd={jsonLd} />;
}
