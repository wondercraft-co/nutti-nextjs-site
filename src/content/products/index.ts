import type { Locale } from "@/i18n/routing";
import type { ProductContent } from "./types";
import { content as en_maranon } from "./en/maranon";
import { content as en_maranonCanelaEspecias } from "./en/maranon-canela-especias";
import { content as en_maranonCocoaEspecias } from "./en/maranon-cocoa-especias";
import { content as en_pistacho } from "./en/pistacho";
import { content as es_almendra } from "./es/almendra";
import { content as es_macadamiaGoldenMix } from "./es/macadamia-golden-mix";
import { content as es_macadamiaMatchacha } from "./es/macadamia-matchacha";
import { content as es_macadamiaPinkFud } from "./es/macadamia-pink-fud";
import { content as es_macadamia } from "./es/macadamia";
import { content as es_mani } from "./es/mani";
import { content as es_maranonCanelaEspecias } from "./es/maranon-canela-especias";
import { content as es_maranonCocoaEspecias } from "./es/maranon-cocoa-especias";
import { content as es_maranon } from "./es/maranon";
import { content as es_pistacho } from "./es/pistacho";

// Keyed by catalog slug (the Spanish slug), whatever the locale
const content: Record<Locale, Partial<Record<string, ProductContent>>> = {
  es: {
    "almendra": es_almendra,
    "macadamia-golden-mix": es_macadamiaGoldenMix,
    "macadamia-matchacha": es_macadamiaMatchacha,
    "macadamia-pink-fud": es_macadamiaPinkFud,
    "macadamia": es_macadamia,
    "mani": es_mani,
    "maranon-canela-especias": es_maranonCanelaEspecias,
    "maranon-cocoa-especias": es_maranonCocoaEspecias,
    "maranon": es_maranon,
    "pistacho": es_pistacho,
  },
  en: {
    maranon: en_maranon,
    pistacho: en_pistacho,
    "maranon-cocoa-especias": en_maranonCocoaEspecias,
    "maranon-canela-especias": en_maranonCanelaEspecias,
  },
};

export const getProductContent = (locale: Locale, catalogSlug: string) => content[locale][catalogSlug];
