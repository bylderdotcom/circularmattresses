import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "./types";
import en from "./en";
import de from "./de-de";
import fr from "./fr-fr";
import nl from "./nl-nl";

const dictionaries: Record<Locale, Dictionary> = { en, "de-de": de, "fr-fr": fr, "nl-nl": nl };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
