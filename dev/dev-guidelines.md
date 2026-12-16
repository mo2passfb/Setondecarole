# Guide développeur — Portfolio Setonde Carole F. Alimagnidokpo

Site public : https://setondecarole.netlify.app/ · Stack : Next.js App Router, TypeScript, next-intl, Tailwind CSS/Turbopack, déploiement Netlify.

## SEO, langues et déploiement
- L’origine publique canonique est fixée dans `lib/site.ts` : `https://setondecarole.netlify.app`. Ne pas injecter `localhost` dans canonical, hreflang, `og:url`, sitemap, robots ou URLs de partage.
- Les pages localisées sont `/fr` et `/en`. `app/[locale]/layout.tsx` fournit `alternates.canonical`, `alternates.languages`, Open Graph et Twitter. Tester les balises rendues, pas seulement la configuration source.
- Le sélecteur FR | EN est dans `components/Header.tsx`; chaque lien porte `lang` et `hrefLang`. Le menu principal garde cinq entrées : À propos, FERME NOUDEDJI, Parcours, Projets, Récoltes. Le footer reprend cette sélection.
- Avant mise en ligne, vérifier que l'image sociale absolue est accessible publiquement en HTTP 200 et est bien une image. Actuellement la photo de partage est `/images/carole-arrosage.jpg` (présente en public et vérifiée sur le domaine Netlify). Si elle change, vérifier la nouvelle URL en production après déploiement.

## Gestion des preuves visuelles
Les collections sont définies dans `lib/proofs.ts` sous `PROOFS` (identifiants typés, titres/contexte FR-EN, images, `alt` et légendes). `components/ui/ProofGallery.tsx` gère le dialogue accessible; les boutons sont posés sur les éléments qui ont un `proofId`, dans `components/sections/Experience.tsx` et `components/sections/Projects.tsx`. Les visuels sont servis statiquement depuis `public/images/proofs/`, sans import statique dans le bundle initial. Garder les fichiers optimisés (WebP, idéalement ≤1600 px et autour de qualité 75–80) ; la modale emploie des ratios 4:3 / 16:10 et les images de la galerie sont lazy.

### Ajouter une preuve à une collection existante
1. Optimiser la photo en `.webp` et la placer dans `public/images/proofs/`, avec un nom stable, simple et sans espaces (ex. `spg-visite-2026.webp`).
2. Dans la collection concernée de `lib/proofs.ts`, ajouter `src`, un `alt` descriptif et une légende FR/EN qui indique lieu, année si confirmée, et action/preuve.
3. Le bouton existant calcule le nombre à partir de `PROOFS[id].media.length`; vérifier que la route anglaise et la route française affichent le même visuel avec leurs textes respectifs. Aucun bouton supplémentaire n’est nécessaire.
4. Contrôler le fichier présent, son URL `/images/proofs/<nom>.webp` et son HTTP 200 après déploiement; lancer `npm run lint` puis `npm run build`.

### Ajouter une nouvelle collection (nouvelle expérience ou projet)
1. Ajouter un nouvel identifiant et une collection dans `lib/proofs.ts`, avec au moins une image valide et les textes bilingues.
2. Ajouter le même `proofId` à l’entrée correspondante dans `messages/fr.json` et `messages/en.json` (items d’Experience ou sous-objet de Projects).
3. Ajouter un point d’accroche `EvidenceButton` uniquement sur cette carte (`count={PROOFS.id.media.length}`). Si c’est une nouvelle famille de cartes, étendre son type avec `proofId?: ProofId`.
4. Vérifier les deux locales, clavier (Entrée/Espace, flèches, Échap), fermeture extérieure, verrouillage/restauration du scroll, médias et build.

### Remplacer une image existante
Garder ou changer le nom du fichier, puis mettre à jour le `src` correspondant dans `lib/proofs.ts`. Supprimer l’ancien fichier du dépôt si aucun autre consommateur ne l’utilise. Contrôler que l’`alt` et les légendes décrivent encore le nouveau visuel, puis tester les pages FR/EN. Ne pas ajouter les justificatifs dans `lib/photos.ts` ni comme imports statiques : cela peut les inclure dans le graphe/bundle initial.

## Contrôles avant livraison
- `npm run lint`
- `npm run build`
- Vérifier `/fr` et `/en`, `canonical`, deux `hreflang`, `og:url`, `og:image`, `twitter:image` et l’absence de `localhost` dans le `<head>` généré.
- Faire un test HTTP HEAD/GET sur l’image de partage publique; après upload Netlify elle doit répondre 200 avec un `Content-Type: image/*`.
- Ouvrir chaque galerie sur mobile et desktop; confirmer aucun fetch de preuve avant ouverture, lazy-load, carrousel, focus rendu, Échap et restauration du scroll.
