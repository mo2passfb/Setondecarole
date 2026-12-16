export type ProofMedia = {
  /** Optimized public WebP loaded only after the user opens the dialog. */
  src: string;
  /** Localized image description. */
  alt: { fr: string; en: string };
  /** Localized one-line caption: place, year, action/evidence. */
  caption: { fr: string; en: string };
};

export type ProofCollection = {
  title: { fr: string; en: string };
  context: { fr: string; en: string };
  media: ProofMedia[];
};

/**
 * The evidence catalogue is separate from section content. Add optimized WebP
 * files under public/images/proofs/ and reference them here by public URL.
 */
export const PROOFS = {
  spgBio: {
    title: {
      fr: "Certification participative SPG Bio",
      en: "SPG Bio participatory certification",
    },
    context: {
      fr: "Animation de visites et accompagnement des producteurs AGROECO dans le périmètre RENABIO, à Abomey-Calavi, Bénin.",
      en: "Facilitating field visits and supporting AGROECO growers within the RENABIO scope in Abomey-Calavi, Benin.",
    },
    media: [
      {
        src: "/images/proofs/spg-visite-terrain.jpeg",
        alt: {
          fr: "Photo des animateurs SPG Bio",
          en: "Photo of the SPG Bio facilitators",
        },
        caption: {
          fr: "Abomey-Calavi · Bénin ",
          en: "Abomey-Calavi · Benin ",
        },
      },
       {
        src: "/images/proofs/spg-formation.jpeg",
        alt: {
          fr: "Photo de ma présentation SPG Bio",
          en: "Photo of my SPG Bio presentation",
        },
        caption: {
          fr: "Bénin — soutenance de ma formation d'animatrice SPG Bio",
          en: "Benin — Presentation of my SPG Bio facilitation training",
        },
      },
      {
        src: "/images/proofs/spg-reunion-producteurs.webp",
        alt: {
          fr: "Échange collectif avec les membres de la coopérative AGROECO",
          en: "Group discussion with AGROECO cooperative members",
        },
        caption: {
          fr: "AGROECO · Bénin — Échange participatif avec les producteurs",
          en: "AGROECO · Benin — Participatory discussion with growers",
        },
      },
    ],
  },
  hortiBenin: {
    title: { fr: "Horti Bénin", en: "Horti Benin" },
    context: {
      fr: "Étude maraîchère et formation aux techniques horticoles adaptées au contexte béninois, avec des partenaires des Pays-Bas.",
      en: "Market-gardening research and training in horticultural techniques adapted to Benin, with partners from the Netherlands.",
    },
    media: [
      {
        src: "/images/proofs/horti-formation-irrigation.webp",
        alt: {
          fr: "Démonstration d'un dispositif d'irrigation goutte-à-goutte lors d'une formation",
          en: "Demonstration of a drip-irrigation setup during a training session",
        },
        caption: {
          fr: "Bénin — Formation pratique à l'irrigation goutte-à-goutte",
          en: "Benin — Practical training in drip irrigation",
        },
      },
      {
        src: "/images/proofs/horti-techniques.jpeg",
        alt: {
          fr: "Démonstration d'un dispositif d'irrigation goutte-à-goutte lors d'une formation",
          en: "Demonstration of a drip-irrigation setup during a training session",
        },
        caption: {
          fr: "Bénin — Formation pratique à l'irrigation goutte-à-goutte",
          en: "Benin — Practical training in drip irrigation",
        },
      },
      {
        src: "/images/proofs/horti-culture-hors-sol.webp",
        alt: {
          fr: "Culture maraîchère hors-sol présentée lors d'une activité Horti Benin",
          en: "Soilless vegetable growing presented during a Horti Benin activity",
        },
        caption: {
          fr: "Horti Bénin — Mise en pratique de techniques horticoles hors-sol",
          en: "Horti Benin — Hands-on soilless horticulture techniques",
        },
      },
    ],
  },
  deltaMono: {
    title: { fr: "Projet Delta Mono", en: "Delta Mono project" },
    context: {
      fr: "Sélectionnée parmi 20 animateurs, Carole accompagne les producteurs vers les pratiques durables et la certification SPG Bio.",
      en: "Selected among 20 facilitators, Carole supports growers in adopting sustainable practices and SPG Bio certification.",
    },
    media: [
      {
        src: "/images/proofs/delta-mono-formation.webp",
        alt: {
          fr: "Séance de formation des animateurs agricoles du projet Delta Mono",
          en: "Training session for agricultural facilitators in the Delta Mono project",
        },
        caption: {
          fr: "Delta Mono · Bénin — Formation des animateurs de terrain",
          en: "Delta Mono · Benin — Training for field facilitators",
        },
      },
      {
        src: "/images/proofs/delta-mono-accompagnement.webp",
        alt: {
          fr: "Accompagnement d'un producteur sur sa parcelle dans le cadre du projet Delta Mono",
          en: "Supporting a grower on their plot as part of the Delta Mono project",
        },
        caption: {
          fr: "Delta Mono · Bénin — Accompagnement technique d'un producteur",
          en: "Delta Mono · Benin — Technical support for a grower",
        },
      },
    ],
  },
} satisfies Record<string, ProofCollection>;

export type ProofId = keyof typeof PROOFS;
