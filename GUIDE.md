# Guide LEVL Studio — site portfolio

Bienvenue ! Ce guide t'explique **tout, simplement**, sans avoir besoin de coder.
Deux choses seulement à savoir faire :

1. **Ajouter / changer tes visuels** (images & reels)
2. **Mettre le site en ligne** (Vercel)

---

## 1. Ajouter tes visuels (le plus important)

Tes visuels sont rangés par **thème** (topic). Tout se passe dans le dossier :

```
public/portfolio/
```

Dedans, il y a un dossier par thème :

| Thème affiché sur le site | Dossier où déposer les fichiers |
|---------------------------|---------------------------------|
| Jewels                    | `public/portfolio/jewels`       |
| Skincare                  | `public/portfolio/skincare`     |
| Bag                       | `public/portfolio/bag`          |
| Formule 1                 | `public/portfolio/formule-1`    |
| Running                   | `public/portfolio/running`      |
| Surfing                   | `public/portfolio/surfing`      |
| Can                       | `public/portfolio/can`          |
| Clothes                   | `public/portfolio/clothes`      |

### Comment faire

1. Ouvre le dossier du thème (ex : `public/portfolio/jewels`).
2. **Glisse-dépose** tes fichiers dedans. C'est tout.
3. Ils apparaîtront **automatiquement** dans la galerie du site.

### Formats acceptés

- **Images** : `.jpg` `.jpeg` `.png` `.webp` `.avif`
- **Vidéos / reels** : `.mp4` `.webm` `.mov` (1 ou 2 max par thème)

### Astuce — contrôler l'ordre d'affichage

Les fichiers s'affichent **par ordre alphabétique du nom**.
Pour choisir l'ordre, nomme-les avec un numéro devant :

```
01-bague-or.jpg
02-collier.jpg
03-reel-jewels.mp4
```

> Le fichier `_LISEZ-MOI.txt` présent dans chaque dossier n'apparaît PAS sur le site.
> Tu peux le laisser, il ne gêne rien.

### Conseils visuels

- Pour de belles images nettes : vise au moins **1200 px de large**.
- Les reels verticaux (format 9/16) s'affichent parfaitement.
- Évite les fichiers énormes (> 10 Mo) : compresse-les un peu (ex : [squoosh.app](https://squoosh.app)) pour un site rapide.

---

## 2. Modifier les textes (optionnel)

Tu peux changer les textes sans tout casser. Voici où :

| Ce que tu veux changer            | Fichier à ouvrir            |
|-----------------------------------|-----------------------------|
| Ton email de contact              | `components/Contact.js`     |
| Tes réseaux (Instagram, TikTok…)  | `components/Contact.js`     |
| La liste des clients              | `components/Clients.js`     |
| Le texte « Studio » / méthode     | `components/About.js`       |
| Le titre d'accroche du Hero       | `components/Hero.js`        |

Dans ces fichiers, cherche le texte entre **guillemets** `"..."` et remplace-le.
**Ne touche pas** aux symboles autour (`{ } < > / ;`).

> En cas de doute : modifie une seule chose, enregistre, vérifie. Si ça casse, annule (Ctrl/Cmd + Z).

---

## 3. Voir le site sur ton ordinateur (avant la mise en ligne)

Ouvre le Terminal **dans le dossier du projet** et tape :

```bash
npm run dev
```

Puis ouvre **http://localhost:3000** dans ton navigateur.
Pour arrêter : reviens au Terminal et fais `Ctrl + C`.

> Première fois seulement, si demandé : `npm install` avant `npm run dev`.

---

## 4. Mettre le site en ligne avec Vercel (gratuit)

Vercel héberge ton site gratuitement et lui donne une adresse web.

### Étape A — Mettre le projet sur GitHub

1. Crée un compte gratuit sur **https://github.com**.
2. Crée un nouveau « repository » (bouton **New**), nomme-le `levl-studio`, laisse-le **Public** ou **Private**, clique **Create**.
3. Suis les instructions de GitHub pour y envoyer ton dossier, OU installe **GitHub Desktop** (https://desktop.github.com) qui le fait par glisser-déposer, sans commande.

### Étape B — Connecter Vercel

1. Va sur **https://vercel.com** et clique **Sign Up** → connecte-toi **avec GitHub**.
2. Clique **Add New… → Project**.
3. Choisis ton repository `levl-studio` → **Import**.
4. Vercel détecte Next.js tout seul. Ne change rien. Clique **Deploy**.
5. Attends ~1 minute. 🎉 Ton site est en ligne avec une adresse `levl-studio.vercel.app`.

### Étape C — Mettre à jour le site plus tard

À chaque fois que tu ajoutes des visuels ou changes un texte :

1. Envoie les changements sur GitHub (via GitHub Desktop : **Commit** puis **Push**).
2. Vercel **redéploie tout seul** en ~1 minute. Rien d'autre à faire.

### (Plus tard) Mettre ton propre nom de domaine

Dans Vercel : ton projet → **Settings → Domains → Add**.
Tu pourras y brancher `levlstudio.com` si tu l'achètes (chez OVH, Namecheap, etc.).

---

## 5. Si quelque chose ne marche pas

| Problème                                   | Solution                                                        |
|--------------------------------------------|-----------------------------------------------------------------|
| Un visuel n'apparaît pas                   | Vérifie l'extension (`.jpg`, `.mp4`…) et qu'il est dans le bon dossier `public/portfolio/<thème>`. |
| L'ordre des visuels est bizarre            | Renomme-les avec `01-`, `02-`, `03-` devant.                    |
| La page est blanche après une modif texte  | Tu as supprimé un symbole `{ } " < >`. Fais Ctrl/Cmd + Z.       |
| Le site ne se lance pas en local           | Lance `npm install`, puis `npm run dev`.                        |
| Vercel affiche une erreur de build         | Vérifie qu'aucun fichier texte n'a été cassé, puis re-push.     |

---

## Récap ultra-court

- **Ajouter un visuel** → glisse le fichier dans `public/portfolio/<thème>/` → il s'affiche tout seul.
- **Mettre à jour le site en ligne** → Push sur GitHub → Vercel redéploie automatiquement.

Voilà, tu gères ton portfolio sans écrire une ligne de code. 🚀

*We craft what doesn't exist yet.*
