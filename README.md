# Site vitrine AG Prévention

Page vitrine publique d'**AG Prévention** (coordination SPS, prévention HSE, audit sécurité).

- Site **100 % statique** (HTML/CSS + images), sans dépendance serveur.
- Hébergé sur **GitHub Pages** et servi sur le domaine **https://www.ag-prevention.com**.
- Déploiement **automatique** à chaque push sur `main` (GitHub Pages, source « Deploy from a branch » → `main` / racine).

## Structure

```
index.html          Page unique
img/                Logos, favicon, visuel d'accueil, image de partage (og)
CNAME               Domaine personnalisé (www.ag-prevention.com)
.nojekyll           Désactive le traitement Jekyll (site statique pur)
```

## Modifier le site

Éditer `index.html` (ou les images de `img/`), commiter et pousser sur `main` :
GitHub Pages republie automatiquement. Compter 1 à 2 minutes après le push.

> Activation initiale (une seule fois) : dépôt → **Settings → Pages →
> Build and deployment → Source : « Deploy from a branch » → Branch : `main` /
> `(root)` → Save**. Puis renseigner le domaine `www.ag-prevention.com`.

## DNS (chez OVH)

Pour le domaine `ag-prevention.com` :

- `www`  → enregistrement **CNAME** vers `bertolis-dev.github.io.`
- `@` (apex) → 4 enregistrements **A** vers les IP GitHub Pages :
  `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
  (et, en option, les **AAAA** IPv6 correspondantes).

GitHub redirige alors automatiquement l'apex vers `www` et délivre le HTTPS.

## Modifier le site

Les pages `.html` sont **générées** : ne pas les modifier à la main.

1. Modifier `src/build.js` (contenu des pages) ou `src/site.css` (styles).
2. Régénérer depuis la racine du dépôt : `node src/build.js .`
3. Vérifier, puis passer par une branche et une Pull Request.

La page « Nos réalisations » apparaît automatiquement (menu, pied de page, plan du site)
dès que la liste `REALISATIONS` de `src/build.js` contient au moins une opération réelle.

## Décorations saisonnières

Elles s'affichent seules, selon la date du visiteur :
- **Pâques** : du dimanche des Rameaux au lundi de Pâques (date calculée chaque année) ;
- **14 Juillet** : du 10 au 15 juillet ;
- **Halloween** : du 20 octobre au 1er novembre ;
- **Fêtes de fin d'année** : du 1er décembre au 7 janvier.

Pour les voir à tout moment : ajouter `?theme=paques`, `?theme=juillet`, `?theme=halloween` ou
`?theme=noel` à l'adresse d'une page. Leurs styles sont dans `src/site.css` (blocs `PAQUES`,
`JUILLET`, `HALLO`, `FETES` et `FLOCONS`) et sont générés dans `css/`, chargés uniquement
pendant la période.
