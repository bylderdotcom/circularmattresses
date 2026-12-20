/**
 * Single source of truth for hard B2B facts. Copy, JSON-LD and /llms.txt must agree with these.
 * Change a value here → update public/llms.txt as well.
 */
export const SPECS = {
  moq: 2000,
  materials: ["Steel (pocket springs)", "Polyester (comfort, 3D-knit and ticking layers)"],
  puFoamPercent: 0,
  permanentAdhesivePercent: 0,
  bonding: "Reversible click-unclick mechanical connections",
  production: "Made in the Netherlands (EU) on an automated, robot-guided assembly line",
  fireStandards: ["EN 597-1", "EN 597-2", "BS 7177 (incl. Crib 5 where the hazard category requires it)"],
  regulation: "EU Ecodesign for Sustainable Products Regulation (EU) 2024/1781 (ESPR) and Digital Product Passport (DPP)",
} as const;

export const MOQ_FORMATTED: Record<string, string> = {
  en: "2,000",
  "de-de": "2.000",
  "fr-fr": "2 000",
  "nl-nl": "2.000",
};
