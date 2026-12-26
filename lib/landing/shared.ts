import { RANGE_FACTS, RANGE_KEYS } from "@/lib/range";
import { SPECS } from "@/lib/specs";

export const RIJKS_MATRASSEN = "https://www.rijksoverheid.nl/actueel/nieuws/2026/10/26/nieuwe-afspraken-voor-meer-recycling-van-oude-matrassen";
export const MOQ = SPECS.moq;
export const PL = SPECS.privateLabelMoq;
export const WEEKS = SPECS.leadTimeWeeks;
const heights = RANGE_KEYS.map((k) => RANGE_FACTS[k].heightCm);
/** Height range of the builds, e.g. "21–24". Derived from lib/range.ts. */
export const HEIGHT_RANGE = `${Math.min(...heights)}–${Math.max(...heights)}`;
