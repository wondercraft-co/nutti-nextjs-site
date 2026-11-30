import type { ProductPageData } from "@/components/molecules/ProductPage";
import { productOgImage } from "@/utils/seo";
import type { ProductContent } from "../types";
import { FAQ_STORAGE, FAQ_VEGAN, FAQ_WHERE, SERVING_SIZE, TAGS_SINGLE, TESTIMONIALS, nutritionRows, pouch } from "./shared";

const seo = {
  title: "Pistachio Butter, 100% Natural | No Added Sugar | Nutti",
  description: "Nutti pistachio butter is made with just pistachios. No salt, no added sugar, no preservatives, no added oils. 20 g of protein per 100 g.",
  image: productOgImage("pistachio-butter", "Pistachio Butter", "en"),
  socialTitle: "Pistachio Butter, 100% Natural | Nutti",
  socialDescription: "Just pistachios. No salt, no added sugar, no preservatives. Pure pistachio flavor in every spoonful.",
  keywords: ["pistachio butter", "pistachio cream", "natural pistachio butter", "pistachio butter no added sugar", "pistachio spread", "nutti pistachio butter"],
};

const data: ProductPageData = {
  slug: "pistacho",
  name: "Pistachio",
  fullName: "Pistachio Butter",
  tagline: "Green luxury",
  heroDescription: "The refined flavor of pistachio in a 100% natural nut butter. No salt, no added sugar, no preservatives and no added oils.",
  gradientFrom: "b-purple",
  gradientTo: "b-yellow-light",
  tags: TAGS_SINGLE,
  heroImage: "/products/sachet-pistacho.png",
  heroImageAlt: "Nutti Pistachio Butter squeeze pouch, 3.5 oz",
  aboutTitle: "Green luxury",
  aboutParagraphs: [
    "Pistachios are one of the most prized nuts in cooking around the world. Their vibrant green color, unique flavor and nutrition make them a true luxury ingredient.",
    "Our pistachio butter is made only with top-quality pistachios, keeping all of their color and flavor. We add absolutely nothing else.",
    "The result is a refined, slightly sweet butter with the unmistakable taste only pistachio can deliver. A gourmet moment in every spoonful.",
  ],
  benefits: [
    { title: "Lutein and zeaxanthin", description: "Pistachios naturally contain lutein and zeaxanthin, along with vitamin E and polyphenols.", color: "from-b-purple to-b-yellow-light", emoji: "👁️" },
    { title: "High in protein", description: "With 20 g of protein per 100 g, pistachio butter is one of our most protein-rich flavors.", color: "from-b-teal to-b-green-light", emoji: "💪" },
    { title: "Vitamin B6", description: "Pistachios are one of the best nut sources of vitamin B6, which helps your body turn food into energy.", color: "from-b-pink to-b-purple-light", emoji: "✨" },
    { title: "Potassium and phosphorus", description: "Pistachios contain potassium and phosphorus, minerals involved in muscle function and bones.", color: "from-b-yellow to-b-teal-light", emoji: "🦴" },
    { title: "10 g of fiber per 100 g", description: "Pistachio butter has more fiber than most nut butters, about 2 g per serving.", color: "from-b-blue to-b-purple-light", emoji: "🪶" },
    { title: "Gourmet flavor", description: "A spoonful turns a croissant, a bowl or a dessert into something special.", color: "from-b-green to-b-teal-light", emoji: "🌿" },
  ],
  nutritionRows: nutritionRows([["571", "114"], ["45g", "9g"], ["5.9g", "1.2g"], ["0mg", "0mg"], ["27g", "5.4g"], ["10g", "2g"], ["7.7g", "1.5g"], ["20g", "4g"], ["0mg", "0mg"]]),
  servingSize: SERVING_SIZE,
  servingsPerContainer: "5",
  labelWeight: "3.5 oz",
  uses: [
    { title: "On toast or croissants", description: "Turn a simple croissant into a gourmet treat with pure pistachio flavor.", emoji: "🥐" },
    { title: "In baking", description: "A perfect base for pistachio ice cream, mousses, macarons and pastry-shop desserts.", emoji: "🍰" },
    { title: "In smoothie bowls", description: "Add a spoonful to your bowl for color, flavor and extra nutrition.", emoji: "🥤" },
    { title: "Straight from the spoon", description: "A one-of-a-kind flavor. Pure pistachio is a pleasure worth trying.", emoji: "🥄" },
  ],
  recipeSlug: "crema-de-pistacho-nutti",
  presentations: [
    pouch("/products/sachet-pistacho.png", "Nutti Pistachio Butter squeeze pouch, 3.5 oz (100 g)", "Squeeze pouch, about 5 servings. Perfect for trying it and for taking anywhere: squeeze, knead and enjoy."),
  ],
  testimonials: [TESTIMONIALS.drcarlos, TESTIMONIALS.cecilia, TESTIMONIALS.natalia, TESTIMONIALS.javier],
  faqs: [
    { question: "What is Nutti pistachio butter made of?", answer: "Only pistachios. It contains no salt, sugar, sweeteners, preservatives, added oils or any other additive." },
    FAQ_VEGAN,
    FAQ_STORAGE,
    { question: "How many calories are in a serving?", answer: "A 20 g serving (2 tablespoons) has 114 calories, 9 g of total fat, 4 g of protein and 2 g of fiber." },
    FAQ_WHERE,
  ],
  whatsappProduct: "Nutti%20Pistachio%20Butter",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Nutti Pistachio Butter",
  image: ["https://www.nutti.co/products/sachet-pistacho.png"],
  description: "100% natural pistachio butter made only with pistachios. No salt, no added sugar, no preservatives and no added oils.",
  brand: { "@type": "Brand", name: "Nutti" },
  nutrition: { "@type": "NutritionInformation", servingSize: "20 g", calories: "114 cal", fatContent: "9 g", proteinContent: "4 g", fiberContent: "2 g", sodiumContent: "0 mg", sugarContent: "1.5 g" },
};

export const content: ProductContent = { seo, data, jsonLd };
