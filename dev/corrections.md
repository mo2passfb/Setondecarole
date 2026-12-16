# Mission : corrections du site personnel de Setonde Carole F. Alimagnidokpo

Site : https://setondecarole.netlify.app/ (page FR, profil d'agronome et productrice maraîchère au Bénin, en recherche de mobilité professionnelle en France).
Repo : à localiser dans le projet (probablement Next.js, à confirmer avec `package.json` et l'arborescence). Recherchez chaque extrait ci-dessous avec `grep -rn "<texte>" src/ app/ components/ public/` ou Ctrl+F, car les numéros de ligne sont inconnus.

## Règles générales
- Ne changez ni le design général, ni les couleurs (thème `#2E6B3A`), ni la structure des sections, sauf indication contraire.
- Ne modifiez aucun chiffre, date ou nom sans le signaler. Si une correction exige une information que vous n'avez pas, laissez le texte actuel et listez la question dans le rapport final.
- Français uniquement dans les textes FR. Respectez l'accentuation (« Bénin », « Horti Bénin »).
- Faites un commit par groupe de corrections (voir ordre ci-dessous).

---

## Groupe 1 : Technique (SEO et partage) — à faire en premier

### 1.1 Canonical et og:url pointent vers localhost
- **Où :** `<head>` de la page, gérée par les métadonnées (`metadata` ou `generateMetadata` dans `app/[locale]/layout.tsx` ou `app/layout.tsx`, à confirmer).
- **Recherche :** `localhost:3000`
- **Problème :** `<link rel="canonical" href="http://localhost:3000/fr">` et `og:url` pointent vers l'environnement de développement.
- **Correction :** utilisez `metadataBase: new URL('https://setondecarole.netlify.app')`, puis `alternates: { canonical: '/fr' }` (ou `/` si la page FR est la racine) et `openGraph.url` avec la même base.
- **Contrôle :** les balises générées ne doivent contenir aucune occurrence de `localhost`.

### 1.2 Vérifier les URL absolues des images de partage
- **Où :** mêmes métadonnées.
- **Recherche :** `og:image`, `twitter:image`
- **Correction :** l'URL doit être absolue et publique (`https://setondecarole.netlify.app/...`). Vérifiez qu'elle renvoie une image en HTTP 200.

### 1.3 Langue : métadonnées anglaises sans version anglaise
- **Où :** métadonnées (`og:locale:alternate` = `en_GB`) et sélecteur de langue dans l'en-tête.
- **Recherche :** `en_GB`, `BJFR`, `hreflang`
- **Problème :** la métadonnée annonce une version anglaise, mais aucune page anglaise n'est reliée, et l'élément visible « BJFR » ne fonctionne pas comme un sélecteur clair.
- **Correction :**
  - Si la version EN n'existe pas encore : supprimez `og:locale:alternate` et le sélecteur.
  - Si elle existe : ajoutez `alternates.languages` (`fr`, `en`) pour produire `hreflang`, et remplacez « BJFR » par deux liens « FR | EN » avec `lang` et `hreflang` corrects.
- **Question à Carole :** la version anglaise doit-elle exister ?

---

## Groupe 2 : Cohérence du contenu (chiffres, noms, rôles)

### 2.1 Le chiffre « 20 animateurs » est attribué à deux projets
- **Où :** section « Projets » (H3 « Jardins adaptés aux changements climatiques ») et bloc de chiffres clés (« Chiffres clés », après « À propos »).
- **Recherche :** `20 animateurs retenus dans le pool` et `20 animateurs sélectionnés pour Delta Mono`
- **Problème :** le même chiffre est rattaché à Delta Mono dans les chiffres clés et à « Jardins adaptés » dans les projets. Le CV l'attribue à Delta Mono.
- **Correction :** dans « Jardins adaptés », supprimez la phrase sur les 20 animateurs ou remplacez-la par une description sans chiffre (par exemple « partenaires au Canada, en Allemagne, au Maroc et au Bénin »).

### 2.2 « 4 pays partenaires » ne correspond pas clairement au projet cité
- **Où :** bloc « Chiffres clés ».
- **Recherche :** `4 pays partenaires`
- **Correction :** précisez la liste (Bénin, Canada, Allemagne, Maroc), ou rattachez le chiffre au projet « Jardins adaptés » uniquement.

### 2.3 « Fondatrice » ou « Co-fondatrice » ?
- **Où :** section « À propos » (« Co-fondatrice »), H3 « Fondatrice FERME NOUDEDJI » dans « Trois façons de servir la terre » (ou « Expériences »), et la méta-description.
- **Recherche :** `fondatrice`, `Fondatrice`, `Co-fondatrice`, `cofondatrice`
- **Correction :** choisissez une seule formulation et appliquez-la partout (y compris les métadonnées). Valeur par défaut proposée : « Cofondatrice ».
- **Question à Carole :** quelle est la formulation exacte ?

### 2.4 Personne grammaticale mélangée
- **Où :** H3 « Rôle de Carole : animatrice SPG Bio » (section « Certification participative SPG Bio ») et section « FERME NOUDEDJI » (texte « fondée par Setonde Carole »).
- **Recherche :** `Rôle de Carole`, `fondée par Setonde Carole`
- **Correction :** rédigez tout le site à la première personne (« je ») pour les parties biographiques, ou à la troisième personne partout. Ne mélangez pas.

### 2.5 Nom affiché incohérent
- **Où :** H1 de l'accueil et titre de l'onglet/`<title>`.
- **Recherche :** `F.ALIMAGNIDOKPO`, `Setonde Carole F.`
- **Problème :** espace manquant après le point, et casse capitale irrégulière (« ALIMAGNIDOKPO »).
- **Correction :** « Setonde Carole F. Alimagnidokpo » (le CV l'écrit « Alimagnidokpo Setonde Carole Farida », à harmoniser avec le nom d'état civil).

### 2.6 Doublon possible « animatrice SPG Bio »
- **Où :** section « Expériences » (ou « Compétences ») et projet « Projet Delta Mono ».
- **Problème :** le même poste apparaît deux fois.
- **Action :** ne modifiez pas encore. Demandez à Carole s'il s'agit du même emploi, puis fusionnez ou précisez les rôles.

---

## Groupe 3 : Fautes et typographie

| # | Texte actuel (à rechercher) | Correction | Où |
|---|---|---|---|
| 3.1 | `Horti Benin` | `Horti Bénin` | H3 projets, liens « Voir les preuves » |
| 3.2 | `2020 productrice de légumes depuis` | `Productrice de légumes depuis 2020` | Bloc « Chiffres clés » |
| 3.3 | `20animateurs` | `20 animateurs` | Bloc « Chiffres clés » |
| 3.4 | `1Étude`, `2Formation` | `1. Étude`, `2. Formation` (ou espace insécable `1 Étude`) | Étapes des projets |
| 3.5 | `101 / 04`, `202 / 04`, `303 / 04`, `404 / 04` | `01 / 04`, `02 / 04`, `03 / 04`, `04 / 04` | Section « Une saison en quatre gestes » |
| 3.6 | `Crated tomatoes` | `Tomatoes in crates` (vérifiez d'abord le contexte EN) | Légendes de la galerie « Récoltes » |
| 3.7 | `le suivi des cultures`, `sur le terrain, au Bénin` | Initiale en majuscule : « Le suivi des cultures », « Sur le terrain, au Bénin » | Légendes de la galerie |
| 3.8 | `AGROECO & RENABIO`, `& production`, `& accompagnement`, `Entrepreneuriat &` | Remplacez « & » par « et » | H3 « 01, 02, 03 » et « Périmètre de la coopérative » |
| 3.9 | `Ne remplissez pas ce champ` | Affichez-le uniquement pour les lecteurs d'écran, ou masquez-le visuellement. Le champ piège doit avoir `tabindex="-1"`, `autocomplete="off"` et `aria-hidden="true"` sur son conteneur | Formulaire de contact |

---

## Groupe 4 : Répétitions à supprimer

- **4.1 Citation en double :** `Cultiver aujourd'hui, construire l'agriculture de demain.` apparaît deux fois. Gardez-la une fois (de préférence en accroche de l'accueil). Recherche : `Cultiver aujourd'hui`.
- **4.2 Photo en double :** la photo de récolte de gombos apparaît dans « FERME NOUDEDJI » et à l'étape « Récolter » de « Une saison en quatre gestes ». Remplacez l'une des deux par une autre image de la galerie. Recherche : `gombo` dans les attributs `alt` et les noms de fichiers.
- **4.3 Mot « saison » répété :** l'accroche en tête (« Une saison au champ, avec le son ») et le H2 « Une saison en quatre gestes ». Renommez l'un des deux, par exemple H2 « Quatre gestes, du semis à la récolte ».
- **4.4 Libellé « Voir les preuves (2)↗ » en triple :** trois liens au même texte (Animatrice SPG Bio, Horti Bénin, Projet Delta Mono). Remplacez-le par un libellé unique et descriptif (« Voir les preuves : Horti Bénin »). Ajoutez `aria-label` si l'élément est purement visuel. Vérifiez aussi la cible de chaque lien (aucune URL cible n'a été identifiée).
- **4.5 Boutons CV en double :** « Télécharger mon CV » et « Télécharger mon CV (PDF) ». Gardez un seul bouton, avec l'attribut `download` et le libellé « Télécharger mon CV (PDF) ».
- **4.6 Libellé d'identité répété :** « Agronome · Entrepreneure agricole · Productrice maraîchère » apparaît dans la méta-description, l'en-tête et le pied de page. Gardez-le en en-tête et au pied de page si nécessaire, mais harmonisez la formulation.

---

## Groupe 5 : UX et accessibilité

### 5.1 Éléments de titre non balisés
- **Où :** accueil et sections.
- **Textes :** « Une saison au champ, avec le son », « Trois dimensions complémentaires », « Cultures concernées par le contrôle SPG ».
- **Correction :** balisez-les en H2 ou H3 selon la hiérarchie (un seul H1 par page), ou transformez-les en `<p>` stylé si ce sont des légendes décoratives. Un seul H1 doit subsister.

### 5.2 Intro « avec le son » et boutons « Passer » / « Commencer »
- **Recherche :** `Passer`, `Commencer`, `avec le son`
- **Action :** vérifiez le comportement. Si un son se lance sans clic, ou si l'écran se répète à chaque visite, ajoutez un contrôle explicite (`muted` par défaut), et mémorisez le choix dans `localStorage` avec un bouton « Passer » accessible au clavier.

### 5.3 Menu trop long
- **Où :** menu principal (« À propos », « FERME NOUDEDJI », « Du semis à la récolte », « Compétences », « Parcours », « Projets », « Récoltes », « CV (PDF) ») et onglets de profil (« Profil », « Expériences », « Projets », « Compétences », « CV »).
- **Correction proposée :** 5 entrées maximum, par exemple À propos, Parcours, Projets, Récoltes, Contact. Le CV passe en bouton d'action, pas en entrée de menu.

### 5.4 Boutique « Bientôt »
- **Recherche :** `Boutique e-commerce`, `Bientôt`, `L'adresse officielle de la boutique`
- **Correction :** supprimez le bloc d'attente. Remplacez-le par un bouton « Commander sur WhatsApp » pointant vers `https://wa.me/2290161299083` (numéro déjà utilisé sur le site), ou retirez la section si la boutique n'est pas prévue.

### 5.5 Libellés « En cours »
- **Recherche :** `En cours`
- **Correction :** ajoutez une date (« 2024 – en cours ») ou remplacez par « Actuel » avec la date de début. Si l'information manque, demandez-la à Carole.

### 5.6 Mélange de langues dans les libellés
- Les noms de cultures sont doublés en anglais (« Okra », « Cucumbers », « African basil »). Ce choix est acceptable s'il est systématique. Vérifiez que l'anglais est traduit pour chaque élément ou retiré.

---

## Groupe 6 : CV (PDF, hors code du site)

Ces corrections concernent le fichier source du CV (Word, Google Docs ou LaTeX), pas le site. Réexportez le PDF sous `cv/CV_Carole_Alimagnidokpo.pdf` pour remplacer l'existant.

- **6.1 Dates manquantes :** présidence d'AGROECO, animation SPG Bio, Horti Bénin, Jardins adaptés, Delta Mono. Sans dates, un recruteur ne peut pas situer les expériences.
- **6.2 Trou 2016-2020 :** la licence date de 2016, la production commence en 2020. Ajoutez une ligne (formation complémentaire, emploi, projet) ou une phrase de contexte.
- **6.3 Rôle dans « Jardins adaptés » :** remplacez « participation aux activités de la coopérative » par un rôle précis.
- **6.4 Formulation Horti Bénin :** remplacez « en tant que producteur » par une formulation précise (formée, participante, ou autre).
- **6.5 Titre maladroit :** « Gestion pratique d'une activité maraîchère » devient, par exemple, « Gestion d'une exploitation maraîchère ».
- **6.6 Résultats chiffrés :** ajoutez surface cultivée, volumes ou nombre de producteurs accompagnés, uniquement avec des données vérifiées.

---

## Questions à poser à Carole avant d'appliquer (ne pas inventer)

1. Fondatrice ou cofondatrice, et quelle formulation exacte ?
2. Le poste d'animatrice SPG Bio est-il le même dans l'expérience et dans Delta Mono ?
3. Le chiffre de 20 animateurs concerne-t-il uniquement Delta Mono ?
4. Une version anglaise du site doit-elle exister ?
5. La boutique ouvrira-t-elle, et quand ?
6. L'intro avec le son doit-elle rester ?
7. Quelles dates pour les expériences et le projet Jardins adaptés ?

## Vérifications avant livraison

- [ ] `grep -rn "localhost" .` ne renvoie rien dans le code de production
- [ ] Le HTML rendu contient une seule balise `<h1>`, et la hiérarchie des titres est cohérente
- [ ] Les liens « Voir les preuves » pointent vers des cibles distinctes et valides
- [ ] Le formulaire envoie un message réel, affiche une confirmation, et le champ piège est invisible
- [ ] Le lien du CV télécharge le PDF à jour
- [ ] Lighthouse : Accessibilité et SEO supérieurs à 90, aucun contraste insuffisant
- [ ] Affichage à 360 px sans défilement horizontal
- [ ] Les métadonnées `og:*` et `twitter:*` affichent un aperçu correct (testez avec un débogueur de partage)

## Livrable attendu

1. Liste des fichiers modifiés, avec pour chacun le point de la mission traité.
2. Pour chaque point non appliqué, la raison (information manquante, doute, hors périmètre).
3. Les questions de la section ci-dessus, à transmettre à Carole.
4. Les corrections du CV en version source, séparées du site.