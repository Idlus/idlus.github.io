/* Outils de récolte 2.1.37 : outils 30 niveaux, gravures (pierres rares des combats), Maîtrise des ressources,
   Potion de récolte et apprenti récolteur du Monocompte.
   Lancer : node tests/outils.test.js */
"use strict";
const assert = require("assert");
const E = require("../js/engine.js");
require("../js/systems.js"); require("../js/maitrise_moteur.js"); require("../js/mono.js"); require("../js/outils.js");
const { CONSUMABLES, RES } = require("../js/data.js");
let seed = 7; E.setRng(() => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; });
let now = 1.8e12; E.now = () => now; E.protSpawn = () => {}; E.almMult = () => 1;
const run = (S, sec) => { let n = 0; for (let t = 0; t < sec; t += 10) { now += 10000; n += E.gatherTick(S, 10, { quiet: true }); } return n; };

// outils : 30 niveaux, +8 % jusqu'au 10 puis +3 %, nom et icône par palier, recettes valides
assert.strictEqual(E.TOOL_MAX, 30);
assert.strictEqual(E.toolPct(10), 80); assert.strictEqual(E.toolPct(30), 140);
for (const j of Object.keys(E.TOOL_TIERS)) {
  let prevKamas = 0;
  for (let L = 1; L <= E.TOOL_MAX; L++) {
    const [n, ic, from] = E.toolTier(j, L); assert.ok(n && ic && from <= L, `${j} ${L} : palier`);
    const R = E.toolRecipe(j, L); assert.ok(R.kamas > prevKamas, `${j} ${L} : prix croissant`); prevKamas = R.kamas;
    assert.ok(R.lvl <= 200, `${j} ${L} : niveau requis ≤ 200`);
    R.ing.forEach(([r, q]) => { assert.ok(RES[r], `${j} ${L} : ressource connue ${r}`); assert.ok(q > 0); assert.ok(!/Parchemin|Potion/.test(r), `${j} ${L} : pas de parchemin ni potion (${r})`); });
  }
  assert.strictEqual(E.toolTier(j, 1)[2], 1);
}
{ const S = E.newState("T", "iop"); S.jobs.paysan.lvl = 200; S.chars[0].job = { job: "paysan", res: "Blé", prog: 0 };
  const q0 = E.hitQty(S, S.chars[0]); S.tools.paysan = 30; const q30 = E.hitQty(S, S.chars[0]);
  assert.ok(Math.abs(q30 / q0 - 2.4) < 0.01, `outil 30 = ×2,4 (${(q30 / q0).toFixed(3)})`); }

// gravures : niveau d'outil requis, pierre consommée, effets cumulables
{ const S = E.newState("G", "iop"); S.tools.paysan = 12;
  assert.ok(E.engrave(S, "paysan", 0, "pro"), "pas de pierre : refus");
  S.res["Gravure de Secousse"] = 2; S.res["Gravure de Séisme"] = 1;
  assert.strictEqual(E.engrave(S, "paysan", 0, "pro"), null); assert.strictEqual(S.res["Gravure de Secousse"], 1);
  assert.ok(E.engrave(S, "paysan", 0, "pro"), "même gravure déjà en place");
  assert.strictEqual(E.engrave(S, "paysan", 1, "pro"), null); assert.ok(!S.res["Gravure de Secousse"], "pierre consommée");
  assert.ok(E.engrave(S, "paysan", 2, "sav"), "emplacement niveau 15 verrouillé avec l'outil 12");
  assert.deepStrictEqual(E.tgravFx(S, "paysan"), { find: 2, filon: 0, xp: 0 });
  assert.ok(Math.abs(E.findChance(S, "paysan") - 3 * E.FIND_CHANCE) < 1e-12, "trouvailles ×3 avec deux Prospecteur");
  S.tools.paysan = 20; assert.ok(E.engrave(S, "paysan", 3, "sav"), "emplacement 20 : grande pierre de la bonne gravure");
  S.res["Gravure d'Incendie"] = 1; assert.strictEqual(E.engrave(S, "paysan", 3, "sav"), null);
  assert.ok(Math.abs(E.tgravFx(S, "paysan").xp - 0.15) < 1e-12);
  const back = E.deserialize ? E.deserialize(E.serialize(S)) : JSON.parse(E.serialize(S));
  assert.deepStrictEqual((back.tgrav || {}).paysan, S.tgrav.paysan, "gravures sauvegardées"); }

// 3.2.0.2 : la gravure Savant compte pour l'artisanat (meilleur outil, pas la somme)
{ const S = E.newState("GC", "iop"); S.crafts.tailleur.lvl = 50;
  const x0 = E.craftXpOf(S, "tailleur", 50, 200); assert.strictEqual(E.tgravCraftXp(S), 0);
  S.tgrav = { paysan: ["sav", "sav", null, null, null, null], bucheron: ["sav", "pro", null, null, null, null] };
  assert.ok(Math.abs(E.tgravCraftXp(S) - 0.3) < 1e-12, "outil le plus Savant : 2 gravures = +30 %");
  assert.strictEqual(E.craftXpOf(S, "tailleur", 50, 200), Math.max(1, Math.round(x0 / 1 * 1.3)), "+30 % d'XP de fabrication");
  S.tgrav.mineur = Array(6).fill("sav"); assert.ok(Math.abs(E.tgravCraftXp(S) - 0.9) < 1e-12, "+90 % au plus"); }

// pierres de gravure : butin rare, seulement au-delà du niveau 20 / 80
{ const S = E.newState("D", "iop"); let small = 0, big = 0;
  for (let i = 0; i < 300000; i++) { const o = { res: {} }; E.tgravDrop(S, [{ lvl: 100 }], { offline: true }, o); for (const r in o.res) (RES[r].lvl >= 80 ? big++ : small++); }
  assert.ok(small > 60 && small < 145, `petites pierres ≈ 100 (${small})`); assert.ok(big > 30 && big < 95, `grandes pierres ≈ 60 (${big})`);
  const M = E.monoStart(E.newState("DM", "iop")); let nm = 0; for (let i = 0; i < 300000; i++) { const o = { res: {} }; E.tgravDrop(M, [{ lvl: 100 }], { offline: true }, o); nm += Object.keys(o.res).length; }
  assert.ok(nm > (small + big) * 0.3 && nm < (small + big) * 0.75, `Monocompte : moitié moins par victoire (${nm} pour ${small + big})`);
  let low = 0; for (let i = 0; i < 100000; i++) { const o = { res: {} }; E.tgravDrop(S, [{ lvl: 10 }], { offline: true }, o); low += Object.keys(o.res).length; }
  assert.strictEqual(low, 0, "rien sous le niveau 20");
  let mid = 0; for (let i = 0; i < 300000; i++) { const o = { res: {} }; E.tgravDrop(S, [{ lvl: 50 }], { offline: true }, o); for (const r in o.res) { mid++; assert.ok(RES[r].lvl < 80, "pas de grande pierre sous le niveau 80"); } }
  assert.ok(mid > 60, `petites pierres au niveau 50 (${mid})`); }

// les pierres ne tirent pas dans le générateur du moteur (combats rejoués avec une graine côté serveur, qui n'a pas ce fichier)
{ const S = E.newState("R", "iop"); let n = 0; const r0 = E.getRng(); E.setRng(() => { n++; return 0.5; });
  for (let i = 0; i < 1000; i++) E.tgravDrop(S, [{ lvl: 100 }], { offline: true }, { res: {} }); E.setRng(r0);
  assert.strictEqual(n, 0, "aucun tirage du générateur du moteur"); }
// Maîtrise des ressources : étoiles et bonus
{ const S = E.newState("M", "iop"); S.jobs.paysan.lvl = 50; const c = S.chars[0]; c.job = { job: "paysan", res: "Blé", prog: 0 };
  const q0 = E.hitQty(S, c); S.resMast = { "Blé": 999 }; assert.strictEqual(E.resMastStar(S, "Blé"), 0);
  E.resMastAdd(S, "Blé", 1); assert.strictEqual(E.resMastStar(S, "Blé"), 1); assert.ok(Math.abs(E.hitQty(S, c) / q0 - 1.05) < 1e-9, "bronze +5 %");
  S.resMast["Blé"] = 1e5; assert.ok(Math.abs(E.hitQty(S, c) / q0 - 1.15) < 1e-9, "or +15 %");
  const r0 = S.resMast["Blé"]; const got = run(S, 3600); assert.strictEqual(S.resMast["Blé"] - r0, got, "chaque récolte compte"); }

// Potion de récolte : Alchimiste 40, +20 % 1 h, pas de cumul avec le Bonbon
{ const S = E.newState("P", "iop"); S.kamas = 1e5;
  assert.ok(E.brewPotion(S), "Alchimiste trop bas"); S.jobs.alchimiste.lvl = 40;
  assert.ok(E.brewPotion(S), "ingrédients manquants");
  S.res.Ortie = 30; S.res.Sauge = 15; S.res["Trèfle à 5 feuilles"] = 8;
  assert.strictEqual(E.brewPotion(S), null); assert.strictEqual(S.cons.potion_recolte, 1); assert.ok(!S.res.Ortie);
  assert.ok(CONSUMABLES.potion_recolte.pct === 20);
  const b0 = E.bonus(S, "gather"); E.useConsumable(S, "potion_recolte"); assert.strictEqual(E.bonus(S, "gather") - b0, 20, "+20 %"); }

// apprenti : Monocompte seulement, 50 % du héros, contrat de 24 h, 3 jours au plus, s'arrête seul
{ const C = E.newState("C", "iop"); C.kamas = 1e9; assert.ok(E.appHire(C, "paysan"), "pas d'apprenti en Classique"); assert.strictEqual(E.appTick(C, 60), 0); }
{ const S = E.monoStart(E.newState("A", "iop")); const h = S.chars[0]; h.lvl = 100; S.kamas = 1e7; S.jobs.bucheron.lvl = 60; S.jobs.paysan.lvl = 60;
  assert.strictEqual(E.appCost(S), 400000);
  assert.strictEqual(E.appHire(S, "bucheron"), null); assert.strictEqual(S.kamas, 1e7 - 4e5); const A = E.appState(S); const r = A.res;
  assert.ok(Math.abs(A.until - now - E.APP.dur) < 1, "24 h");
  const app = run(S, 6 * 3600);
  // héros sur la même ressource pendant 6 h, pour comparer
  const H = E.monoStart(E.newState("H", "iop")); H.chars[0].lvl = 100; H.jobs.bucheron.lvl = 60; H.chars[0].job = { job: "bucheron", res: r, prog: 0 };
  const hc = H.chars[0]; const hero = 6 * 3600 / E.gatherPeriod(H, hc) * E.hitQty(H, hc);
  assert.ok(app / hero > 0.4 && app / hero < 0.6, `apprenti ≈ 50 % du héros (${app} pour ${Math.round(hero)})`);
  // le héros reste en chasse (pas de c.job) pendant que l'apprenti récolte
  assert.ok(!h.job, "le héros n'est pas retiré de la chasse");
  // changement de ressource gratuit
  const k0 = S.kamas; assert.strictEqual(E.appSet(S, "paysan"), null); assert.strictEqual(S.kamas, k0); assert.strictEqual(A.job, "paysan");
  // prolongation : jusqu'à 3 jours de contrat
  assert.strictEqual(E.appHire(S), null); assert.strictEqual(E.appHire(S), null); assert.ok(E.appHire(S), "plus de 3 jours : refus");
  // hors-ligne : un long tic s'arrête à la fin du contrat
  const left = (A.until - now) / 1000; now += (left + 10 * 3600) * 1000; const p0 = S.res[A.res] || 0;
  const got = E.gatherTick(S, left + 10 * 3600, { quiet: true }); const per = 3600 / E.gatherPeriod(S, { id: -9, cls: null, job: A }) * E.appQty(S);
  assert.ok(got > per * left / 3600 * 0.85 && got < per * left / 3600 * 1.15, `hors-ligne : récolte jusqu'à la fin du contrat seulement (${got} pour ~${Math.round(per * left / 3600)})`);
  assert.strictEqual((S.res[A.res] || 0) - p0, got);
  assert.ok(!E.appActive(S)); assert.strictEqual(run(S, 3600), 0, "plus rien après le contrat");
  const back = E.deserialize ? E.deserialize(E.serialize(S)) : JSON.parse(E.serialize(S));
  assert.strictEqual(back.mono.apps[0].job, "paysan", "apprenti sauvegardé"); }
// Monocompte : métier plafonné à 100, l'outil reste améliorable (niveau requis = 100, kamas × 1,5)
{ const S = E.monoStart(E.newState("O", "iop")); S.jobs.mineur.lvl = 100; S.tools.mineur = 20; S.kamas = 1e12;
  const R = E.toolCost(S, "mineur"); const C = E.toolRecipe("mineur", 21);
  assert.strictEqual(R.lvl, 100); assert.ok(C.lvl > 100); assert.strictEqual(R.kamas, Math.round(C.kamas * 1.5));
  R.ing.forEach(([r, q]) => (S.res[r] = q)); assert.strictEqual(E.upgradeTool(S, "mineur"), null); assert.strictEqual(S.tools.mineur, 21);
  S.mono.spec = ["mineur", null, null]; assert.ok(E.toolCost(S, "mineur").lvl > 100, "spécialité : niveau requis normal"); }
// apprenti : rappel 1 h avant la fin, message à la fin, pastille jusqu'à ce que la fin soit vue
{ const S = E.monoStart(E.newState("W", "iop")); S.chars[0].lvl = 50; S.kamas = 1e7; S.jobs.paysan.lvl = 30;
  E.appHire(S, "paysan"); const has = (t) => S.journal.some((j) => j.txt.includes(t));
  assert.strictEqual(E.appAlert(S), 0); run(S, 23 * 3600 + 60); assert.strictEqual(E.appAlert(S), 1, "pastille la dernière heure"); assert.ok(has("Plus qu'1 h"), "rappel 1 h avant");
  run(S, 3600); assert.strictEqual(E.appAlert(S), 2, "pastille contrat fini"); assert.ok(has("est terminé"), "message de fin");
  E.appSeen(S); assert.strictEqual(E.appAlert(S), 0, "pastille retirée une fois vue");
  E.appHire(S); assert.strictEqual(E.appState(S).w, 0, "nouveau contrat : rappels remis à zéro"); }
// ticket #146 : un métier de récolte au niveau 200 garde l'XP en plus (classement) ; seul un plafond sous 200 (Monocompte) la bloque
{ const S = E.newState("T", "iop"); S.jobs.paysan.lvl = 200; S.jobs.paysan.xp = 40e6; S.chars[0].job = { job: "paysan", res: "Blé", prog: 0 };
  run(S, 600); assert.strictEqual(S.jobs.paysan.lvl, 200); assert.ok(S.jobs.paysan.xp > 40e6, `XP au-delà du 200 conservée (${S.jobs.paysan.xp})`);
  const M = E.newState("M", "iop"); M.mono = { spec: [] }; M.jobs.paysan.lvl = 100; M.jobs.paysan.xp = 0; M.chars[0].job = { job: "paysan", res: "Blé", prog: 0 };
  run(M, 3600); assert.strictEqual(M.jobs.paysan.lvl, 100); assert.ok(M.jobs.paysan.xp < E.jobXpNeed(100), "Monocompte hors spécialité : bloqué au 100"); }
{ const S = E.newState("T", "iop"); S.jobs.paysan.lvl = 200; S.jobs.paysan.xp = 110589;
  assert.strictEqual(E.addJobXp(S, "paysan", 4e8), 4e8); assert.strictEqual(S.jobs.paysan.xp, 110589 + 4e8, "XP rendue au 200");
  S.jobs.bucheron.lvl = 1; S.jobs.bucheron.xp = 0; E.addJobXp(S, "bucheron", E.jobXpNeed(1) + E.jobXpNeed(2)); assert.strictEqual(S.jobs.bucheron.lvl, 3, "l'XP rendue fait monter le métier");
  assert.strictEqual(E.addJobXp(S, "inconnu", 5), 0); assert.strictEqual(E.addJobXp(S, "paysan", -5), 0); }
console.log("outils : OK");

// 2.2.9 « Flotte d'apprentis » : 5 apprentis, un par métier, déblocage niveau + quête + kamas, rangs, niveaux, talents
{ const S = E.monoStart(E.newState("F", "iop")); S.chars[0].lvl = 200; S.kamas = 1e9; Object.keys(S.jobs).forEach((j) => (S.jobs[j].lvl = 80));
  // ancienne sauvegarde : S.mono.app repris comme 1er apprenti
  S.mono.app = { until: now + 3600e3, job: "paysan", res: "Blé", prog: 0, w: 0 }; delete S.mono.apps;
  assert.strictEqual(E.appList(S).length, 1); assert.strictEqual(E.appState(S).job, "paysan"); assert.ok(!S.mono.app, "ancien apprenti migré");
  assert.ok(/Quête/.test(E.appUnlock(S, 1)), "quête requise"); assert.ok(E.appUnlock(S, 2), "dans l'ordre");
  S.mono.appRes = 2000; const k0 = S.kamas; assert.strictEqual(E.appUnlock(S, 1), null); assert.strictEqual(k0 - S.kamas, 300000);
  assert.ok(/travaille déjà/.test(E.appHire(S, "paysan", null, 1)), "un apprenti par métier");
  assert.strictEqual(E.appHire(S, "mineur", null, 1), null);
  // rangs : rythme et contrat
  assert.strictEqual(E.appCost(S, 1), 800000); assert.strictEqual(E.appRankUp(S, 1), null); assert.strictEqual(E.appRate(E.appGet(S, 1)), 0.55); assert.strictEqual(E.appCost(S, 1), 880000);
  const r0 = run(S, 3600); assert.ok(r0 > 0);
  // 3e : 3 métiers au niveau 60 (ok) ; 4e : 50 000 ressources ; 5e : un apprenti niveau 9
  assert.strictEqual(E.appUnlock(S, 2), null); S.mono.appRes = 50000; assert.strictEqual(E.appUnlock(S, 3), null);
  assert.ok(/Quête/.test(E.appUnlock(S, 4))); E.appGet(S, 1).h = 240; assert.strictEqual(E.appLvl(E.appGet(S, 1)), 9); assert.strictEqual(E.appUnlock(S, 4), null);
  assert.strictEqual(E.appList(S).length, 5); assert.ok(E.appUnlock(S, 5), "5 au plus");
  // talents : niveau requis, premier choix gratuit, changement payant, effets
  const A = E.appGet(S, 1); E.appSeen(S); assert.strictEqual(E.appAlert(S), 3, "talent à choisir signalé");
  const k1 = S.kamas; assert.strictEqual(E.appTalent(S, 1, 9, 1), null); assert.strictEqual(S.kamas, k1); assert.ok(Math.abs(E.appRate(A) - 0.6) < 1e-9, "Maître : +5 %");
  assert.strictEqual(E.appTalent(S, 1, 9, 0), null); assert.strictEqual(k1 - S.kamas, E.APP_RESPEC); assert.strictEqual(E.appMaxDays(A), 5, "Fidèle : 5 jours");
  const c0 = E.appCost(S, 1); E.appTalent(S, 1, 6, 1); assert.strictEqual(E.appCost(S, 1), Math.round(c0 * 0.85), "Économe");
  const B = E.appGet(S, 2); assert.ok(E.appTalent(S, 2, 3, 0), "niveau 3 requis");
  // Studieux : +10 % d'XP de métier (même graine)
  const xp = (tal) => { const T = E.monoStart(E.newState("X", "iop")); T.chars[0].lvl = 100; T.kamas = 1e9; T.jobs.bucheron.lvl = 60; T.jobs.bucheron.xp = 0; E.appHire(T, "bucheron"); if (tal) { E.appState(T).h = 24; E.appTalent(T, 0, 3, 0); } seed = 5; run(T, 1800); return T.jobs.bucheron.xp; };
  const x0 = xp(false), x1 = xp(true); assert.ok(Math.abs(x1 / x0 - 1.1) < 0.02, `Studieux +10 % (${x0} → ${x1})`);
  // niveaux : heures de travail
  const T = E.monoStart(E.newState("L", "iop")); T.chars[0].lvl = 50; T.kamas = 1e9; T.jobs.paysan.lvl = 20; E.appHire(T, "paysan"); run(T, 7 * 3600);
  assert.strictEqual(E.appLvl(E.appState(T)), 2, "niveau 2 après 6 h de travail");
  // tout prolonger
  E.appHire(S, "bucheron", null, 2); const k2 = S.kamas, tot = E.appHireAllCost(S); assert.ok(tot > 0); assert.strictEqual(E.appHireAll(S), null); assert.strictEqual(k2 - S.kamas, tot);
  // Classique : rien
  const C = E.newState("C", "iop"); assert.deepStrictEqual(E.appList(C), []); assert.ok(E.appUnlock(C, 1)); }
