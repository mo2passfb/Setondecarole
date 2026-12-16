# Guide développeur — Portfolio Setonde Carole F. Alimagnidokpo

Site public : https://setondecarole.netlify.app/ · Stack : Next.js App Router, TypeScript, next-intl, Tailwind CSS/Turbopack, déploiement Netlify.

## SEO, langues et déploiement
- L’origine publique canonique est fixée dans `lib/site.ts` : `https://setondecarole.netlify.app`. Ne pas injecter `localhost` dans canonical, hreflang, `og:url`, sitemap, robots ou URLs de partage.
- Les pages localisées sont `/fr` et `/en`. `app/[locale]/layout.tsx` fournit `alternates.canonical`, `alternates.languages`, Open Graph et Twitter. Tester les balises rendues, pas seulement la configuration source.
- Le sélecteur FR | EN est dans `components/Header.tsx`; chaque lien porte `lang` et `hrefLang`. Le menu principal garde cinq entrées : À propos, FERME NOUDEDJI, Parcours, Projets, Récoltes. Le footer reprend cette sélection.
- Avant mise en ligne, vérifier que l’image sociale absolue est accessible publiquement en HTTP 200 et est bien une image. La photo choisie est `/images/carole-arrosage.jpg`, vérifiée sur le domaine Netlify.

## Gestion des preuves visuelles
Les collections sont définies dans `lib/proofs.ts` sous `PROOFS` (titres/contexte FR-EN, images, `alt` et légendes). `components/ui/ProofGallery.tsx` gère la modale; les boutons sont posés sur les éléments associés dans `components/sections/Experience.tsx` et `Projects.tsx`. Les fichiers optimisés sont servis depuis `public/images/proofs/`, sans import statique dans le bundle initial. Préférer WebP, ≤1600 px et qualité ~75–80; ratios 4:3/16:10, lazy-loading dans la galerie.

### Ajouter des images à une collection existante
1. Optimiser chaque photo en `.webp`, nom stable sans espaces, puis la déposer dans `public/images/proofs/`.
2. Ajouter un objet dans le tableau `media` de la bonne collection dans `lib/proofs.ts` (`src`, `alt` précis FR/EN, légende courte FR/EN avec lieu/année/action; ne pas inventer une date).
3. Le bouton reprend le nombre de médias automatiquement via `PROOFS[id].media.length`. Vérifier les deux locales et les descriptions accessibles.
4. Confirmer que chaque URL `/images/proofs/<fichier>.webp` répond HTTP 200 après déploiement; lancer `npm run lint` et `npm run build`.

### Ajouter une nouvelle collection
1. Déclarer un nouvel identifiant dans `lib/proofs.ts` avec titres, contexte, visuels, descriptions alt et légendes bilingues.
2. Associer son `proofId` à l’expérience ou au projet correspondant dans `messages/fr.json` et `messages/en.json`.
3. Ajouter `<EvidenceButton proofId="…" count={PROOFS.…​.media.length} />` sur cette carte uniquement (étendre son type si nécessaire).
4. Vérifier FR/EN, clavier (Tab, flèches, Échap), clic extérieur, scroll lock et URLs/images après build.

### Remplacer une preuve existante
Remplacer le fichier dans `public/images/proofs/` ou mettre à jour son `src` dans `lib/proofs.ts`. Contrôler que `alt` et légende décrivent le nouveau visuel, puis tester les deux locales et le lien HTTP après publication. Ne pas importer ces médias statiquement dans les sections; le dialogue différé garde les preuves hors de l’affichage et des requêtes initiales.

## Vérifications de livraison
- `npm run lint`, puis `npm run build`.
- Contrôler le `<head>` rendu sur `/fr` et `/en` : canonical, deux `hreflang`, `og:url`, `og:image`, `twitter:image`, aucune chaîne `localhost`.
- Tester l’image sociale avec HEAD/GET : HTTP 200, `Content-Type: image/*`.
- Tester les modales sur mobile et desktop : aucune image preuve chargée avant ouverture, carrousel/focus corrects, Échap et restauration du scroll.
