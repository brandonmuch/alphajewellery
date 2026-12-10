import goldPendant from "../Images/stitch_luxury_jewellery_visual_library/stitch_luxury_jewellery_visual_library/product_18k_gold_bar_pendant_1_1/screen.jpeg";
import goldRing from "../Images/stitch_luxury_jewellery_visual_library/stitch_luxury_jewellery_visual_library/product_18k_gold_dome_band_ring_1_1/screen.jpeg";
import goldBangle from "../Images/stitch_luxury_jewellery_visual_library/stitch_luxury_jewellery_visual_library/product_18k_gold_hinged_bangle_1_1/screen.jpeg";
import goldHoops from "../Images/stitch_luxury_jewellery_visual_library/stitch_luxury_jewellery_visual_library/product_18k_gold_sculptural_hoops_1_1/screen.jpeg";
import diamondStuds from "../Images/stitch_luxury_jewellery_visual_library/stitch_luxury_jewellery_visual_library/product_diamond_stud_earrings_1_1/screen.jpeg";
import tourmalineRing from "../Images/stitch_luxury_jewellery_visual_library/stitch_luxury_jewellery_visual_library/product_gold_green_tourmaline_ring_1_1/screen.jpeg";
import layeredChains from "../Images/stitch_luxury_jewellery_visual_library/stitch_luxury_jewellery_visual_library/product_layered_gold_chains_1_1/screen.jpeg";
import occasionSet from "../Images/stitch_luxury_jewellery_visual_library/stitch_luxury_jewellery_visual_library/product_occasion_jewellery_suite_1_1/screen.jpeg";
import silverDrops from "../Images/stitch_luxury_jewellery_visual_library/stitch_luxury_jewellery_visual_library/product_silver_architectural_drops_1_1/screen.jpeg";
import signetRing from "../Images/stitch_luxury_jewellery_visual_library/stitch_luxury_jewellery_visual_library/product_silver_cushion_signet_ring_1_1/screen.jpeg";
import herringboneCollar from "../Images/stitch_luxury_jewellery_visual_library/stitch_luxury_jewellery_visual_library/product_silver_herringbone_collar_1_1/screen.jpeg";
import paperclipBracelet from "../Images/stitch_luxury_jewellery_visual_library/stitch_luxury_jewellery_visual_library/product_silver_paperclip_bracelet_1_1/screen.jpeg";
import heroImage from "../Images/stitch_luxury_jewellery_visual_library/stitch_luxury_jewellery_visual_library/homepage_hero_banner_16_9/screen.jpeg";
import earringsFeature from "../Images/stitch_luxury_jewellery_visual_library/stitch_luxury_jewellery_visual_library/earrings_collection_feature_portrait/screen.jpeg";
import necklaceFeature from "../Images/stitch_luxury_jewellery_visual_library/stitch_luxury_jewellery_visual_library/necklace_collection_feature_portrait/screen.jpeg";
import ringsFeature from "../Images/stitch_luxury_jewellery_visual_library/stitch_luxury_jewellery_visual_library/rings_bracelets_feature_portrait/screen.jpeg";
import giftFeature from "../Images/stitch_luxury_jewellery_visual_library/stitch_luxury_jewellery_visual_library/gift_collections_feature_portrait/screen.jpeg";
import editorialMacro from "../Images/stitch_luxury_jewellery_visual_library/stitch_luxury_jewellery_visual_library/editorial_macro_tourmaline_satin_gold_portrait/screen.jpeg";
import editorialSilver from "../Images/stitch_luxury_jewellery_visual_library/stitch_luxury_jewellery_visual_library/editorial_portrait_silver_architectural_drops_portrait/screen.jpeg";
import editorialStillLife from "../Images/stitch_luxury_jewellery_visual_library/stitch_luxury_jewellery_visual_library/editorial_travertine_linen_still_life_portrait/screen.jpeg";
import seasonalBanner from "../Images/stitch_luxury_jewellery_visual_library/stitch_luxury_jewellery_visual_library/seasonal_campaign_banner_16_9/screen.jpeg";
import occasionBanner from "../Images/stitch_luxury_jewellery_visual_library/stitch_luxury_jewellery_visual_library/special_occasion_banner_16_9/screen.jpeg";
import alphaLogo from "../Images/AJ Logo.png";

export { alphaLogo, heroImage, earringsFeature, necklaceFeature, ringsFeature, giftFeature, editorialMacro, editorialSilver, editorialStillLife, seasonalBanner, occasionBanner };

export type JewelleryCategory = "Earrings" | "Necklaces" | "Rings" | "Bracelets" | "Sets";
export type Piece = {
  slug: string;
  name: string;
  category: JewelleryCategory;
  image: string;
  price: number;
  description: string;
  featured?: boolean;
  new?: boolean;
};

export const pieces: Piece[] = [
  { slug: "sculptural-gold-hoops", name: "Sculptural gold hoops", category: "Earrings", image: goldHoops, price: 180, description: "A confident everyday silhouette with a softly sculpted finish.", featured: true, new: true },
  { slug: "diamond-stud-earrings", name: "Diamond stud earrings", category: "Earrings", image: diamondStuds, price: 260, description: "A classic, understated shape for a little light at any hour.", featured: true },
  { slug: "architectural-silver-drops", name: "Architectural silver drops", category: "Earrings", image: silverDrops, price: 210, description: "A modern drop silhouette with an expressive, sculptural profile.", new: true },
  { slug: "gold-bar-pendant", name: "Gold bar pendant", category: "Necklaces", image: goldPendant, price: 240, description: "A clean pendant with a minimal form and fine everyday presence.", featured: true, new: true },
  { slug: "layered-gold-chains", name: "Layered gold chains", category: "Necklaces", image: layeredChains, price: 290, description: "A considered layered look with an easy sense of movement." },
  { slug: "silver-herringbone-collar", name: "Silver herringbone collar", category: "Necklaces", image: herringboneCollar, price: 220, description: "A smooth, close-fitting silhouette with a polished finish.", new: true },
  { slug: "gold-dome-band-ring", name: "Gold dome band ring", category: "Rings", image: goldRing, price: 280, description: "A bold, rounded band with a simple and timeless profile.", featured: true },
  { slug: "green-tourmaline-ring", name: "Green tourmaline ring", category: "Rings", image: tourmalineRing, price: 380, description: "A richly coloured centre stone framed by warm gold tones.", new: true },
  { slug: "silver-signet-ring", name: "Silver signet ring", category: "Rings", image: signetRing, price: 230, description: "A modern take on a classic signet shape." },
  { slug: "gold-hinged-bangle", name: "Gold hinged bangle", category: "Bracelets", image: goldBangle, price: 340, description: "A clean statement bangle with a structured silhouette.", featured: true },
  { slug: "silver-paperclip-bracelet", name: "Silver paperclip bracelet", category: "Bracelets", image: paperclipBracelet, price: 190, description: "An easy-to-style chain bracelet with contemporary lines." },
  { slug: "occasion-jewellery-set", name: "Occasion jewellery set", category: "Sets", image: occasionSet, price: 420, description: "A coordinated look for celebrations and special moments.", new: true }
];

export const categoryTiles = [
  { name: "Earrings", slug: "earrings", image: earringsFeature, note: "The finishing touch" },
  { name: "Necklaces", slug: "necklaces", image: necklaceFeature, note: "Made to be layered" },
  { name: "Rings", slug: "rings", image: ringsFeature, note: "A little everyday meaning" },
  { name: "Gifts & sets", slug: "sets", image: giftFeature, note: "For every kind of moment" }
];
