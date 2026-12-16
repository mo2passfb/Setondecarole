// Static imports give next/image the intrinsic size and a blur placeholder.
// `arrosage` is also the public Open Graph/Twitter share image.
import arrosage from "@/public/images/carole-arrosage.jpg";
import me from "@/public/images/carole/carole-portrait-champ.avif";
import carole from "@/public/images/carole-2.webp";
import gombo1 from "@/public/images/carole-recolte-gombo-1.jpg";
import gombo2 from "@/public/images/recolte-persil.jpg";
import semences from "@/public/images/semences-bio.jpg";
import semis1 from "@/public/images/semi-pepiniere-1.jpeg";
import semis2 from "@/public/images/semis-plateau-2.jpg";
import pepiniere from "@/public/images/plants-piment-pepiniere.jpg";
import repique from "@/public/images/plant-piment-repique.jpg";
import jeunesCultures from "@/public/images/champ-jeunes-cultures.jpg";
import maisChamp from "@/public/images/mais-au-champ.jpg";
import gombos from "@/public/images/recolte-gombos.jpg";
import tomatesPanier from "@/public/images/recolte-tomates-panier.jpg";
import tomatesCaisse from "@/public/images/recolte-tomates-caisse.jpg";
import concombres from "@/public/images/recolte-concombres.jpg";
import mais from "@/public/images/mais2.jpg";
import persil from "@/public/images/recolte-persil.jpg";

export const photos = {
  portrait: me,
  arrosage,
  carole,
  gombo1,
  gombo2,
  semences,
  semis1,
  semis2,
  pepiniere,
  repique,
  jeunesCultures,
  maisChamp,
  gombos,
  tomatesPanier,
  tomatesCaisse,
  concombres,
  mais,
  persil,
};

/** Photos for each step of "Du semis à la récolte", in the order of the alts in messages. */
export const journeyPhotos = [
  [semences, semis1, semis2],
  [arrosage, jeunesCultures],
  [pepiniere, repique, maisChamp],
  [gombo1, gombo2],
];

/** Harvest photos, in the order of Harvests.items in messages. */
export const harvestPhotos = [
  gombos,
  tomatesPanier,
  concombres,
  mais,
  persil,
  tomatesCaisse,
];

export const CV_PATHS = {
  fr: "/cv/CV_Carole_Alimagnidokpo.pdf",
  // Replace with "/cv/CV_Carole_Alimagnidokpo_EN.pdf" once the English CV is ready.
  en: "/cv/CV_Carole_Alimagnidokpo.pdf",
} as const;

export const getCvPath = (locale: string) =>
  locale === "en" ? CV_PATHS.en : CV_PATHS.fr;

export const CONTACT = {
  phones: [
    { display: "+229 01 61 29 90 83", href: "tel:+2290161299083" },
    { display: "+229 01 94 52 03 17", href: "tel:+2290194520317" },
  ],
  whatsapp: "https://wa.me/2290161299083",
  email: "alimagnidokpocarole1@gmail.com",
};

export function getWhatsappHref(message?: string): string {
  if (!message) return CONTACT.whatsapp;
  return `${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`;
}
