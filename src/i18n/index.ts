import en from "./en.json"; import ar from "./ar.json"; import bn from "./bn.json";
import type { Locale } from "@/config/site";
export const dict = (l: Locale): typeof en => ({ en, ar, bn })[l];
