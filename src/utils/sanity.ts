import { createClient } from "@sanity/client";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2023-05-03";

// Local dev on the server reads unpublished drafts when a Viewer token is set.
// SANITY_READ_TOKEN has no NEXT_PUBLIC_ prefix, so it never reaches the browser bundle.
const draftToken =
  process.env.NODE_ENV === "development" && typeof window === "undefined"
    ? process.env.SANITY_READ_TOKEN
    : undefined;

export const sanityClient = createClient({
  projectId,
  dataset,
  ...(draftToken
    ? { apiVersion: "2025-02-19", useCdn: false, token: draftToken, perspective: "drafts" as const }
    : { apiVersion, useCdn: true }),
});

export interface Store {
  _id: string;
  address: string;
  _createdAt: string;
  url: string;
  phone: string;
  country_iso: string;
  slug: {
    _type: string;
    current: string;
  };
  country: string;
  location: {
    lat: number;
    lng: number;
    _type: string;
  };
  _type: string;
  title: string;
  _updatedAt: string;
  city: string;
  _rev: string;
}

export interface Recipe {
  slug: Slug;
  _id: string;
  _rev: string;
  title: string;
  _updatedAt: string;
  image: Image;
  videoUrl: string;
  _createdAt: string; 
  _type: string;
  description: any;
  ingredients: Ingredient[];
  intro?: string;
  prepTime?: number;
  servings?: number;
  steps?: string[];
}

export interface Slug {
  current: string;
  _type: string;
}

export interface Image {
  asset: Asset;
}

export interface Asset {
  uploadId: string;
  size: number;
  _updatedAt: string;
  metadata: Metadata;
  _rev: string;
  mimeType: string;
  extension: string;
  _id: string;
  url: string;
  path: string;
  assetId: string;
  originalFilename: string;
  _type: string;
  sha1hash: string;
  _createdAt: string;
}

export interface Metadata {
  isOpaque: boolean;
  blurHash: string;
  _type: string;
  palette: Palette;
  hasAlpha: boolean;
  lqip: string;
  dimensions: Dimensions;
}

export interface Palette {
  muted: Muted;
  lightVibrant: LightVibrant;
  darkVibrant: DarkVibrant;
  lightMuted: LightMuted;
  vibrant: Vibrant;
  dominant: Dominant;
  _type: string;
  darkMuted: DarkMuted;
}

export interface Muted {
  background: string;
  _type: string;
  foreground: string;
  title: string;
  population: number;
}

export interface LightVibrant {
  _type: string;
  foreground: string;
  title: string;
  population: number;
  background: string;
}

export interface DarkVibrant {
  title: string;
  population: number;
  background: string;
  _type: string;
  foreground: string;
}

export interface LightMuted {
  foreground: string;
  title: string;
  population: number;
  background: string;
  _type: string;
}

export interface Vibrant {
  foreground: string;
  title: string;
  population: number;
  background: string;
  _type: string;
}

export interface Dominant {
  background: string;
  _type: string;
  foreground: string;
  title: string;
  population: number;
}

export interface DarkMuted {
  foreground: string;
  title: string;
  population: number;
  background: string;
  _type: string;
}

export interface Dimensions {
  aspectRatio: number;
  height: number;
  _type: string;
  width: number;
}

export interface Ingredient {
  ingredient: Ingredient2;
  name: string;
  number: string;
  unit: string;
}

export interface Ingredient2 {
  _id: string;
  name: string;
  slug?: Slug;
}
