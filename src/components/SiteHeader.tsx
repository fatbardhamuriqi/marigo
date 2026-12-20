import { footer, navigation } from "@/content/home";
import { searchCopy } from "@/content/pages";
import { SiteNav } from "./SiteNav";
import { Wordmark } from "./Wordmark";

/**
 * Site header (Spec 002, section 1): wordmark, navigation centred from 900px, and a
 * full-screen menu below that. The behaviour lives in the SiteNav client island;
 * the wordmark is rendered on the server and passed in. Search is shown (Spec 004,
 * D36); Bag is not (R-HP-10 as amended by RC-1).
 */
export function SiteHeader() {
  return <SiteNav items={navigation} brand={<Wordmark />} tagline={footer.positioning} search={searchCopy} />;
}
