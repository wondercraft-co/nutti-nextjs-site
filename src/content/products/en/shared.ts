import type { NutritionRow, ProductPresentation } from "@/components/molecules/ProductPage";

/** US nutrition label row names, in Spanish-label order: calories, fats, carbs, protein, sodium */
const LABELS = [
  "Calories",
  "Total Fat",
  "Saturated Fat",
  "Trans Fat",
  "Total Carbohydrate",
  "Dietary Fiber",
  "Total Sugars",
  "Protein",
  "Sodium",
] as const;

const INDENTED = new Set(["Saturated Fat", "Trans Fat", "Dietary Fiber", "Total Sugars"]);

/** Values per 100 g and per 20 g serving, as on the Spanish label */
export function nutritionRows(values: [per100: string, perServing: string][]): NutritionRow[] {
  return LABELS.map((label, i) => ({
    label,
    per100: values[i][0],
    perServing: values[i][1],
    ...(INDENTED.has(label) && { indent: true }),
  }));
}

export const SERVING_SIZE = "2 tbsp (20 g)";
export const POUCH_WEIGHT = "3.5 oz (100 g)";

export const pouch = (image: string, alt: string, description: string): ProductPresentation => ({
  type: "sachet",
  image,
  alt,
  weight: POUCH_WEIGHT,
  servings: "5",
  description,
});

export const TAGS_SINGLE = ["No added sugar", "No salt", "No preservatives", "No added oils", "Vegan", "Gluten-free"];

export const FAQ_VEGAN = {
  question: "Is it vegan and gluten-free?",
  answer: "Yes. It's 100% plant-based and contains no gluten. It's made in a facility that also processes other nuts.",
};

export const FAQ_STORAGE = {
  question: "How should I store it?",
  answer: "Keep it in a cool, dry place. It's normal for the natural oil to separate; just knead the pouch or stir before using.",
};

export const FAQ_WHERE = {
  question: "Where can I buy it?",
  answer: "Nutti isn't in US stores yet. Check where to buy for updates, or message us on WhatsApp and we'll tell you how to get it.",
};

// Instagram comments from Colombian customers, translated; the section says so
export const TESTIMONIALS = {
  drcarlos: { name: "drcarlosjaramillo", text: "A beautiful, honest project with wonderful products", img: "/profiles/drcarlosjaramillo.jpg" },
  cecilia: { name: "ceciliagomez24037", text: "The best I've tried, in both texture and flavor." },
  natalia: { name: "cuidartebynatalia", text: "They make us so happy because they're DELICIOUS." },
  javier: { name: "javierprieto.t", text: "Whenever someone asks me about good nut butters, I recommend these!" },
  cristi: { name: "cristi.titi2312", text: "They're all delicious, highly recommended." },
};
