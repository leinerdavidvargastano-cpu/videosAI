import { loadFont as loadFraunces } from "@remotion/google-fonts/Fraunces";
import { loadFont as loadDMSans } from "@remotion/google-fonts/DMSans";

export const serif = loadFraunces("normal", {
  weights: ["600", "800"],
  subsets: ["latin"],
}).fontFamily;

export const sans = loadDMSans("normal", {
  weights: ["400", "500", "700"],
  subsets: ["latin"],
}).fontFamily;
