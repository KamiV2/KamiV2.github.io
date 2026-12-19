import { Source_Serif_4 } from "next/font/google";

// Self-hosted by next/font at build time. Optical sizing gives display cuts at large sizes.
export const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  display: "swap",
});
