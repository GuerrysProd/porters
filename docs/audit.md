# Audit & extraction de charte — The PORTERS

> Livrable d'audit (devis). Toutes les valeurs ci-dessous sont **extraites du site live** `porters.fr` le 2026-06-13.
> Les éléments non confirmés sur le site réel sont marqués **`[À VALIDER]`** et ne doivent pas être présentés comme certains.

---

## 1. Charte graphique réelle (extraite du code Elementor)

### 1.1 Couleurs (valeurs hex exactes — Elementor global kit `post-7867.css`)

| Rôle (site actuel) | Hex | Usage observé |
|---|---|---|
| Primary | `#243744` | Bleu nuit / ardoise — titres, en-têtes, encre du logo |
| Secondary | `#F1F5F8` | Gris bleuté très clair — fonds de sections |
| Accent | `#C49C4A` | **Or / laiton — couleur signature**, CTA, filets, icônes |
| Text | `#5F5F5F` | Gris — corps de texte |
| Blanc | `#FFFFFF` | Fonds |
| Noir | `#000000` | Ponctuel |

**Note accessibilité (vérifiée) :**
- `#243744` sur blanc ≈ **12,3:1** ✅ (AAA)
- `#5F5F5F` sur blanc ≈ **6,3:1** ✅ (AA texte normal)
- `#C49C4A` (or) sur **blanc** ≈ **2,6:1** ❌ — **l'or ne doit jamais servir au texte sur fond clair.** Réservé aux aplats, icônes, gros éléments, ou texte foncé sur fond or.
- `#C49C4A` sur `#243744` ≈ **4,8:1** ✅ — or accepté en texte sur fond nuit.

### 1.2 Typographies (extraites du kit)

- **Tout le site** est composé en **`Quattrocento Sans`** (Google Font), déclinée :
  - Titres (primary) : 600, 3rem, **UPPERCASE**, letter-spacing 1px, line-height 1.1
  - Sous-titres (secondary) : 600, 1.3rem
  - Labels/accents : 600, 1rem, UPPERCASE
  - Corps : 400, 1.1rem, line-height 1.75
- `Montserrat` est aussi chargée (legacy/menu).
- **Logo** : `https://www.porters.fr/wp-content/uploads/2020/11/logo.png` (2046×634, PNG transparent).
  - Wordmark **monochrome `#243744`** : « The » en **script manuscrit**, « PORTERS » en **capitales dessinées à la main** (effet artisanal).
  - Pas d'or dans le logo lui-même.
  - Versions à produire : encre `#243744` sur fond clair ; blanc/crème sur fond nuit.

> **Recommandation typo (à valider) :** Quattrocento Sans est fidèle mais générique et daté pour un rendu « primé ». Pour sublimer la marque sans la trahir, pairing proposé :
> - **Display (héros, H1/H2)** : **Fraunces** (serif variable, réglages « soft » + optical sizing) — évoque l'artisanat (« L'atelier du Portage Salarial ») et le sérieux financier, en écho au « The » manuscrit du logo.
> - **Corps + UI** : **Quattrocento Sans** conservée (fidélité de marque) — paragraphes, labels, boutons.
> - Repli si l'on préfère 100 % sans : remplacer le corps par un grotesque premium (Hanken Grotesk).

### 1.3 Ton éditorial (verbatim relevé)

- Promesse d'ouverture : **« Devenez libres et indépendants grâce au portage salarial ! »**
- Les **4 S** (confirmés en sous-titre d'accueil) : **« Simplicité, Souplesse, Service, Sécurité… »**
- Signature : **« L'atelier du Portage Salarial »**
- 3 promesses (accueil) :
  1. **Optimisez vos revenus**
  2. **Libérez-vous des contraintes administratives**
  3. **Conservez votre statut de salarié**
- Positionnement « 100 % en ligne, 100 % humain » : esprit confirmé (outils en ligne + accompagnement humain) mais **formule exacte non trouvée verbatim** → `[À VALIDER]`.

---

## 2. Faits réels confirmés (réutilisables sans risque)

| Fait | Statut |
|---|---|
| Société créée en **2016** | ✅ confirmé (qui-sommes-nous) |
| Adhérente **FEPS** (Fédération Européenne du Portage Salarial) | ✅ confirmé |
| Capital **50 000 €** | ✅ confirmé |
| **SIRET 82895473500027** | ✅ confirmé |
| **97 %** de collaborateurs satisfaits | ✅ confirmé (accueil) |
| Démarrage de mission en **24 h ouvrables** | ✅ confirmé (portage) |
| Avance sur salaire **incluse** | ✅ confirmé |
| Gestion des frais professionnels **+1,5 %** | ✅ confirmé |
| Parrainage **200 € en chèques cadeaux** (filleul ≥ **7 500 €** facturés) | ✅ confirmé |
| Avantages : Sécurité Sociale, Prévoyance, Assurance Chômage, Formation, Mutuelle, Retraite | ✅ confirmé |
| Services : formation/coaching RH, réseau collaboratif, tarifs partenaires | ✅ confirmé |

### Agences (adresses confirmées sur qui-sommes-nous)

| Agence | Adresse | Statut |
|---|---|---|
| Paris / Île-de-France | 26 rue de Berri, 75008 Paris | ✅ confirmé |
| Auvergne-Rhône-Alpes (Lyon) | 4 place Amédée Bonnet, 69002 Lyon | ✅ confirmé |
| Montpellier | 120 rue de Thor, 34000 Montpellier | ✅ confirmé |
| Marseille / Aix, Bordeaux, Lille | — | `[À VALIDER]` (cités dans le brief, **non confirmés** sur le site ; le site n'expose que 3 agences) |

> ⚠️ Le brief évoque « 6 agences » ; le site n'en documente que **3** avec adresse. **Ne pas afficher « 6 agences » comme certain** tant que non validé.

### Témoignages (confirmés sur l'accueil)

- **Chloé** — Toulouse — DSI en portage salarial ✅
- **Andy P.** — Chef de Projet Digital en portage salarial ✅
- **Delphine** — Paris — Product-Owner en portage salarial ✅
- **Pascal / DSI**, **Vincent / développeur** → `[À VALIDER]` (cités au brief, non vus)

### Le simulateur actuel (page `/simulation-revenus/`)

- N'est **pas un vrai simulateur de calcul** : c'est un **formulaire de capture** (Nom, Prénom, Poste, E-mail, Téléphone, Mutuelle O/N, Type de revenu [TJM / brut / net], jours travaillés, frais pro/mois).
- Promesse : **« Obtenez une simulation de votre salaire sous 24 heures ! »**
- **Aucun calcul en temps réel, aucun taux affiché, aucun résultat instantané, aucun disclaimer.**
- → **Plus gros gisement de valeur de la refonte** (cf. pièce maîtresse §6 du brief).

---

## 3. Audit UX — points de friction (site actuel)

| # | Constat | Impact |
|---|---|---|
| F1 | Le « simulateur » est un simple formulaire ; aucune valeur immédiate, friction email avant tout résultat | 🔴 conversion |
| F2 | Héros en carrousel à rallonge, message dilué | 🔴 clarté |
| F3 | Build WordPress/Elementor lourd (js_composer + Elementor Pro + multiples CSS) → perf et CLS dégradés | 🔴 perf/SEO |
| F4 | Or `#C49C4A` parfois utilisé en texte fin sur clair → contraste insuffisant | 🟠 accessibilité |
| F5 | Hiérarchie typographique plate (une seule famille, tout en UPPERCASE) | 🟠 lisibilité/élégance |
| F6 | Preuve sociale dispersée, peu mise en scène | 🟠 confiance |
| F7 | Parcours « consultant » vs « entreprise » non distingués | 🟠 pertinence |

## 4. Opportunités / recommandations priorisées

**P1 (impact maximal)**
- Construire le **vrai simulateur temps réel** (pièce maîtresse) : calcul instantané, décomposition transparente, comparaison portage vs micro honnête, CTA « simulation détaillée sous 24 h ».
- Héros unique et net (3 promesses), double CTA (Simuler / RDV).
- Migrer vers **Astro statique** (perf Lighthouse ≥ 95, SEO, données structurées).

**P2**
- Design system dérivé de la charte (tokens) + hiérarchie typo retravaillée (display Fraunces + corps Quattrocento Sans).
- Barre de confiance à compteurs animés ; preuve sociale scénarisée.
- Parcours dédiés consultant / entreprise.

**P3**
- Hub agences (carte + ancres) avec `LocalBusiness` par agence.
- Ressources (blog, livres blancs, FAQ + `FAQPage`).
- Bannière cookies respectueuse (refus = accepter en 1 clic).

---

## 5. Synthèse charte → design tokens (proposition, à valider)

```
--color-primary       #243744   /* encre marque (logo + Elementor primary) */
--color-primary-dark  #1A2A34   /* dérivé : surfaces nuit, profondeur */
--color-accent        #C49C4A   /* or signature — CTA, filets, focus */
--color-accent-dark   #A8843A   /* hover or */
--color-secondary     #F1F5F8   /* surface claire */
--color-text          #3A4A55   /* corps (assombri vs #5F5F5F pour AAA) */
--color-muted         #5F5F5F   /* texte secondaire (AA) */
neutres 50→900        échelle froide dérivée du navy
```
- Échelle typo modulaire ratio ~1.25, corps ≥ 16px mobile.
- Espacement 4/8px, beaucoup de blanc.
- Rayons doux, ombres légères, focus visible `--color-accent` (sur fond foncé) / `--color-primary`.
- Thème clair par défaut + thème nuit cohérent.

> **Garde-fou or :** ne jamais composer du **texte fin or sur blanc**. L'or = aplats, icônes, gros chiffres, ou texte sur fond nuit.
