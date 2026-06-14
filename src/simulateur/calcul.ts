/* =============================================================
   THE PORTERS — Moteur de calcul du simulateur (pur, testable)
   -------------------------------------------------------------
   ⚠️ IMPORTANT — Les taux ci-dessous sont des PARAMÈTRES, pas une
   vérité légale figée. Le client peut les ajuster sans toucher au
   reste du code. Toute valeur marquée [À VALIDER] doit être
   confirmée par The PORTERS avant mise en ligne.
   ============================================================= */

export interface SimConfig {
  tauxFraisGestion: number;     // frais de gestion du portage (3–10 % selon offre)
  tauxChargesPatronales: number; // sur le brut
  tauxChargesSalariales: number; // sur le brut
  tauxCotisationsMicro: number;  // micro-entreprise BNC prestations de service
  abattementMicroIR: number;     // abattement forfaitaire micro (info IR uniquement)
}

/** Valeurs par défaut — à valider avec The PORTERS. */
export const CONFIG: SimConfig = {
  tauxFraisGestion: 0.05,       // 5 % — [À VALIDER avec The PORTERS]
  tauxChargesPatronales: 0.42,  // 42 % — [À VALIDER]
  tauxChargesSalariales: 0.22,  // 22 % — [À VALIDER]
  tauxCotisationsMicro: 0.246,  // 24,6 % BNC prestations — [À VALIDER, taux en vigueur]
  abattementMicroIR: 0.34,      // 34 % abattement micro (info IR uniquement)
};

export interface SimInput {
  tjm: number;            // taux journalier moyen (€)
  jours: number;          // jours travaillés / mois
  fraisPro: number;       // frais professionnels mensuels (€)
  tauxPrelevement?: number; // taux de prélèvement à la source (0–1), optionnel
  config?: Partial<SimConfig>;
}

export interface SimResult {
  ca: number;
  fraisGestion: number;
  assiette: number;
  brut: number;
  chargesPatronales: number;
  chargesSalariales: number;
  netAvantImpot: number;     // salaire net mensuel avant impôt (le héros)
  netEnPoche: number;        // net + remboursement des frais pro
  tauxRestitution: number;   // netAvantImpot / CA
  netAnnuel: number;         // netAvantImpot × 12
  impot: number;             // prélèvement à la source mensuel
  netApresImpot: number;     // netEnPoche − impôt
  // Comparaison honnête micro-entreprise (cash avant impôt)
  netMicro: number;
  ecartCashMensuel: number;  // netAvantImpot − netMicro (peut être négatif)
}

const r2 = (n: number) => Math.round(n * 100) / 100;

/**
 * Calcule l'estimation de revenus en portage salarial + la comparaison micro.
 * Robuste aux valeurs limites (0 jour, frais nuls, TJM mini/maxi).
 */
export function calculer(input: SimInput): SimResult {
  const cfg: SimConfig = { ...CONFIG, ...(input.config ?? {}) };

  const tjm = Math.max(0, input.tjm || 0);
  const jours = Math.max(0, input.jours || 0);
  const fraisPro = Math.max(0, input.fraisPro || 0);
  const tauxPrelevement = Math.min(1, Math.max(0, input.tauxPrelevement ?? 0));

  // --- Déroulé portage ---
  const ca = tjm * jours;
  const fraisGestion = ca * cfg.tauxFraisGestion;
  // Les frais pro sont refacturés/remboursés, donc retirés de l'assiette chargée.
  const assiette = Math.max(0, ca - fraisGestion - fraisPro);
  const brut = assiette / (1 + cfg.tauxChargesPatronales);
  const chargesPatronales = assiette - brut;
  const chargesSalariales = brut * cfg.tauxChargesSalariales;
  const netAvantImpot = brut - chargesSalariales;
  const netEnPoche = netAvantImpot + fraisPro; // remboursement des frais
  const tauxRestitution = ca > 0 ? netAvantImpot / ca : 0;

  // --- Impôt (optionnel, prélèvement à la source sur le net imposable) ---
  const impot = netAvantImpot * tauxPrelevement;
  const netApresImpot = netEnPoche - impot;

  // --- Micro-entreprise (cash avant impôt, frais non déductibles) ---
  const netMicro = ca * (1 - cfg.tauxCotisationsMicro);

  return {
    ca: r2(ca),
    fraisGestion: r2(fraisGestion),
    assiette: r2(assiette),
    brut: r2(brut),
    chargesPatronales: r2(chargesPatronales),
    chargesSalariales: r2(chargesSalariales),
    netAvantImpot: r2(netAvantImpot),
    netEnPoche: r2(netEnPoche),
    tauxRestitution: r2(tauxRestitution * 100) / 100,
    netAnnuel: r2(netAvantImpot * 12),
    impot: r2(impot),
    netApresImpot: r2(netApresImpot),
    netMicro: r2(netMicro),
    ecartCashMensuel: r2(netAvantImpot - netMicro),
  };
}

/** Formatage € français sans décimales (montants mensuels). */
export function euro(n: number): string {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(Number.isFinite(n) ? n : 0);
}

/** Formatage pourcentage français. */
export function pct(n: number, digits = 0): string {
  return new Intl.NumberFormat("fr-FR", {
    style: "percent",
    maximumFractionDigits: digits,
  }).format(Number.isFinite(n) ? n : 0);
}
