var F=Object.defineProperty;var I=(r,o,e)=>o in r?F(r,o,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[o]=e;var f=(r,o,e)=>I(r,typeof o!="symbol"?o+"":o,e);var v={tauxFraisGestion:.05,tauxChargesPatronales:.42,tauxChargesSalariales:.22,tauxCotisationsMicro:.246,abattementMicroIR:.34},c=r=>Math.round(r*100)/100;function C(r){let o={...v,...r.config??{}},e=Math.max(0,r.tjm||0),t=Math.max(0,r.jours||0),s=Math.max(0,r.fraisPro||0),n=Math.min(1,Math.max(0,r.tauxPrelevement??0)),i=e*t,m=i*o.tauxFraisGestion,a=Math.max(0,i-m-s),d=a/(1+o.tauxChargesPatronales),p=a-d,g=d*o.tauxChargesSalariales,u=d-g,y=u+s,M=i>0?u/i:0,w=u*n,P=y-w,k=i*(1-o.tauxCotisationsMicro);return{ca:c(i),fraisGestion:c(m),assiette:c(a),brut:c(d),chargesPatronales:c(p),chargesSalariales:c(g),netAvantImpot:c(u),netEnPoche:c(y),tauxRestitution:c(M*100)/100,netAnnuel:c(u*12),impot:c(w),netApresImpot:c(P),netMicro:c(k),ecartCashMensuel:c(u-k)}}function l(r){return new Intl.NumberFormat("fr-FR",{style:"currency",currency:"EUR",maximumFractionDigits:0}).format(Number.isFinite(r)?r:0)}function h(r,o=0){return new Intl.NumberFormat("fr-FR",{style:"percent",maximumFractionDigits:o}).format(Number.isFinite(r)?r:0)}var S=["Assurance ch\xF4mage","Retraite (trimestres cotis\xE9s)","Pr\xE9voyance & mutuelle","Formation & coaching RH","Frais pro d\xE9ductibles","Avance sur salaire incluse"],b=class b extends HTMLElement{constructor(){super(...arguments);f(this,"state",{tjm:500,jours:18,fraisPro:0,tauxPrelevement:0,advanced:!1,config:{...v}});f(this,"root");f(this,"heroEl");f(this,"prefersReduced",typeof matchMedia<"u"&&matchMedia("(prefers-reduced-motion: reduce)").matches);f(this,"rafId",0)}connectedCallback(){this.root=this.attachShadow({mode:"open"}),this.root.innerHTML=`<style>${b.styles}</style>${this.template()}`,this.bind(),this.update(!0)}get contactUrl(){return this.getAttribute("contact-url")||"/contact/"}template(){let e=this.state;return`
    <section class="sim" aria-label="Simulateur de revenus en portage salarial">
      <div class="sim-grid">
        <!-- ====== ENTR\xC9ES ====== -->
        <form class="panel inputs" novalidate aria-label="Param\xE8tres de simulation">
          <p class="kicker">Vos param\xE8tres</p>

          <div class="field">
            <div class="field-top">
              <label for="ps-tjm">Taux journalier moyen (TJM)</label>
              <div class="num">
                <input id="ps-tjm-num" type="number" inputmode="numeric" min="100" max="1500" step="10"
                  value="${e.tjm}" aria-label="TJM en euros" />
                <span class="unit">\u20AC</span>
              </div>
            </div>
            <input id="ps-tjm" class="slider" type="range" min="100" max="1500" step="10"
              value="${e.tjm}" aria-label="TJM, curseur" />
          </div>

          <div class="field">
            <div class="field-top">
              <label for="ps-jours">Jours travaill\xE9s / mois</label>
              <div class="num">
                <input id="ps-jours-num" type="number" inputmode="numeric" min="0" max="22" step="1"
                  value="${e.jours}" aria-label="Jours travaill\xE9s par mois" />
                <span class="unit">j</span>
              </div>
            </div>
            <input id="ps-jours" class="slider" type="range" min="0" max="22" step="1"
              value="${e.jours}" aria-label="Jours travaill\xE9s, curseur" />
          </div>

          <button type="button" class="adv-toggle" aria-expanded="false" id="ps-adv-btn">
            <span>Mode avanc\xE9</span>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
          </button>

          <div class="advanced" id="ps-adv" hidden>
            <div class="field">
              <div class="field-top">
                <label for="ps-frais-num">Frais professionnels / mois</label>
                <div class="num">
                  <input id="ps-frais-num" type="number" inputmode="numeric" min="0" max="5000" step="10"
                    value="${e.fraisPro}" aria-label="Frais professionnels mensuels en euros" />
                  <span class="unit">\u20AC</span>
                </div>
              </div>
              <input id="ps-frais" class="slider" type="range" min="0" max="3000" step="10"
                value="${e.fraisPro}" aria-label="Frais pro, curseur" />
              <p class="hint">Rembours\xE9s en plus du salaire \u2014 non charg\xE9s.</p>
            </div>

            <div class="rates">
              ${this.rateField("ps-gestion","Frais de gestion",e.config.tauxFraisGestion)}
              ${this.rateField("ps-patro","Charges patronales",e.config.tauxChargesPatronales)}
              ${this.rateField("ps-sal","Charges salariales",e.config.tauxChargesSalariales)}
              ${this.rateField("ps-micro","Cotisations micro",e.config.tauxCotisationsMicro)}
            </div>

            <div class="field">
              <div class="field-top">
                <label for="ps-pas">Pr\xE9l\xE8vement \xE0 la source</label>
                <output id="ps-pas-out">${h(e.tauxPrelevement)}</output>
              </div>
              <input id="ps-pas" class="slider" type="range" min="0" max="0.45" step="0.01"
                value="${e.tauxPrelevement}" aria-label="Taux de pr\xE9l\xE8vement \xE0 la source" />
            </div>
            <p class="rates-note">Ces taux sont des param\xE8tres indicatifs <strong>[\xC0 VALIDER]</strong>, ajustables par The PORTERS.</p>
          </div>
        </form>

        <!-- ====== R\xC9SULTATS ====== -->
        <div class="panel results">
          <div class="hero">
            <p class="kicker on-gold">Salaire net mensuel estim\xE9</p>
            <p class="hero-num" id="ps-hero" aria-live="polite" aria-atomic="true">\u2014</p>
            <div class="hero-meta">
              <div><span class="restit" id="ps-restit">\u2014</span><small>taux de restitution</small></div>
              <div><span id="ps-annuel">\u2014</span><small>net annuel</small></div>
            </div>
          </div>

          <!-- Cascade CA \u2192 net -->
          <div class="waterfall" aria-hidden="true">
            <div class="wf-bar">
              <span class="seg net" id="wf-net"></span>
              <span class="seg sal" id="wf-sal"></span>
              <span class="seg patro" id="wf-patro"></span>
              <span class="seg gestion" id="wf-gestion"></span>
              <span class="seg frais" id="wf-frais"></span>
            </div>
            <ul class="wf-legend">
              <li><i class="net"></i>Net <b id="lg-net">\u2014</b></li>
              <li><i class="sal"></i>Charges salariales <b id="lg-sal">\u2014</b></li>
              <li><i class="patro"></i>Charges patronales <b id="lg-patro">\u2014</b></li>
              <li><i class="gestion"></i>Frais de gestion <b id="lg-gestion">\u2014</b></li>
              <li><i class="frais"></i>Frais pro (rembours\xE9s) <b id="lg-frais">\u2014</b></li>
            </ul>
            <p class="wf-ca">Chiffre d'affaires factur\xE9 : <b id="ps-ca">\u2014</b> / mois</p>
          </div>

          <!-- Apr\xE8s imp\xF4t (si PAS > 0) -->
          <div class="afterimpot" id="ps-afterimpot" hidden>
            Net apr\xE8s imp\xF4t estim\xE9 : <b id="ps-apresimpot">\u2014</b> / mois
          </div>

          <!-- Comparaison honn\xEAte portage vs micro -->
          <div class="compare">
            <p class="kicker">Portage vs micro-entreprise</p>
            <div class="cmp-row">
              <div class="cmp portage">
                <span>Portage (net)</span>
                <b id="cmp-portage">\u2014</b>
              </div>
              <div class="cmp micro">
                <span>Micro (net, avant imp\xF4t)</span>
                <b id="cmp-micro">\u2014</b>
              </div>
            </div>
            <p class="cmp-note" id="cmp-note"></p>
            <details class="cmp-details">
              <summary>Ce que le portage inclut <strong>en plus</strong></summary>
              <ul>${S.map(t=>`<li>${t}</li>`).join("")}</ul>
              <p>En cash brut, la micro peut sembler proche. Mais en portage, ces protections
                sont <strong>incluses</strong> \u2014 c'est le vrai \xE9cart de valeur.</p>
            </details>
          </div>

          <a class="cta" href="${this.contactUrl}">
            Recevoir ma simulation d\xE9taill\xE9e sous 24&nbsp;h
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
          </a>
          <p class="disclaimer">
            Estimation indicative et non contractuelle. Les taux r\xE9els d\xE9pendent de votre
            situation&nbsp;; un charg\xE9 d'affaires vous \xE9tablit une simulation personnalis\xE9e sous 24&nbsp;h.
          </p>
        </div>
      </div>
    </section>`}rateField(e,t,s){return`
      <label class="rate">
        <span>${t}</span>
        <span class="rate-in">
          <input id="${e}" type="number" inputmode="decimal" min="0" max="100" step="0.1"
            value="${+(s*100).toFixed(1)}" aria-label="${t} en pourcentage" />
          <i>%</i>
        </span>
      </label>`}$(e){return this.root.querySelector(e)}bind(){this.heroEl=this.root.getElementById("ps-hero"),this.pair("ps-tjm","ps-tjm-num",n=>this.state.tjm=n),this.pair("ps-jours","ps-jours-num",n=>this.state.jours=n),this.pair("ps-frais","ps-frais-num",n=>this.state.fraisPro=n),this.$("#ps-pas").addEventListener("input",n=>{this.state.tauxPrelevement=parseFloat(n.target.value)||0,this.root.getElementById("ps-pas-out").textContent=h(this.state.tauxPrelevement),this.update()});let e=[["ps-gestion","tauxFraisGestion"],["ps-patro","tauxChargesPatronales"],["ps-sal","tauxChargesSalariales"],["ps-micro","tauxCotisationsMicro"]];for(let[n,i]of e)this.$("#"+n).addEventListener("input",m=>{let a=parseFloat(m.target.value);this.state.config[i]=Number.isFinite(a)?a/100:v[i],this.update()});let t=this.root.getElementById("ps-adv-btn"),s=this.root.getElementById("ps-adv");t.addEventListener("click",()=>{this.state.advanced=!this.state.advanced,t.setAttribute("aria-expanded",String(this.state.advanced)),t.classList.toggle("open",this.state.advanced),s.hidden=!this.state.advanced})}pair(e,t,s){let n=this.$("#"+e),i=this.$("#"+t),m=(a,d)=>{let p=parseFloat(a.min),g=parseFloat(a.max);return Number.isNaN(d)?p:Math.min(g,Math.max(p,d))};n.addEventListener("input",()=>{let a=parseFloat(n.value);i.value=String(a),s(a),this.update()}),i.addEventListener("input",()=>{let a=m(n,parseFloat(i.value));n.value=String(a),s(a),this.update()}),i.addEventListener("blur",()=>{let a=m(i,parseFloat(i.value));i.value=String(a),n.value=String(a),s(a),this.update()})}update(e=!1){let t=C({tjm:this.state.tjm,jours:this.state.jours,fraisPro:this.state.fraisPro,tauxPrelevement:this.state.tauxPrelevement,config:this.state.config});this.animateHero(t.netAvantImpot,e);let s=(p,g)=>{let u=this.root.getElementById(p);u&&(u.textContent=g)};s("ps-restit",h(t.tauxRestitution)),s("ps-annuel",l(t.netAnnuel)),s("ps-ca",l(t.ca));let n=t.ca||1,i=p=>`${Math.max(0,p/n*100)}%`;this.root.getElementById("wf-net").style.width=i(t.netAvantImpot),this.root.getElementById("wf-sal").style.width=i(t.chargesSalariales),this.root.getElementById("wf-patro").style.width=i(t.chargesPatronales),this.root.getElementById("wf-gestion").style.width=i(t.fraisGestion),this.root.getElementById("wf-frais").style.width=i(this.state.fraisPro),s("lg-net",l(t.netAvantImpot)),s("lg-sal",l(t.chargesSalariales)),s("lg-patro",l(t.chargesPatronales)),s("lg-gestion",l(t.fraisGestion)),s("lg-frais",l(this.state.fraisPro));let m=this.root.getElementById("ps-afterimpot");this.state.tauxPrelevement>0?(m.hidden=!1,s("ps-apresimpot",l(t.netApresImpot))):m.hidden=!0,s("cmp-portage",l(t.netEnPoche)),s("cmp-micro",l(t.netMicro));let a=t.ecartCashMensuel,d=a>=0?`En portage, vous percevez ${l(Math.abs(a))}/mois de plus en cash \u2014 protections sociales incluses.`:`En cash, la micro affiche ${l(Math.abs(a))}/mois de plus \u2014 mais sans ch\xF4mage, retraite ni pr\xE9voyance.`;s("cmp-note",d)}animateHero(e,t){if(cancelAnimationFrame(this.rafId),this.prefersReduced){this.heroEl.textContent=l(e);return}let s=this.heroEl.textContent||"0",n=t?0:parseFloat(s.replace(/[^\d-]/g,""))||0,i=t?900:450,m=performance.now(),a=d=>{let p=Math.min(1,(d-m)/i),g=1-Math.pow(1-p,3);this.heroEl.textContent=l(n+(e-n)*g),p<1&&(this.rafId=requestAnimationFrame(a))};this.rafId=requestAnimationFrame(a)}};f(b,"styles",`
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

    /* ---- Avanc\xE9 ---- */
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

    /* ---- R\xE9sultats ---- */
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
      /* R\xE9sultat cl\xE9 visible en permanence (sticky) sur mobile : le h\xE9ros reste en haut */
      .results { order: -1; }
    }
  `);var x=b;typeof window<"u"&&!customElements.get("porters-simulateur")&&customElements.define("porters-simulateur",x);function E(){if(typeof document>"u")return;let r=document.getElementById("porters-simulateur");if(r&&r.tagName==="DIV"&&!r.querySelector("porters-simulateur")){let o=document.createElement("porters-simulateur"),e=r.getAttribute("data-contact-url");e&&o.setAttribute("contact-url",e),r.appendChild(o)}}typeof document<"u"&&(document.readyState==="loading"?document.addEventListener("DOMContentLoaded",E):E());export{x as PortersSimulateur};
