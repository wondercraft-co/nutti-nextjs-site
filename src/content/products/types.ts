import type { ProductPageData } from "@/components/molecules/ProductPage";
import type { OgImage } from "@/utils/seo";

export type ProductSeo = {
  title: string;
  description: string;
  image: OgImage;
  socialTitle?: string;
  socialDescription?: string;
  keywords?: string[];
};

/** Everything one locale's product page renders: page copy, search/share metadata, JSON-LD */
export type ProductContent = {
  seo: ProductSeo;
  data: ProductPageData;
  jsonLd: Record<string, unknown>;
};
