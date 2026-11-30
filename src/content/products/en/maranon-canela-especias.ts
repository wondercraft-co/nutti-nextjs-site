import type { ProductPageData } from "@/components/molecules/ProductPage";
import { productOgImage } from "@/utils/seo";
import type { ProductContent } from "../types";
import { FAQ_STORAGE, FAQ_VEGAN, FAQ_WHERE, SERVING_SIZE, TESTIMONIALS, nutritionRows, pouch } from "./shared";

const seo = {
  title: "Cinnamon & Spice Cashew Butter | No Added Sugar | Nutti",
  description: "Nutti cashew butter with Ceylon cinnamon, vanilla and nutmeg. No added sugar, no preservatives, no added oils. Warm, cozy and plant-based.",
  image: productOgImage("cinnamon-spice-cashew-butter", "Cinnamon & Spice Cashew Butter", "en"),
  socialTitle: "Cinnamon & Spice Cashew Butter | Nutti",
  socialDescription: "Cashews with Ceylon cinnamon and warm spices. Cozy flavor, creamy texture, no added sugar.",
  keywords: ["cinnamon cashew butter", "cinnamon nut butter", "cinnamon butter no sugar", "ceylon cinnamon spread", "nutti cinnamon"],
};

const data: ProductPageData = {
  slug: "maranon-canela-especias",
  name: "Cinnamon & Spice",
  fullName: "Cinnamon & Spice Cashew Butter",
  tagline: "Warmth in every spoonful",
  heroDescription: "Creamy cashews spiced with cinnamon and natural spices. A warm, comforting flavor with no added sugar or additives.",
  gradientFrom: "b-yellow",
  gradientTo: "b-teal-light",
  tags: ["No added sugar", "No preservatives", "With cinnamon", "With spices", "Vegan", "Gluten-free"],
  heroImage: "/products/sachet-canela.png",
  heroImageAlt: "Nutti Cinnamon & Spice Cashew Butter squeeze pouch, 3.5 oz",
  aboutTitle: "Warmth in every spoonful",
  aboutParagraphs: [
    "Cinnamon is an ancient spice, loved for its flavor for thousands of years. Paired with creamy cashews and a few chosen spices, it makes a warm, comforting butter.",
    "Cashews bring a smooth, buttery texture, Ceylon cinnamon adds that cozy aroma, and vanilla and nutmeg round it out with subtle, layered notes.",
    "The result is our most aromatic, cozy butter. Perfect for chilly mornings, breakfast, or any moment that calls for a hug in a spoon.",
  ],
  benefits: [
    { title: "Ceylon cinnamon", description: "We use Ceylon cinnamon, prized for its delicate, sweet aroma.", color: "from-b-yellow to-b-teal-light", emoji: "🔥" },
    { title: "Sweet without added sugar", description: "Cinnamon and vanilla give it a naturally sweet taste, with no sugar or sweeteners added.", color: "from-b-teal to-b-green-light", emoji: "⚖️" },
    { title: "Plant-based protein", description: "With a cashew base at 15 g of protein per 100 g, it adds plant protein to your breakfast.", color: "from-b-pink to-b-purple-light", emoji: "💪" },
    { title: "Naturally contains iron", description: "Cashews naturally contain iron, and the spices add a few minerals of their own.", color: "from-b-purple to-b-blue-light", emoji: "🩸" },
    { title: "Warm spices", description: "Cinnamon, vanilla and nutmeg: the flavors of a fresh-baked cinnamon roll.", color: "from-b-blue to-b-purple-light", emoji: "🌿" },
    { title: "Rich in polyphenols", description: "Cinnamon is one of the spices richest in polyphenols.", color: "from-b-green to-b-teal-light", emoji: "🛡️" },
  ],
  nutritionRows: nutritionRows([["560", "112"], ["45g", "9g"], ["9g", "1.8g"], ["0mg", "0mg"], ["24g", "4.8g"], ["3.5g", "0.7g"], ["5g", "1g"], ["15g", "3g"], ["15mg", "3mg"]]),
  servingSize: SERVING_SIZE,
  servingsPerContainer: "5",
  labelWeight: "3.5 oz",
  uses: [
    { title: "Creamy chai latte", description: "Whisk a spoonful into hot milk for a natural, creamy chai latte with no added sugar.", emoji: "☕" },
    { title: "In warm oatmeal", description: "Stir it into your morning oats for amazing cinnamon flavor and extra protein.", emoji: "🥣" },
    { title: "On toast or waffles", description: "Turn plain toast or a waffle into a cozy, aromatic breakfast.", emoji: "🧇" },
    { title: "In baking", description: "A great base for cinnamon rolls, speculoos-style cookies and spiced desserts.", emoji: "🍰" },
  ],
  recipeSlug: "crema-de-maranon-canela-and-especias-nutti",
  presentations: [
    pouch("/products/sachet-canela.png", "Nutti Cinnamon & Spice Cashew Butter squeeze pouch, 3.5 oz (100 g)", "Squeeze pouch, about 5 servings. Take that cinnamon warmth anywhere."),
  ],
  testimonials: [
    { name: "cristi.titi2312", text: "Opening it, smelling the cinnamon and then tasting that smooth texture is the best. Highly recommended." },
    TESTIMONIALS.drcarlos,
    TESTIMONIALS.cecilia,
    TESTIMONIALS.natalia,
    TESTIMONIALS.javier,
  ],
  faqs: [
    { question: "What is Cinnamon & Spice Cashew Butter?", answer: "A cashew butter spiced with Ceylon cinnamon, vanilla and nutmeg. A warm, comforting flavor with no added sugar, preservatives or added oils." },
    { question: "Does it have added sugar?", answer: "No. The only sugars are the ones naturally found in cashews. We don't add sugar, sweeteners or any other additive." },
    FAQ_VEGAN,
    FAQ_STORAGE,
    { question: "How many calories are in a serving?", answer: "A 20 g serving (2 tablespoons) has 112 calories, 9 g of total fat, 3 g of protein and 0.7 g of fiber." },
    FAQ_WHERE,
  ],
  whatsappProduct: "Nutti%20Cinnamon%20%26%20Spice%20Cashew%20Butter",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Nutti Cinnamon & Spice Cashew Butter",
  image: ["https://www.nutti.co/products/sachet-canela.png"],
  description: "Cashew butter with Ceylon cinnamon and spices. No added sugar, no preservatives and no added oils.",
  brand: { "@type": "Brand", name: "Nutti" },
  nutrition: { "@type": "NutritionInformation", servingSize: "20 g", calories: "112 cal", fatContent: "9 g", proteinContent: "3 g", fiberContent: "0.7 g", sodiumContent: "3 mg", sugarContent: "1 g" },
};

export const content: ProductContent = { seo, data, jsonLd };
