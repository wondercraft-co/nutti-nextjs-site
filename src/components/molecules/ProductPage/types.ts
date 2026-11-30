export type NutritionRow = {
  label: string;
  per100: string;
  perServing: string;
  indent?: boolean;
};

export type ProductPresentation = {
  type: "vidrio" | "sachet";
  image: string;
  alt: string;
  weight: string;
  servings: string;
  description: string;
};

export type ProductBenefit = {
  title: string;
  description: string;
  color: string;
  emoji: string;
};

export type ProductUse = {
  title: string;
  description: string;
  emoji: string;
};

export type ProductTestimonial = {
  name: string;
  text: string;
  img?: string;
};

export type ProductFAQ = {
  question: string;
  answer: string;
};

export type ProductPageData = {
  slug: string;
  name: string;
  fullName: string;
  tagline: string;
  heroDescription: string;
  gradientFrom: string;
  gradientTo: string;
  tags: string[];
  heroImage: string;
  heroImageAlt: string;
  secondaryImage?: string;
  secondaryImageAlt?: string;
  aboutTitle: string;
  aboutParagraphs: string[];
  benefits: ProductBenefit[];
  nutritionRows: NutritionRow[];
  servingSize: string;
  servingsPerContainer: string;
  /** Photo of the printed label; omitted where that label isn't sold */
  labelImage?: string;
  labelWeight: string;
  uses: ProductUse[];
  recipeSlug?: string;
  presentations: ProductPresentation[];
  testimonials: ProductTestimonial[];
  faqs: ProductFAQ[];
  whatsappProduct: string;
};
