# The PORTERS — Site (refonte)

Refonte du site de **The PORTERS** (portage salarial) — *L'atelier du Portage Salarial*.
Site statique **Astro + Tailwind CSS v4 + TypeScript**, avec un **simulateur de revenus** autonome et portable (intégrable dans WordPress).

Charte, audit et décisions : voir [`docs/audit.md`](docs/audit.md).
Modifier textes / chiffres / taux : voir [`docs/guide-prise-en-main.md`](docs/guide-prise-en-main.md).

---

## Stack

- **[Astro](https://astro.build)** — HTML statique ultra-rapide, hydratation ciblée.
- **Tailwind CSS v4** — design tokens en CSS (`@theme`), voir `src/styles/tokens.css`.
- **TypeScript** strict.
- **Polices auto-hébergées** (Fraunces + Quattrocento Sans) via Fontsource — **aucun CDN Google** (conformité RGPD/CNIL).
- **Simulateur** : Web Component vanilla, **zéro dépendance** (`src/simulateur/`).

## Démarrer

```bash
npm install
npm run dev          # serveur de dev (http://localhost:4321)
```

## Scripts

| Commande | Effet |
|---|---|
| `npm run dev` | Serveur de développement |
| `npm run build` | Build statique dans `dist/` |
| `npm run preview` | Prévisualise le build |
| `npm run test:calcul` | Tests du moteur de calcul du simulateur (valeurs limites incluses) |

## Build du widget simulateur (pour WordPress)

Le simulateur est aussi livré en **bundle autonome** :

```bash
npx esbuild src/simulateur/porters-simulateur.ts \
  --bundle --format=esm --minify --target=es2020 \
  --outfile=public/widget/porters-simulateur.js
```

Intégration (voir démo : `public/widget/demo.html`) :

```html
<div id="porters-simulateur" data-contact-url="/contact/"></div>
<script type="module" src="porters-simulateur.js"></script>
```

## Structure

```
src/
  components/        Header, Footer, Button, Icon, Logo, CookieBanner, PageHero…
    home/            Sections de la page d'accueil
  data/site.ts       SOURCE UNIQUE des contenus/chiffres (édition centralisée)
  layouts/Layout.astro   Layout global (SEO, JSON-LD, reveal, count-up)
  pages/             Une page = un fichier .astro
  simulateur/        calcul.ts (pur, testé) + porters-simulateur.ts (Web Component)
  styles/            tokens.css (design system) + global.css
docs/                audit.md, guide-prise-en-main.md
public/
  brand/             logo
  widget/            bundle simulateur + demo.html
```

## Déploiement

Le build produit un site **100 % statique** dans `dist/` — hébergeable n'importe où
(Netlify, Vercel, Cloudflare Pages, OVH, serveur Apache/Nginx…).

```bash
npm run build
# déployer le contenu de dist/
```

Avant mise en ligne, adapter le domaine dans `astro.config.mjs` (`site:`) si différent
de `https://porters.fr`, et compléter les éléments marqués **`[À VALIDER]`** (cf. audit).

## Accessibilité & performance

- Mobile-first, responsive (360 / 768 / 1024 / 1440).
- Contrastes WCAG AA respectés (⚠️ l'or `#C49C4A` n'est jamais utilisé en texte sur fond clair).
- Focus visible, lien d'évitement, navigation clavier, `aria-live` sur les résultats du simulateur.
- `prefers-reduced-motion` respecté partout.
- Métadonnées par page, Open Graph, données structurées (Organization, LocalBusiness, FAQPage, BreadcrumbList), sitemap + robots.txt.
- Bannière cookies : refuser est aussi simple qu'accepter ; aucun traceur sans consentement.
