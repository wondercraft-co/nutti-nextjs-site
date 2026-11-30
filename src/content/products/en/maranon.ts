import type { ProductPageData } from "@/components/molecules/ProductPage";
import { productOgImage } from "@/utils/seo";
import type { ProductContent } from "../types";
import { FAQ_STORAGE, FAQ_VEGAN, FAQ_WHERE, SERVING_SIZE, TAGS_SINGLE, TESTIMONIALS, nutritionRows, pouch } from "./shared";

const seo = {
  title: "Cashew Butter, 100% Natural | No Added Sugar | Nutti",
  description: "Nutti cashew butter is made with just cashews. No salt, no added sugar, no preservatives, no added oils. Creamy, plant-based protein in a squeeze pouch.",
  image: productOgImage("cashew-butter", "Cashew Butter", "en"),
  socialTitle: "Cashew Butter, 100% Natural | Nutti",
  socialDescription: "Just cashews. No salt, no added sugar, no preservatives. Pure, creamy cashew in every spoonful.",
  keywords: ["cashew butter", "natural cashew butter", "cashew butter no added sugar", "unsalted cashew butter", "cashew butter pouch", "nutti cashew butter"],
};

const data: ProductPageData = {
  slug: "maranon",
  name: "Cashew",
  fullName: "Cashew Butter",
  tagline: "The tropical treasure",
  heroDescription: "The rich, creamy taste of cashews in a 100% natural nut butter. No salt, no added sugar, no preservatives and no added oils.",
  gradientFrom: "b-pink",
  gradientTo: "b-blue-light",
  tags: TAGS_SINGLE,
  heroImage: "/products/sachet-maranon.png",
  heroImageAlt: "Nutti Cashew Butter squeeze pouch, 3.5 oz",
  aboutTitle: "The tropical treasure",
  aboutParagraphs: [
    "Cashews are a tropical nut with a flavor all their own: creamy, slightly sweet and buttery in a way that's hard to resist.",
    "We make our cashew butter from carefully selected cashews, keeping all of their flavor. We add absolutely nothing else.",
    "The result is our customers' favorite: an incredibly smooth texture and a flavor that wins you over from the first spoonful.",
  ],
  benefits: [
    { title: "Plant-based protein", description: "Cashews have 15 g of protein per 100 g, making this a simple way to add plant protein to your day.", color: "from-b-pink to-b-blue-light", emoji: "💪" },
    { title: "Naturally contains iron", description: "Cashews naturally contain iron, a mineral your body uses to carry oxygen in the blood.", color: "from-b-purple to-b-blue-light", emoji: "🩸" },
    { title: "Mostly unsaturated fats", description: "Most of the fat in cashews is monounsaturated and polyunsaturated, the kind found in nuts, seeds and olive oil.", color: "from-b-teal to-b-green-light", emoji: "❤️" },
    { title: "Zinc and magnesium", description: "Cashews contain zinc and magnesium, two minerals that support everyday body functions.", color: "from-b-yellow to-b-teal-light", emoji: "🛡️" },
    { title: "Rich in copper", description: "Cashews are one of the richest natural sources of copper, a mineral involved in collagen formation and iron use.", color: "from-b-blue to-b-purple-light", emoji: "✨" },
    { title: "Endlessly versatile", description: "Its mild, creamy flavor works in sweet and savory dishes, from sauces to desserts.", color: "from-b-green to-b-teal-light", emoji: "👩‍🍳" },
  ],
  nutritionRows: nutritionRows([["574", "115"], ["47g", "9.4g"], ["9.3g", "1.9g"], ["0mg", "0mg"], ["23g", "4.6g"], ["3.1g", "0.6g"], ["5g", "1g"], ["15g", "3g"], ["16mg", "3.2mg"]]),
  servingSize: SERVING_SIZE,
  servingsPerContainer: "5",
  labelWeight: "3.5 oz",
  uses: [
    { title: "On toast", description: "Its ultra-creamy texture is made for spreading. Like butter, but made from nuts.", emoji: "🍞" },
    { title: "In sauces", description: "Great for creamy sauces, vegan cheeses and plant-based dressings.", emoji: "🥘" },
    { title: "In desserts", description: "Perfect for vegan cheesecakes, homemade ice cream and any dessert that needs natural creaminess.", emoji: "🍰" },
    { title: "Straight from the spoon", description: "Our customers' favorite. You'll keep coming back for more.", emoji: "🥄" },
  ],
  recipeSlug: "crema-de-maranon-nutti",
  presentations: [
    pouch("/products/sachet-maranon.png", "Nutti Cashew Butter squeeze pouch, 3.5 oz (100 g)", "Squeeze pouch, about 5 servings. Easy to take anywhere: squeeze, knead and enjoy."),
  ],
  testimonials: [
    { name: "silviadelgadop_", text: "I'm obsessed with the cashew butter", img: "/profiles/silviadelgadop_.jpg" },
    { name: "pilimart", text: "After that cashew butter, nothing else compares", img: "/profiles/pilimart.jpg" },
    { name: "natalia_sorzano", text: "They're the most delicious of all!! I'm hooked on the cashew one" },
    { name: "cristi.titi2312", text: "Opening it, smelling it and then tasting that smooth texture is the best." },
    TESTIMONIALS.drcarlos,
    TESTIMONIALS.cecilia,
  ],
  faqs: [
    { question: "What is Nutti cashew butter made of?", answer: "Only cashews. It contains no salt, sugar, sweeteners, preservatives or added oils." },
    FAQ_VEGAN,
    { question: "Why is cashew butter our customers' favorite?", answer: "Cashews are naturally creamy, with a slightly sweet, buttery flavor. It's the most versatile butter for cooking and the hardest to stop eating on its own." },
    FAQ_STORAGE,
    { question: "How many calories are in a serving?", answer: "A 20 g serving (2 tablespoons) has 115 calories, 9.4 g of total fat, 3 g of protein and 0.6 g of fiber." },
    FAQ_WHERE,
  ],
  whatsappProduct: "Nutti%20Cashew%20Butter",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Nutti Cashew Butter",
  image: ["https://www.nutti.co/products/sachet-maranon.png"],
  description: "100% natural cashew butter made only with cashews. No salt, no added sugar, no preservatives and no added oils.",
  brand: { "@type": "Brand", name: "Nutti" },
  nutrition: { "@type": "NutritionInformation", servingSize: "20 g", calories: "115 cal", fatContent: "9.4 g", proteinContent: "3 g", fiberContent: "0.6 g", sodiumContent: "3.2 mg", sugarContent: "1 g" },
};

export const content: ProductContent = { seo, data, jsonLd };
