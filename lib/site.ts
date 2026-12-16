const PUBLIC_SITE_URL = "https://setondecarole.netlify.app";

/** Always return the canonical public origin, including during local builds. */
export function getSiteUrl(): URL {
  return new URL(PUBLIC_SITE_URL);
}

/**
 * Official FERME NOUDEDJI e-commerce store URL.
 * Configure NEXT_PUBLIC_SHOP_URL when the store address is finalized.
 */
export function getShopUrl(): string | null {
  const url = process.env.NEXT_PUBLIC_SHOP_URL?.trim();
  return url ? url : null;
}

/** Social profiles, kept in one place (footer icons, video CTA). */
export const SOCIALS = {
  tiktok: "https://www.tiktok.com/@carole.inter.des.i",
  linkedin: "https://www.linkedin.com/in/carole-alimagnidokpo-a8b6a7291/", // TODO: add the profile URL
  whatsapp: "https://wa.me/2290161299083",
} as const;
