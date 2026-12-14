# Guide Git & GitHub — Maîtrise et Stratégies de Mise à Jour du Dépôt

Ce guide combine :
1. Un **diagnostic précis** de l'état actuel de ce dépôt (`d:\j\repos`).
2. **Tout ce qu'il faut savoir pour maîtriser Git et GitHub** au quotidien et en environnement professionnel.
3. Une **évaluation professionnelle des options de mise à jour** de la branche `master` de votre fork (`https://github.com/mo2passfb/porfolioCarole`).

---

## 1. Diagnostic de votre dépôt actuel

Lors de l'inspection locale de `d:\j\repos`, voici les éléments exacts constatés :

- **Remote configuré (`.git/config`)** :
  ```ini
  [remote "porfolio"]
      url = https://github.com/mo2passfb/porfolioCarole/tree/master
      fetch = +refs/heads/*:refs/remotes/porfolio/*
  ```
  - **Problème 1 (bloquant)** : L'URL pointe vers `/tree/master`, qui est une **URL de page web GitHub**, pas l'URL d'un dépôt Git. Git exige `https://github.com/mo2passfb/porfolioCarole.git` (ou une URL SSH).
  - **Problème 2** : Le remote est nommé `porfolio` (sans `t`, au lieu du standard `origin`), et aucun remote `upstream` (pointant vers le dépôt de l'auteur original) n'est configuré.
- **Branches & historique local** :
  - Un seul commit local existe : `aca2a92` (`chore(config): add initial setup files and dependencies`, 70 fichiers).
  - Les deux branches locales `portfolio` (active) et `main` pointent sur ce même commit `aca2a92`.
  - Aucune branche `master` locale n'existe et aucune branche de suivi (*upstream tracking*) n'est configurée.
  - Comme ce dépôt local a été initialisé indépendamment (et non cloné depuis le fork), son historique est **dissocié** (*unrelated histories*) de celui déjà présent sur `master` sur GitHub.
- **Zone de staging & fichiers** :
  - `lib/output.log` (2 358 lignes de logs internes VS Code Git) est actuellement indexé (`git add`), prêt à être commité par erreur.
  - `public/images/carole-portrait-champ.jpeg` pèse ~10,4 Mo (accepté par GitHub qui bloque à 100 Mo et avertit à 50 Mo, mais lourd pour un site web).

---

## 2. Tout savoir pour mieux maîtriser Git et GitHub

### 2.1 Le modèle mental de Git (les 4 zones)

Git fonctionne avec **4 zones distinctes** :

```text
[ Working Directory ] ──(git add)──▶ [ Staging Area / Index ] ──(git commit)──▶ [ Dépôt Local (.git) ] ──(git push)──▶ [ Remote (GitHub) ]
   Vos fichiers                        Ce qui partira dans                        Historique complet                     Copie partagée
   modifiés sur disque                 le prochain commit                         sur votre machine                      en ligne
```

- **Working Directory** : vos fichiers courants dans `d:\j\repos`.
- **Staging Area (Index)** : la "salle d'attente" du prochain commit. Permet de sélectionner *précisément* quels fichiers ou morceaux de code vont ensemble dans un commit.
- **Dépôt Local (`.git`)** : contient tout l'historique des commits, les branches et la configuration. Vous pouvez travailler hors-ligne sans problème.
- **Remote (GitHub)** : la copie distante hébergée sur GitHub (`origin`, `upstream`, etc.).

### 2.2 Branches, `HEAD`, `fetch`, `pull` et `push`

- **Une branche** n'est qu'un simple pointeur mobile vers un commit (ex: `master`, `main`, `portfolio`).
- **`HEAD`** indique où vous êtes actuellement (en général sur une branche, ex: `HEAD -> portfolio`).
- **`git fetch <remote>`** : télécharge les nouveautés depuis GitHub **sans modifier vos fichiers ni vos branches locales**. Toujours sûr à exécuter.
- **`git pull`** : fait `git fetch` + intégration dans votre branche actuelle :
  - `git pull` (par défaut merge) : crée un commit de fusion si les historiques ont divergé.
  - `git pull --rebase` : rejoue vos commits locaux *au-dessus* des nouveaux commits distants (historique linéaire et propre).
- **`git push`** : envoie vos commits locaux vers le remote.
  - `git push -u origin <branche>` : pousse la branche et configure le suivi (*upstream*), ce qui permet ensuite d'écrire simplement `git push` et `git pull`.

### 2.3 Comprendre les Remotes dans le cadre d'un Fork

Lorsque vous **forkez** le dépôt d'une autre personne sur GitHub, la convention professionnelle consiste à avoir **deux remotes** :

| Nom du remote | À quoi il pointe | Rôle |
|---|---|---|
| `origin` | **Votre fork** (`https://github.com/mo2passfb/porfolioCarole.git`) | Vous y lisez et vous y poussez (`push`) vos modifications. |
| `upstream` | **Le dépôt original** de l'autre personne | Lecture seule (`fetch` / `pull`) pour récupérer ses mises à jour futures. |

> **Règle d'or** : L'URL d'un remote Git est toujours l'URL du dépôt (`.git` en HTTPS, ou `git@github.com:...` en SSH), **jamais** une URL de navigateur contenant `/tree/<branche>` ou `/blob/...`.

Commandes de gestion des remotes :
```powershell
git remote -v                                  # Lister les remotes et leurs URLs
git remote rename porfolio origin              # Renommer un remote
git remote set-url origin https://...git       # Corriger l'URL d'un remote
git remote add upstream https://...original.git # Ajouter le dépôt d'origine
```

### 2.4 Les commandes essentielles du quotidien

#### Inspecter avant d'agir
```powershell
git status                              # État des fichiers (modifiés, indexés, non suivis)
git diff                                # Différences non encore indexées (Working Dir vs Index)
git diff --cached                       # Différences prêtes à être commitées (Index vs HEAD)
git branch -vv                          # Liste des branches locales + branche distante suivie
git log --oneline --graph --all --decorate # Visualiser l'arbre des commits et branches
```

#### Préparer et valider des commits propres
```powershell
git add <fichier>                       # Indexer un fichier précis
git add -p                              # Indexer morceau par morceau (très pro pour trier ses changements)
git restore --staged <fichier>          # Retirer un fichier de l'index SANS perdre les modifications disque
git commit -m "feat(hero): update bio"  # Créer un commit avec un message structuré
```

#### Mettre de côté et annuler proprement
```powershell
git stash push -m "wip header"          # Mettre de côté les changements non commités
git stash list                          # Voir la pile des stashs
git stash pop                           # Réappliquer le dernier stash et le supprimer de la pile

git restore <fichier>                   # Annuler les modifications locales non indexées d'un fichier
git revert <hash>                       # Créer un NOUVEAU commit qui annule un commit passé (sûr si déjà poussé)
git reset --soft HEAD~1                 # Annuler le dernier commit en gardant les changements indexés (local uniquement)
git reflog                              # Historique de tous les mouvements de HEAD (filet de sécurité ultime)
```

### 2.5 Bonnes pratiques professionnelles Git & GitHub

1. **Conventional Commits** : structurez vos messages pour rendre l'historique lisible :
   - `feat:` nouvelle fonctionnalité (ex: `feat(projects): add Ferme Noudedji section`)
   - `fix:` correction de bug (ex: `fix(contact): validate email field`)
   - `chore:` maintenance, dépendances, config
   - `docs:` documentation (`README.md`, `dev/git.md`)
   - `style:` mise en forme, CSS sans changement de logique
   - `refactor:` réorganisation du code sans changement fonctionnel
2. **Commits atomiques** : un commit = un objectif logique. Évitez un énorme commit "fourre-tout" de 70 fichiers quand vous modifiez un projet existant.
3. **Hygiène du `.gitignore`** :
   - Ne commitez **jamais** : `.env` (secrets/clés API), `node_modules/`, `.next/`, fichiers de build, ni les logs (`*.log` comme `lib/output.log`).
   - Commitez `.env.example` (avec des valeurs factices) pour documenter les variables nécessaires.
4. **Workflow par branches + Pull Requests (PR) sur GitHub** :
   - Ne travaillez pas directement sur `master`/`main`.
   - Créez une branche par tâche : `git switch -c feat/custom-sections`.
   - Poussez cette branche : `git push -u origin feat/custom-sections`.
   - Ouvrez une **Pull Request** sur GitHub vers `master` : cela permet de relire le diff ligne par ligne, de laisser les vérifications automatiques tourner (Vercel preview, GitHub Actions lint/build), puis de merger proprement.
5. **Protéger `master` sur GitHub** : dans *Settings → Branches → Branch protection rules*, vous pouvez empêcher les `force push` accidentels sur `master`.
6. **Authentification recommandée** :
   - **HTTPS** avec *Git Credential Manager* (inclus dans Git for Windows) — simple et fiable.
   - Ou **SSH** (clé `ed25519` ajoutée dans GitHub *Settings → SSH and GPG keys*) — évite toute redemande de mot de passe/token.
7. **Ne jamais utiliser `git push --force` à l'aveugle** : si une réécriture locale est vraiment nécessaire sur une branche personnelle, utilisez `git push --force-with-lease`, qui refuse d'écraser le travail si quelqu'un d'autre a poussé entre-temps.

---

## 3. Évaluation des possibilités de mise à jour ("pro") du dépôt

Votre contexte exact :
- Vous avez forké le dépôt d'une autre personne (`https://github.com/mo2passfb/porfolioCarole`, branche cible `master`).
- En local, vous disposez d'un seul commit racine (`aca2a92`) contenant le projet modifié, sans lien d'historique avec le `master` du fork.

Voici les **3 grandes options** possibles, évaluées selon des critères professionnels :

---

### Option 1 : Réaligner proprement sur la base réelle du fork + branche de travail + PR *(Recommandée — Standard Pro)*

**Principe** :
Au lieu de forcer votre historique local indépendant sur `master`, vous récupérez d'abord la vraie branche `master` du fork, puis vous appliquez vos modifications par-dessus dans une branche dédiée (poussée via Pull Request ou mergée proprement).

**Déroulement conceptuel** :
1. Nettoyer l'index local (`git restore --staged lib/output.log`) et décider quoi faire de `lib/output.log` (le supprimer ou l'ignorer).
2. Corriger le remote : renommer `porfolio` en `origin` avec l'URL `.git` valide, et éventuellement ajouter `upstream` (le dépôt d'origine).
3. Récupérer l'état réel du fork (`git fetch origin`).
4. Créer `master` local aligné sur `origin/master`.
5. Créer une branche `feat/portfolio-customization` depuis `master`, y apporter vos fichiers modifiés (par `git checkout aca2a92 -- .` ou copie ciblée), découper si besoin en commits propres, puis ouvrir une Pull Request vers `master` sur GitHub.

- **Avantages** :
  - Préserve **100 % de l'historique original** du fork et la paternité du code initial.
  - Le diff sur GitHub montre **exactement** ce que vous avez ajouté/modifié par rapport au dépôt de départ (très apprécié en revue de code et par les recruteurs).
  - Permet de continuer à **synchroniser les futures mises à jour** du créateur original (`upstream`) sans conflit d'historique.
  - Aucun `force push`, zéro perte d'historique.
- **Inconvénients** :
  - Demande 5 à 10 minutes de manipulation attentive pour aligner les fichiers entre `origin/master` et votre état local.
- **Verdict** : **Meilleur choix professionnel** si vous souhaitez un dépôt propre, maintenable et fidèle au modèle du fork.

---

### Option 2 : Fusionner les deux historiques (`--allow-unrelated-histories`)

**Principe** :
Vous corrigez le remote, récupérez `origin/master`, puis vous forcez Git à relier votre commit local `aca2a92` et le `master` distant via un commit de fusion :
`git merge origin/master --allow-unrelated-histories` (ou en partant de `origin/master` et en fusionnant `portfolio`).

- **Avantages** :
  - Ne détruit pas l'historique du fork sur GitHub.
  - Plus rapide que l'Option 1 si vos fichiers divergent beaucoup du dépôt d'origine.
  - Pas besoin de `force push`.
- **Inconvénients** :
  - Produit un **historique à deux racines** : tout votre travail apparaît comme un bloc parallèle fusionné tardivement, avec potentiellement beaucoup de conflits lors du `merge` initial (tous les fichiers communs modifiés des deux côtés seront en conflit).
  - `git log` et `git blame` deviennent moins naturels à lire.
- **Verdict** : **Acceptable** en dépannage si vous voulez conserver l'historique d'origine sans reconstruire les commits, mais moins propre que l'Option 1.

---

### Option 3 : Écraser la branche `master` du fork (`git push --force-with-lease`)

**Principe** :
Après correction du remote, vous remplacez purement et simplement l'historique de `master` sur votre fork par votre commit local `aca2a92` :
`git push --force-with-lease origin portfolio:master`

- **Avantages** :
  - Immédiat (une seule commande après correction du remote).
  - Aucun conflit à résoudre.
- **Inconvénients majeurs** :
  - **Destructif** : efface tout l'historique d'origine sur la branche `master` de votre fork.
  - **Casse l'intérêt du fork** : vous ne pourrez plus synchroniser facilement les mises à jour de l'auteur original (`upstream`), car il n'y aura plus aucun commit ancêtre commun.
  - **Mauvaise pratique** sur une branche principale (`master`/`main`), surtout si le dépôt est déjà cloné ailleurs ou déployé.
- **Verdict** : **Déconseillé**, sauf si vous utilisez le fork comme un simple point de départ figé et que vous ne comptez **jamais** récupérer de mises à jour du dépôt d'origine (auquel cas créer un dépôt indépendant à partir d'un template est plus adapté qu'un fork).

---

### Tableau comparatif récapitulatif

| Critère | Option 1 (Base `origin/master` + branche/PR) | Option 2 (Merge `--allow-unrelated-histories`) | Option 3 (Force push sur `master`) |
|---|---|---|---|
| **Propreté de l'historique** | Excellente | Moyenne (2 racines) | Mauvaise (historique écrasé) |
| **Lisibilité des modifications (diff)** | Exacte (on voit vos vrais changements) | Bruitée au commit de merge | Opaque (tout semble nouveau) |
| **Sync future avec `upstream`** | Facile | Possible mais moins nette | Très difficile / cassée |
| **Risque de perte de données** | Nul | Très faible | Élevé sur `origin/master` |
| **Effort initial** | Moyen (~10 min) | Moyen (résolution conflits) | Faible (~1 min) |

---

## 4. Plan d'action concret (Option 1 recommandée)

Voici les commandes exactes à exécuter étape par étape depuis `d:\j\repos` (PowerShell) pour appliquer l'**Option 1** proprement :

### Étape 1 — Nettoyer les fichiers indésirables en attente
```powershell
# Retirer lib/output.log de la zone de staging
git restore --staged lib/output.log
# (Optionnel) Supprimer ce fichier de log VS Code s'il ne sert pas au projet :
# Remove-Item lib/output.log
```
> Pensez aussi à vérifier si `*.log` doit être ajouté dans `.gitignore` pour éviter que ce type de log ne réapparaisse.

### Étape 2 — Corriger le remote `origin` (et ajouter `upstream`)
```powershell
git remote rename porfolio origin
git remote set-url origin https://github.com/mo2passfb/porfolioCarole.git
git remote -v

# Optionnel mais recommandé pour un fork : ajouter le dépôt de la personne d'origine
# git remote add upstream https://github.com/<auteur-original>/<nom-repo>.git
```

### Étape 3 — Récupérer la vraie branche `master` du fork
```powershell
git fetch origin
```

### Étape 4 — Créer une branche `master` propre alignée sur `origin/master`
```powershell
# Créer la branche locale master à partir de origin/master
git switch -c master origin/master
```

### Étape 5 — Réappliquer vos modifications dans une branche dédiée
```powershell
# Créer une branche de fonctionnalité à partir du vrai master
git switch -c feat/custom-portfolio

# Récupérer l'état de vos fichiers tel qu'il était dans votre commit local aca2a92
# (tout en conservant l'historique de master en dessous !)
git checkout aca2a92 -- .

# Vérifier exactement ce qui diffère du master original
git status
git diff --stat
```

> **Astuce pro** : À ce stade, `git diff` vous montre exactement vos modifications par rapport au dépôt d'origine. Vous pouvez tout commiter en un ou plusieurs commits thématiques (`feat:`, `chore:`, `docs:`).

### Étape 6 — Pousser la branche et mettre à jour `master` via Pull Request
```powershell
git commit -m "feat(portfolio): apply custom portfolio modifications"
git push -u origin feat/custom-portfolio
```
Ensuite sur GitHub (`https://github.com/mo2passfb/porfolioCarole`) :
1. Ouvrez une **Pull Request** de `feat/custom-portfolio` vers `master`.
2. Relisez vos changements dans l'onglet *Files changed*.
3. Cliquez sur **Merge pull request**.
4. En local, revenez sur `master` et synchronisez :
   ```powershell
   git switch master
   git pull origin master
   ```
*(Si vous préférez ne pas passer par une PR GitHub, vous pouvez aussi fusionner localement `git switch master`, `git merge feat/custom-portfolio`, puis `git push origin master`.)*

### Étape 7 — (Plus tard) Récupérer les nouveautés du dépôt original (`upstream`)
```powershell
git fetch upstream
git switch master
git merge upstream/master   # ou git rebase upstream/master
git push origin master
```
