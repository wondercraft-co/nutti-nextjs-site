import type { ProductPageData } from "@/components/molecules/ProductPage";
import { productOgImage } from "@/utils/seo";
import type { ProductContent } from "../types";
import { FAQ_STORAGE, FAQ_VEGAN, FAQ_WHERE, SERVING_SIZE, TESTIMONIALS, nutritionRows, pouch } from "./shared";

const seo = {
  title: "Cocoa & Spice Cashew Butter | No Added Sugar | Nutti",
  description: "Nutti cashew butter with cocoa, Ceylon cinnamon, vanilla, ginger and allspice. No added sugar, no preservatives, no added oils. Tastes like dark chocolate.",
  image: productOgImage("cocoa-spice-cashew-butter", "Cocoa & Spice Cashew Butter", "en"),
  socialTitle: "Cocoa & Spice Cashew Butter | Nutti",
  socialDescription: "Cashews, cocoa and warm spices. All the flavor of cocoa with the creaminess of cashew, no added sugar.",
  keywords: ["chocolate cashew butter", "cocoa cashew butter", "chocolate nut butter no sugar", "healthy chocolate spread", "nutti cocoa"],
};

const data: ProductPageData = {
  slug: "maranon-cocoa-especias",
  name: "Cocoa & Spice",
  fullName: "Cocoa & Spice Cashew Butter",
  tagline: "A cocoa hug",
  heroDescription: "Creamy cashews blended with cocoa and natural spices. A deep, comforting flavor with no added sugar or additives.",
  gradientFrom: "b-green",
  gradientTo: "b-teal-light",
  tags: ["No added sugar", "No preservatives", "With cocoa", "With spices", "Vegan", "Gluten-free"],
  heroImage: "/products/sachet-cocoa.png",
  heroImageAlt: "Nutti Cocoa & Spice Cashew Butter squeeze pouch, 3.5 oz",
  aboutTitle: "A cocoa hug",
  aboutParagraphs: [
    "Cocoa is one of nature's great foods. We blend it with creamy cashews and carefully chosen spices to make a butter that tastes like artisan chocolate, without added sugar or additives.",
    "Cashews bring an ultra-creamy texture and buttery flavor, cocoa adds depth and a gentle bitterness, and the spices round it all out with warm, aromatic notes.",
    "It's the butter for chocolate lovers looking for a cleaner option. All the pleasure of cocoa, without the added sugar.",
  ],
  benefits: [
    { title: "Cocoa flavanols", description: "Cocoa naturally contains flavanols and other polyphenols.", color: "from-b-green to-b-teal-light", emoji: "🍫" },
    { title: "Plant-based protein", description: "With a cashew base at 15 g of protein per 100 g, this butter adds plant protein to your snacks.", color: "from-b-purple to-b-blue-light", emoji: "💪" },
    { title: "A treat that feels good", description: "Chocolate flavor for your sweet tooth, without the added sugar of most spreads.", color: "from-b-pink to-b-purple-light", emoji: "😊" },
    { title: "Cocoa and cashew minerals", description: "Cashews and cocoa naturally contain iron, zinc, magnesium and copper.", color: "from-b-yellow to-b-teal-light", emoji: "✨" },
    { title: "Warm spices", description: "Ceylon cinnamon, vanilla, ginger and allspice give it a warm, aromatic finish.", color: "from-b-teal to-b-green-light", emoji: "🌿" },
    { title: "Theobromine", description: "Cocoa naturally contains theobromine, a gentle compound that's different from caffeine.", color: "from-b-blue to-b-purple-light", emoji: "🧠" },
  ],
  nutritionRows: nutritionRows([["717", "143"], ["68g", "13.6g"], ["13g", "2.6g"], ["0mg", "0mg"], ["16g", "3.2g"], ["3.1g", "0.62g"], ["5.5g", "1.1g"], ["15g", "3g"], ["152mg", "30.4mg"]]),
  servingSize: SERVING_SIZE,
  servingsPerContainer: "5",
  labelWeight: "3.5 oz",
  uses: [
    { title: "As a better chocolate", description: "Enjoy it straight from the pouch: all the flavor of cocoa without added sugar.", emoji: "🍫" },
    { title: "Creamy hot chocolate", description: "Whisk a spoonful into hot milk for a creamy, natural hot chocolate with no added sugar.", emoji: "☕" },
    { title: "In oatmeal and granola", description: "Turn your oatmeal into a chocolate breakfast with extra protein from the cashews.", emoji: "🥣" },
    { title: "Better-for-you baking", description: "A perfect base for brownies, truffles and chocolate desserts with a hint of spice.", emoji: "🍰" },
  ],
  recipeSlug: "crema-maranon-cocoa-especias",
  presentations: [
    pouch("/products/sachet-cocoa.png", "Nutti Cocoa & Spice Cashew Butter squeeze pouch, 3.5 oz (100 g)", "Squeeze pouch, about 5 servings. Your cocoa fix, ready to go anywhere."),
  ],
  testimonials: [TESTIMONIALS.drcarlos, TESTIMONIALS.cristi, TESTIMONIALS.cecilia, { name: "rossicocina", text: "I want them all", img: "/profiles/rossicocina.jpg" }, TESTIMONIALS.natalia],
  faqs: [
    { question: "What is Cocoa & Spice Cashew Butter?", answer: "A cashew butter blended with cocoa and natural spices: Ceylon cinnamon, vanilla, ginger and allspice. It tastes like artisan chocolate, with no added sugar, preservatives or added oils." },
    { question: "Does it have added sugar?", answer: "No. The only sugars are the ones naturally found in cashews and cocoa. We don't add sugar, sweeteners or any other additive." },
    FAQ_VEGAN,
    { question: "Does it taste like chocolate?", answer: "Yes. The cocoa gives it a flavor that recalls artisan dark chocolate, without the cloying sweetness of sugar. The spices add a warm, aromatic touch." },
    FAQ_STORAGE,
    FAQ_WHERE,
  ],
  whatsappProduct: "Nutti%20Cocoa%20%26%20Spice%20Cashew%20Butter",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Nutti Cocoa & Spice Cashew Butter",
  image: ["https://www.nutti.co/products/sachet-cocoa.png"],
  description: "Cashew butter with cocoa and spices. No added sugar, no preservatives and no added oils.",
  brand: { "@type": "Brand", name: "Nutti" },
  nutrition: { "@type": "NutritionInformation", servingSize: "20 g", calories: "143 cal", fatContent: "13.6 g", proteinContent: "3 g", fiberContent: "0.62 g", sodiumContent: "30.4 mg", sugarContent: "1.1 g" },
};

export const content: ProductContent = { seo, data, jsonLd };
