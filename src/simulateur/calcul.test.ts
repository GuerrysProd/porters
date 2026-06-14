/* Tests de non-régression du moteur de calcul (valeurs limites incluses).
   Lancement : npm run test:calcul  */
import { calculer, CONFIG } from "./calcul";

let passed = 0;
let failed = 0;
function assert(name: string, cond: boolean, detail = "") {
  if (cond) { passed++; console.log(`  ✓ ${name}`); }
  else { failed++; console.error(`  ✗ ${name} ${detail}`); }
}
const approx = (a: number, b: number, eps = 0.5) => Math.abs(a - b) <= eps;

console.log("CONFIG par défaut :", CONFIG);

// --- Cas nominal : TJM 500, 18 jours, 0 frais ---
{
  const r = calculer({ tjm: 500, jours: 18, fraisPro: 0 });
  // CA = 9000 ; frais gestion 5% = 450 ; assiette = 8550
  assert("CA = 9000", r.ca === 9000);
  assert("frais gestion = 450", approx(r.fraisGestion, 450));
  assert("assiette = 8550", approx(r.assiette, 8550));
  // brut = 8550 / 1.42 ≈ 6021.13
  assert("brut ≈ 6021", approx(r.brut, 6021.13, 1));
  // net avant impôt = brut * (1 - 0.22) ≈ 4696.48
  assert("net avant impôt ≈ 4696", approx(r.netAvantImpot, 4696.48, 1));
  assert("taux restitution = net/CA", approx(r.tauxRestitution, r.netAvantImpot / r.ca, 0.001));
  assert("net annuel = net*12", approx(r.netAnnuel, r.netAvantImpot * 12, 1));
  assert("net en poche = net (frais 0)", approx(r.netEnPoche, r.netAvantImpot));
  // micro = 9000 * (1 - 0.246) = 6786
  assert("net micro = 6786", approx(r.netMicro, 6786));
}

// --- Valeur limite : 0 jour ---
{
  const r = calculer({ tjm: 500, jours: 0, fraisPro: 0 });
  assert("0 jour → CA 0", r.ca === 0);
  assert("0 jour → net 0", r.netAvantImpot === 0);
  assert("0 jour → restitution 0 (pas de NaN)", r.tauxRestitution === 0 && Number.isFinite(r.tauxRestitution));
  assert("0 jour → micro 0", r.netMicro === 0);
}

// --- Valeur limite : TJM mini ---
{
  const r = calculer({ tjm: 100, jours: 1, fraisPro: 0 });
  assert("TJM 100 / 1j → CA 100", r.ca === 100);
  assert("TJM mini → net > 0 et fini", r.netAvantImpot > 0 && Number.isFinite(r.netAvantImpot));
}

// --- Valeur limite : TJM maxi, plein temps ---
{
  const r = calculer({ tjm: 1500, jours: 22, fraisPro: 0 });
  assert("TJM 1500 / 22j → CA 33000", r.ca === 33000);
  assert("TJM maxi → net cohérent < brut", r.netAvantImpot < r.brut);
}

// --- Frais pro : remboursés, non chargés ---
{
  const base = calculer({ tjm: 500, jours: 18, fraisPro: 0 });
  const wf = calculer({ tjm: 500, jours: 18, fraisPro: 500 });
  assert("frais pro réduisent l'assiette chargée", wf.assiette < base.assiette);
  assert("frais pro remboursés dans net en poche", approx(wf.netEnPoche, wf.netAvantImpot + 500, 0.5));
  assert("net en poche frais > net avant impôt", wf.netEnPoche > wf.netAvantImpot);
}

// --- Impôt (prélèvement à la source) ---
{
  const r = calculer({ tjm: 500, jours: 18, fraisPro: 0, tauxPrelevement: 0.1 });
  assert("impôt = 10% du net avant impôt", approx(r.impot, r.netAvantImpot * 0.1, 0.5));
  assert("net après impôt < net en poche", r.netApresImpot < r.netEnPoche);
}

// --- Cohérence d'addition de la cascade ---
{
  const r = calculer({ tjm: 700, jours: 20, fraisPro: 300 });
  const somme = r.netAvantImpot + r.chargesSalariales + r.chargesPatronales + r.fraisGestion + 300;
  assert("net + charges + gestion + frais ≈ CA", approx(somme, r.ca, 1), `somme=${somme} CA=${r.ca}`);
}

console.log(`\nRésultat : ${passed} réussis, ${failed} échoués`);
if (failed > 0) process.exit(1);
