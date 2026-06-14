# Guide de prise en main — The PORTERS

Ce guide explique comment **modifier les contenus**, **les chiffres** et **les taux du simulateur**,
et comment **réintégrer le simulateur dans WordPress**. Aucune compétence avancée requise.

---

## 1. Modifier un texte ou un chiffre du site

👉 **Presque tout le contenu factuel est centralisé dans un seul fichier :**
[`src/data/site.ts`](../src/data/site.ts)

On y trouve, clairement commenté :

| Donnée | Où | Exemple |
|---|---|---|
| Nom, baseline, année, capital, SIRET, FEPS | `company` | `satisfaction: 97` |
| Les 4 S | `fourS` | titres + descriptions |
| Les 3 promesses | `promises` | |
| Les étapes « comment ça marche » | `steps` | |
| Avantages inclus | `advantages` | |
| Chiffres clés (barre de confiance) | `trustStats` | |
| Agences (adresses) | `agencies` | `confirmed: true/false` |
| Témoignages | `testimonials` | |
| Offre parrainage | `referral` | `amount: "200 €"` |
| Menu de navigation | `nav` | |

**Exemple — changer le taux de satisfaction :**
```ts
export const company = {
  ...
  satisfaction: 97,   // ← remplacez par la nouvelle valeur
}
```
Enregistrez : le chiffre se met à jour partout (accueil, témoignages, etc.).

### Marqueurs `[À VALIDER]`
Tout ce qui n'a **pas** été confirmé sur le site actuel est marqué `A_VALIDER` /
`confirmed: false`. **À compléter avant la mise en ligne.** Exemples :
- Agences Marseille / Bordeaux / Lille (adresses manquantes).
- Téléphone, e-mail de contact.
- Mentions légales (directeur de publication, hébergeur).

### Textes plus longs (pages)
Les paragraphes propres à une page sont dans le fichier de la page concernée,
dans `src/pages/`. Exemple : la page « Qui sommes-nous » = `src/pages/qui-sommes-nous.astro`.
Modifiez le texte entre les balises, enregistrez.

---

## 2. Modifier les **taux du simulateur**

👉 Les taux sont des **paramètres**, regroupés et commentés en haut de
[`src/simulateur/calcul.ts`](../src/simulateur/calcul.ts), dans l'objet `CONFIG` :

```ts
export const CONFIG = {
  tauxFraisGestion: 0.05,       // 5 %   — frais de gestion du portage
  tauxChargesPatronales: 0.42,  // 42 %  — charges patronales (sur le brut)
  tauxChargesSalariales: 0.22,  // 22 %  — charges salariales (sur le brut)
  tauxCotisationsMicro: 0.246,  // 24,6 % — cotisations micro-entreprise
  abattementMicroIR: 0.34,      // 34 %  — abattement micro (info IR)
};
```

- Les valeurs sont en **décimal** : `0.05` = 5 %, `0.42` = 42 %.
- Modifiez, enregistrez, puis **reconstruisez le widget** (voir §4) si vous l'utilisez dans WordPress.
- ⚠️ Ces taux sont **indicatifs** et marqués `[À VALIDER]`. Le simulateur affiche
  un disclaimer rappelant que l'estimation n'est pas contractuelle.

Les visiteurs peuvent aussi ajuster ces taux eux-mêmes via le **« Mode avancé »** du simulateur,
sans rien casser (les valeurs par défaut viennent toujours de `CONFIG`).

### Vérifier que le calcul reste juste
Après modification, lancez les tests :
```bash
npm run test:calcul
```
Ils contrôlent les cas limites (0 jour, TJM mini/maxi, frais pro, cohérence de la cascade).

---

## 3. La logique de calcul (rappel)

À partir du **TJM**, des **jours travaillés** et des **frais pro** :

1. `CA = TJM × jours`
2. `frais de gestion = CA × tauxFraisGestion`
3. `assiette = CA − frais de gestion − frais pro`
4. `brut = assiette / (1 + tauxChargesPatronales)`
5. `charges patronales = assiette − brut`
6. `charges salariales = brut × tauxChargesSalariales`
7. `net avant impôt = brut − charges salariales` ← **le chiffre mis en avant**
8. `net en poche = net avant impôt + frais pro` (remboursés)
9. `taux de restitution = net avant impôt / CA`

Comparaison micro-entreprise : `net micro = CA × (1 − tauxCotisationsMicro)` (avant impôt).

Le simulateur présente honnêtement les deux : en cash, la micro peut sembler proche,
mais le portage **inclut** chômage, retraite, prévoyance, mutuelle, formation et frais déductibles.

---

## 4. Réintégrer le simulateur dans **WordPress**

Le simulateur est **autonome et portable** : ni Astro, ni framework requis.

### Étape 1 — Générer le fichier du widget
```bash
npx esbuild src/simulateur/porters-simulateur.ts \
  --bundle --format=esm --minify --target=es2020 \
  --outfile=porters-simulateur.js
```
Vous obtenez un seul fichier : `porters-simulateur.js` (~22 ko).

### Étape 2 — Téléverser le fichier
Déposez `porters-simulateur.js` sur le serveur (ex. via le **Médiathèque** WordPress,
ou dans le dossier du thème : `wp-content/themes/votre-theme/js/`).

### Étape 3 — Insérer le simulateur dans une page
Dans un bloc **HTML personnalisé** (éditeur Gutenberg → bloc « HTML »), collez :

```html
<div id="porters-simulateur" data-contact-url="/contact/"></div>
<script type="module" src="/wp-content/themes/votre-theme/js/porters-simulateur.js"></script>
```

C'est tout. Le simulateur s'affiche et fonctionne.

- `data-contact-url` : lien du bouton « Recevoir ma simulation détaillée sous 24 h ».
- Vous pouvez aussi utiliser directement la balise `<porters-simulateur contact-url="/contact/"></porters-simulateur>`.

### Couleurs
Le widget reprend automatiquement les couleurs de la charte The PORTERS (navy + or)
grâce à des **valeurs de repli intégrées**. Si votre thème définit des variables CSS
`--color-primary` / `--color-accent`, le widget s'y adapte tout seul.

### Démo
Une page d'exemple prête à l'emploi est fournie : `public/widget/demo.html`.

---

## 5. Mettre le site à jour et le publier

```bash
npm run build      # génère le site statique dans dist/
```
Déployez le contenu de `dist/`. Pensez à :
- vérifier le domaine dans `astro.config.mjs` (`site:`),
- compléter tous les `[À VALIDER]`,
- relancer `npm run test:calcul` si vous avez touché aux taux.
