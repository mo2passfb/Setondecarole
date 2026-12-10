export function getSiteUrl(): URL {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return new URL(explicit);
  const vercel =
    process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
  if (vercel) return new URL(`https://${vercel}`);
  return new URL("http://localhost:3000");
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
