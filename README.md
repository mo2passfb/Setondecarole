<<<<<<< HEAD
# Portfolio — Carole Alimagnidokpo

Site portfolio de **Carole Alimagnidokpo, agronome & productrice maraîchère bio** (Bénin), bilingue français / anglais.

- Next.js 16 (App Router) · TypeScript · Tailwind CSS 4
- Framer Motion (interface et intro SVG animée dessinée en code)
- next-intl : `/fr` (par défaut) et `/en`
- Formulaire de contact : Route Handler `POST /api/contact` + [Resend](https://resend.com)

## Installation

Prérequis : Node.js 20.19+ ou 22.13+ et npm.

```bash
npm install
cp .env.example .env.local   # puis remplir les valeurs (voir plus bas)
```

## Lancer en local

```bash
npm run dev       # http://localhost:3000 (redirige vers /fr ou /en selon le navigateur)
```

Version de production en local :

```bash
npm run build
npm start
```

Astuce de développement : `http://localhost:3000/fr?introAt=4.2` fige l'animation d'accueil sur la seconde 4,2 (désactivé en production) et la rejoue même si elle a déjà été vue. La touche Échap ou le lien « Passer » saute l'intro.

L'animation d'accueil ne joue qu'une fois : une fois terminée ou passée, le navigateur la retient (`localStorage: intro-seen`) et les visites suivantes arrivent directement sur le site. Pour la revoir, vider le stockage du site ou relancer un `localStorage.removeItem('intro-seen')` dans la console.

## Variables d'environnement

| Variable | Obligatoire | Rôle |
|---|---|---|
| `RESEND_API_KEY` | oui (pour le formulaire) | Clé API Resend |
| `CONTACT_TO_EMAIL` | non | Destinataire des messages (par défaut `alimagnidokpocarole1@gmail.com`) |
| `CONTACT_FROM_EMAIL` | non | Expéditeur. Par défaut `onboarding@resend.dev` (adresse de test Resend) |
| `NEXT_PUBLIC_SITE_URL` | non | URL publique du site (SEO). Détectée automatiquement sur Vercel |

Les fichiers `.env*.local` sont ignorés par Git : ne commitez jamais de clé.

### Créer la clé Resend

1. Créez un compte gratuit sur <https://resend.com>. **Utilisez de préférence l'adresse `alimagnidokpocarole1@gmail.com`** : tant qu'aucun domaine n'est vérifié, Resend n'envoie qu'à l'adresse du titulaire du compte.
2. Dans **API Keys**, cliquez sur **Create API Key** (permission *Sending access*), copiez la clé (`re_…`).
3. Collez-la dans `.env.local` (en local) et dans les variables d'environnement Vercel (en ligne) sous le nom `RESEND_API_KEY`.
4. (Recommandé plus tard) Dans **Domains**, ajoutez et vérifiez un nom de domaine, puis définissez `CONTACT_FROM_EMAIL`, par exemple `Carole Alimagnidokpo <contact@mon-domaine.com>`. Les messages pourront alors être envoyés vers n'importe quelle adresse.

Chaque message arrive avec `reply_to` = l'adresse du visiteur : il suffit de cliquer sur « Répondre ».

Protection anti-spam : champ « pot de miel » invisible + limite de 5 messages par IP et par 10 minutes.

## Déploiement (Vercel)

Le projet se déploie sur Vercel sans modification :

1. Sur <https://vercel.com/new>, importez le dépôt GitHub `porfolioCarole`.
2. Framework détecté : **Next.js** (aucun réglage à changer).
3. Dans **Environment Variables**, ajoutez `RESEND_API_KEY` (et éventuellement `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, `NEXT_PUBLIC_SITE_URL`).
4. Cliquez sur **Deploy**.

## Organisation du code

```
app/
  [locale]/layout.tsx     # polices, métadonnées par langue, hreflang, Open Graph
  [locale]/page.tsx       # assemblage des sections
  api/contact/route.ts    # envoi du formulaire via Resend (zod, pot de miel, limite de débit)
  icon.svg                # favicon (pousse verte)
components/
  intro/                  # écran d'accueil animé (SVG + Framer Motion)
  sections/               # une section par fichier
  ui/                     # révélations au scroll, traits dessinés, petites illustrations
i18n/                     # configuration next-intl
messages/fr.json, en.json # TOUT le texte du site
lib/                      # photos, coordonnées, schéma du formulaire
proxy.ts                  # détection / redirection de langue
public/images, public/cv  # photos et CV PDF
```

Pour modifier un texte, éditez uniquement `messages/fr.json` et `messages/en.json`.
=======
# Setondecarole
Un parcours à la croisée de la formation agronomique, de la production maraîchère, de l’agriculture biologique et de l’accompagnement des producteurs.
>>>>>>> b62112078f8cd270cf607d6ba22f604fa93d1dd8

## Ajouter des preuves visuelles
1. Préparez des photos WebP optimisées (max. 1600 px, qualité ~78) dans `public/images/proofs/` ; gardez les fichiers source hors du dossier livré si vous préférez.
2. Ajoutez chaque média (chemin, alt et légende français/anglais) dans `lib/proofs.ts` dans la collection concernée (`spgBio`, `hortiBenin`, `deltaMono`, ou un nouvel identifiant).
3. Pour un nouvel élément, ajoutez son `proofId` dans `messages/fr.json` et `messages/en.json`, puis activez le bouton sur sa carte via `EvidenceButton` et le nombre d’images défini dans `PROOFS`.
4. Vérifiez que chaque chemin `.webp` correspond au fichier déployé ; validez les textes/accessibilités et lancez `npm run lint` puis `npm run build`.

**État des preuves médias dans cette branche :** les visuels présents ont été copiés dans `public/images/proofs/` sous forme JPEG et WebP quand une version WebP a pu être optimisée. Les entrées `.webp` absentes de ce dossier doivent être exportées avant le déploiement ; `dev/proofs-images-manifest.json` liste les noms source/destination attendus. Le dialogue ne référence les images qu'à l'ouverture, et un chargement d'image intervient à la sélection ou via le `loading="lazy"` de la grille.
