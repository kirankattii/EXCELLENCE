import { Anton, Bodoni_Moda, Bricolage_Grotesque, Caveat, Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";

export const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], display: "swap" });
export const instrument = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], display: "swap" });
export const bodoni = Bodoni_Moda({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"], display: "swap" });
export const anton = Anton({ subsets: ["latin"], weight: "400", display: "swap" });
export const bricolage = Bricolage_Grotesque({ subsets: ["latin"], axes: ["opsz"], display: "swap" });
export const caveat = Caveat({ subsets: ["latin"], display: "swap" });
