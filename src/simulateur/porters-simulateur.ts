/* =============================================================
   THE PORTERS — Simulateur de revenus (composant autonome)
   -------------------------------------------------------------
   Web Component vanilla, SANS dépendance à aucun framework.
   Portable : intégrable tel quel dans le thème WordPress via
   <script type="module" src="porters-simulateur.js"></script>
   puis <porters-simulateur></porters-simulateur>.

   Thémé via les design tokens du site (var(--color-…)) AVEC valeurs
   de repli, donc fonctionne même hors du site Astro.

   Accessibilité : labels, aria, navigation clavier native (inputs),
   focus visible, annonces aria-live des résultats.
   Aucune donnée n'est envoyée ni placée dans l'URL.
   ============================================================= */

import { calculer, CONFIG, euro, pct, type SimConfig } from "./calcul";

interface State {
  tjm: number;
  jours: number;
  fraisPro: number;
  tauxPrelevement: number; // 0–1
  advanced: boolean;
  config: SimConfig;
}

const PROTECTIONS = [
  "Assurance chômage",
  "Retraite (trimestres cotisés)",
  "Prévoyance & mutuelle",
  "Formation & coaching RH",
  "Frais pro déductibles",
  "Avance sur salaire incluse",
];

class PortersSimulateur extends HTMLElement {
  private state: State = {
    tjm: 500,
    jours: 18,
    fraisPro: 0,
    tauxPrelevement: 0,
    advanced: false,
    config: { ...CONFIG },
  };
  private root!: ShadowRoot;
  private heroEl!: HTMLElement;
  private prefersReduced =
    typeof matchMedia !== "undefined" &&
    matchMedia("(prefers-reduced-motion: reduce)").matches;
  private rafId = 0;

  connectedCallback() {
    this.root = this.attachShadow({ mode: "open" });
    this.root.innerHTML = `<style>${PortersSimulateur.styles}</style>${this.template()}`;
    this.bind();
    this.update(true);
  }

  private get contactUrl() {
    return this.getAttribute("contact-url") || "/contact/";
  }

  // -------------------------------------------------------------
  // Markup
  // -------------------------------------------------------------
  private template(): string {
    const s = this.state;
    return /* html */ `
    <section class="sim" aria-label="Simulateur de revenus en portage salarial">
      <div class="sim-grid">
        <!-- ====== ENTRÉES ====== -->
        <form class="panel inputs" novalidate aria-label="Paramètres de simulation">
          <p class="kicker">Vos paramètres</p>

          <div class="field">
            <div class="field-top">
              <label for="ps-tjm">Taux journalier moyen (TJM)</label>
              <div class="num">
                <input id="ps-tjm-num" type="number" inputmode="numeric" min="100" max="1500" step="10"
                  value="${s.tjm}" aria-label="TJM en euros" />
                <span class="unit">€</span>
              </div>
            </div>
            <input id="ps-tjm" class="slider" type="range" min="100" max="1500" step="10"
              value="${s.tjm}" aria-label="TJM, curseur" />
          </div>

          <div class="field">
            <div class="field-top">
              <label for="ps-jours">Jours travaillés / mois</label>
              <div class="num">
                <input id="ps-jours-num" type="number" inputmode="numeric" min="0" max="22" step="1"
                  value="${s.jours}" aria-label="Jours travaillés par mois" />
                <span class="unit">j</span>
              </div>
            </div>
            <input id="ps-jours" class="slider" type="range" min="0" max="22" step="1"
              value="${s.jours}" aria-label="Jours travaillés, curseur" />
          </div>

          <button type="button" class="adv-toggle" aria-expanded="false" id="ps-adv-btn">
            <span>Mode avancé</span>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
          </button>

          <div class="advanced" id="ps-adv" hidden>
            <div class="field">
              <div class="field-top">
                <label for="ps-frais-num">Frais professionnels / mois</label>
                <div class="num">
                  <input id="ps-frais-num" type="number" inputmode="numeric" min="0" max="5000" step="10"
                    value="${s.fraisPro}" aria-label="Frais professionnels mensuels en euros" />
                  <span class="unit">€</span>
                </div>
              </div>
              <input id="ps-frais" class="slider" type="range" min="0" max="3000" step="10"
                value="${s.fraisPro}" aria-label="Frais pro, curseur" />
              <p class="hint">Remboursés en plus du salaire — non chargés.</p>
            </div>

            <div class="rates">
              ${this.rateField("ps-gestion", "Frais de gestion", s.config.tauxFraisGestion)}
              ${this.rateField("ps-patro", "Charges patronales", s.config.tauxChargesPatronales)}
              ${this.rateField("ps-sal", "Charges salariales", s.config.tauxChargesSalariales)}
              ${this.rateField("ps-micro", "Cotisations micro", s.config.tauxCotisationsMicro)}
            </div>

            <div class="field">
              <div class="field-top">
                <label for="ps-pas">Prélèvement à la source</label>
                <output id="ps-pas-out">${pct(s.tauxPrelevement)}</output>
              </div>
              <input id="ps-pas" class="slider" type="range" min="0" max="0.45" step="0.01"
                value="${s.tauxPrelevement}" aria-label="Taux de prélèvement à la source" />
            </div>
            <p class="rates-note">Ces taux sont des paramètres indicatifs <strong>[À VALIDER]</strong>, ajustables par The PORTERS.</p>
          </div>
        </form>

        <!-- ====== RÉSULTATS ====== -->
        <div class="panel results">
          <div class="hero">
            <p class="kicker on-gold">Salaire net mensuel estimé</p>
            <p class="hero-num" id="ps-hero" aria-live="polite" aria-atomic="true">—</p>
            <div class="hero-meta">
              <div><span class="restit" id="ps-restit">—</span><small>taux de restitution</small></div>
              <div><span id="ps-annuel">—</span><small>net annuel</small></div>
            </div>
          </div>

          <!-- Cascade CA → net -->
          <div class="waterfall" aria-hidden="true">
            <div class="wf-bar">
              <span class="seg net" id="wf-net"></span>
              <span class="seg sal" id="wf-sal"></span>
              <span class="seg patro" id="wf-patro"></span>
              <span class="seg gestion" id="wf-gestion"></span>
              <span class="seg frais" id="wf-frais"></span>
            </div>
            <ul class="wf-legend">
              <li><i class="net"></i>Net <b id="lg-net">—</b></li>
              <li><i class="sal"></i>Charges salariales <b id="lg-sal">—</b></li>
              <li><i class="patro"></i>Charges patronales <b id="lg-patro">—</b></li>
              <li><i class="gestion"></i>Frais de gestion <b id="lg-gestion">—</b></li>
              <li><i class="frais"></i>Frais pro (remboursés) <b id="lg-frais">—</b></li>
            </ul>
            <p class="wf-ca">Chiffre d'affaires facturé : <b id="ps-ca">—</b> / mois</p>
          </div>

          <!-- Après impôt (si PAS > 0) -->
          <div class="afterimpot" id="ps-afterimpot" hidden>
            Net après impôt estimé : <b id="ps-apresimpot">—</b> / mois
          </div>

          <!-- Comparaison honnête portage vs micro -->
          <div class="compare">
            <p class="kicker">Portage vs micro-entreprise</p>
            <div class="cmp-row">
              <div class="cmp portage">
                <span>Portage (net)</span>
                <b id="cmp-portage">—</b>
              </div>
              <div class="cmp micro">
                <span>Micro (net, avant impôt)</span>
                <b id="cmp-micro">—</b>
              </div>
            </div>
            <p class="cmp-note" id="cmp-note"></p>
            <details class="cmp-details">
              <summary>Ce que le portage inclut <strong>en plus</strong></summary>
              <ul>${PROTECTIONS.map((p) => `<li>${p}</li>`).join("")}</ul>
              <p>En cash brut, la micro peut sembler proche. Mais en portage, ces protections
                sont <strong>incluses</strong> — c'est le vrai écart de valeur.</p>
            </details>
          </div>

          <a class="cta" href="${this.contactUrl}">
            Recevoir ma simulation détaillée sous 24&nbsp;h
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
          </a>
          <p class="disclaimer">
            Estimation indicative et non contractuelle. Les taux réels dépendent de votre
            situation&nbsp;; un chargé d'affaires vous établit une simulation personnalisée sous 24&nbsp;h.
          </p>
        </div>
      </div>
    </section>`;
  }

  private rateField(id: string, label: string, value: number): string {
    return /* html */ `
      <label class="rate">
        <span>${label}</span>
        <span class="rate-in">
          <input id="${id}" type="number" inputmode="decimal" min="0" max="100" step="0.1"
            value="${+(value * 100).toFixed(1)}" aria-label="${label} en pourcentage" />
          <i>%</i>
        </span>
      </label>`;
  }

  // -------------------------------------------------------------
  // Events
  // -------------------------------------------------------------
  private $(sel: string) {
    return this.root.querySelector(sel) as HTMLInputElement;
  }

  private bind() {
    this.heroEl = this.root.getElementById("ps-hero")!;

    // Paires slider <-> champ numérique synchronisées
    this.pair("ps-tjm", "ps-tjm-num", (v) => (this.state.tjm = v));
    this.pair("ps-jours", "ps-jours-num", (v) => (this.state.jours = v));
    this.pair("ps-frais", "ps-frais-num", (v) => (this.state.fraisPro = v));

    // Prélèvement à la source
    this.$("#ps-pas").addEventListener("input", (e) => {
      this.state.tauxPrelevement = parseFloat((e.target as HTMLInputElement).value) || 0;
      this.root.getElementById("ps-pas-out")!.textContent = pct(this.state.tauxPrelevement);
      this.update();
    });

    // Taux avancés
    const rates: [string, keyof SimConfig][] = [
      ["ps-gestion", "tauxFraisGestion"],
      ["ps-patro", "tauxChargesPatronales"],
      ["ps-sal", "tauxChargesSalariales"],
      ["ps-micro", "tauxCotisationsMicro"],
    ];
    for (const [id, key] of rates) {
      this.$("#" + id).addEventListener("input", (e) => {
        const v = parseFloat((e.target as HTMLInputElement).value);
        this.state.config[key] = Number.isFinite(v) ? v / 100 : CONFIG[key];
        this.update();
      });
    }

    // Mode avancé
    const advBtn = this.root.getElementById("ps-adv-btn")!;
    const advPanel = this.root.getElementById("ps-adv")!;
    advBtn.addEventListener("click", () => {
      this.state.advanced = !this.state.advanced;
      advBtn.setAttribute("aria-expanded", String(this.state.advanced));
      advBtn.classList.toggle("open", this.state.advanced);
      advPanel.hidden = !this.state.advanced;
    });
  }

  /** Synchronise un slider et un champ numérique, clampés à leurs bornes. */
  private pair(sliderId: string, numId: string, set: (v: number) => void) {
    const slider = this.$("#" + sliderId);
    const num = this.$("#" + numId);
    const clamp = (el: HTMLInputElement, raw: number) => {
      const min = parseFloat(el.min);
      const max = parseFloat(el.max);
      if (Number.isNaN(raw)) return min;
      return Math.min(max, Math.max(min, raw));
    };
    slider.addEventListener("input", () => {
      const v = parseFloat(slider.value);
      num.value = String(v);
      set(v);
      this.update();
    });
    num.addEventListener("input", () => {
      const v = clamp(slider, parseFloat(num.value));
      // on ne réécrit pas num.value pendant la frappe pour ne pas gêner la saisie,
      // mais on borne le slider et le calcul
      slider.value = String(v);
      set(v);
      this.update();
    });
    num.addEventListener("blur", () => {
      const v = clamp(num, parseFloat(num.value));
      num.value = String(v);
      slider.value = String(v);
      set(v);
      this.update();
    });
  }

  // -------------------------------------------------------------
  // Calcul + rendu
  // -------------------------------------------------------------
  private update(initial = false) {
    const r = calculer({
      tjm: this.state.tjm,
      jours: this.state.jours,
      fraisPro: this.state.fraisPro,
      tauxPrelevement: this.state.tauxPrelevement,
      config: this.state.config,
    });

    // Héros (count-up)
    this.animateHero(r.netAvantImpot, initial);

    const set = (id: string, txt: string) => {
      const el = this.root.getElementById(id);
      if (el) el.textContent = txt;
    };
    set("ps-restit", pct(r.tauxRestitution));
    set("ps-annuel", euro(r.netAnnuel));
    set("ps-ca", euro(r.ca));

    // Cascade — largeurs en % du CA
    const ca = r.ca || 1;
    const w = (n: number) => `${Math.max(0, (n / ca) * 100)}%`;
    (this.root.getElementById("wf-net") as HTMLElement).style.width = w(r.netAvantImpot);
    (this.root.getElementById("wf-sal") as HTMLElement).style.width = w(r.chargesSalariales);
    (this.root.getElementById("wf-patro") as HTMLElement).style.width = w(r.chargesPatronales);
    (this.root.getElementById("wf-gestion") as HTMLElement).style.width = w(r.fraisGestion);
    (this.root.getElementById("wf-frais") as HTMLElement).style.width = w(this.state.fraisPro);
    set("lg-net", euro(r.netAvantImpot));
    set("lg-sal", euro(r.chargesSalariales));
    set("lg-patro", euro(r.chargesPatronales));
    set("lg-gestion", euro(r.fraisGestion));
    set("lg-frais", euro(this.state.fraisPro));

    // Après impôt
    const afterBox = this.root.getElementById("ps-afterimpot") as HTMLElement;
    if (this.state.tauxPrelevement > 0) {
      afterBox.hidden = false;
      set("ps-apresimpot", euro(r.netApresImpot));
    } else {
      afterBox.hidden = true;
    }

    // Comparaison
    set("cmp-portage", euro(r.netEnPoche));
    set("cmp-micro", euro(r.netMicro));
    const ecart = r.ecartCashMensuel;
    const note =
      ecart >= 0
        ? `En portage, vous percevez ${euro(Math.abs(ecart))}/mois de plus en cash — protections sociales incluses.`
        : `En cash, la micro affiche ${euro(Math.abs(ecart))}/mois de plus — mais sans chômage, retraite ni prévoyance.`;
    set("cmp-note", note);
  }

  private animateHero(target: number, initial: boolean) {
    cancelAnimationFrame(this.rafId);
    if (this.prefersReduced) {
      this.heroEl.textContent = euro(target);
      return;
    }
    const fromTxt = this.heroEl.textContent || "0";
    const from = initial ? 0 : parseFloat(fromTxt.replace(/[^\d-]/g, "")) || 0;
    const dur = initial ? 900 : 450;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      this.heroEl.textContent = euro(from + (target - from) * eased);
      if (p < 1) this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  // -------------------------------------------------------------
  // Styles (Shadow DOM) — thémés via tokens du site avec repli
  // -------------------------------------------------------------
  static styles = /* css */ `
    :host {
      --c-primary: var(--color-primary, #243744);
      --c-primary-dark: var(--color-primary-dark, #1a2a34);
      --c-accent: var(--color-accent, #c49c4a);
      --c-accent-dark: var(--color-accent-dark, #a8843a);
      --c-accent-soft: var(--color-accent-soft, #e3c98e);
      --c-surface: var(--color-secondary, #f1f5f8);
      --c-line: var(--color-line, #e2e8ee);
      --c-cream: var(--color-cream, #fbf8f2);
      --c-muted: var(--color-muted, #5f5f5f);
      --c-body: var(--color-body, #3a4a55);
      --r-lg: var(--radius-lg, 1.25rem);
      --r-xl: var(--radius-xl, 1.75rem);
      --font-d: var(--font-display, "Fraunces Variable", Georgia, serif);
      --font-s: var(--font-sans, "Quattrocento Sans", system-ui, sans-serif);
      --ease: var(--ease-out-soft, cubic-bezier(0.22, 1, 0.36, 1));
      display: block;
      font-family: var(--font-s);
      color: var(--c-body);
    }
    *, *::before, *::after { box-sizing: border-box; }

    .sim-grid { display: grid; gap: 1.25rem; }
    .panel {
      background: #fff;
      border: 1px solid var(--c-line);
      border-radius: var(--r-xl);
      padding: clamp(1.25rem, 3vw, 2rem);
    }
    .kicker {
      font-weight: 700; font-size: 0.74rem; letter-spacing: 0.16em;
      text-transform: uppercase; color: var(--c-accent-dark); margin: 0 0 1.25rem;
    }
    .kicker.on-gold { color: var(--c-primary); opacity: 0.65; }

    /* ---- Champs ---- */
    .field { margin-bottom: 1.5rem; }
    .field-top { display: flex; justify-content: space-between; align-items: center; gap: 1rem; margin-bottom: 0.6rem; }
    label { font-weight: 700; color: var(--c-primary); font-size: 0.95rem; }
    .num { display: inline-flex; align-items: center; gap: 0.2rem; background: var(--c-surface); border-radius: 0.6rem; padding: 0.3rem 0.6rem; }
    .num input { width: 4.2rem; border: 0; background: transparent; font: 700 1.05rem var(--font-s); color: var(--c-primary); text-align: right; }
    .num .unit { color: var(--c-muted); font-weight: 700; }
    .num input:focus-visible, .rate input:focus-visible { outline: 2px solid var(--c-accent); outline-offset: 2px; border-radius: 3px; }
    .hint { font-size: 0.8rem; color: var(--c-muted); margin: 0.5rem 0 0; }

    /* ---- Slider ---- */
    .slider { -webkit-appearance: none; appearance: none; width: 100%; height: 8px; border-radius: 999px;
      background: linear-gradient(var(--c-accent), var(--c-accent)) 0/var(--fill,40%) no-repeat, var(--c-surface);
      cursor: pointer; }
    .slider::-webkit-slider-thumb { -webkit-appearance: none; width: 26px; height: 26px; border-radius: 50%;
      background: #fff; border: 3px solid var(--c-accent); box-shadow: 0 2px 8px rgba(36,55,68,.25); cursor: grab; transition: transform .15s; }
    .slider::-webkit-slider-thumb:active { transform: scale(1.12); cursor: grabbing; }
    .slider::-moz-range-thumb { width: 24px; height: 24px; border-radius: 50%; background: #fff; border: 3px solid var(--c-accent); box-shadow: 0 2px 8px rgba(36,55,68,.25); cursor: grab; }
    .slider:focus-visible { outline: 3px solid var(--c-accent); outline-offset: 4px; }

    /* ---- Avancé ---- */
    .adv-toggle { display: inline-flex; align-items: center; gap: 0.4rem; background: none; border: 0;
      color: var(--c-accent-dark); font: 700 0.92rem var(--font-s); cursor: pointer; padding: 0.4rem 0; }
    .adv-toggle svg { transition: transform 0.25s var(--ease); }
    .adv-toggle.open svg { transform: rotate(180deg); }
    .advanced { margin-top: 1rem; padding-top: 1.25rem; border-top: 1px dashed var(--c-line); }
    .rates { display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; margin: 0.5rem 0 1rem; }
    .rate { display: flex; flex-direction: column; gap: 0.35rem; font-size: 0.82rem; }
    .rate > span { color: var(--c-muted); font-weight: 700; }
    .rate-in { display: inline-flex; align-items: center; gap: 0.2rem; background: var(--c-surface); border-radius: 0.5rem; padding: 0.25rem 0.5rem; }
    .rate-in input { width: 100%; border: 0; background: transparent; font: 700 0.95rem var(--font-s); color: var(--c-primary); }
    .rate-in i { color: var(--c-muted); font-style: normal; }
    .rates-note { font-size: 0.78rem; color: var(--c-muted); margin: 0; }
    .rates-note strong { color: var(--c-accent-dark); }

    /* ---- Résultats ---- */
    .results { background: linear-gradient(160deg, #fff, var(--c-cream)); position: relative; }
    .hero { text-align: left; }
    .hero-num { font-family: var(--font-d); font-weight: 600; font-size: clamp(2.8rem, 9vw, 4rem);
      color: var(--c-primary); line-height: 1; margin: 0; font-variant-numeric: tabular-nums; }
    .hero-meta { display: flex; gap: 2rem; margin-top: 1.1rem; }
    .hero-meta span { display: block; font-weight: 700; font-size: 1.4rem; color: var(--c-accent-dark); font-family: var(--font-d); }
    .hero-meta .restit { color: var(--c-accent-dark); }
    .hero-meta small { color: var(--c-muted); font-size: 0.8rem; }

    /* ---- Cascade ---- */
    .waterfall { margin-top: 1.75rem; padding-top: 1.5rem; border-top: 1px solid var(--c-line); }
    .wf-bar { display: flex; height: 2.4rem; border-radius: 0.6rem; overflow: hidden; background: var(--c-surface); }
    .seg { height: 100%; transition: width 0.5s var(--ease); }
    .seg.net { background: var(--c-accent); }
    .seg.sal { background: var(--c-primary); }
    .seg.patro { background: var(--c-primary-dark); }
    .seg.gestion { background: #8b9aa6; }
    .seg.frais { background: #b9c5ce; }
    .wf-legend { list-style: none; padding: 0; margin: 1rem 0 0; display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem 1rem; }
    .wf-legend li { display: flex; align-items: center; gap: 0.45rem; font-size: 0.85rem; color: var(--c-body); }
    .wf-legend i { width: 0.85rem; height: 0.85rem; border-radius: 3px; flex: none; }
    .wf-legend i.net { background: var(--c-accent); }
    .wf-legend i.sal { background: var(--c-primary); }
    .wf-legend i.patro { background: var(--c-primary-dark); }
    .wf-legend i.gestion { background: #8b9aa6; }
    .wf-legend i.frais { background: #b9c5ce; }
    .wf-legend b { margin-left: auto; color: var(--c-primary); font-variant-numeric: tabular-nums; }
    .wf-ca { margin: 1rem 0 0; font-size: 0.9rem; color: var(--c-muted); }
    .wf-ca b { color: var(--c-primary); }

    .afterimpot { margin-top: 1rem; padding: 0.75rem 1rem; background: var(--c-surface); border-radius: 0.6rem; font-size: 0.9rem; }
    .afterimpot b { color: var(--c-primary); }

    /* ---- Comparaison ---- */
    .compare { margin-top: 1.5rem; padding-top: 1.5rem; border-top: 1px solid var(--c-line); }
    .cmp-row { display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; }
    .cmp { border-radius: 0.75rem; padding: 0.9rem 1rem; }
    .cmp span { display: block; font-size: 0.8rem; color: var(--c-muted); }
    .cmp b { font-family: var(--font-d); font-size: 1.5rem; font-variant-numeric: tabular-nums; }
    .cmp.portage { background: color-mix(in srgb, var(--c-accent) 16%, transparent); }
    .cmp.portage b { color: var(--c-accent-dark); }
    .cmp.micro { background: var(--c-surface); }
    .cmp.micro b { color: var(--c-primary); }
    .cmp-note { font-size: 0.85rem; color: var(--c-body); margin: 0.85rem 0 0.5rem; }
    .cmp-details summary { cursor: pointer; font-weight: 700; color: var(--c-accent-dark); font-size: 0.9rem; }
    .cmp-details ul { margin: 0.6rem 0; padding-left: 1.1rem; columns: 2; font-size: 0.85rem; }
    .cmp-details p { font-size: 0.85rem; color: var(--c-muted); }

    /* ---- CTA + disclaimer ---- */
    .cta { display: inline-flex; align-items: center; gap: 0.5rem; margin-top: 1.5rem; width: 100%;
      justify-content: center; padding: 1rem 1.4rem; border-radius: var(--r-lg);
      background: var(--c-accent); color: var(--c-primary); font-weight: 700; text-decoration: none;
      box-shadow: 0 14px 30px -14px rgba(196,156,74,.6); transition: transform .25s var(--ease), background .2s; }
    .cta:hover { transform: translateY(-2px); background: var(--c-accent-dark); }
    .cta:focus-visible { outline: 3px solid var(--c-primary); outline-offset: 3px; }
    .disclaimer { font-size: 0.78rem; color: var(--c-muted); margin: 0.9rem 0 0; line-height: 1.5; }

    @media (min-width: 600px) {
      .rates { grid-template-columns: repeat(4, 1fr); }
    }
    @media (min-width: 920px) {
      .sim-grid { grid-template-columns: 1fr 1.05fr; align-items: start; }
      .results { position: sticky; top: 1.5rem; }
    }
    @media (max-width: 919px) {
      /* Résultat clé visible en permanence (sticky) sur mobile : le héros reste en haut */
      .results { order: -1; }
    }
  `;
}

if (typeof window !== "undefined" && !customElements.get("porters-simulateur")) {
  customElements.define("porters-simulateur", PortersSimulateur);
}

/**
 * Montage automatique pour intégration simple (ex. WordPress) :
 *   <div id="porters-simulateur" data-contact-url="/contact/"></div>
 *   <script type="module" src="porters-simulateur.js"></script>
 * Si un conteneur #porters-simulateur vide est présent, on y injecte
 * le composant. (Le custom element <porters-simulateur> reste utilisable directement.)
 */
function autoMount() {
  if (typeof document === "undefined") return;
  const host = document.getElementById("porters-simulateur");
  if (host && host.tagName === "DIV" && !host.querySelector("porters-simulateur")) {
    const el = document.createElement("porters-simulateur");
    const url = host.getAttribute("data-contact-url");
    if (url) el.setAttribute("contact-url", url);
    host.appendChild(el);
  }
}
if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", autoMount);
  } else {
    autoMount();
  }
}

export { PortersSimulateur };
