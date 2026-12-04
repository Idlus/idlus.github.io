# Idlus

Idle / autobattler inspiré de DOFUS, jouable dans le navigateur (PC et mobile).
Vos héros combattent automatiquement : à vous d'optimiser leur équipement, leurs sorts et leurs stratégies.

**Jouer :** https://idlus.github.io/ (installable sur téléphone et PC)

**Discord :** https://discord.gg/9ApPgWjPUM

La version de test (`/beta/`) est fermée depuis le 14/10/2026 : l'adresse renvoie vers le jeu (un lien `?code=` suit) et son service worker se désinstalle. La partie de test se lance depuis le panel admin du jeu public.


## 3.2.0.2 « Savant à l'atelier »

- Demande de Mathis (29/11, « ajoute pour les métiers de craft aussi ») : la gravure Savant (+15 % d'XP par gravure) s'applique aussi à l'XP d'artisanat. Règle : `E.tgravCraftXp` (js/outils.js) = bonus Savant de l'outil de récolte le plus gravé Savant (le meilleur, pas la somme : 5 outils × 6 gravures feraient +450 %), soit +90 % au plus, multiplié dans `E.craftXpOf`. Affiché sur la fiche de recette. Tests : `tests/outils.test.js`.

## 3.2.0.1 « Défi d'adieu relevé »

- Mathis (25/11, « plus long », choix 7 jours + objectifs doublés) : 600 combats, 10 donjons, 40 boss, 6 coffres, visite de la page ; fin le 2/12 à 12 h.

## 3.2.0 « Idlus passe le relais à Diablofus »
- Demande de Mathis (22/11) : clore le développement d'Idlus pour se consacrer à Diablofus. Maquette « Relais vers Diablofus », choix du 25/11 : 1A 2A 3A+B 4A 5C 6A.
- Page « Diablofus » (`js/relais.js`, `DX.pages.diablofus`) dans le rail PC, le menu complet, le menu du téléphone, Aide et la recherche ; bannière fermable sur l'accueil (`S.settings.relaisBanX`). Images dans `assets/relais/`.
- Récompenses de Vétéran (2A, 3A+B) : Bronze (héros niv. 50) titre « Vétéran d'Idlus » + 300 Ogrines, Argent (niv. 200) ornement « Feuille d'Idlus » + 700, Or (stasis 6 ou 6 Dofus) auréole « Émeraude d'Idlus » + 1 500. `E.veteranOf` (`js/adieu.js`).
- Code personnel (4A) : fonction record, mode `{ veteran: 1 }` : relit les parties validées des trois serveurs (`veteran_parties`), garde la meilleure, écrit `public.veterans` (`veteran_set`, palier jamais en baisse) et rend le code `IDLUS-XXXX-XXXX-XXXX`. Diablofus lit le palier avec `veteran_lookup(code)` (anon, palier et défi seulement). `supabase/relais.sql`.
- Défi d'adieu (5C, `js/adieu.js`) : 7 jours (`E.ADIEU.from/to`, du 25/11 11 h au 2/12 12 h), objectifs doublés en 3.2.0.1, 5 objectifs comptés par `E.emit` ; réussi = `S.adieu.done`, lu par le serveur ; titre « Témoin du Dernier Portail » dans Diablofus.
- Annonce (6A) : mode entretien annoncé dès l'ouverture du défi.
- Tests : `tests/adieu.test.js`.

## 3.1.11 « Objet suivi sans cadenas »
- Retour Discord de SegFault (14/11) : le cadenas automatique de la 3.1.4 était pénible. js/engine.js : l'objet suivi obtenu reçoit `it.suivi = 1` au lieu de `locked` ; `E.applyAuto` et `E.recySafe` (Recycleur automatique et en lot) le gardent ; vente, bris et échange à la main restent libres. Tests : tests/drops2.test.js, tests/objet_suivi_ui.test.js.

## 3.1.10 « Retour à la nouvelle vue »
- Question de SegFault (14/11, Éternel, niv. 200) : « pas moyen de passer de la vue de combat détaillée à la nouvelle vue ? ». Bug : le bouton « Vue détaillée » de la 3.0 n'avait pas de retour, il fallait recharger la page. La vue détaillée a maintenant un bouton « ← Nouvelle vue » (js/ui.js `renderCombat`), et le bouton Combat du menu ramène aussi au tableau. Test : tests/vue_combat_retour_ui.test.js.

## 3.1.9 « Les espaces à venir »
- Question de Mathis (14/11) : « il manque plein d'onglets en Saison 1 ? ». Pas un bug : la 3.0 ouvre les espaces au niveau du meilleur héros (Artisanat 5, Collection 10, Marché 15, Joueurs 20 ; tout ouvert pour les anciens comptes `v3all` et le Monocompte), mais les espaces fermés étaient invisibles. js/v3.js `V3.lockHtml` (rail, menu complet « Bientôt », menu Plus du téléphone) les montre grisés avec « niv. X » ; un clic (`v3lock`, `V3.lockTell`) dit le niveau et les pages. La Saison 1 n'a en plus pas L'Ascension (choix 19A).

## 3.1.8 « Le ×2 du Chantier bien visible »
- Retour d'Aglouglou (14/11, Éternel, niv. 200) : « j'ai l'impression d'avoir le même taux par heure qu'avant le Chantier ». Vérifié sur sa partie (lecture seule) : le ×2 s'appliquait bien en jeu (heures de 08 h à 10 h UTC 2 à 3 fois au-dessus de la veille). Deux défauts : (1) à l'ouverture de la page, l'absence était calculée avant la première réponse du serveur (4 s), donc sans le ×2 ; js/chantier.js garde le dernier Chantier connu (`idlus-chantier-bonus`, début et fin par serveur, `E.chEnd`) et, hors ligne, le ×2 vaut au prorata de l'absence couverte (`E.chFrac`). (2) L'XP/h de la zone était une moyenne depuis la première visite : js/engine.js `E.ZONE_WIN_S` (1 h de jeu) allège les anciens combats ; pastille ×2 sur l'XP/h pendant le Chantier (`chX2`), ligne dans la liste des bonus. Test : tests/chantier_x2.test.js. tools/enquete_joueur.js montre l'XP heure par heure et le rendement des zones.

## 3.1.7 « Un Recycleur plus fin »
- Idée Discord de SegFault (2 000+ Rayonnants), maquette choisie par Mathis 1A 2A 3B : le Recycleur a deux cadres de règles, objets normaux et Rayonnants (niveau `rLvl`, jet de base `rQ`, bonus Rayonnant sous `rBon` %), meilleur Rayonnant de chaque objet gardé (`rKeep`), case Parfaits à part (`perf`). L'ancienne case `rare` est reprise dans les nouveaux réglages (`E.recyCfg`). Confirmation détaillée quand des Rayonnants partent. Le recyclage automatique suit aussi les règles des Rayonnants (3B).
- Correction (`E.isPerfect`) : un Rayonnant se compare à son propre maximum (max + bonus) ; avant, environ 1 Rayonnant sur 4 comptait comme Parfait sans jet à 100 %.

## 3.1.6 « Zones de chasse favorites »
- Idée Discord de SegFault : étoile ☆ sur chaque sous-zone (liste des régions, section Favoris, fiche de zone), section « ★ Favoris » en haut de la page Monde (carte et liste, tous filtres de niveaux). js/ui.js : `favPanel`, `subRow`, `favBtn`, action `favzone` ; sauvegarde `S.favZones` (12 au plus), rien côté serveur.

## 3.1.5 « Ta tête et tes couleurs »
- Ondwuin (ticket #199, 13/11) : changer de tête ou de couleurs ne faisait rien. Cause : js/ui.js `lookUrl`, une coiffe, une cape (hors ITEM_SKINS, soit presque toutes au-delà du niveau 50) ou un bouclier d'apparat fait dessiner le héros par DofusDB avec la tête et les couleurs d'origine. Corrigé : `c.lookPrio = "tete"` montre la tête et les couleurs (ces objets-là ne se voient pas) ; choix « Sur le héros » dans la fiche Apparence (`lookPrioHtml`, `lookBlockers`), mis tout seul quand on change de tête ou de couleurs (`lookPrioAuto`, avec un message). Fiche publique : `lp` (js/verify.js). css/style.css : les pastilles des palettes ne prennent plus le style des interrupteurs `.sw`. Test : tests/apparence_tete_ui.test.js.

## 3.1.4 « L'objet suivi arrive bien »
- Ticket #198 (hattoryz) : l'objet suivi tombé (jauge pleine ou tirage normal) pouvait être brisé aussitôt par le tri automatique (doublon, jet bas) ou partir au Recycleur / trop-plein, donc le joueur ne recevait rien. js/engine.js : `E.dropGive(…, suivi)` le verrouille (`locked`), saute `applyAuto` et lance le grand pop-up ; `S.track.n` / `S.track.at` comptent chaque obtention ; `E.trackPct` arrondi vers le bas. js/ui.js : fiche « Obtenu N fois », pop-up « Objet suivi obtenu ». Tests : tests/drops2.test.js, tests/objet_suivi_ui.test.js.
## 3.1.3 « Le Songe ne traîne plus »
- Retour Discord de SegFault (+1 Aglouglou) : 40 s en manuel contre 4 min 40 en automatique. js/songe.js : `E.EXP_AUTO_MS` et `E.EXP_DOOR_MS` 5 s → 1,5 s (simulation Rêve en boucle, 3 h, 4 équipes : +7 à +16 % de kamas et d'XP par heure ; hors-ligne et rejeu du classement inchangés). js/songeui.js : avec Auto, la fiche de choix ne s'ouvre plus seule ; ouverte par le joueur (`ui.hold`), le choix auto attend.

## 3.1.2 « Exos de forgemagie jusqu'au bout »
- Forgemagie : exo et over atteignables jusqu'au maximum affiché (chance qui descend jusqu'à 3 % au lieu de 0 % vers la moitié, choix A de Mathis). Un objet trop chargé (plus de 130 % de son poids) refuse l'exo avec une explication.

## 3.1.1 « Les dernières finitions »
- Mathis (14/11) : « corrige les limites aussi ». js/v3.js `V3.dedupe` (MutationObserver sur #main et #subnav) : le premier titre h1/h2 de la page qui répète le cadre `.v3ph` reçoit `.v3dup` (masqué), le cadre prend le nom le plus long. js/ui.js : le cadre nomme la page ouverte (`navPage(k)` avant `navPage(kk)`). css/v3.css : Journal des quêtes sans colonne `.qj-journal` en V3, familles en onglets soulignés, pages en pastilles.

## 3.1.0 « Une interface au propre »
- Mathis (13/11, maquette https://claude.ai/artifact/SBLHHVDvXxdirhjxpxH6WX) : 1A 2A 3A 4A 5A 6A 7A. js/v3.js : bandeau #v3band sur chaque page hors combat (PC compris, `wide` toujours faux), plus de colonne de combat à 1180 px ; `quitBtn()` partagé (tableau et bandeau) ; tête du tableau avec « Fiche du donjon » ; espaces sans « Sac » (Objets, Plan, Maîtrise, Garde-robe, Dofus, Builds dans Équipe) ; barre du téléphone Havre-Sac, Aventure, Combat, Équipe, Plus. js/ui.js : `barOne()` (barre unique en V3 même avec Affichage détaillé), en-tête de page `.v3ph` (titre, NAV_DESC, Guide et épingle) sous le bandeau des onglets. css/v3.css : onglets de page soulignés, chat en colonne de 860 à 1099 px, cadre `.v3ph`.

## 3.0.7 « La Brèche repart de zéro »
- Mathis (13/11) : « remet à zéro les records de brèche avec une excuse ». js/songe.js `E.BR_RZ` : une fois par partie (E.songe), record de la semaine (`brw.d`) et de toujours (`cnt.brBest`) à 0, paliers reçus gardés ; une course commencée avant (`X.rz` absent) ne compte plus. js/verify.js : `meta.brk.z = 1`. supabase/ascension.sql (et tranche s1) : le classement n'accepte que `z = 1`. Étape serveur « breche-zero » (tools/serveur/breche_zero.sql) : copie des lignes dans `asc_scores_breche_1311`, puis suppression du classement « breche » (Éternel et Saison 1).

## 3.0.6 « La Brèche a un fond »
- luz (13/11) : étage 3860, 1er du classement, « Pas de connexion au serveur ». Cause : js/songe.js, les petits bonus des salles (`X.minor`, E.SG_MINOR) s'additionnaient à chaque combat sans plafond (dégâts subis en moins, résistances) ; en plus les PV des monstres ne montaient qu'en ligne droite au-delà de la stasis 10, et `X.nodes` gardait chaque étage (partie trop lourde). Corrigé : `E.brMinorCap` (10 × la valeur), `E.brMonMult` (comme E.stasisMult), étages passés remplacés par 0. Simulation (`--breche`) inchangée pour les équipes normales. Le record de la semaine de luz n'est pas touché sans l'accord de Mathis.

## 3.0.5 « Le Havre-Sac revient »
- Getget (13/11) : téléphone + Affichage détaillé, plus de Havre-Sac (la barre détaillée cache le logo, le menu du bas de la 3.0 n'a pas de Havre-Sac). css/v3.css : le logo reste visible sous 860 px. Le tableau de combat (js/v3.js boardHtml) n'avait pas « Quitter le donjon » / « Rentrer » : bouton navquit à côté de « Vue détaillée ».

## 3.0.4 « La Brèche se remplit »
- Mathis (13/11, maquette https://claude.ai/artifact/KGfcwwoSnctAxt3prngcTa) : 1A 2A 3B 4A 5A. js/v3.js brHtml (puits, paliers, dernière course, top 3 + ta place, course sur la page avec le choix en attente via SGUI.pend), js/songe.js E.BR_PAL (paliers de la semaine, `wk.pal`) et E.brBossAt, css/v3.css `.brx-*`. Simulation (`node tools/simulate.js --breche`) : bon équipement ~4 paliers sur 5, sans équipement ~0.

## 3.0.3 « Le défilement reste »
- Un clic dans une page ne fait plus revenir les listes et le bandeau des onglets en haut ou à gauche (signalé par Tocqueville).

## 3.0.2 « Le chat à côté »
- Mathis (13/11) : « il faut modifier le tchat aussi sinon ça coupe les menus ». css/v3.css : la grille combat + panneau seulement sans chat ouvert ; chat ouvert, la page est seule (bandeau du combat en haut, js/v3.js `wide`) ; entre 1100 et 1279 px, la page laisse 400 px au chat. #main est le conteneur des règles « écran étroit » partout (css/v3cq.css).

## 3.0.1 « Le nouvel écran pour tous »
- Mathis (13/11) : « uniquement le nouvel affichage, plus l'ancien ». js/v3.js `V3.on()` vrai pour tout le monde, l'option « Essayer Idlus 3.0 » est retirée ; l'ancien écran ne reste que pour les tests automatiques de l'ancien affichage (`navigator.webdriver` sans `window.__IDLUS_V3`).
- js/hebdo.js : les objectifs de la semaine comptent pour tous.

## 3.0.0 « Idlus 3.0 »
- Nouvel écran en option (`S.settings.v3`, js/v3.js + css/v3.css) : 8 espaces, tuto, pages Brèche, Semaine, Chantier, Boutique, Plan, Routines.
- La Brèche (js/songe.js, `S.exp.breche`) : mode d'équipe sans fin sur le moteur du Songe, réglé par `node tools/simulate.js --breche` ; classement « breche » (meta.brk, supabase/ascension.sql).
- Objectifs de la semaine (js/hebdo.js), Boutique de la semaine (js/boutique.js), Foire complète (js/foire.js), postures et réflexes (engine.js).
- Chantier du serveur (js/chantier.js, supabase/chantier.sql, supabase/mono_chantier.sql ; étape « chantier-installer »).
- Fermeture de l'HdV Classique et Monocompte (js/market.js `M.closed`, supabase/hdv_fermeture.sql, supabase/mono_hdv_fermeture.sql ; étape « hdv-fermer », une seule fois).

## 2.2.14.21 « Partie restaurée protégée »
- 12/11, restauration de la partie S1 d'Eronny : la partie remise gardait la marque du dernier envoi de l'appareil (`meta.pid`) ; son jeu resté ouvert l'a prise pour un de ses envois et l'a remplacée une minute après.
- js/online.js : `ON.ownPush` ignore une partie marquée `meta.remise` (panel ou outil) : le jeu affiche le conflit au lieu d'écraser. tools/serveur/restaurer_eronny_s1.sql retire aussi `pid` (restauration refaite à 21h08).

## 2.2.14.20 « Chaque serveur garde sa partie »
- Bug signalé par Eronny (12/11) : en créant une « Nouvelle partie » de l'Éternel depuis l'écran des parties, le choix du serveur de la création du héros réapparaissait avec la Saison 1 cochée d'avance ; « Commencer l'aventure » repartait alors de zéro dans sa partie de saison existante (envoi en ligne compris).
- js/ui.js : ce choix ne s'affiche plus quand le serveur a été choisi sur l'écran des parties ; un serveur où le compte a déjà une partie (sur l'appareil ou en ligne) n'y est plus proposé ; la création d'un héros refuse de remplacer une partie existante. tests/s1_pas_ecrasee_ui.test.js (PC et téléphone, échouait avant la correction).
- Étape « enquete-sauvegarde-s1 » (lecture seule) du workflow Serveur OVH : dates, niveaux et kamas des parties et copies du jour d'un joueur sur les deux serveurs.

## 2.2.14.19 « Sécurité renforcée »
- Mathis (11/11, « vérifie qu'il n'y ai pas de faille dans le jeu pour accéder a mes données », puis « ok pour csp ») : audit de sécurité (rien ne permettait de lire les données d'un autre joueur ni le panel).
- index.html : règle CSP (scripts du jeu seulement, connexions vers le serveur OVH et DofusDB seulement) ; les `onerror=`/`onload=` écrits dans le HTML sont remplacés par des attributs (`data-fb`, `data-oe="h"`, `data-dbload`) lus par un gestionnaire unique (js/ui.js). tests/csp.test.js (dans `npm run check`).
- Serveur (déjà en ligne) : inscription par téléphone sans SMS fermée (étape « inscription-telephone », 0 compte concerné) ; droits d'écriture par défaut retirés pour les futures tables (supabase/droits.sql).

## 2.2.14.18 « Ombrelune Studio »
- Mathis (11/11, page Ombrelune Studio, choix 5A + 5C) : page du studio (ombrelune-studio.github.io) qui réunit Idlus et Diablofus ; carte « Découvre aussi Diablofus » et signature « Un jeu Ombrelune Studio » sur l'écran des serveurs et dans Aide.

## 2.2.14.17 « Changement de classe offert »
- Mathis (10/11, « tu peux donner un changement de classe gratuit a tout les joueurs et l'annoncer ? ») : E.CC_GIFTS (js/engine.js) ; chaque partie reçoit une fois chaque cadeau au chargement (E.ccGiftSync dans E.deserialize, S.ccGot, S.ccTok) avec un message de connexion. Le jeton ne sert que si le changement serait bloqué (prix, délai de 7 jours, une fois par saison au Monocompte) ; c.cc.n n'augmente pas (le prix suivant ne double pas), c.cc.g compte les cadeaux. Rien côté serveur. Pour un futur cadeau : ajouter une date dans E.CC_GIFTS.

## 2.2.14.16 « Top 2 des votes : Maîtrise ×2 aussi »
- Ticket #197 (Nerisia, « XP et butin x2 ne fonctionnent pas », même XP/h en donjon) : giveRewards divise exprès le ×2 de l'événement pour un héros au niveau 200 (XP de Maîtrise jamais doublée par un événement, règle des week-ends de saison). Le butin passe bien par E.evMult("drop") en donjon. Mathis (carte, 10/11 18:49Z) : doubler aussi la Maîtrise pour cet événement → E.EVENT.mt (le ×2 n'est plus retiré au niveau 200 quand mt est vrai) ; week-ends de saison inchangés. Pastille et détail des bonus le disent.

## 2.2.14.15 « Maîtrise sans limite »
- Mathis (10/11, « enlève la limite d'xp des maitrise sur les serveurs Saison 1 ») : plus de plafond de Maîtrise par manche en Classique · Saison 1 (E.S1C.mtCap null, avant 50/100/150/250 ; E.s1cMtCap = Infinity). L'activité « XP au plafond de Maîtrise » (4 Fragments/jour) disparaît (DAYMAX 26 → 22, quota hebdo de 100 inchangé) ; l'XP gardée en réserve (S.s1c.bank) est versée au prochain tick. Éternel et Monocompte n'avaient pas ce plafond. Rien côté serveur (le Bouclier, en pause, ne connaît pas ce plafond). Le ×2 XP en cours ne double pas la Maîtrise (divisé au niveau 200), inchangé.

## 2.2.14.14 « Top 2 des votes »
- Mathis (09/11 « 1 jour d'xp et drop x2 pour le top 2 », 10/11 « le top 2 est atteint ») : E.EVENT « Top 2 des votes » XP et butin ×2 du 10/11 13:00Z au 11/11 14:00Z (remplace l'ancien événement terminé de la Semaine de la Maîtrise ; un événement prévu à la main passe avant le Week-end du Temps de la Saison 1, qui commence le 13/11, donc pas de chevauchement). Code TOP2VOTES créé (tools/serveur/codes_top_votes.sql, étape code-top2 du workflow Serveur OVH).

## 2.2.14.13 « Sauvegarde en ligne plus légère »
- SegFault (S1, 09/11) : « Le serveur sauvegarde à chaque modification ? Deux instances, mon PC monte parfois à 32 Mbps d'upload. » Mesuré (étape « taille-sauvegardes » du workflow Serveur OVH, tools/taille_sauvegarde.js) : envoi complet toutes les 60 s + à chaque action en ligne, partie médiane 260 Ko en S1, 1,3 Mo pour les plus grosses (SegFault 711 Ko) ; objets 43 %, seenDrops 16 % ; gzip ×4,5. Les 32 Mbps sont la pointe d'un envoi de ~0,2 s, pas un débit continu (≈ 100 kbit/s en moyenne par partie). Nouveau : partie 1, S1 et Monocompte envoyées compressées (CompressionStream gzip) par les fonctions « record » (nouveau { push }, écrit via push_save avec le jeton du joueur puis Bouclier dans le même appel : un aller-retour de moins) et « mono » (readBody reconnaît le gzip, 32 Mo max décompressé). Fonction d'avant ou en erreur : envoi direct comme avant (10 min) ; réseau coupé : pas de second envoi (1.0.10.2). Onglet caché : envoi auto toutes les 3 min ; envoi auto sauté si la partie n'a pas changé. Test : tests/online.test.js (envoi compressé dans le scénario principal).

## 2.2.14.12 « Monter l'Éveil d'un légendaire »
- Mathis (09/11, Monocompte) : fiche du Diadème de Canymède « Encore 1 copie pour l'Éveil II. Tu en as 7 dans le sac » sans trouver comment monter l'Éveil. Le bouton « Fondre une copie » était en bas de la fiche (sous les caractéristiques) et prenait la première copie venue, même rangée dans une tenue (E.inGear, aussi les tenues gardées des mercenaires en Mono) → refus. Nouveau : E.legSpare (copies libres / dans une tenue) et l'action E.legFuseUp (jusqu'à l'Éveil suivant ou jusqu'au V), boutons juste sous la ligne des copies, texte qui compte les copies libres et nomme celles bloquées. Test tests/legendaires.test.js §6.

## 2.2.14.11 « Partie reprise d'un autre appareil »
- #193 (Fulfutor) : après « Charger » la partie plus récente du PC sur téléphone, aucun résultat des 10 h. Reproduit : PC éteint, l'absence est bien comptée ; jeu resté ouvert sur le PC (même caché, 2.2.12.4), les heures y sont jouées en direct et envoyées chaque minute, la partie chargée est à jour et rien ne s'affichait. takeRemote garde la partie d'avant de l'appareil (takenFrom) ; sans absence, devGainSheet montre les gains faits ailleurs (kamas, niveaux, objets, monstres, ressources). Test : section 13 de tests/online.test.js.

## 2.2.14.10 « Fabrication en série sans gel (suite) »
- Mathis (08/11, vidéo + sauvegarde de Segfault) : ×1000 figeait encore ~6 s. Cause : craftXp appelait E.mtOwn (donc E.mtFx, dont la clé de cache coûte cher) pour chaque héros à chaque exemplaire. craftArt mémorise le bonus Artisan pendant E.achHold. Mesure sur la partie de Segfault (19 héros) : tâche de 13,3 s → 0,18 s.

## 2.2.14.9 « Vendre plusieurs en Monocompte »
Héros › Inventaire › Ressources : le bouton « Vendre plusieurs » arrive en Monocompte. Sans vente directe, la sélection part au marchand (30 % de la valeur), permis sous le Serment de fer.

## 2.2.14.8 « Butin utile »
- Les 630 ressources de monstres qui ne servaient à aucune recette ne tombent plus (liste : `node tools/build_sans_recette.js`, dans js/data.js). Les stocks restent et gardent leur prix ; commandes du jour, Almanax et quêtes se rabattent sur des ressources utiles.

## 2.2.14.7 « Forgemagie fluide »
- Mathis (08/11, « le serveur lag trop pour spam les runes ») : aucune rune ne passe par le serveur, le lag venait du redessin complet de la page Forgemagie (liste de 120 objets, filtres) à chaque rune. `fmPatch()` (js/ui.js) ne met à jour que l'établi (#fmbench, morphTo), les lignes de la liste qui changent (fmRowArr/fmRowsLast) et la barre des métiers ; redessin complet si l'objet devient Parfait. Mesure (400-900 objets) : 50-90 ms → 15-25 ms par rune. Test tests/forgemagie_fluide_ui.test.js.

## 2.2.14.6 « Fabrication en série sans gel »
- Mathis (08/11) : craft ×1000 figeait ~4 s. E.craftMany pose E.achHold : systems.js saute checkAch et archis.js saute advance pour « craft »/« brk » pendant la série, puis E.refreshArchis + E.checkAch une fois à la fin. Mesure (sac 3 000 objets, ×1000) : 817 → 117 ms, avec « Recycler aussitôt » 1 349 → 129 ms.

## 2.2.14.5 « La carte de Likie »
- Album de cartes : nouvelle carte Héros d'Idlus pour Likie (Énutrof sur une pile de kamas, coffre vivant, décor du Rituel de Kabahal). Likie l'a d'office ; 1 booster sur 50 contient un héros.

## 2.2.14.4 « La carte de Xener »
- Mathis (08/11) : cartes Héros d'Idlus à part (`apart: 1` dans E.CARTE_HEROS, js/cartes.js) : legende_xener (normale + brillante) et legende_xener_alt (sans brillante, `nob`). Jamais dans les boosters (pick saute les cartes à part) ; offertes par code cadeau avec le nouveau type E.GIFT_X.carte (« Carte d'album (à part) » dans le panel ; id `legende_xener`, `legende_xener/b`, `legende_xener_alt`). Rangées dans S.gcards, hors album de saison : ni échangeables, ni réductibles, ni à l'HdV. Brillante unique = code à 1 utilisation. Xener les a d'office.

## 2.2.14.3 « Serveur allégé »
- Mathis (08/11, « on peux faire en sorte que le cpu et la mémoire baisse ? », choix 1 et 2) : mesure du serveur (tools/serveur/consommation.sh) : les fonctions serveur prennent 72 % d'un cœur et 1,8 Go (≈ 2 600 appels « record » et 1 100 « mono » par heure, un par envoi de partie). js/ui.js : envoi automatique toutes les 60 s (PUSH_MS, 30 s avant), donc deux fois moins d'appels aux fonctions et d'écritures dans la base ; sauvegarde locale toujours toutes les 15 s, envoi aussi en quittant l'onglet ou le jeu.
- supabase/functions/mono/index.ts : depuis la pause du Bouclier (07/11), accept, ops et reg étaient tombés dans un commentaire ; la règle Ironman ne voyait plus les ventes et échanges du serveur. Remis.
- Serveur OVH, étapes `consommation` (lecture seule), `alleger-services` / `rallumer-services` (tools/serveur/alleger.sh) : Studio, pg-meta, Storage et imgproxy arrêtés le 08/11 (non exposés ou vides, ≈ 0,5 Go).
- tests/online.test.js : la page des classements est redessinée après le faux passage en Monocompte (un envoi pouvait tomber pendant).

## 2.2.14.2 « Défi de la mutation en solo »
- Choix de Mathis (08/11, suite du #186) : le défi de la mutation de la semaine (js/monoplus.js, E.emit « dungeon ») compte les donjons de stasis 7+ faits seul ou en groupe ; pas ceux de l'absence (offline). Même gain (20 Éclats, activité « mut », borne serveur de 20 par semaine inchangée). Test dans tests/monoplus.test.js (4).

## 2.2.14.1 « Autocollants du chat »
- Chat (signalé par Mathis, PC, salon Saison 1) : la grille des autocollants (.ch-stp, css/garderobe.css) n'avait pas de hauteur maximale. Avec 36 autocollants elle écrasait la liste des messages et le bas était coupé par le panneau. Elle est limitée à min(180px, 30dvh) et défile. Test tests/chat_admin_ui.test.js (défilement, dernier autocollant atteignable, messages ≥ 60 px).

## 2.2.14 « Un seul Général »
- Mathis (08/11, choix 1) : chat Général commun aux trois serveurs. js/chat.js : un seul onglet `g` qui lit les salons 'g' (Éternel), 's' (Saison 1) et 'm' (Monocompte), mélangés par id (genRows), avec une étiquette de serveur (.ch-sb) à côté du pseudo. L'envoi part dans le salon du serveur de la partie (genCh : p_ch 'm' ou 's', sinon 'g'), donc chat_send garde le bon héros sans changement côté serveur. Annonce admin envoyée aux trois salons dédoublonnée. Non lus et mentions des trois salons comptés dans le Général ; message épinglé : celui du Classique, sinon celui du Monocompte en partie Monocompte. Commerce et PvP restent par serveur ; « Proposer un échange » caché pour un joueur d'un autre serveur. Aucune modification SQL. Tests tests/chat_mono_ui.test.js (réécrit), chat_admin_ui, chat_lisible_ui.

## 2.2.13.3 « Réveil du PC »
- #190 (Piwki, Monocompte, PC) : jeu laissé ouvert pendant la veille du PC. performance.now s'arrête pendant la veille : la boucle (js/ui.js loop) ne voyait qu'un petit écart et remettait l'heure de la partie à jour sans calcul d'absence. La boucle compare maintenant aussi l'heure de l'appareil (devJump > LIVE_MAX → resumeCheck). resumeCheck réessaie toutes les 16 s pendant 2 min (même point de départ) quand l'appareil a avancé mais que le serveur n'a pas encore répondu (HZ.okAt) : pas de temps offert sur la seule heure de l'appareil. Tests tests/veille_ui.test.js et tests/online.test.js (partie 12).

## 2.2.13.2 « Recycler les Rayonnants »
- Recycleur : réglage `rare` (E.RECY_DEF, décoché par défaut) qui laisse passer les Rayonnants et les Parfaits (E.recyRare) dans E.recySafe ; exo, cadenas, forgemagés, transcendés, portés et tenues restent protégés. La confirmation indique combien de Rayonnants/Parfaits partent. Retour joueur de Nerisia (impossible de vider les vieux objets parfaits bas niveau). « Recycler aussitôt » à la fabrication garde la protection.

## 2.2.13.1 « Maîtrise par serveur »
- #185 (Nerisia) : js/maitrise.js lisait lb_level (Éternel) pour Maîtrise › Classement même dans une partie Monocompte. Plus de classement serveur ni de popularité des nœuds clés en Monocompte (message « pas encore de classement de Maîtrise ») ; le cache RK est gardé par espace (e / s1). Test dans tests/online.test.js (7b).

## 2.2.13 « Le Songe en Monocompte »
- Ticket #183 (Nerisia) : en Monocompte, l'Éveil des légendaires était impossible (aucune copie, Songe fermé, module SGUI éteint). Choix de Mathis : rouvrir le Songe. « exp » dans E.MONO.PAGES, SGUI retiré de CLASSIC_MODS, Marché onirique dans les Comptoirs, songes en boucle et succès du Songe visibles.
- Bonus Héros unique (E.monoEnts, comme en donjon) aussi dans les combats du Songe. Simulation (tools/sim_mono.js --songe, niveau 200) : sans lui, même le Rêve échoue ; avec lui, bon équipement Paradoxe 1, optimisé Paradoxe 2 (max Paradoxe 4).
- Pas de classement ni de lots du Songe en Monocompte (tables du Classique) : rkLoad, sgSubmit et sgClaim ne partent pas, l'encart est masqué.

## 2.2.12.5 « Mutation et Bureau »
- Bug n°68 (#186, Nerisia) : le défi de groupe de la mutation ne compte que les donjons de groupe du Bureau des Aventuriers ; la page Mutation de la semaine le dit maintenant. Combat de groupe : le jeu rejouait le combat du Bureau (BC.run, BD.lecture) avec la mutation de la partie chargée (MU.cur), alors que la fonction « mono » ne charge pas js/monoplus.js : l'écran pouvait montrer un autre combat que celui du serveur. E.monoGroupRun prend un 6e argument mut, BC.run et BD.lecture passent null. Test dans tests/monoplus.test.js (7).

## 2.2.12.4 « Le jeu tourne même caché »
- Retour de Nerisia : onglet caché ou fenêtre recouverte, Chrome ne réveille plus la boucle qu'une fois par minute (intensive throttling) et chaque passage comptait 5 s au plus, soit 12 fois moins vite. js/ui.js loop() joue maintenant le vrai écart (jusqu'à LIVE_MAX = 5 min) par pas de 5 s, Sablier usé d'autant ; au-delà (page gelée, veille), resumeCheck() lance le calcul d'absence habituel, sans compter deux fois le temps déjà joué (liveMs). Test tests/onglet_cache_ui.test.js (horloge simulée de Playwright).

## 2.2.12.3 « Éveil des Dragons en Monocompte »
- En Monocompte (3 emplacements de Dofus), l'Éveil des Dragons demande 3 primordiaux au lieu de 6 et le Dofus du Phénix compte comme un primordial (E.dofpPrim / E.dofpResoNeed, surchargés dans js/monodofus.js). Haut fait « Six Dofus portés » à 3 en Mono. Simulation optimisé niveau 200 (8 donjons) : Phénix + Pourpre + Ébène 7,10 sans Éveil, 7,21 avec. Idée de Nerisia, option choisie par Mathis.

## 2.2.12.2 « Maîtrise sur chaque ligne »
- Onglet Niveau des classements (lb_level, colonne heroes en plus) : la Maîtrise du compte (somme des heroes[].mt) après les niveaux, aussi sur sa propre ligne (VF.summary). Choix de Mathis sur la carte (option « Maîtrise sur chaque ligne »), l'onglet Maîtrise de la 2.2.12.1 reste.

## 2.2.12.1 « Maîtrise au classement »
- Classements › Progression › Maîtrise (onglet "mt" de js/ui.js, LB.mmode compte/héros) : lu dans lb_level (heroes[].mt), comme la page Maîtrise › Classement, dans l'espace de la partie (s1 pour une partie Saison 1). Demande de Mathis : « les maîtrises dans les classements saison 1 ». Test dans tests/online.test.js (7b).

## 2.2.12 « Bourse aux cartes »
- Cartes de collection à l'HdV (catégorie card, clé = id de la carte, « * » pour la brillante, lots de 1) et dans l'échange direct (bucket cards des opérations), pour le Classique S1 (supabase/hdv.sql → saison1.sql) et le Monocompte (supabase/monocompte.sql). Choix de Mathis 1A 2A 3B 4A 5A sur la maquette de l'idée de Likie.
- Seulement les doubles (hdv_card_qty / mono.card_qty : exemplaires de la sauvegarde validée + opérations − 1), après E.CARD_TRADE_MIN (7) boosters ouverts (hdv_card_lock / mono.card_lock, aussi refusé depuis l'Éternel).
- 3B : un double tiré reste une carte (plus de Poussière automatique) ; E.cardReduce / E.cardReduceAll. Migration cards.v = 2 : les doubles déjà réduits avant (r, rb) et les cartes reçues ne donnent jamais de Poussière. Carte achetée ou reçue : compte partout (E.cardOps).
- Bouclier : V.bilan compte les cartes (cn), boosters ouverts (cnb) et fabriquées (cnc) ; gift.cn dans la fonction record et VM.gift. Tests tests/cartes.test.js, cartes_bourse_sql.test.js, cartes_bourse_mono_sql.test.js.

## 2.2.11 « Songes en boucle »
- Songe infini : case « En boucle » (S.settings.sgLoop) à côté d'Auto et sous « Entrer » : au réveil, la même intensité est relancée après E.SG_LOOP_MS (5 s) ; arrêt après E.SG_LOOP_FAILS (2) songes de suite non validés, sur un réveil voulu (Se réveiller, « Se réveiller (tout garder) » choisi à la main) ou avec « Arrêter la boucle » dans le récap. Une absence d'au moins E.SG_AWAY_S (5 min) en plein songe réveille l'équipe au départ (endRun « away ») et l'absence compte comme de la chasse (E.catchUpGen enveloppé dans js/songe.js). Tests tests/songe_boucle.test.js et songe_boucle_ui.test.js.

## 2.2.10.4 « Honneur des donjons accepté »
- Bouclier Monocompte (js/verify_mono.js) : honneur au plus 2 000 + 7 000 par jour de saison (avant 2 500) et +900 par heure réelle (avant 400). Relevé du 06/11 : environ 6 honneur par donjon, 4 000 à 5 000 par jour pour les gros joueurs de donjons (Likie, Sac, Nerisia, Takkar refusés en boucle depuis le 05/11). Les 27 parties trichées du test restent refusées.
- Chat (js/chat.js) : le menu d'un pseudo Monocompte se recale dans l'écran une fois la carte remplie.

## 2.2.10.3 « Nouvelle carte de Ley »
- Album de cartes : nouvelle illustration pour la carte Héros d'Idlus de Ley (assets/s1/ca/legende_ley.webp et -b.webp, même nom de fichier donc cache des images sw.js MEDIA v12).

## 2.2.10.2 « Absence mieux comptée »
- Rechargement : l'absence comptée est la plus petite entre l'heure du jeu (serveur) et celle de l'appareil (S.devAt, gardé à chaque sauvegarde) ; une heure du jeu restée en retard (veille, serveur injoignable au réveil) ne passe plus pour une absence. Le Sablier est recalé pareil, et ne se remplit plus d'un saut d'heure du jeu (horlogeRegle). Test tests/absence_horloge_ui.test.js.

## 2.2.10.1 « Plus de couples à l'enclos »
- Élevage : 6 couples au plus. Le couple acheté (5 M k) et celui du Grand Éleveur se cumulent (5) ; 6e couple réservé au Grand Éleveur pour 25 M k + 10 000 Essence (E.pair6Buy, S.elev.c6). Simulation : 12 → 15 → 18 naissances par jour (4/5/6 couples), plafond d'étoiles inchangé, donc puissance en combat inchangée.

## 2.2.10 « La fiche des joueurs »
- Toucher un pseudo (chat, amis, guilde, classements, Songe, saison du Monocompte) ouvre la fiche du joueur : héros dessiné, titre, en ligne, camp, 4 chiffres et boutons Lui écrire, Échange, Ami, Ignorer. Monocompte : fiche du seul héros de saison (fonction serveur mono_fiche).

## 2.2.9.10 « Comptoirs en Monocompte »
- Monocompte : la page Comptoirs ouvre avec 4 boutiques (primes, cité, temples, Kolizéum), offre de la semaine comprise. Marché onirique et Boss des mondes restent au Classique.

## 2.2.9.9 « Xener dans tous les chats »
- Compte admin : choix du serveur des salons du chat (Éternel, Saison 1, Monocompte) depuis n'importe quelle partie, messages signés Xener, aucune limite d'écriture (mode lent, liens, niveau minimum), les 36 autocollants. Vérifié par le serveur (chat_send, is_admin).

## 2.2.9.8 « Bouton Comptoirs »
- Monocompte : le bouton Comptoirs des Quêtes ouvre bien les 3 boutiques au lieu de renvoyer au Havre-Sac.

## 2.2.9.7 « La carte de Sac »
- Album de cartes : nouvelle carte Héros d'Idlus pour Sac, 1er joueur au niveau 200 du Monocompte en Serment de fer (Iop, Pandawa, Huppermage et leurs familiers). Sac l'a d'office ; 1 booster sur 50 contient un héros.

## 2.2.9.6 « Clavier du téléphone »

- Bug signalé par Mathis (05/11, iPhone) : dans Héros › choix d'équipement, après la saisie dans la recherche, le menu du bas et le suivi de quête (mfstrip, « ← Retour aux quêtes ») étaient dessinés au milieu de la liste (iOS garde les barres fixées à la hauteur « clavier ouvert »). js/ui.js kbdGuard : au téléphone, body.kbd pendant la saisie dans un champ (hors chat et grande recherche) cache ces barres, retiré à la sortie du champ ou quand le clavier se ferme (visualViewport), avec un recalage. css body.kbd, test tests/clavier_tel_ui.test.js.

## 2.2.9.5 « Élevage en Monocompte »

- Choix de Mathis (05/11, carte « Ouvrir l'Élevage complet ») : js/mono.js, « elev » dans M.PAGES et ELEVUI retiré de M.CLASSIC_MODS. Le moteur de l'élevage tournait déjà en Monocompte, seule la page manquait (l'ancien enclos du Havre-Sac montait les anciennes chances, sans étoiles). Pas de classement Élevage (classements de saison) ni d'annonce « mrare » (fonction mono). tests/mono_separation.test.js : la page s'ouvre en Monocompte.
## 2.2.9.4 « Bombes du bon élément »

- Retour de Mathis (05/11) : en sorts automatiques, un Roublard Air prenait l'Explobombe au lieu de la Tornabombe. Cause : les bombes n'avaient pas d'élément pour E.summonEl, toutes les invocations étaient à égalité et la première paire gagnait.
- js/engine.js : SUMMON_EL connaît les 4 bombes ; makeSummon utilise sumElE (caractéristique élémentaire la plus forte du héros, celle de la classe à égalité) au lieu de l'élément de la classe. Pour un héros joué dans l'élément de sa classe rien ne change (simulate.js inchangé par construction) ; un héros joué dans un autre élément ne garde plus des invocations calées sur une caractéristique à 0.
- tests/invoc_element.test.js.

## 2.2.9.3 « Couture fine réparée »

- Signalé par Mathis (05/11) : la Couture fine ne marchait pas sur toutes les panoplies. js/collections.js : E.setWearable(sid) = le plus de pièces portables ensemble (1 par emplacement, 2 anneaux) ; « complète » se compte sur ce nombre. 8 panoplies avaient plus de pièces que d'emplacements (Dragoeuf Cuirassé et Vagabond : 4 armes ; Ephedrya : 3 anneaux + 2 armes ; Marteaux-Aigris, Déchireuse, Rhoarim : 2 armes ; Pins Perdus : 2 coiffes ; Grolandais : 2 armes), la Couture fine ne s'y déclenchait jamais.
- tests/collections.test.js 6 bis : chaque panoplie (375 de 3 pièces portables et plus) est portée en entier puis avec une pièce en moins, le bonus doit rester le même.
- Audit des équipements (DofusDB, 940 panoplies) : les 470 panoplies du jeu ont toutes leurs pièces. 50 panoplies DOFUS ≤ niveau 200 sont absentes (Kolizéum/alignement, événements, montures sauvages, boss hors jeu) ; 2 viennent de monstres déjà en jeu : Krokilleur (Krokilles Matures, Vulkania) et Granduk.

## 2.2.9.2 « Pas de monture pendant l'accouchement »

- Demande de Mathis (05/11) : une monture à l'enclos ne se monte plus. js/elevage.js : E.pairDismount (le héros descend quand le couple entre à l'enclos, et au premier passage du temps pour une ancienne partie), E.equipMount refuse une monture à l'enclos ou en balade. Fiche de monture : bouton « À l'enclos » / « En balade ». Test : tests/elevage.test.js (15).
- Monocompte : plus de Boss des mondes dans la recherche (page et monstres) ni dans les sources de Sablier (pages fermées du Monocompte filtrées). L'annonce plein écran et le bandeau étaient déjà retirés en 2.2.8.6.
## 2.2.9.1 « Zones cliquables dans l'encyclopédie »

- Demande de Mathis (05/11) : dans le Bestiaire de l'Encyclopédie (vue par zone et « À ma portée »), le nom de chaque sous-zone ouvre la fiche de zone (action searchzone, from=enc, retour « ← Encyclopédie »). Zone fermée : cadenas et raison dans la bulle ; zone cachée encore fermée : pas de lien. js/ui.js encSubLink, css .enczlink, test tests/encyclo_zones_ui.test.js.

## 2.2.9 « Flotte d'apprentis »

- Idée d'un joueur (Discord), choix de Mathis (05/11, maquette https://claude.ai/artifact/FyDtcZXoCwoGE17RBhPiqn) : 1A 2A 3A+3B 5A 6A, 5 apprentis au plus.
- js/outils.js : S.mono.apps (l'ancien S.mono.app devient le 1er apprenti). Rangs E.APP_RANKS (50 à 70 %, 150 k / 450 k / 1,35 M / 4 M), contrat = 4 000 × niveau du héros × rythme / 50 % (plus cher que la récolte vendue au marchand). Niveaux par heures de travail (E.APP_LVH, niveau 9 à 240 h), talents E.APP_TAL aux niveaux 3, 6, 9 (Studieux/Prospecteur, Sourcier/Économe, Fidèle/Maître ; changer = 100 000 kamas). Déblocage E.APP_SLOTS : héros 60/120/160/190 + quêtes d'atelier (2 000 ressources d'apprentis, 3 métiers au 60, 50 000 ressources, un apprenti niveau 9) + 0,3/2/5/9 M kamas. Un apprenti par métier.
- js/engine.js gatherHit : opts.ax (talents d'apprenti) s'ajoute aux gravures de l'outil.
- Simulation (5 métiers au 100 + 1 spécialité au 200, héros toujours au combat, outils niveau 10) : 305 h avec 1 apprenti, 121 h avec 3 au rang 1, 86 h au rang 5 (scripts /mnt/project-files/monocompte/flotte-apprentis/).

## 2.2.8.9 « Voter aussi sur Jeux Indé »

- Choix de Mathis (05/11, carte « Fiche + vote demi-récompense ») : 2e site de vote, Jeux Indé (https://jeux-inde.com/jeux/idlus). Règle du site : récompense modeste et identique pour tous, donc ni série, ni objectif du mois, ni top 10.
- supabase/vote.sql (fin) : vote_cfg.cle_ji, vote_ji_claims, vote_ji_srv_claim (15 min de Sablier, kamas = vote_kamas / 2, 85 min par compte, un vote = une récompense), vote_ji_moi / mono_vote_ji_moi, adm_votes.ji_sept.
- Fonction vote : { site: "ji" } interroge https://jeux-inde.com/api/v1/votes par adresse IP puis par pseudo du compte (pré-rempli dans le lien de vote). Clé : secret JI_VOTE_KEY, étape vote-cle-ji de Serveur OVH.
- js/vote.js : bloc « Aussi sur Jeux Indé » de la page Voter, ligne d'accueil quand Dofus Fan Games attend, pastille du menu. Couvertures 16:9 pour les sites de référencement dans assets/promo.

## 2.2.8.8 « Grand nettoyage »

- Audit (fil « Grand nettoyage des bugs et failles ») : droits de la base lus en lecture seule (étape audit-securite de Serveur OVH, tools/serveur/audit) : aucune table modifiable par les joueurs hors pseudo et ignorés, fonctions du panel protégées, vues de classement non modifiables. Balayage Playwright de toutes les pages (Éternel, S1, Mono ; 1280 et 390 px) : 0 erreur.
- Tickets 27, 48, 49 : public.chat_ann_once + chat_ann_premier (supabase/chat.sql, chat_s1.sql) : niveau 200, renaissance, Dofus et Dofus sublimé annoncés une fois par compte et par serveur (une partie plus ancienne envoyée d'un autre appareil faisait redescendre le classement puis ré-annoncer).
- Ticket 53 : recettes d'artisanat au-delà de 60 (« Voir plus », ui.recN). Ticket 57 : texte Ironman (aucun bonus en échange).
- supabase/droits.sql (étape droits-ecriture) : insert / update / delete / truncate retirés à anon et authenticated sur public, s1 et mono, sauf profiles (insert) et ignores (insert, delete). tests/droits_sql.test.js.
- tests/_audit_tmp.test.js (copie de panel_serveurs_ui.test.js) retiré.

## 2.2.8.7 « Légendaires : un taux plus clair »

- Question de Mathis (« 1/500 par run ou par combat ? par groupe ou perso ? ») : le légendaire du Songe est tiré une seule fois à la validation d'un songe (`E.legRoll` dans js/songe.js `validate`), pour toute l'équipe, parmi les légendaires du niveau du héros le plus haut. Le texte le dit maintenant (fiche de l'intensité, onglet Légendaires, nouveautés du Songe, guide). `E.LEG_RATE` inchangé.

## 2.2.8.6 « Boss des mondes : annonce réparée »

- Bug signalé par Mathis (05/11, Monocompte · S1 : « quand je clique ça ne fait rien ») : en Monocompte, `window.WBUI` vaut null (modules du Classique éteints par `monoSeal`), mais les minuteurs internes de js/wbossui.js tournaient encore et affichaient l'annonce plein écran et le bandeau ; le routeur de js/ui.js ne trouvait plus personne pour les clics `wb-*`. js/wbossui.js : garde `off()` (partie Monocompte) sur l'annonce, le bandeau et le chargement du boss ; une annonce restée se ferme ; les boutons de l'annonce ont leur propre écouteur.
- Test tests/wboss_annonce_ui.test.js (PC 1280 et téléphone 390) : Classique, « Plus tard » ferme, « Attaquer le boss » ouvre la page ; Monocompte, ni annonce ni bandeau. Il échoue sans la correction.

## 2.2.8.5 « Consommables bien visibles »

- Bug signalé en jeu par Ley (2.2.8.2, « le parfum de pistage ne fonctionne pas en combat ») et demande de Mathis de vérifier tous les consommables. Le bonus `piste` (Parfum de pistage, Pierre d'âme dorée) agissait bien (`E.archiMult`, js/archis.js) mais `BOOST_INFO` (js/ui.js) ne connaissait que 6 bonus : rien dans la barre du combat ni dans le portrait. `activeBoosts()` lit maintenant `S.boosts` et retrouve le consommable par `boost` + `pct` (la Potion de récolte +20 % ne passe plus pour le Bonbon Récolteur +15 %). Le message d'activation donne l'effet et la durée.
- `E.boostWasted` (js/engine.js) : Bonbon Prospecteur, Doré et Royal comptent dans le plafond de bonus ; si aucune valeur ne monte, le bonbon reste dans le sac avec un message. Le refus « même type déjà actif » nomme le bonus en cours.
- Audit des consommables (Classique et Monocompte) : bonbons, potions, parfum, Pierre d'âme dorée, Potion de Savoir, Cristal, parchemins, coffres, Sablier, automatiques. Tests `tests/consommables.test.js` et `tests/consommables_ui.test.js` (PC 1280, téléphone 390).

## 2.2.8.4 « Classements de la Saison 1 »

- Bug signalé par Hicham et Tist (#176) : Joueurs › Classements affichait « Partie 5 : solo » sur la partie Classique · Saison 1 (test `SLOT !== 1` dans js/ui.js). Maintenant `rankSlot(SLOT)`, comme le reste du jeu (ON.solo). Les données étaient déjà bonnes : Tist est bien 4ᵉ de la course S1.

## 2.2.8.3 « Points de la carte à leur place »

- Bug #174 (Panda) : les points de la carte (js/carte.js) étaient la moyenne des cartes de chaque sous-zone, et la moyenne des sous-zones pour une région. Une sous-zone a souvent des cartes éloignées (entrées, bateaux, morceaux détachés) et DofusDB ne rendait que ses 50 premières cartes : la moyenne tombait dans la mer (Frigost, Otomaï, Vulkania…). tools/build_carte.py lit maintenant toutes les cartes (pages de 50) et prend la plus centrale (médoïde), pour les sous-zones comme pour les régions ; les sous-zones posées seulement en [0, 0] (Arche d'Otomaï, Pitons rocheux) sortent de la carte. Images inchangées (`--images` pour les refaire).
- Vérifié avec Playwright à 1280, 1707 et 390 px : chaque point tombe à moins de 2 px de sa place.

## 2.2.8.2 « Mob l'Éponge ne boit plus tout »

- Bug signalé par Mathis (04/11, Roublard « −0 quoi qu'il arrive ») : `m928` Essorage (js/identboss.js) ajoutait 60 % du bouclier volé au boss sans plafond ; la Botte (Roublard) refait 66 de bouclier sur le héros et l'Explobombe chaque tour, le boss en gardait ~55 par tour. Maintenant 33 % des boucliers des héros (invocations : bouclier retiré sans gain), plafond 8 % des PV max, via le geste `h.gain(x, v, cap)`. Même plafond 20 % pour m797, m3648 et la mécanique `larcin` (js/engine.js).
- `dealDamage` note `tgt.lastAbs` (part prise par le bouclier), affichée dans le journal des sorts des héros et des invocations.
- Simulation (tools/simulate.js, Château Ensablé et Trône de la Cour Sombre, 3 graines) : paliers inchangés (écart dans le bruit). Roublard seul niveau 30 sans équipement : 0/6 → 6/6 victoires.

## 2.2.8.1 « Chat de la Saison 1 à ton héros »

- Mathis 04/11 : « le chat saison 1 classique n'est pas bien synchronisé au perso ». `public.chat_send` (supabase/chat.sql) lisait toujours `public.ladder` (Éternel) : dans les salons `s`, `sc`, `sv` (et un message privé envoyé avec `p_ch` `s` depuis une partie S1, js/chat.js), classe, niveau, titre et niveau minimum viennent maintenant de `s1.ladder`. Test `tests/chat_srv_sql.test.js`.
## 2.2.8 « Late game : Sceaux et boss de la semaine »

- Idées late game 2 et 3 (Mathis 04/11 : « ok pour les 3 »). `E.ULT_SHOP` / `E.ultShop` (js/engine.js, action `ultShop`) : 100 Sceaux ultimes = 3 Bons de fusion (`S.fuseFree`, utilisés par `E.fuseItem` à la place des kamas) ou 3 Galets brasillants, 300 = 3 Pierres d'âme dorées, 600 = Cadre ultime (`S.unlocks.frUlt`, cadre spécial `ultime` de js/systems.js). Fiche du donjon dès la stasis 11 (`ultBox` de js/ui.js).
- `E.ultWeek(t)` : boss ultime de la semaine = donjon de la semaine de la tranche 161-200 (même tirage que `VERIFY.weeklyDungeons`, chaque lundi UTC). Sceaux ultimes × `E.ULT_WEEK_MULT` (2) dans `stasisClear`. Classement : le classement de la semaine existant (`records_week`, rang par stasis puis temps), rien à installer au serveur. Test `tests/ultime.test.js`.
## 2.2.7.3 « Objectifs qui ne bougeaient pas »

- Défi « Premiers outils » (Monocompte, d2) : meilleur niveau de tous les métiers de récolte et d'artisanat (`E.monoBestJob`, js/mono.js) au lieu des seules spécialités (0 sans spécialité ou en Ironman). Ironman : « Spécialiste » (a_spec) et le défi 11 comptent tous les métiers (`E.monoSpecJob`).
- Hauts faits de saison : g_dj, g_st, g_four (groupes du Bureau) et g_koli (victoires de Kolizéum, `E.koliApply` enveloppé dans js/monopass.js) ne sont plus « soon » ; une famille ne demande plus les hauts faits encore « soon » (Groupe, Camp).
- Succès impossibles en Monocompte cachés (`E.ACH_MONO_NO`, js/saisonc.js). Guide : étape « Expéditions » lit `S.mis`. Test objectifs_casses.

## 2.2.7.2 « Vote bloqué ? »
- Page Voter pour Idlus : aide quand un filtre (box, antivirus, réseau d'école ou de travail, catégorie « New Domains ») bloque dofusfangames.com : voter et récupérer en 4G sur le même appareil.

## 2.2.7.1 « Renfort d'un ami payant »

- Choix de Mathis (04/11, option A) : au Monocompte, le renfort d'un ami coûte le prix du mercenaire (`E.MONO.merc.cost`, 25 000 kamas) à l'entrée (`E.monoEnterRenfort`, js/monoplus.js) puis à chaque course enchaînée (`E.enterDungeon`, js/mono.js). Kamas détruits, rien pour l'ami. Sans les kamas, le choix du renfort est grisé et le jeu n'appelle pas le serveur. Test monoplus.

## 2.2.7 « Refonte des drops »

- Plus de drops à haut niveau : rien ne change jusqu'au niveau 60, puis les chances montent jusqu'à ×3 au niveau 200.
- Paliers de jet : 12 % des équipements dropés sont « Beau » (lignes ≥ 50 %) et 3 % « Superbe » (lignes ≥ 80 %, jusqu'à 8 % en stasis 15). Un Superbe n'est jamais brisé automatiquement.
- Jauge du boss : chaque victoire en donjon la remplit (+1 par stasis jusqu'à +10, +12 à +20 de la stasis 11 à 15). À 200, une pièce du boss que tu n'as jamais eue.
- Objet suivi : bouton « Suivre » sur la fiche d'un objet, il tombe au plus tard au double du temps moyen.
- Fusion des doublons (fiche du sac) : un doublon donne à une ligne la meilleure des deux valeurs, jusqu'à 1 sous le maximum.
- Butin du combat : « ▲ Mieux pour … » et un bouton Équiper ; un petit bandeau annonce chaque équipement (désactivable dans les Options).
- Placement : un équipement tombe dans la source de ses ingrédients la plus proche de son niveau (au plus 20 niveaux sous lui quand c'est possible, `LVL_GAP` dans tools/build_drops.js). Objets qui tombent plus de 20 niveaux sous eux : 128 → 33 (surtout des pièces ajoutées à la main sans autre source ; Koloss niveau 116 quitte les Prairies d'Astrub). Un objet que le calcul ne sait pas placer garde ses lignes actuelles.
- Les Dofus ne changent pas.
## 2.2.6 « Nouvel album de cartes »

- Refonte de la page Héros › Album de cartes, choix de Mathis sur maquette (04/11) « 1A 2A 3A 4A 5A 6A » : bandeau compact (compteur, barre des paliers et prochain titre, Poussière, booster, prochain booster offert et donjons vers le suivant, règles derrière « ? »), sections par rareté avec une ligne de filtres (Toutes, Manquantes, Nouvelles, Doubles, Brillantes), cartes manquantes en gris et ⚒ si la Poussière suffit, fiche complète (doubles → Poussière, « Voir le donjon », Précédente / Suivante), 4 cartes par ligne au téléphone (page 8 500 → environ 5 300 px), étiquette « Nouvelle » jusqu'à la visite.
- js/cartes.js : `a.nw` (cartes nouvelles d'un booster, 60 au plus), `E.cardNewTake`, `E.cardDjDone`. js/cartesui.js (page, règles, fiche), css/garderobe.css. Test tests/cartes.test.js.

## 2.2.5.1 « Sablier du Serment de fer »

- Idée de joueur (Fulfutor), choix de Mathis (option 1) : sous Serment de fer, le Sablier gagné (vote, Défi du jour, Almanax, codes, Fioles) est changé en kamas au moment du gain, au barème du vote : 1 h = un quart d'heure de gains ordinaires au niveau du héros (`E.sabFerKh`, js/monoplus.js), compteur `S.mono.ferK`. La recharge gratuite n'est pas changée ; Horloger et boutiques refusent le temps acheté sous serment. Calcul : hors votes au plus 1,5 h par jour en Monocompte (≈ +1,5 % de gains) ; 24 votes par jour restent très loin du plafond de kamas du Bouclier. Test monoplus.

## 2.2.5 « Changer de classe »

- Héros (Mathis 04/11 : 1A 2A+2C 3A 4A 5A) : `E.changeClass(S, cid, cls, look)` (js/engine.js), pastille « ⇄ Classe » à côté de « Renommer » et fiche `classSheet` (js/ui.js). Garde niveau, XP, équipement, Dofus, familier, monture, nom, titre et Maîtrise (niveau, XP, points ; étoiles `mt.t` rendues, joyaux `mt.j` au sac, objectif retiré). Sorts de la nouvelle classe en automatique (stratégies, rotation effacées), caractéristiques rendues puis replacées (`autoStat` = élément principal de la classe).
- Prix `E.ccCost` : premier gratuit, puis niveau × `E.CC_K` (5 000) × 2^(n-1). Délai `E.CC_WAIT` 7 jours par héros. Monocompte (hors Éternel) : un seul changement par saison. `c.cc = { n, at, from, lv }` ; `E.ccFrom(c, l)` : un niveau déjà atteint avant le changement ne compte pas pour les succès « aguerri / accompli » ni pour le succès des classes au niveau 200 de la nouvelle classe (js/quetes.js).

## 2.2.4.12 « Tenues des mercenaires »

- Monocompte (idée de Nerisia) : les tenues enregistrées sur un mercenaire sont gardées par classe dans `S.mono.mercGear[cls]` quand il repart (js/mono.js `mercKeep`, objets du joueur seulement), et rendues au prochain mercenaire de cette classe (`E.monoMercGearBack`). En attendant, leurs objets restent verrouillés et protégés (`E.inGear`, `E.gearOf`, `E.syncGearLocks` les comptent). Mettre la tenue laisse au mercenaire ses propres pièces dans les emplacements vides. Test dans tests/mono.test.js.

## 2.2.4.11 « Annonce des Dofus par serveur »

- Ticket #173 (Gagou) : la GIGA annonce plein écran d'un Dofus (et du Jackpot du Trool) s'affichait chez les joueurs des 3 serveurs, car le chat est commun. js/chat.js `onMsg` n'appelle plus `GIGA.onAnn` que si `data.srv` (sans : Éternel) est le serveur de la partie ouverte ; la ligne dorée du chat reste. supabase/foire.sql : le tirage du Jackpot pose `srv` ('s' dans le schéma s1, sinon 'e'), saison1.sql régénéré. Étape Serveur OVH jackpot-serveur (sauvegarde avant, s1.foire_resolve). Test tests/giga_srv_ui.test.js.

## 2.2.4.10 « Vote et Ironman »

- Bouclier Monocompte (ticket #172, Nerisia) : `VM.iron` (js/verify_mono.js) ignorait le drapeau `vote` des opérations du serveur ; la récompense de vote (`{ k, sab, vote }`, supabase/vote.sql) était prise pour une vente, chaque envoi d'un joueur Ironman qui vote était refusé et son niveau restait figé dans `mono.lb_saison` (une règle Ironman enfreinte ne s'affiche pas). Les opérations `vote` sont maintenant ignorées par la règle. Test mono_iron. Fonction « mono » redéployée. Outil d'enquête : quête principale, boosters et opérations Monocompte depuis la partie validée.

## 2.2.4.9 « Hauts faits par serveur »

- Chat (Mathis 04/11, après un stasis 15 de l'Éternel pris pour de la triche en Saison 1) : les hauts faits restent communs, mais chacun porte son serveur (`data.srv` : 'e' Éternel, 's' Saison 1), affiché en pastille dans l'onglet Hauts faits (js/chat.js `srvTag`, css `.ann-srv`). `public.chat_ann` (supabase/chat.sql) pose 'e' ; nouvelle `s1.chat_ann` (supabase/chat_s1.sql, dans saison1.sql) pose 's' et lit le classement de la saison ; la fonction « record » pose le serveur des annonces top1 et GIGA. Les anciens hauts faits restent sans pastille. Étape Serveur OVH hauts-faits-serveur (sauvegarde avant, s1.chat_ann). Tests hauts_faits_srv_sql et hauts_faits_srv_ui. Étape enquete-stasis (lecture seule : rejoue les plus hautes stasis d'un joueur, tools/enquete_stasis.js).

## 2.2.4.8 « Bouton Bug / idée »

- Barre du haut (js/ui.js, statusHtml) : bouton `.tb-bug` (data-act reportbug) avant la recherche, « Bug / idée » sur PC, coccinelle seule sous 860 px (choix de Mathis 1A).
- Fenêtre de signalement (js/bugs.js `modes`) : les onglets Bug / Idée deviennent deux grandes cartes `.bg-big` (choix 2A).

## 2.2.4.7 « Commerce par serveur »

- Chat (Mathis 04/11 : « les canaux commerce ect associés à chaque serveur ») : Commerce et PvP à part pour chaque serveur, 'c'/'v' Éternel, 'sc'/'sv' Saison 1, 'mc'/'mv' Monocompte (héros Monocompte, réservés aux comptes du Monocompte). supabase/chat.sql (lecture, chat_send, 30 s par Commerce, modération, salon vidé), koli.sql (grade du Kolizéum dans le PvP du serveur, s1.koli_done → 'sv'), js/chat.js (onglets c/v → salon du serveur de la partie, direct d'un autre serveur ignoré), js/online.js (chatSend envoie aussi 's' : le salon Saison 1 partait dans le Général 'g'). Installé le 04/11 par l'étape Serveur OVH chat-par-serveur (sauvegarde avant-chat-serveurs-2026-11-04-1354). Tests chat_srv_sql et chat_commerce_srv_ui.

## 2.2.4.5 « Codes cadeaux par le serveur »

- Tous les codes cadeaux passent par `gift_redeem` (supabase/codes.sql) ; le jeu ne fabrique ni ne valide plus aucun code (js/systems.js : `E.legacyGiftCode` lit seulement le nom d'un ancien code IDLUS-…, que le serveur accepte ou non ; tools/code_cadeau.js et le bouton « Code pour le jeu public » retirés).
- `gift_uses.srv` (eternel, s1, solo) : `gift_redeem(p_code, p_guest, p_srv)` le note, `gift_mine(p_guest, p_srv)` ne redonne une récompense perdue qu'à une partie du même serveur.
- Bouclier (js/verify.js `V.cadeaux`, fonction record et verify_mono.js) : une clé de S.gifts que le serveur n'a pas enregistrée pour le compte est signalée (seulement les clés nouvelles depuis la partie validée, `bilan.gk`) ; en Monocompte, tout nouveau code est signalé.

## 2.2.4.4 « Parties des joueurs »

- supabase/panel_parties.sql `adm_parties(p_srv, p_ids)` (lecture seule, étape « panel-parties » de Serveur OVH, sauvegarde d'abord) : parties de chaque compte sur l'Éternel (public), la Saison 1 (s1) et le Monocompte (mono.parties) ; test tests/panel_parties_sql.test.js.
- js/admin.js : page « Parties des joueurs » (Éternel, Saison 1, Monocompte) ; js/chat.js : étiquettes des parties dans « Comptes » et la fiche du compte ; css/communaute.css : menu du panel sur plusieurs lignes au téléphone (Mathis 04/11 : « plein de parties que je ne vois pas dans les panels », réponse « les deux »).

## 2.2.4.3 « Panel complet sur chaque serveur »

- js/panel.js (Mathis 04/11 : « y'a plein de parties que je ne vois pas dans les panels ») : groupe « Commun aux 3 serveurs » (Comptes, Signalements, Annoncer, Codes cadeaux, Bugs, Suggestions, Inscriptions et journal, Réglages du chat, Modérateurs) au bas du menu d'Éternel, Saison 1 et Monocompte ; on reste dans le serveur choisi. tools/saison_schema.js : annonces_srv.sql partagé (pas de copie dans s1).

## 2.2.4.2 « Builds en Monocompte »

- Mathis 04/11 : « la page des builds n'est pas sur monocompte ». supabase/mono_builds.sql (fabriqué par tools/mono_builds.js depuis builds.sql : tables mono_builds, mono_build_likes, mono_build_views, mono_build_reports ; fonctions mono_builds_list, mono_builds_me, mono_build_publish/delete/like/view/report, adm_builds_mono, adm_build_set_mono), installé par l'étape Serveur OVH monocompte-builds (sauvegarde complète d'abord). Les builds du Monocompte ne se mélangent pas à ceux du Classique ; le Classique ne change pas (tests/mono_builds_sql.test.js dans un Postgres jetable).
- js/builds.js appelle les fonctions mono_* dans une partie Monocompte (RN) ; js/mono.js : Builds dans la liste blanche, BUILDS n'est plus un module éteint ; js/online.js `mb: true` ; panel Monocompte › Jeu › Builds (js/chat.js mbuilds, js/panel.js). En Classique · Saison 1, Builds était déjà là (espace s1).
## 2.2.4.1 « Bouclier renforcé »

- Le serveur vérifie davantage les parties : une progression signalée ne sert plus de point de départ aux vérifications suivantes, et la première partie envoyée dans une saison est contrôlée elle aussi.
- Les lots du classement du Songe infini attendent la vérification d'une partie signalée.

## 2.2.4 « Panel par serveur »

- js/panel.js, js/admin.js, js/chat.js, css/communaute.css (Mathis 04/11 : « une refonte de mon panel pour qu'il soit plus simple à gérer pour chaque serveur », maquette choisie 1A 2A 3A + idée 1) :
  - Accueil (ouverture du panel) : « Ce qui t'attend » (bugs nouveaux, signalements, joueurs à vérifier par serveur, refus du Bouclier Monocompte) et une colonne par serveur (en ligne, à vérifier, Hôtel de vente, saison du Monocompte). Lectures seulement (`ONLINE.rpcSp` : espace public ou s1 sans changer l'espace choisi). Les pastilles des cases en viennent.
  - Quatre cases colorées Éternel, Saison 1, Monocompte, Tous les serveurs, bandeau « Tu agis sur… ». Éternel et Saison 1 ont le même menu (Vue d'ensemble, En ligne, À vérifier, Fiches, Hôtel de vente, Guildes, Builds, Salon), le Monocompte le même ordre ; comptes, signalements, annonces, codes, réglages du chat, bugs, idées, équipe et partie de test sont dans « Tous les serveurs ».
  - Page « Annoncer » : cases Éternel / Saison 1 / Monocompte. Les trois = `adm_announce`, Monocompte seul = `adm_announce_mono`, autre choix = `adm_announce_srv` (nouveau fichier supabase/annonces_srv.sql, hors de la liste automatique, à installer à la main avec l'accord de Mathis : bandeau `srv` = 'e,s'…, message dans les salons cochés ; sans elle, la page le dit et propose les trois serveurs ou le Monocompte seul). Message épinglé avec les mêmes cases. Le jeu lit `announces.srv` comme une liste de serveurs.
  - Page Salon de chaque serveur (épinglé du salon, vider avec confirmation dans la page) ; « Réglages du chat » commun (fermer le chat des trois serveurs, vider Commerce et PvP). Les boutons disent le serveur visé (« Retirer de la Saison 1 », « Vider le salon Éternel »).
  - Tests : tests/panel_serveurs_ui.test.js (PC 1280 et téléphone 390), tests/annonce_srv_sql.test.js (adm_announce_srv sur une vraie base, avec IDLUS_PG).

## 2.2.3.5 « Saison bien gardée »

- js/ui.js (import) : la partie Classique · Saison 1 refuse une sauvegarde sans `S.s1c` (née hors de la saison). js/verify.js `V.S1_T0`, `V.s1Bad` : partie de saison sans `S.s1c` ou temps de jeu supérieur au temps écoulé depuis l'ouverture ×2,25 + 2 h ; appelé par la fonction « record » (validate) pour l'espace s1 (`db.isS1`). Le Bouclier signale seulement (Mathis décide).

## 2.2.3.4 « Builds aux vrais jets »

- js/engine.js `E.buildCode` / `E.parseBuild` (Mathis 04/11 : « l'onglet build ne met pas les vrais stats et exo des items ») : le code `IDLUS1-` ne gardait que le modèle de chaque objet, la fiche du build comptait donc des jets moyens, sans exo ni gravure. Il garde maintenant `rx` (jets réels, forgemagie et transcendance comprises, et l'exo de chaque objet porté) et `gv` (gravure de l'emplacement), vérifiés à la lecture. Un ancien code reste lisible (jets moyens, signalé sur la fiche). Le serveur ne change pas : `build_publish` ignore ces champs et le code tient sous 4 000 caractères (2 443 au pire mesuré).
- js/builds.js : caractéristiques aux vrais jets, partie « Jets des objets » (lignes, jet %, Exo, Parfait, Gravure), pastilles exo et Parfait sur la poupée, exos sur les cartes. js/ui.js : Builds sort de Classements (page du menu Joueurs, étiquette « nouveau »), bouton « Build » sur la fiche du héros. Test : tests/builds_jets.test.js.

## 2.2.3.3 « À l'heure du serveur »

- js/engine.js `E.setBaseClock`, js/online.js `ON.horloge`, js/ui.js `horlogeSync` (Mathis 04/11) : connecté, le jeu relève l'heure du serveur au lancement, au retour sur l'onglet et toutes les 10 minutes, et compte le temps (absence, Sablier, journées) avec elle quand l'appareil a plus de 2 minutes d'écart. Bouclier (fonctions « record » et « mono », `V.horlogeFaussee`) : une partie avec du temps de jeu impossible n'est plus affichée tant que Mathis n'a pas dit « C'est bon » (choix de Mathis). Test : tests/horloge.test.js.

## 2.2.3.2 « Où ? toujours là »

- js/ui.js (fiche de recette de l'Artisanat, Mathis 04/11 : « avoir cette option même si on possède assez de ressources pour le craft ») : les boutons « Où ? » et « Offre HdV » s'affichent sur chaque ingrédient, plus seulement quand il manque. Quand la ressource suffit, l'offre HdV propose la quantité d'une fabrication.

## 2.2.3.1 « Enchaîner avec un ami »

- js/monoplus.js `E.monoEnter` / `E.monoEnterRenfort`, js/ui.js `enterRenfort` (Mathis 04/11 : « pouvoir enchaîner les combats avec un ami dans un donjon ») : l'entrée avec le renfort d'un ami ignorait l'enchaînement et la montée choisis (un seul donjon). Ils sont maintenant transmis à `E.enterDungeon` ; la copie reste pour toutes les courses (comme le mercenaire) et repart à la fin. Une seule demande au serveur (`mono_renfort_prendre`) par enchaînement, aucune modification du serveur. Test : tests/monoplus.test.js (3 courses avec le même renfort).

## 2.2.3 « Menu réorganisé »

- Mathis 04/11 (« tout se superpose ou dépasse »), maquette validée 1A 2A 3A 4A 5A. js/ui.js : rail d'icônes pour tous sur PC (`S.settings.navAll` remplace `navFull` pour la colonne complète ; `navFull` reste le réglage du menu du téléphone), liste des pages au survol d'une famille (`navFly`, `#navfly`, souris seulement) ; la colonne complète n'est plus écrasée à 66 px avec le chat. css/style.css (bloc 2.2.3) : `.app` remplit l'espace entre le menu et la colonne de droite, le chat ouvert pousse la page dès 1100 px. Barre compacte (`statusHtml`) : saison dans `srvPill(seasonShort())`, plus de lieu, Sablier replié (`ui.sabOpen`), sauvegarde en point. `stripTabs` copie les onglets de la page (`#main > nav.pg-mtabs`) dans le bandeau de la famille sur PC (`body.ptabs`). js/histoireui.js `trkPlace` : la quête suivie se range dans la colonne (classe `col`, `--trkc` descend le chat). js/chat.js `CHAT.close` : le menu du téléphone ferme le chat. Cartes d'avis : la jauge et la prime restent dans la carte.

## 2.2.2.9 « Garde-robe en Monocompte »

- js/mono.js `M.PAGES` (Mathis 04/11 : « pourquoi la garde robe n'est pas sur monocompte ») : la page `garde` (lot 3 Saison 1, prévue pour toutes les parties) manquait à la liste blanche du Monocompte, `monoSeal` la retirait du menu. Ajoutée ; tests/mono_separation.test.js vérifie qu'elle est au menu Monocompte. Classique · Saison 1 l'avait déjà (seule L'Ascension y est retirée, `S1_OFF`).

## 2.2.2.8 « Quête suivie à côté du chat »

- js/histoireui.js `trkPlace` (Mathis 04/11 : « réadapter le bouton du suivi de quete car il est caché derrière le tchat ») : chat ouvert, le cadre `#hs-trk` n'est plus masqué. PC : posé à gauche du chat (mesuré, suit la colonne « Combat en direct ») ; s'il manque de place à côté du chat, classe `hid`. Téléphone (≤ 640 px, chat plein écran) : classe `dock`, au-dessus du menu du bas, et le chat se raccourcit de `--trkh` (css/histoire.css). Test : tests/quete_suivie_chat_ui.test.js.

## 2.2.2.7 « Voter en Saison 1 »
- La récompense de vote sur Dofus Fan Games va dans la partie ouverte : Éternel, Classique · Saison 1 (s1.hdv_ops) ou Monocompte de la saison ouverte (mono.ops). Kamas au niveau du héros de cette partie, un vote = une seule partie (supabase/vote.sql : vote_partie, vote_verse ; mono_vote_moi pour le Monocompte).

## 2.2.2.6 « Vérification qui ne bloque plus »

- Bouclier en « signaler seulement » (Mathis 04/11 : « il ne bloque jamais l'affichage, c'est moi qui ai la décision finale ») : la fonction `record` écrit quand même `saves_ok` pour une partie signalée (`bouclier_signal`, `bouclier_log`), sans copie du jour. Restent : échanges HdV en pause et pas de Premier tant que le compte est suspect, partie illisible refusée.
- Monocompte : `V.mono.verifier` rend le résumé d'une partie refusée (sauf règle Ironman), affiché par `mono_srv_afficher` (supabase/monocompte.sql, `mono.apres_validation` seulement) ; partie validée, bons de butin et défis payés attendent « C'est bon ».

## 2.2.2.5 « Objectif commun en Monocompte »

- supabase/mono_campagne.sql (Mathis 04/11 : « installe l'objectif de campagne sur le serveur Monocompte », installé le 04/11 00:52Z) : table `mono.camp_fin` (compte, saison, chapitre), `mono_camp_done(p_ch)` (compté pendant la semaine du chapitre seulement), `mono_camp_count()` (saison ouverte). Déploiement manuel : étape `monocompte-campagne` de « Serveur OVH », et `monocompte-installer` après mono_cles.sql. Test : tests/mono_campagne_sql.test.js.
- Client : `ON.monoCampDone` / `ON.monoCampCount` (js/online.js), `campSync` de js/histoireui.js choisit le serveur selon la partie ; la ligne « Objectif du serveur » revient en Monocompte.

## 2.2.2.4 « Sceaux lisibles »
Héros › Chasse : les cartes des Sceaux étaient réduites à 84 px par la règle des autocollants du chat (même classe `ch-st`). Les autocollants utilisent maintenant `ch-sti`.

## 2.2.2.3 « L'histoire du Monocompte »

- Monocompte · Saison 1 (Mathis 03/11 : « pour les booster ect je veux les même quetes que classique ») : `E.histMono` (js/histoire.js) ouvre l'histoire en scènes, la campagne, les quêtes de région et le coffre du jour à la partie Monocompte de saison (pas l'Éternel). Album et boosters (js/cartes.js, `E.cardOn`) rangés dans `S.mono.cards` ; page `album` dans la liste blanche du Monocompte.
- Partie déjà avancée dans l'ancienne quête : étapes < `S.quest.step` marquées `S.hist.pre` (faites, jamais repayées), scènes couvertes passées au chargement avec leurs boosters.
- Campagne en Monocompte : semaine `E.monoWeek`, objectif « frag » compté en Éclats du Temps (`E.tfActTotal`), pas encore d'objectif commun au serveur (`camp_count` est dans le schéma du Classique). Coffre du jour sans l'expédition (`E.dchTasks`). Cadre `#hs-trk` caché quand le chat est ouvert. Test : tests/histoire_mono.test.js.

## 2.2.2.2 « Coups de récolte plus courts »
Un coup de récolte dure 15 s au niveau 1 du métier et 10 s au niveau 200 (avant : 30 s). Ressources et XP de métier par heure inchangées (`E.HIT_S` dans js/engine.js).

## 2.2.2.1 « Panel de la Saison 1 »
Panel Xener : trois espaces (Éternel, Saison 1 du Classique, Monocompte). Les outils d'admin qui existent dans l'espace de saison (Hôtel de vente, guildes, builds, fiches, « En vérification », Bouclier, copies) visent l'espace choisi, quelle que soit la partie jouée. Page « En ligne » : comptes connectés par espace. Annonces : bandeau aussi en Monocompte, message dans les salons Éternel, Saison 1 et Monocompte (supabase/chat.sql, accord de Mathis 03/11) ; épinglé et « Vider » du salon Saison 1.

## 2.2.2 « Les modérateurs »

- Modérateurs : supprimer un message du chat public, avertir un joueur en privé, muet 24 h au plus ; jamais sur Mathis ni un autre modo.
- Pseudo vert des modérateurs dans le chat ; sur Discord, le rôle Modérateur peut supprimer des messages, charte et journal des actions dans #modération.

## 2.2.1.1 « Mode Ironman »

- Monocompte, mode Ironman (Mathis 1C 2A 3A 4A, 03/11, retour d'un joueur) : `S.mono.iron` (js/mono.js : `E.monoIron`, `monoIronOn`, `monoIronQuit`), les 12 métiers jusqu'au niveau 200 ; HdV (vente, achat, offres) et échanges bloqués (`IRON_RPC`, js/online.js), renfort fermé (js/monoplus.js). Passage en manche 1 ou héros niveau 20 au plus, sortie une fois (métiers hors spécialités à 100).
- Bouclier Monocompte (js/verify_mono.js, `VM.iron`) : métiers 200 en Ironman, refus d'une opération HdV ou d'échange après le passage, passage déplacé, effacé ou repris. Résumé `iron` (badge). Badge au classement et au salon : SQL prêt, pas installé (attend Mathis).

## 2.2.1 « Le hub en trois portes »

- Écran de choix (Mathis 1A 2B 3A, maquette du 03/11) : trois portes Éternel, Classique · Saison 1, Monocompte (`hubHtml`, js/ui.js), ta partie sur une ligne (`hubRow`), grande carte gardée quand la partie demande un choix (versions, envoi, copie), « Reprendre » en haut (`hubResume`), anciennes cartes dans « Gérer mes parties » (`sv-gest`).
- En jeu : pastille du serveur dans la barre du haut (`srvPill`), liste des serveurs (`srvListHtml`, action `sv-go` : sauvegarde, envoi, rechargement sur la partie choisie). Remplace le bouton ⇄ (2.1.37.11).
- Corrigé : débordement de l'écran de choix au téléphone sans compte ; nom du serveur dans le portrait.

## 2.2.0.4 « Classement du Songe »
- Ticket #166 (Zoubilus) : `js/songeui.js` : un refus passager du serveur (« aucun songe validé cette semaine », « en vérification »…, sauvegarde validée en retard) n'est plus gardé pour toujours : le record repart 10 minutes plus tard ; l'envoi (`idlus-songe-envoi`, champ `sl`) et les lots (`idlus-songe-lots`) sont rangés par partie (Éternel 1, Saison 1 5). Le Songe n'existe pas au Monocompte (page hors de `E.MONO.PAGES`).

## 2.2.0.3 « Scène sans fuite de mémoire »
- Fulfutor (03/11) : onglet Edge à 7 Go après ~3 h de combat en vue Scène, nœuds détachés retenus par des animations. Cause vérifiée : une animation `el.animate()` n'est pas arrêtée quand on retire l'élément ; si la page ne dessine plus (fenêtre cachée, écran en veille), elle ne finit jamais et garde l'élément. Mesure Playwright (animations gelées, 100 s à vitesse ×10) : +26 000 nœuds avant, stable après. `js/ui.js` : `axGone` annule les animations avant de retirer un effet, `buildArena` annule celles de l'arène précédente, et un balayage toutes les 5 s annule les animations dont l'élément a quitté la page.

## 2.2.0.2 « Une seule musique »
- Mathis (03/11) : « Stop les musiques pour chaque menu, on va faire une vraie musique d'idlus pour tous les menus », puis son fichier Suno « Idlus ». `js/ui.js` : `musPlace` ne renvoie plus l'air de la page ; écran Combat, Boss des mondes, Kolizéum et Songe infini (`MUS_FIGHT_PAGES`) gardent leur air, les autres pages jouent `IdlusAudio.theme` (sinon l'air du combat en cours, `musFight`). Gramophone et juke-box « Un air fixe » inchangés ; partitions et ambiances suivent toujours `musSpot`.
- `js/musique.js` : `THEME` = « Idlus » (`assets/son/idlus.mp3`, 128k, silence de fin coupé pour la boucle, gain 0.77 = même niveau que horloge). Pour la changer : remplacer le fichier (même nom) et régler `gain`. Ce n'est pas une partition (hors juke-box). `THEME = null` = les menus jouent l'air du combat en cours.

## 2.2.0.1 « Partie de la bêta »

- Monocompte : une partie de la bêta restée sur l'appareil passe dans l'Éternel au lancement au lieu de bloquer l'entrée dans la Saison 1.
- Monocompte : salon du chat ouvert à tous les joueurs (il restait réservé aux testeurs de la bêta).
- Chat : le salon Monocompte n'apparaît plus dans une partie Éternel ou Saison 1.

## 2.2.0 « Saison 1 »
- Ouverture de la Saison 1 (Mathis 03/11) : `S1.open` (js/ui.js), serveur public `s1: true, gr: true` (js/online.js). Contenu : lots 1 à 8 de la branche claude/saison1 (moteur de saison js/saisonc.js, espace s1 du serveur supabase/saison1.sql, vitrine, garde-robe, album, quêtes, boss des mondes de saison, modes, équilibrage). Installation serveur : étape `saison1-installer` du workflow serveur-ovh.yml.

## 2.1.43.5 « Un onglet par partie »
- Mathis (03/11) : deux onglets sur la même partie s'écrasaient (dernier qui sauvegarde gagne). `js/ui.js` : BroadcastChannel « idlus-onglets », l'onglet qui ouvre ou sauvegarde une partie l'annonce (clé de sauvegarde) ; l'onglet qui l'avait se met en pause (`tabPause` : plus de boucle, de sauvegarde ni d'envoi au serveur) avec « Jouer dans cet onglet ». Deux parties différentes restent jouables en même temps.

## 2.1.43.4 « Ougah débloqué »
- Mathis (03/11) : « Débloque Ougah sur l'Éternel ». `supabase/wboss.sql` : marqueur unique `wb_resets` '2.1.43.4' (si le boss en cours est Ougah n° 14, PV = dégâts + 27 000 points, soit ~3 jours au rythme de ~9 000 points/jour), un essai plafonné à 6 000 points dans `wb_done`, PV du boss n° 15 = dégâts des 3 derniers jours ÷ 3. Vérifié par `tests/wboss_ougah_sql.test.js` (Postgres jetable).

## 2.1.43.3 « Plus de tours passés »
- Retour d'un joueur relayé par Mathis (03/11, capture) : Sadida niveau 200 qui « passe son tour » plusieurs tours de suite contre Halbardent et Hacharné. Cause reproduite par simulation : réglage « L'IA respecte les challenges » + un challenge (Élémentaire, Incurable, Versatile…) qui interdit tous les sorts de la barre ; l'IA ne lâchait le challenge que sous 50 % des PV de l'équipe.
- `js/engine.js` (`charTurn`) : si le héros n'a rien lancé et qu'un challenge a bloqué au moins un sort, il refait son tour en ignorant les challenges (modes Auto et « Ma rotation » ; pas dans le Défi du jour). Journal : un sort de monstre esquivé affiche « X esquive » au lieu de « Geoassaut → , … ». Test `tests/challenge_tour.test.js`.

## 2.1.43.2 « Menu du compte visible »
- Signalé par Mathis (03/11) : le menu du portrait restait caché sous le chat. Il est dans la barre du haut (`.status`, z-index 30) : `.status:has(.tb-pop)` la passe à 62 quand un menu est ouvert. Vérifié par `tests/chat_lisible_ui.test.js`.

## 2.1.43.1 « Chat lisible »
- Demande de Mathis (03/11, captures téléphone et PC) : onglets du chat coupés (« Classiq… », « P… ») et chat posé par-dessus le panneau Notifications.
- `css/style.css` : onglets du chat en ligne avec retour à la ligne (noms entiers), panneau de la cloche et du compte au-dessus du chat (z-index 62). Test `tests/chat_lisible_ui.test.js`.

## 2.1.43 « Voter pour Idlus »
- Demande de Mathis (02-03/11) : récompense de vote sur Dofus Fan Games (API de vérification par adresse IP, https://dofusfangames.com/documentation-api). Choix 1C 2C puis maquette 1A, 2A + Sablier, 3A+B, 4 top 10 réservé, 5A.
- `supabase/vote.sql` (réglages et clé dans `vote_cfg`, `vote_claims` avec empreinte salée de l'adresse, effacée après 30 jours ; un vote = une récompense, une par compte toutes les 55 min ; série ; paliers du mois versés par `vote_moi` ; titre « Voix d'Idlus » au top 10 du mois précédent ; `adm_votes` au panel). Gains par `hdv_ops` (`k`, `sab`, `title`).
- `supabase/functions/vote` : lit la dernière adresse publique de X-Forwarded-For, interroge l'API avec la clé (secret `DFG_VOTE_KEY`, posé par l'étape `vote-cle` du workflow Serveur OVH). `js/vote.js` : ligne de l'accueil, page Joueurs › Voter pour Idlus, pastille du menu. Partie Classique seulement.

## 2.1.42.2 « Le hub de la Saison 1 »
- Saison 1, lot 0 (Mathis 02/11 « lance le lot 0 ») : règles de saison dans `js/ui.js` (`S1.open`, faux tant que la saison n'est pas ouverte ; aperçu par l'adresse `?apercu=s1`, retiré par `?apercu=off`).
- Hub du choix de serveur (`hubHtml`) : bannière et images de serveurs générées avec ChatGPT (`assets/s1/`), Éternel (parties 1 à 3 et l'Éternel du Monocompte), Classique · Saison 1 (à l'ouverture), Monocompte. `clNom()` : « Classique » devient « Éternel » à l'ouverture (bouton ⇄, choix du premier lancement).

## 2.1.42.1 « Le Village de l'Horloge »
- Demande de Mathis (02/11) : intégrer tout de suite la boucle calme qu'il a générée avec Suno pour la Saison 1.
- `assets/son/horloge.mp3` (128 kb/s, 2 min 43, fin en fondu). `js/musique.js` : airs enregistrés `FILES` joués en boucle par un élément audio branché sur le bus de la musique (même volume, même coupure), gain 0,73 pour s'aligner sur les airs composés.
- `js/ui.js` : l'accueil joue `horloge` (le Havre-Sac, la page Combat et les autres pages gardent leur air) ; partition « en plus » comme Halouine et les Fêtes (ne compte pas pour « Mélomane ») ; groupe « Saison 1 » au juke-box. `sw.js` : le dossier `assets/son/` n'est pas mis en cache par le service worker (lecture par morceaux).

## 2.1.42 « Le boss prévient »
- Choix de Mathis « 1A 2A 3A 4A 5C 6A 7B » (02/11, maquette https://claude.ai/artifact/Rt7NnFnPaPnND1r29V96yg) : refonte du combat idle par les annonces du boss.
- `js/engine.js` : `E.bossForecast(F)` (tous les coups à tour fixe des boss : quoi, sur qui, dans combien de tours), `E.bossThreat`, `E.threatTarget` ; nouvelle condition `boss_prep` et cible `threat` (un bouclier simple va au héros visé) ; parades (`F.par`, `F.parAll`, `F.parLast`, ligne `par` du journal). `E.VERSION` 15 : boucliers choisis par le jeu passés de `ally_shield` à `boss_prep`.
- `js/formation.js` : bandeau `#fmWarn` sous l'ordre de jeu, sablier `.fm-cd` sur le boss, cible `.fm-tgt` sur les héros visés, bandeau bleu de parade (animé selon le réglage Animations). `js/ui.js` : consigne et cible dans l'éditeur de sorts, « Parades x/y » dans les statistiques, bouton « ✨ Scène » mis en avant.
- Simulation (profil bon, 20 donjons) : +0,04 stasis en moyenne, dans le bruit. Test `tests/parade.test.js`. Soins inchangés.

## 2.1.41.2 « Fiche du donjon à portée »
- Demande de Mathis : en combat, le bouton « Fiche du donjon » bougeait sans arrêt (il était sous le Butin, qui grandit à chaque combat). `js/ui.js` : bouton `.cdgfiche` dans l'en-tête du combat (rendu une fois, hors de la boucle), et le cadre `#cdrops` passe au-dessus du Butin. `tests/fiche_donjon_ui.test.js` mesure la position dans les 3 affichages, PC 1280 et téléphone 390.

## 2.1.41.1 « Songe sans fin »
- Idée de Ley, choix 1A 2A 3A de Mathis (25/10, maquette https://claude.ai/artifact/6UXk5TZT5QKfmiaqXSjaBm) : `js/songe.js` retire le plafond de 50 vagues (`E.SG_MAXW` = 1 000, garde-fou), même montée `E.SG_WAVE` par vague. Paliers `E.SG_MILES` 75/100/150 dès Cauchemar 1 (`E.SG_MILE_II`) : un Coffre en obsidienne la première fois de la semaine (`songe.wk.miles`), jamais pendant le rejeu du serveur.
- Serveur : `supabase/functions/record/index.ts` accepte plus de 50 vagues annoncées ; `E.sgReplay(…, stopAt)` s'arrête aux vagues annoncées (moins de calcul).
- `js/songeui.js` : 10 dernières vagues, record de la semaine, paliers. Guide et `tests/songe.test.js`.

## 2.1.41 « Les quatre voies de l'Eniripsa »
- Accord de Mathis (25/10, retours de Jérémygnon) : `js/data.js` (retouches de kits) : Mot Interdit 4 PA ; dégâts ×1,2 Mot Vampirique, ×1,3 Juron, Peinture de Guerre, Pinceau Tribal, Mot Espiègle, Mot Farceur, ×1,25 Cri de Guerre, ×1,2 Mot Fleuri.
- `healAmount` (`js/engine.js`) : l'Eniripsa (hors invocations et Kolizéum) soigne avec sa meilleure caractéristique d'élément au lieu de l'Intelligence.
- Simulation solo Mono, bon équipement (7 donjons, 8 essais) : Feu/Eau/Terre/Air 5,04/4,93/4,50/4,30 → 4,96/4,96/4,74/5,03 ; optimisé 6,27/5,56/5,61/5,17 → 6,29/5,87/5,90/5,87. Équipes de 5 : 5,71/6,69 → 5,61/6,66 (bruit). Test `tests/classes.test.js`.

## 2.1.40.12 « Eniripsa seule »
- Retours de Jérémygnon (Monocompte) : `castSpell` (`js/engine.js`) : le vol de vie de l'Eniripsa (`drain`, `leech`) met `e.eniDmg` (Mots liés : prochaine attaque +25 %), hors Kolizéum. Seule, elle ne soignait jamais et le bonus ne revenait pas.
- `healPick` : un soin à une cible va au héros (non invoqué) le plus blessé, l'invocation seulement si aucun héros n'est blessé (toutes les classes). `planTurn` : pour l'Eniripsa, un sort qui soigne ou vole de la vie vaut +25 % de ses dégâts (Mots liés), l'IA délaisse le coup d'arme.
- Simulation solo Mono (bon équipement, 7 donjons, 8 essais) : Feu 4,67 → 5,04, Eau 4,39 → 4,93, Terre 4,31 → 4,50, Air 4,13 → 4,30 (bruit ±0,3) ; coup d'arme 7-19 % des lancers → 3-13 %. Équipes de 5 : inchangé (5,65 → 5,71 bon, 6,56 → 6,69 optimisé). Test `tests/classes.test.js` (5).

## 2.1.40.11 « Journal de combat »
- Demande de Mathis (25/10) : `js/ui.js` garde un historique du journal côté interface (`flogSync`, 150 lignes, plusieurs combats séparés) au lieu des 7 dernières lignes ; nouvelles lignes ajoutées en haut sans réécrire la liste. Si le joueur a descendu la liste, la vue reste sur ses lignes et un bouton « Reprendre » apparaît. Le moteur (40 lignes par combat) ne change pas.
- `css/style.css` : `.log` défilable, haut de 58 vh (260 à 620 px, sur téléphone la hauteur libre sous l’arène collée), lignes complètes.
- Corrige le journal figé après 40 lignes (la longueur de `F.log` ne changeait plus).

## 2.1.40.10 « Trier l'encyclopédie »
- Idées de hattory et Bellito (relayées par Mathis, 25/10). `js/ui.js` : `ENC_EL`, `encStatVal()`, `encStatOpts()` (exposés en `window.ENCSTAT`) ; Encyclopédie › Équipements : emplacement « Tous », filtre élément/stat (`ui.encEq.stat`) et tri (`ui.encEq.sort` : lvl, lvld, name, val), stat filtrée surlignée. Un élément = sa caractéristique ou ses dommages, pondérés par `STATS.w` pour le tri.
- `js/collui.js` : Panoplies filtrées par élément/stat (pièces + bonus), tranche de niveau, tri (`st.sst`, `st.slv`, `st.ssort`).
- `tests/enc_tri_ui.test.js` (PC 1280 et téléphone 390), ajouté à `test:smoke`.

## 2.1.40.9 « Drops au combat »
- Idée de Bellito : `js/ui.js` ajoute sous le Butin de la page Combat un cadre « Drops possibles » (`cdropsData`, `cdropsHtml`, `cdropsUpdate`) : équipements de la sous-zone chassée (`subItems`) ou du donjon en cours (monstres des salles + boss avec `E.bossDropMult` de la stasis), manquants d'abord ; « Tout voir » donne les chances par héros et les ressources (`subResources`), avec lien vers la zone ou la fiche du donjon. Mis à jour dans `updateCombat` par clé (`dataset.k`), sans réécrire la page.
- Guide (chapitre « Le combat ») complété.

## 2.1.40.8 « Songe plus rapide »
- Retour de Ley (25/10) : `js/songe.js` `EXP_AUTO_MS` 20 s → 5 s et `EXP_DOOR_MS` 30 s → 5 s ; la barre du couloir (`.sgx-cd i`) suit le temps restant (`js/songeui.js`).
- Correction : six sorts de boss (`js/identboss.js` : Déglutition, Force Poigne, Fumée asphyxiante, Objection, Vampyrisme, Spatule Tranche-Gourmands) annoncent « ne peut plus être soigné » mais posaient `rooted` (ne peut plus lancer de soin). Nouvel état `noHeal` : `doHeal` (`js/engine.js`) ne rend plus aucun PV au héros, décompté à la fin de son tour comme `rooted`. Icône et résumé (`js/ui.js`, `js/formation.js`). Test dans `tests/fight.test.js`.

## 2.1.40.7 « Over en violet »
- Demande de Mathis (25/10) : `js/ui.js` `jetCls()` colore chaque ligne d'objet. Jet maximum = classe `jmx` (or du thème, comme avant) ; valeur au-dessus du maximum (over de forgemagie, au-delà du bonus Rayonnant) = classe `jov` (violet, `--jov` dans `css/style.css`). Avant, une ligne over sans `it.roll` restait blanche comme une ligne non parfaite.
- Même violet dans la grille de forgemagie (`js/forgeui.js`, `.fsg-c .ov`) et sur la ligne de l'atelier.

## 2.1.40.6 « Où je chasse ? »
- Idée de Bellito : la chasse en cours a sa couleur (`--hunt`, bleu ciel, `.tag.hunt`, `.subrow.here`, point `.wm-z.here` de la carte) au lieu du vert/jaune-vert partagé avec les titres et la zone conseillée.
- Bouton « Aller à ma chasse » (`data-act="gohunt"`) en haut de Monde : choisit la tranche de niveaux et la région de la chasse, redessine, puis `scrollIntoView` sur la sous-zone (liste et carte).

## 2.1.40.5 « Plusieurs parchemins d'un coup »
- Demande de Mathis (25/10, éviter le spam de clics) : `E.craftScroll(S, stat, n)` fabrique jusqu'à n Petits parchemins (100 au plus par appel, arrêt au premier qu'on ne peut plus payer) ; `E.scrollCraftMax` et `E.scrollCraftTotal` donnent le nombre payable et le coût total. Bouton « ×N » dans Héros › Caractéristiques, N = ce qui manque pour atteindre 100 sur ce héros moins les parchemins du sac.
- `tests/parchemins.test.js` : ×N = N clics (même coût, mêmes compteurs), plafonds respectés.

## 2.1.40.4 « Clés de la zone »
- Choix 1A de Mathis (23/10, retour d'un joueur) : `js/data.js` retire des recettes de clé (`SPECIAL_CRAFTS[dg.key]`) toute ressource des métiers de récolte (`G.GATHER_JOBS`). Pas de compensation : la part monstres coûtait déjà 15 à 150 combats par clé. Alliages et planches inchangés.
- `tests/cles.test.js` vérifie qu'aucune clé ne demande de ressource de récolte.

## 2.1.40.3 « Téléphone sans dézoomer »
- `css/style.css` : sous 440 px, `body.tb1 .status` resserrée (logo et loupe cachés, boutons plus étroits) ; sous 600 px, `overflow-x:clip` sur html/body pour qu'aucun bloc n'élargisse la page. Vérifié à 320, 360, 390 et 412 px sur toutes les pages du menu.

## 2.1.40.2 « Joyaux sans risque »
- Maîtrise : compteur d'emplacements de joyaux, sertir et retirer depuis la carte Joyaux sans cliquer sur les étoiles.

## 2.1.40.1 « Toutes les pages »
- Retour des joueurs relayé par Mathis (23/10 : « ça double le nombre de clics »). `js/ui.js` : `navFullOn()` (réglage `S.settings.navFull`, par défaut = Affichage détaillé), colonne complète `sn-full` dans `renderNav()` (familles + pages, réutilise les styles de l'ancien menu), bouton « Tout » du rail et « « » pour revenir, action `navfull`, bouton « Toutes les pages » dans `navMenuSheet()`, case dans Options › Affichage.

## 2.1.40 « Les nouveaux menus »
- Refonte des menus, des onglets et du visuel (choix de Mathis le 22/10 : menus 1B 2A 3A 4A 5A 6B 7A, onglets 1A à 7A, visuel 1A à 7A, retouches 1 à 5). `js/ui.js` : `NAV` en 5 familles, `NAV_HELP`, `NAV_MERGE` et `pageTabs()` (onglets réunis), colonne PC (`.sn-rail`), barre du haut compacte (`statusHtml`, cloche `tbBellSync`, compte), accueil `homeDash()`, `detailOn()` (Options › Affichage › « Affichage détaillé »), visite `NAV_TOUR`, `ambPage()` (lucioles au Havre-Sac et en combat). `js/chat.js` : bouton Chat de la barre du haut (`tbSync`). `js/guide.js` : chapitre « Les menus ». CSS en fin de `css/style.css`.
- Classements (`LB_GRP`), Encyclopédie (`ENC_GRP`), L'Ascension (`js/ascensionui.js`), Inventaire (`INV_CHIP_TOP`), filtres de Builds (`js/builds.js`), saison Monocompte (famille `df`, `SEASON_GRP`). Chemins « Famille › Page » des textes mis à jour (vérifiés par `tests/chemins.test.js`).
- Fin de combat revu au téléphone : `stickyCheck()` décolle l'arène quand `#watchEnd` est rempli.

## 2.1.39.2 « Donjon pendant l'absence réparé »
- Bug n°45 (ticket #155) : dans `js/expeditionsui.js` (`dghPanel`), la ligne `const P = E.dghPlan(...)` s'était retrouvée au bout d'un commentaire en 2.1.39 ; le panneau déplié plantait (« P is not defined ») et la page Donjons ne s'ouvrait plus. Test `tests/absence_donjon_ui.test.js` (PC 1280 px, téléphone 390 px).

## 2.1.39.1 « Plusieurs clés d'un coup »
- Fiche du donjon : « Fabriquer ×N » fabrique d'un coup toutes les clés possibles.
- Monocompte : au Bureau, chaque membre utilise son entrée du Trousseau du jour (serveur mis à jour).

## 2.1.39 « Trousseau du jour »
- Choix 1A 2A 3A 4A 5A de Mathis (22/10) : `E.tdj` / `E.tdjFree` / `E.tdjUse` / `E.dgEntries` dans `js/engine.js` (état `S.tdj = { d, u }`, jour de Paris `E.tdjDay`). `E.enterDungeon` prend l'entrée du jour avant une clé (option `noTdj` pour le Défi de la manche et le rejeu du Bouclier), `js/expeditions.js` (donjon pendant l'absence) aussi.
- Bureau (Monocompte) : `supabase/mono_bureau.sql` ajoute `mono.bureau_tdj_jour()` et `mono.bureau_tdj_libre()` ; « Prêt » et le lancement acceptent l'entrée du jour, le lancement la décompte par une opération `{ tdj: { d, did } }` (reprise par `MARKET.apply`) au lieu de `res -1`. Installation manuelle sur le serveur.
- Affichage : encadré sur la page Donjons, badge « entrée du jour », bouton « Entrer », filtre « Clé en stock », chapitre du guide. Test `tests/trousseau.test.js`.

## 2.1.38.6 « Invocations dans le bon élément »
- Ticket #149 : `E.summonEl` (js/engine.js) donne l'élément DOFUS de la créature invoquée ; `spellScore` favorise d'un cheveu (+0,02) l'invocation de l'élément du profil, donc `autoLoadout` prend Bouftou pour un Osamodas Force au lieu du premier sort (Tofu). Aucun chiffre de combat changé.
- Fiche du sort (`spSentence0` dans js/ui.js) : « (créature Terre), qui se bat avec l'équipe et frappe en Terre ». Test : `tests/invocations.test.js`.

## 2.1.38.5 « Donjons enchaînés avec mercenaire »
- Ticket #151 (Vector) : la fiche du donjon envoie le nombre de courses et la montée de stasis à `E.monoEnter` même avec un mercenaire (`js/ui.js`, `enterdg`). `E.monoEnter(S, did, stasis, mercCls, chain, climb)`.
- `js/mono.js` : `E.enterDungeon` enveloppé, le mercenaire (pas le renfort d'un ami) reste pour la course suivante et coûte `E.MONO.merc.cost` à chaque nouvelle entrée ; sans les kamas, l'enchaînement s'arrête (clé gardée) et il repart.
- Tests : `tests/mono.test.js`, `tests/mono_merc_chaine_ui.test.js` (PC 1280 px, téléphone 390 px).

## 2.1.38.4 « XP de métier rendue »

Le registre de l'HdV peut porter de l'XP de métier (`jx`, `E.addJobXp`) ; étape « rendre-xp-metier » du workflow Serveur OVH (`tools/serveur/rendre_xp_metier.sql`, sauvegarde de la base avant l'envoi) pour rendre l'XP de récolte perdue au niveau 200 (ticket #146).

## 2.1.38.3 « Guilde sur le profil »
- Idée de Gagou (22/10, accord de Mathis « installe la guilde sur le profil sur le serveur ») : fonction `guild_of(p_user)` ajoutée à supabase/guildes.sql (lecture seule, installée par « Serveur en ligne ») ; le profil d'un joueur (déjà prêt depuis la 2.1.37.9) affiche sa guilde, son niveau et son rang.

## 2.1.38.2 « Renfort bien équipé »
- Demande de Mathis (« les Aidants n'ont pas leur stuff ») et ticket #150. La copie d'un ami (renfort ou héros d'un groupe, `c.snap`) se battait déjà avec ses caractéristiques finales (`E.monoSnapEnt`), mais la partie ne contient aucun de ses objets : `js/monoplus.js` fait lire sa copie à `E.charStats` et `E.weaponSpell` (fiche, estimations, rotation), et `E.equip` refuse un objet sur la copie ; `gearAlert` l'ignore, l'onglet Équipement l'explique. Le renfort garde sa rotation (`h.am` / `h.rot`) au lieu de « Mon ordre » refait sans arme. Ticket #144 : message de refus « trop fort » avec les deux niveaux (`mono.renfort_refus`, déjà sur le serveur Monocompte). Tests `tests/monoplus.test.js`, `tests/renfort_ui.test.js`.

## 2.1.38.1 « « C'est bon » du Bouclier »
- Bouclier Monocompte (js/verify_mono.js) : `VM.impossible` reçoit une avance de niveau tolérée ; « C'est bon » (accept) la porte au niveau du meilleur héros et la garde dans `bilan.lvx`, les sauvegardes suivantes la reprennent. Les Maîtrises impossibles restent refusées. Fonction « mono » redéployée (étape monocompte-fonction). Texte de la page Bouclier Monocompte du panel (js/admin.js) mis à jour.
- Tests : `tests/bouclier_mono.test.js`.

## 2.1.38 « Boss ultimes »
- Pool d'idées du 21/10, choix de Mathis 1A 2A 3A 4A : boss ultimes en stasis 11 à 15 (`E.ULT`, `E.ULT_TIERS`, `ultTurn` dans `js/engine.js`) : phase ultime, enrage, onde ultime, gardiens, forme finale ; vie ×1,4 à ×3,4 et dégâts ×1,1 à ×1,5 (simulation : équipe au maximum du jeu bloquée en 12-13).
- Sceaux ultimes (`S.ult`, `E.ultBuy`) : 1/1/2/2/3 par victoire, 3 000 pour un légendaire au choix, 1 200 pour une copie ; titre `E.ultTitle` « Fléau de… » en stasis 15.
- Nouveau départ des classements de stasis : `E.STASIS_SAISON = 3`, opération unique `raz-stasis-boss-ultimes-2026-10-22` dans `supabase/classements.sql` (copie dans `records_s2`, `records_week_s2`).
- Portail instable : `js/portail.js` (moteur), `js/portailui.js` (carte du Monde, case « Aujourd'hui », échoppe des Fragments instables). Pas en Monocompte.
- Panel de test : +3 000 Sceaux ultimes, +2 000 Fragments instables. Simulateur : `NO_ULT=1`, `ULT='{...}'`, `--depart`, `DIAG=1`.

## 2.1.37.12 « Soins arrondis »

Combat : les chiffres qui s'affichent (soins, dégâts, journal, bilan) sont toujours arrondis, dans les trois vues (Formation, Scène, Compacte).

## 2.1.37.11 « Bascule de serveur »
- Idée de Zoubilus : bouton ⇄ dans la barre du haut (`swapBtn` / action `sv-swap` dans `js/ui.js`) pour passer du Classique au Monocompte et inversement. Il sauvegarde et envoie la partie en cours (comme « Changer de partie »), puis recharge la page sur l'autre emplacement via `idlus-reprise` : chaque partie garde sa clé, le Monocompte est rescellé au chargement, rien ne passe d'un serveur à l'autre. Si la partie visée demande un choix (versions en conflit, nouvelle partie), l'écran des parties s'ouvre. Retour vers la dernière partie Classique jouée (`lastCl` dans `idlus-parties`). Pas de bouton dans la partie de test ni sans accès au Monocompte. Libellé seulement quand la barre fait au moins 1 100 px (sinon « ⇄ ⭐ » / « ⇄ 🌍 »). Test `tests/bascule_serveur_ui.test.js`.

## 2.1.37.10 « Chat bien en bas »
- Ticket #148 (Zoubilus, PC 1875 px) : avec la colonne « Combat en direct » (1600 px et plus), le haut du chat suit la hauteur de la colonne, qui change à chaque tour ; la liste rétrécissait sans suivre la fin. `js/chat.js` : un ResizeObserver garde la liste en bas tant que le joueur y était (`C.stick`, mis à jour au défilement). Test dans `tests/online.test.js`.

## 2.1.37.9 « Guildes au classement »
- Idée de Gagou (22/10) : le profil d'un joueur (`lbProfile`, js/ui.js) demande sa guilde à `guild_of(p_user)` (lecture seule : nom, emblème, niveau et rang, déjà publics dans `guild_view`) et l'affiche ; un clic ouvre la fiche de la guilde (`GUILD.show`, js/guilds.js). La fonction SQL attend l'accord de Mathis pour le serveur (branche claude/project-thread-fr7ayx) : sans elle, le profil s'affiche sans guilde et ne la redemande plus (`LB.gof`).
- Classements › Guildes : `guild_list` déjà existante, rangée par niveau puis membres. Classique seulement : en Monocompte, pas de guildes (fonctions `guild_*` refusées par js/online.js, page Classements = classements de saison).
- Tests : `tests/online.test.js` (profil avec et sans guilde, onglet, clic vers la fiche, téléphone 390 px), `tests/mono_separation.test.js` (`guild_of` rangée Classique).

## 2.1.37.8 « Agressions à minuit »
- `js/honneur.js` : `E.dayIdx` suit le jour de Paris (`E.defiDay`, js/defi.js) au lieu du jour UTC : agressions, défenses et région défendue se remettent à zéro à minuit à Paris et non à 2 h (1 h en hiver). Ticket #147. Test 11 de `tests/alignement2.test.js`.

## 2.1.37.7 « XP de récolte rendue au 200 »

Un métier de récolte au niveau 200 garde de nouveau l'XP gagnée en plus (classement des métiers) ; seul le plafond du Monocompte (niveau 100 hors spécialité) la bloque encore (ticket #146).

## 2.1.37.6 « Journal du Bouclier »
- Demande de Mathis (22/10) : table `mono.verifs` (supabase/monocompte.sql) remplie par `mono_srv_valider` (acceptée, niveau, kamas) et `mono_srv_refus` (refus, ou note « [observation] ») via `mono.verif_log` ; envois identiques regroupés (n) sur 30 min, 7 jours gardés.
- Panel Monocompte › Joueurs › « Journal du Bouclier » (`js/admin.js`, `mono_adm_journal`) : 300 dernières vérifications, filtres par état et par compte.
- Tests : `tests/mono_eco_sql.test.js`, `tests/panel_serveurs_ui.test.js`, `tests/monocompte_sql.test.js`.

## 2.1.37.5 « Clés à l'atelier »
- `js/data.js` : `keyDrop` mis à 0 sur tous les donjons et clés (clés de donjon + « Clefs secrètes » sans usage) retirées des butins de monstres au chargement, pour le Classique et le Monocompte. Les 121 donjons gardent leur recette au Bricoleur ; Trousseau de clés (Koli, comptoirs), coffres de chasse au trésor et quêtes inchangés. Guide et fiche de donjon ne parlent plus de clé en chasse. Test `tests/cles.test.js`.
- Mathis : les 4 Pixels (Mégalithe de Fraktale) et la Carapace de Krabouilleur (Aquadôme de Merkator), qui ne tombaient que dans leur donjon, tombent aussi (12 %) sur les monstres de la sous-zone d'accès (Jour présent, Salles des Embruns).

## 2.1.37.4 « Monocompte séparé »
- Choix de Mathis 1A 3B 2A (22/10) : la partie Monocompte (emplacement 4 et Éternel) n'a plus que les pages et fonctions serveur de la liste blanche (`js/mono.js` : `M.PAGES`, `M.RPC`, `E.monoPageOk`, `E.monoRpcOk`) ; `ON.rpc` refuse tout le reste, les modules du Classique sont éteints (`monoSeal` dans `js/ui.js`), chat seulement sur le salon `m`.
- Amis séparés : colonne `srv` ('c' / 'm') dans `supabase/amis.sql`, paramètre `p_srv` envoyé depuis le Monocompte (`js/amis.js`) ; renforts et Bureau sur la liste 'm'.
- Bouclier Monocompte (installé sur le serveur le 22/10) : rythmes du héros seul ×5, réserve 24 h, plafond absolu 5 M + 35 M kamas par jour de saison à chaque envoi, curseur du Classique noté ; 48 h d'observation jusqu'au 24/10 11 h UTC (`VM.OBS_FIN`).
- Défi du jour ouvert en Monocompte sans classement, vote ni partage ; import refusé dans la partie Monocompte gardée par le serveur.
- Tests : `tests/mono_separation.test.js`, `tests/bouclier_mono.test.js`, `tests/social_sql.test.js`.

## 2.1.37.3 « Monocompte étanche »
- Monocompte : les opérations du serveur Classique (vente directe, Jackpot, pluie, guildes, Ascension, Songe, Alliances, records) ne s'appliquent plus à la partie Monocompte ; les fonctions Classique sont refusées depuis le Monocompte.
- Défi du jour : en Monocompte, les règles d'équipe injouables avec un seul héros sont remplacées.
- Carnet des kamas : plus de faux « Autres ».

## 2.1.37.2 « Bouclier de l'Eniripsa »
- Bug signalé par Jérémygnon : le passif de l'Eniripsa (soin en trop → bouclier, 40 % du surplus, plafond 25 % des PV) marchait sur les sorts de soin mais sans aucun affichage, et le vol de vie (`drain`, `leech`) ne comptait pas, donc la voie Eau n'en profitait jamais.
- `js/engine.js` : `doHeal` note le surplus réel (`healOver`, après idoles, Insoignable, érosion) ; `eniSurplus(F, e, t)` (exposé `E.eniSurplus`) pose le bouclier sans jamais réduire un bouclier plus grand, pousse un effet « Bouclier +N » et ajoute « bouclier +N » au journal. Appelé après les sorts de soin, le vol de vie des sorts et le `leech`. Toujours rien au Kolizéum.
- Simulation (Eniripsa + 3 partenaires, 4 essais, bon et optimisé, voies Feu et Eau) : écarts dans le bruit (±0,2 stasis).
- Test : `tests/classes.test.js` (partie 4).

## 2.1.37.1 « Invocations remplacées »
- Capture de Mathis (22/10) : les invocations mortes restaient dans `F.ents` et s'empilaient. `makeSummon` réutilise la place d'une invocation morte du même lanceur (et la retire de la suite du tour avant de la remettre en fin d'ordre) ; limite d'invocations vivantes inchangée. Simulation osa/sadi/steam/roub, bon équipement : +0,07 / −0,05 stasis selon la graine (bruit). Test `tests/invocations.test.js`.

## 2.1.37 « Outils de récolte »
- Choix de Mathis (21/10, idée de SegFault) : apprenti 1A 2A 3A 4A, menu Récolte 1A 2A 3A 4A, outils 1A à 6A, pierres de gravure à looter, puis améliorations 1 à 4.
- Outils : `E.TOOL_MAX` 30, `E.toolPct` (+8 % par niveau jusqu'au 10, puis +3 %), `E.TOOL_TIERS` (nom et icône de vrais objets DOFUS), recettes au-delà du 10 dans `E.toolRecipe` ; métier plafonné (Monocompte hors spécialité) : niveau requis = maximum du métier, kamas × 1,5 (`E.toolCost`).
- `js/outils.js` : gravures `E.TGRAV` / `S.tgrav` (Prospecteur, Sourcier, Savant aux niveaux 5 à 30, pierres « Gravure de … » non vendables, butin `E.tgravDrop` ≈ 1 par jour de chasse, tirage hors du générateur du moteur pour les combats rejoués), Maîtrise des ressources `S.resMast` (+5/10/15 %), Potion de récolte (`E.brewPotion`, Alchimiste 40), Apprenti récolteur `S.mono.app` (`E.appHire`, `E.appTick`, 50 %, 24 h, 3 jours au plus, rappel et pastille). Simulations dans le dossier du projet `monocompte/recolte-combat/`.
- Interface : bandeau « Améliorer ma récolte » (`recBand`), jauge et fenêtre d'outil (`toolGauge`, `toolSheet`), apprenti (`appBlock`, `appSheet`), panneau de test. Test `tests/outils.test.js`.

## 2.1.36 « Recycleur et Gravure »
- Recycleur (choix de Mathis 1C 2A 3A) : `E.ITEM_CAP` 3 000 → 4 000 ; `E.recyCfg` (`S.settings.recy`), `E.recyList`, `E.recycle` (brisage, même coefficient), `E.recyEstimate` (aperçu sans hasard) ; recyclage automatique dans `E.bagFlush` ; « Recycler aussitôt » (`E.recyKeepBest`) dans `E.craftItem`, trop-plein compris. Onglet Inventaire › ♻ Recycleur (`recyHtml`). Test `tests/recycleur.test.js`.
- Gravure runique (choix 1A 2A 3A 4C + Auto) : `c.grav` = rang par emplacement, `E.GRAV` (rang 10, ×2, 50 000 de poids et 2 M de kamas au rang 1), bonus dans `E.charStats` (`E.gravStats`, +1 % par rang, sans PA/PM/Po/Invo), paiement `E.gravUp` / `E.gravPlan` / `E.gravAuto`. Page `js/gravure.js` (Héros › Gravure runique). Bouclier : rang 0 à 10 sur un emplacement connu. Simulation `tools/simulate.js --gravure N` : tout au rang 10 ≈ +0,45 stasis. Test `tests/gravure.test.js`.

## 2.1.35.9 « Combats de groupe animés »
- Bureau des Aventuriers (Monocompte) : `js/bureau_direct.js` rejoue le combat de groupe sur l'écran de combat (`extWatchStart`), une seconde de combat par pas, avec les photos, la graine et l'heure de lancement du serveur (mêmes conditions que `E.monoGroupRun` / `BC.run`, hasard du joueur mis de côté à chaque pas). En direct, la lecture suit l'heure du serveur ; « Revoir » à ×1 ×2 ×4 ; dans une série (×N), l'écran suit le combat suivant.
- Réponses de Mathis à la maquette du 21/10 : 1A (vrai écran de combat), 2A (Tableau du groupe, `E.fightStats` cumulé par salle), 3A (ouverture toute seule sur la page du Bureau, bandeau `#bxdBan` ailleurs) + améliorations 1 à 5 (discussion du salon, héros encadré, progression du donjon, fin avec `Bureau.gain`, onglet qui clignote). Idée de Bsasuk.
- `js/bureau.js` : boutons « Regarder / Revoir le combat » dans `#bxView`, `Bureau.heure()` et `Bureau.gain(id)`. Serveur inchangé. Test : `tests/bureau_direct.test.js`.

## 2.1.35.8 « Un panel par serveur »
- Panel Xener séparé entre Classique et Monocompte (`PANEL.register({ srv: "m" })`), épinglé et annonces du salon Monocompte à part (`adm_pin_mono`, `adm_announce_mono`, `announces.srv`), `mono_adm_vue` et `mono_adm_copies` dans `supabase/monocompte.sql` (installation manuelle).
## 2.1.35.7 « Récolte aux récolteurs »
- `js/data.js` : les ressources de `GATHER_JOBS` sont retirées des butins de monstres au chargement (17 lignes : Blé, Ortie, Goujon, Bois de Frêne, Fer sur 15 monstres d'Incarnam, Menthe Sauvage sur la Gelée Menthe et le Geloliaine). Test dans `tests/recolte.test.js`.

## 2.1.35.6 « Vérification plus juste »
- Bouclier (`js/verify.js`, `V.impossible`) : le plafond de Maîtrise par héros compte 2,25 h de jeu par heure réelle depuis la sortie du Sablier pour les parties au niveau 15+ de la Maîtrise du temps (×2 illimité), et `V.MT_XP_H` passe de 225 à 600 (2 fois lucy8, 21/10). Le Monocompte garde 225 (`V.MT_XP_H_MONO`).

## 2.1.35.5 « Points de Maîtrise signalés »
- Pastille violette ✦ = points de Maîtrise à placer : sur la ligne du héros (page Équipe, `.tr-m`) et sur les boutons des héros de l'arbre (`.mt-left`, `MAITUI.left` dans `js/maitrise.js`). Le compteur du menu Maîtrise utilise le même calcul.

## 2.1.35.4 « Profils séparés »
- Chat Monocompte : héros et titre Monocompte à la place du profil Classique (`chat_mono_hero`, `chat_mono_profil` dans `supabase/chat.sql`) ; clic sur un pseudo = carte Monocompte.

## 2.1.35.3 « Panoplies à découvrir »
- Encyclopédie › Panoplies : filtre « Non commencées » (aucune pièce obtenue), à côté de « Commencées » (`js/collui.js`). Idée de SegFault.

## 2.1.35.2 « Remise à zéro de la bêta »
- Bêta Monocompte : remise à zéro des parties après le bug des codes cadeaux (`tools/serveur/mono_remise_zero.sql`, étape `monocompte-remise-zero` du workflow « Serveur OVH »). Le serveur numérote les générations de parties (`mono.saisons.gen`, lu par `mono_acces`) ; la partie Monocompte d'avant la remise est mise de côté sur l'appareil (`dofousxen-save-mono-remise-1`) et `mono.push` la refuse.
- Clés bêta : plus de limite d'essais ratés (le journal `mono.cles_essais` reste).

## 2.1.35.1 « C'est une bêta »
- Écran des parties : la carte Monocompte dit clairement qu'il s'agit de la bêta fermée (saison de test, bugs possibles, remise à zéro avant la Saison 1).
- Monocompte : les codes cadeaux du compte ne sont plus redonnés à la partie Monocompte.

## 2.1.35 « Bêta fermée du Monocompte »

- Monocompte (js/mono.js, monopass, monodofus) et Saison 1 « Les Fragments du Temps » (js/saison1.js, js/saison1ui.js, css/saison1.css) : partie à part (`dofousxen-save-mono`).
- Monocompte en ligne actif (flag `mono: true` de js/online.js) : l'accès à la partie 4 passe par le serveur (mono_acces : testeurs et clés bêta de supabase/mono_cles.sql, champ d'Options › Compte) ; l'ancien code de l'appareil n'ouvre plus rien. Saison de test 0 en temps réel (aucune horloge accélérée), parties remises à zéro avant la Saison 1.
- Bouclier Monocompte (fonction serveur « mono », js/verify_mono.js), registre des Éclats du serveur, HdV de saison et échanges, amis (js/amis.js), classements de saison, Couronne du Temps, Serment de fer, renfort d'un ami, mutation de la semaine et bilan (js/monoplus.js, js/monoplusui.js), Bureau des Aventuriers (js/bureau.js, js/bureau_combat.js, css/bureau.css : groupes en direct joués par le serveur, défi 12).
- Base : fichiers passés À LA MAIN, dans cet ordre (aucun n'est dans la liste automatique de supabase.yml) : supabase/monocompte.sql → amis.sql → mono_social.sql → mono_bureau.sql → mono_cles.sql ; puis la fonction « mono » (supabase/functions/mono, game.js par tools/build_server.js).
- Classique inchangé (simulations identiques, sauvegarde protégée) ; fusion de 2.1.34.3 (écriture sur saves par push_save seulement).

## 2.1.34.3 « Classements justes »

- Ticket #143 (Akileuss) : 12 succès sont déclarés dans des fichiers que la fonction serveur ne charge pas (suivi.js, vie.js, ui.js, guide.js) ; VERIFY.ACH_EXTRA les compte avec leurs points dans le résumé (tests/succes_serveur.test.js garde la liste juste).
- Ticket #142 (lucy8) : E.poutchPreview copiait la partie avec le combat en cours (la Marque d'ébène y garde une entité : JSON circulaire) → copie par E.serialize ; E.dofpDeath crée dpS s'il manque (invocation portant les Dofus). Aucun changement de sauvegarde ni de SQL.

## 2.1.34.2 « Mission de donjon »

- Ticket #141 (Akileuss) : Défis › Alignement, la carte de mission n'avait « Y aller » que pour les missions de chasse (q.sub). Les missions « boss » (q.dg) ont maintenant le bouton dgopen vers la fiche du donjon, caché une fois la mission remplie. Aucun changement de sauvegarde ni de serveur.

## 2.1.34.1 « Classement des succès »

- Ticket #138 (Ley) : depuis le Bouclier (2.1.4), le résumé des classements est calculé par la fonction serveur « record », qui ne chargeait pas js/quetes.js : E.achPoints manquait, la colonne ladder.pts recevait 0 à chaque partie validée, et le nombre de succès comptait aussi les succès retirés. quetes.js est ajouté à tools/build_server.js (et aux chemins de supabase.yml) ; tests/bouclier_serveur.test.js vérifie les points. Aucun changement de sauvegarde ni de SQL ; le classement se corrige au prochain envoi de chaque partie.

## 2.1.34 « Grand écran »

- Choix 1B et 2A de la maquette PC (Mathis 21/10). Au moins 1600 px : colonne fixe #livecol (.lcol, liveColTick dans la boucle, arène via FORMUI.box) et chat ancré dessous (CHAT.dock) ; option S.settings.liveCol.
- Inventaire (au moins 1100 px avec souris) : panneau du héros (.ihp, invHeroHtml) à côté du sac, glisser-déposer vers une case ou une tête ; option S.settings.invHero. Aucun changement de sauvegarde ni de serveur.

## 2.1.33 « Interface plus pratique »

- Lot ergonomie (Mathis 21/10) : Donjons (encadré d'absence replié, S.settings.dghOpen), Équipe (Les 19 classes repliées par défaut, c19Shut !== false), Forgemagie au téléphone (métiers sur une ligne), page Combat sans combat (.cside.cidle).
- Menu : épinglés PC avec leur nom, lettre du raccourci au survol (navHotkey), menu du téléphone par famille (nsOpen, ui.nsFams).
- Téléphone : bulle du chat cachée au défilement (body.scrolldn), « Mieux pour… » dans #lootdock au-dessus de la barre du bas, flèche .tr-mv décalée.
- Inventaire PC : double-clic (détecté à la main, le premier clic redessine) et menu du clic droit (#ctxmenu, Briser en deux temps). Aucun changement de sauvegarde ni de serveur.

## 2.1.32.2 « Ocre terminé »

- Corrige le statut de la quête Ocre après les six paliers, y compris les anciennes parties, sans redonner de récompense (ticket #129, Akileuss). Tests moteur et interface PC/mobile.

## 2.1.32 « Ma rotation »

- Sorts : mode « Ma rotation » (c.atkMode = "rot", c.rot = [{ id, cond? }], 16 cases, "arme" = coup d'arme). charTurn lance la liste dans l'ordre et passe les sorts impossibles (recharge, PA, lancers max, condition, entrave) ; au bout de la liste le tour s'arrête. Rotation vide = Auto.
- « Mon ordre » (2.1.21) converti à la lecture de la sauvegarde (E.rotConvert : soutiens puis attaques en boucle jusqu'aux PA), stratégies et anciennes équipes du Kolizéum (am 1) comprises. koliSnap envoie am 2 + rot.
- Auto (planTurn) : bonus de Puissance/élément/Dommages cumulables comptés à chaque lancer et lancés en premier, Dommages des buffs dans l'estimation, coût d'ivresse du Pandawa. NO_CUMUL=1 pour comparer.
- Aperçu : sorts passés (fx « rskip ») barrés avec la raison ; « Tour 1 » ne contient plus le premier tour du round 2. Tests : tests/ordre.test.js.

## 2.1.31.5 « Quitter sans ouvrir le combat »

- Menu de gauche (PC, normal et réduit) : bouton à côté de « Combat en cours » pour rentrer de la chasse (E.stopHunt) ou quitter le donjon (E.leaveDungeon, deux clics en 5 s car la clé est perdue). Absent pendant le Songe infini.
- Aucun changement de sauvegarde ni de serveur.

## 2.1.31.4 « Succès de panoplies »

- Corrige les six succès de panoplies : pièces lues via E.setPieces, comme le carnet (signalement de SegFault). Possession actuelle conservée ; cache de cinq secondes inchangé.
- Tests : pièce manquante, doublons, équipement, six seuils, récompenses uniques, titre et compteur des objets différents. Aucun changement de sauvegarde ni de serveur.

## 2.1.31.3 « La tournée des temples »

- Quêtes › Temples : enchaînement des Dopeuls possédés et encore disponibles, progression i/N et arrêt après le combat courant. Les 19 classes restent accessibles selon les règles existantes.
- Arrêt sur défaite, erreur, interruption, changement de jour ou de contexte, et absence. Série conservée uniquement en mémoire ; aucun changement de format de sauvegarde, de récompenses, de serveur ou de base.
- Tests moteur et interface dédiés : parité avec les défis individuels, disponibilité, arrêts, erreurs, chargement, absence et affichage PC/mobile.

## 2.1.31.2 « Véloce fusionné à 70 % »

- Sceaux de champion (js/champions.js, sealDmg) : le bonus d'Éveil de Véloce est multiplié par E.SEAL_FUSE_PCT dans un Sceau fusionné (5★ : +14 % au premier tour au lieu de +20 %). Test dans tests/champions.test.js. Le serveur rejoue les combats avec champions.js : « Serveur en ligne » se relance.

## 2.1.31.1 « L'Alignement dans le menu »

- Menu : page « align » dans la famille Défis (NAV, NAV_DESC, étiquette « nouveau » jusqu'au 22/10) ; navGo l'ouvre sur Quêtes › Alignement et navKey la surligne. Aucun changement serveur.

## 2.1.31 « La refonte des alignements »

- Honneur et 20 rangs à la place du niveau d'alignement (`js/honneur.js`, migration `E.VERSION` 14 : niveau 100 = rang 10, bourse à 0), talents d'ordre, Arsenal (5 pièces de grade, rangs 6 à 10), guerre des régions, agressions, page dans `js/alignui.js`. Classement des camps par rang (vue `lb_hon`), ailes dans le chat.
- Serveur : `honneur.js` dans le Bouclier (`tools/build_server.js`). Base : `supabase/alignement2.sql` (honneur plafonné, +100 au plus après un changement de camp, envois sans honneur ignorés, état des régions en cache 3 minutes). Ordre de déploiement : fonction `record`, puis `alignement2.sql`, puis le jeu.
- Un vieil onglet resté en cache qui supprime une pièce de grade : elle est rendue au chargement suivant.

## 2.1.30.11 « Couture fine partout »

- La Couture fine est aussi affichée dans le choix d'un objet (étiquette de panoplie bleue) et dans le détail des bonus de l'Encyclopédie (`js/ui.js`, `js/collui.js`). Aucun changement de calcul.

## 2.1.30.10 « Couture fine plus claire »

- Description de la Couture fine réécrite (`js/collections.js`) ; palier débloqué par la Couture fine affiché en bleu dans Héros › Équipement, l'infobulle des objets et le détail d'une panoplie (`setBlock` dans `js/ui.js`). Une panoplie active seulement grâce à la Couture fine apparaît dans « Panoplies actives ». Aucun changement de calcul.

## 2.1.30.9 « Infobulle de Maîtrise »

- Corrige l’infobulle persistante à la souris dans `js/maitrise.js` (issue #132, PR #137). La sélection de l’étoile et l’aperçu tactile sur téléphone sont conservés. Correctif relu par Claude.

## 2.1.30.8 « Hauts faits sans doublons »

- Records de donjon (js/ui.js, recQueue/recSubmit) : les envois déjà faits sont gardés dans la partie (`S.recSent`, synchronisée) en plus du lien de l'appareil (`rec2`), fusionnés par recSent() (stasis la plus haute, puis meilleur temps). Avant, un autre appareil, au rec2 vide ou ancien, renvoyait toutes les stasis déjà classées ; chaque temps rejoué un peu meilleur ressortait en annonce dans les Hauts faits (bug n°27, Gagou). Aucun changement serveur.

## 2.1.30.7 « Coffres de l'Ascension »

- Coffres du mois visibles (signalé par Akileuss) : shopHtml (js/ascensionui.js) liste `Q.chest` par mode avec ✓ ; `E.ascChest` (js/ascension.js) compare la réserve avant et après `E.sabGift` et écrit les heures vraiment reçues (« réserve pleine »). Règle inchangée : un coffre par étage, par mode et par mois.

## 2.1.30.6 « Fenêtres qui restent en place »

- openSheet (js/ui.js) : quand la fenêtre redessinée est la même (même titre h2, sinon même premier bloc), la position de défilement de .sheet et de ses listes internes est remise après le rendu. Options : changer d'onglet repart du haut.

## 2.1.30.5 « Malus de panoplie »

- DofusDB écrit certains malus de panoplie en négatif sur un effet déjà négatif (171 « -% Critique » à -40) : build_data.py et build_caracs.js prenaient « signe × valeur » et en faisaient un bonus. Ils prennent maintenant « signe × |valeur| ». js/gamedata.js corrigé sur ces seules lignes (35 lignes, 14 panoplies : Aurore Pourpre, Krobes, Glourséleste, Ilyzaelle, Musha, Abraknyde, Blop ×4, Infernale, Fluviale, Contrebandière, Meurtrière) ; les objets n'étaient pas touchés (vérifié sur les 2 595 objets). Chances de critique bornées à 0 % (estimation de sorts, fiche du héros). Test dans tests/pieces.test.js. Le serveur (Bouclier) relit gamedata.js.

## 2.1.30.4 « Potentiel affiché »

- Potentiel des Dofus affiché (signalé par Ley) : `dofpRank`/`dofpPotTag` dans js/ui.js ; dofpBlock, dofpHeroPanel et dofpPickHtml passent le rang à `E.dofpTxt`, itemStatsHtml ajoute `E.dpotStatsOf` (seulement pour un objet du sac du joueur) ; les builds partagés gardent le rang 0. Le moteur (E.charStats, E.dofpVal en combat) comptait déjà le Potentiel.

## 2.1.30.3 « Retour sans attente »

- Audit technique (avec ChatGPT) : E.catchUp devient le générateur E.catchUpGen (les modules l'enveloppent avec yield*), E.catchUpAsync le déroule par tranches (fenêtre #offc avec barre, jeu en pause, rien sauvegardé avant la fin) ; mêmes tirages et mêmes gains (tests/absence.test.js). Collection de panoplies recalculée seulement quand l'Encyclopédie grandit (E.dexVer). sw.js : précache en cache: "reload", recherche hors ligne dans le cache de la version. online.js : envoi demandé pendant un autre relancé une fois (SYNC-04), partie fixée pendant l'envoi (SYNC-06). CI : test:online. Aucun changement SQL.

## 2.1.30.2 « Ailes dans le chat »

- Chat : ALIGNUI.wings entoure le portrait (cmed) des ailes du camp (wingSVG de ui.js, exporté dans DX.social ; aile droite retournée dans le SVG), taille par rang 1 à 5 (CAMP.r lu dans lb_align, son propre rang depuis la partie), rien au rang 0 ni sans camp. Battement en CSS (classe .fly seulement avec les animations complètes, coupé par prefers-reduced-motion). Aucun changement serveur.

## 2.1.30.1 « Carnet des kamas »

- Bilan des kamas du carnet (js/suivi.js) : combats du Songe marqués `x: 1` dans S.history (js/engine.js) et rangés dans « Songe infini », comme le reste du tic pendant un songe (validation). `E.carnetGain(S, k, cat)` range un gain là où il naît (marchand de secours, Kolizéum, coffres, Ascension, missions) sans double compte ; `E.carnetOp` classe les opérations du serveur (js/market.js) : vente directe, guilde, Foire, pluie, Ascension, sinon Hôtel de vente. Nouvelles cases du bilan, actions de l'Ascension enveloppées. Test tests/carnet.test.js. Pas de valeur inventée pour le passé.

## 2.1.30 « Marché des bêtes »

- Montures et familiers à l'hôtel de vente et en échange direct (choix de Mathis 1A 2A 3A 4A 5B 6A) : catégories `mt` (clé « espèce:couleur ») et `pet` dans supabase/hdv.sql, contrôle de la bête dans la partie validée (hdv_beast : ni montée, ni à l'enclos, ni en balade, ni portée, ni Chacha Doré ; une bête sortie par `rmM`/`rmP` ne revient jamais), livraison `addM`/`addP` marquée `b:1` (achetée : hors carnet, classement d'élevage et album), offres d'échange dédoublonnées (hdv_uniq). Client : js/market.js, E.mountIn/mountGone (js/elevage.js), E.petIn/petGone/petMine (js/pets.js). Bouclier : bilan mn/ms/pn et bornes V.BEAST_* (js/verify.js), dons gift.mt/ms/pt dans la fonction record. Tests : tests/betes.test.js, tests/online.test.js.

## 2.1.29.5 « Vendre plusieurs ressources »

- Inventaire › Ressources › « Vendre plusieurs » (js/venteui.js, VENTEUI.pickHtml) : sélection de ressources dans la grille ou la liste, quantité par ressource, total estimé, « Vendre la sélection » par la vente directe existante (vente_sell, lots de 40 ressources au plus par appel, aucune modification du serveur), résultat par ressource. Demandé par Mathis. Test : tests/online.test.js.

## 2.1.29.4 « Infobulle des runes »

- Établi de forgemagie : l'infobulle d'une rune s'affiche sous la rune (data-tippos="below" dans showTip, js/ui.js) et ne cache plus le jet actuel de la caractéristique. Demandé par Mathis.

## 2.1.29.3 « Recherche d'objet »

- Choix d'un objet (Équipe et héros › clic sur un emplacement) : champ de recherche (nom, panoplie sans le mot « Panoplie », caractéristique via statOfQ) ; seule la liste #eqPick se redessine pendant la frappe (morphTo, le champ garde le focus). Idée de SegFault, précisée par Mathis.
- Étiquette « Pano. … » cliquable (ui.psetOpen) : setDetailHtml (pièces portées / dans le sac / pas encore obtenues + setBlock) ; même détail dans la fiche d'un objet de l'inventaire.

## 2.1.29.2 « Brisage auto plus précis »

- Règles automatiques du sac (E.applyAuto, js/engine.js) : « jet < X % », « Bas niveau » et « Sous le niveau » se combinent en ET par défaut (signalé par Akileuss : jet < 80 % + sous le niveau 190 brisait des objets 200). Nouveau réglage S.settings.auto.mode (« et » par défaut, « ou » = chaque condition brise seule). Les réglages déjà enregistrés restent valides (sans mode = « et »). Tests : tests/sac.test.js.

## 2.1.29.1 « Envois plus rapides »

- Délai entre deux envois réduit : « Signaler un bug » 2 min → 30 s (supabase/bugs.sql, bug_send), « Proposer une idée » 10 min → 1 min (supabase/idees.sql, idea_send, et WAIT dans js/idees.js). Limites par jour inchangées (15 bugs, 10 idées ; 40 bugs/h et 30 idées/h pour l'ensemble des joueurs sans compte). Demandé par Mathis.

## 2.1.29 « Classes et donjons 200 »

- Retouches des classes faibles sans bonus en pourcentage (demande de Mathis) : E.PSV dans js/engine.js (sève du Sadida, butin de guerre de l'Enutrof, Transposition et Souffrance du Sacrieur, soin en trop de l'Eniripsa, glyphes du Féca, Hystérique du Zobal), anciennes valeurs E.PSV0 au Kolizéum ; clé de voûte Enutrof « Pelle Fantomatique » (js/maitrise_moteur.js). Les 34 donjons de niveau 200 ont une difficulté propre (E.DG_DIFF). Réglé par simulation (équipes de 8, cibles 0-1 / 5-7 / 8-10). Tests : tests/classes.test.js.

## 2.1.28.1 « Remise imposée »

- Quand Mathis remet la partie d'un joueur à une copie (panel, adm_save_restore), la partie en ligne porte la marque meta.remise : le jeu la reprend sans poser la question des deux versions (slotPlan → « take », onConflictLive → takeRemote) et push_save refuse l'envoi forcé tant que la marque est là ; l'envoi normal suivant l'efface. Test dans tests/online.test.js.

## 2.1.28 « Argenté et donjons »

- Lueur d'Ilyzaelle (Dofus Argenté Scintillant) une fois par équipe et par combat (js/dofusp.js, F.dpArg). Difficulté propre à 8 donjons (E.DG_DIFF dans js/engine.js, vie et dégâts des monstres), réglée par simulation (équipe de 8, bon équipement, stasis 7 visée). Choix 3 et 4A de Mathis ; les classes viendront par des retouches de sorts.

## 2.1.27.1 « Guide à jour »

- Guide (js/guide.js) relu chapitre par chapitre contre la 2.1.27 : ajout de la vérification des parties et des suspensions (Classements + FAQ), du vote du Grand défi, de la fiche du Sablier et du « ∞ », du retour aux Dofus, de la Maîtrise au classement par classe, des partitions et des codes à nombre limité. Demandé par Mathis.

## 2.1.27 « Maîtrise du temps »

- Refonte du Sablier (choix de Mathis 1A 2C 3A 4A 5A, puis Grain aux niveaux impairs, ×2 illimité au 15, ∞ et profil public) : 1 XP par minute de réserve utilisée, 50 niveaux (30 × n minutes du niveau n au suivant, environ 612 h), paliers (+1 h de réserve tous les 2 niveaux, malus de butin réduit aux niveaux 10/20/30/40, +30 min de recharge aux 15 et 35, Fioles de temps offertes chaque semaine dès le 25 et le 45, Grain de Xélor à chaque niveau impair, ×2 illimité dès le 15 sans XP), vitesse ×4 et titre « Maître du temps » au 50. Tout le monde commence au niveau 1.
- Bouclier : rythme de 2,25 h par heure réelle pour les comptes au niveau 15 (×2 illimité), réserve de 72 h (48 h avant) pour le ×4 et la réserve plus grande ; XP de Maîtrise du temps plafonnée depuis sa sortie (73 h + 30 h par jour).

## 2.1.26.4 « Exos et objets parfaits »

- Fiche du héros, équipement porté : pastille de l'exo (icône de la caractéristique, coin bas gauche, comme DofusBook) et, pour un objet Parfait (`E.isPerfect` : toutes les lignes au jet maximum), contour doré, reflet animé et étoile (coin bas droit, sauf sur un Dofus qui a déjà sa pastille de Potentiel). Demande de Mathis.

## 2.1.26.3 « Le bon dimanche »

- Grand défi du dimanche : le jeu lit la règle votée (defi_vote_count) avant de jouer ou de regarder le défi, aussi depuis l'Accueil. Sans elle, il jouait la 1re règle proposée alors que la fonction serveur « record » rejoue avec la règle votée : le score validé au classement différait du score affiché.

## 2.1.26.2 « La partition du Phénix »

- Partitions : l'air « Renaissance du Phénix » se trouve sur la page Maîtrise ; il était introuvable depuis la 2.0 (la page Renaissance n'existe plus), le succès Mélomane bloquait à 49/50.

## 2.1.26.1 « Crâ ajusté »

- Crâ −5 % de dégâts à partir du niveau 88 (E.CLASS_POW), demandé par Mathis ; Kolizéum inchangé.

## 2.1.26 « Le nouveau Sram »

- Sram refait (choix de Mathis) : pièges posés qui explosent au tour ennemi (3 au plus, ×2,6, réaction en chaîne), Invisibilité/Brume à −50 % de dégâts reçus et +40 % au premier coup, passif Assassin (+25 % sous 30 % de PV, +2 PA en achevant). Pastille des pièges en combat, pièges au Kolizéum, coefficient du Sram au Kolizéum réglé par simulation (js/sram.js).
- La classe à l'honneur : chaque semaine, une classe peu jouée gagne +10 % d'XP (Maîtrise comprise) et de butin (Sram d'abord).

## 2.1.25 « Bouclier sans faille »

- Vérification des parties : un compte vérifié garde une marge plus large sur les kamas, ressources et Dofus, mais la Maîtrise, les niveaux et le temps de jeu restent contrôlés ; le « C'est bon » de Mathis n'accepte plus une partie impossible ; plafond de Maîtrise par héros tiré du vrai coût des points.

## 2.1.24 « Carte zoomable »

- Carte du monde : zoom (molette, deux doigts, + / −), déplacement, étiquettes réduites au nom et qui ne se recouvrent plus, prismes et Percepteurs en repères sur les points.

## 2.1.23 « La carte du monde »

- Carte du Monde des Douze cliquable (DofusDB), Éveil des Sceaux et Comptoir des Éclats, une écurie par espèce de monture (60 places chacune).

## 2.1.22 « Le Sablier »

- Sablier de Xélor : butin −10 % en ×2 et −20 % en ×3 (ressources, équipements, clés, kamas ; ni l'XP ni les Dofus). Réserve 36 h, 48 h avec les heures gagnées.
- Plus d'heures : Horloge de Xélor (Havre-Sac), Défi du jour, Almanax, boss des mondes et de guilde, Horloger de Xélor (Fioles de temps vendables), Grain de Xélor très rare en donjon.

## 2.1.21 « Mon ordre »

- Sorts & stratégies : interrupteur Auto / « Mon ordre » (attaques une fois chacune dans l'ordre de la barre), comparaison avec l'Auto dans l'aperçu, Auto qui connaît le passif de l'Huppermage, les mécaniques des sorts et les bonus d'attaque.

## 2.1.20 « Idées des joueurs »

- Artisanat : la fiche d'une recette dit combien on possède déjà de l'objet fabriqué (ticket #124, Akileuss).
- Récolte : plusieurs héros d'un coup sur la même ressource (« Les N libres », ou choix des héros dans « Envoyer récolter ») (Opla).
- Donjons : les zones où tombe la clé sont des boutons sous sa recette (Hayabusa).
- Règles automatiques : « Sous le niveau N » brise les objets lâchés sous un niveau choisi (Hayabusa).
- Pastille « ← Retour aux Dofus » / « ← Retour aux quêtes » après un « Y aller » (Hayabusa).
- Champions : appel automatique du légendaire dès 3 pistes, pause de 30 min après une défaite (Sky).

## 2.1.19 « Suspensions temporaires »

- Panel Xener › Joueurs : suspension de 1, 3, 7 ou 30 jours (ou définitive), levée toute seule à la fin.

## 2.1.18 « Bouclier plus juste »

- Vérification des parties : gains de kamas, ressources et Dofus permis revus à la hausse (relevés des meilleurs joueurs), et un compte vérifié par Mathis ne repasse plus que le contrôle de l'impossible.

## 2.1.17.1 « Étoiles de monture »

- Montures : l'info « une étoile de plus possible » des chromatiques dit maintenant comment la monter (bouton « +1 étoile » de la fiche, Héros › Élevage › Écurie › Fiche, 2 000 Essence, une fois par jour). Le guide Élevage l'explique aussi. Les étoiles des montures se voient aussi quand on les croise (choix des deux montures), dans la Collection et sur l'emplacement Monture du héros (signalement de Hayabusa).

## 2.1.17 « Bouclier des étoiles »

- Le serveur vérifie aussi les points de Maîtrise des parties envoyées (plafond selon le temps écoulé depuis la Maîtrise lente).

## 2.1.16 « Tous les joyaux »

- Sertissage : toutes les sortes de joyaux possédées sont proposées (un bouton par sorte, ×N), au lieu des 6 premiers du sac.

## 2.1.15 « La Maîtrise lente »

Maîtrise lente : chaque point coûte plus que le précédent, et reset des Maîtrises pour tout le monde (joyaux rendus, titre « Pionnier des étoiles »).

## 2.1.14 « Bouclier du serveur »

Le serveur calcule lui-même le résumé des classements à partir de la partie (`VERIFY.fullSummary`) et la vérifie avant de la garder comme dernière partie validée (`saves_ok`), dont partent les classements, l'hôtel de vente et les combats rejoués. Panel Xener › En vérification › Détails. Codes à nombre limité réservés aux comptes. Tests : `tests/bouclier.test.js`, `tests/bouclier_serveur.test.js`.

## 2.1.13 « Challenges au choix »

Avec « Respecter les challenges », un bouton choisit les challenges suivis par l'IA. Les héros lâchent les challenges quand le combat tourne mal (Élitiste et Ordonné sous 80 % des PV de l'équipe, les autres sous 50 %, tous dès qu'un héros tombe), sauf dans le Défi du jour. Simulateur : `node tools/chal_sim.js`.

## 2.1.12 « La Maîtrise au classement »

Classement des niveaux : chaque point de Maîtrise compte un niveau, au total de l'équipe comme au classement par classe.

## 2.1.11 « Économie de batterie »

Options › Affichage : case « Économie de batterie » qui coupe animations, fond animé, effets de combat et chiffres de dégâts qui volent (environ 5 fois moins de travail pour l'appareil en combat, mesuré PC et téléphone).

## 2.1.10 « Où trouver l'offrande »

Almanax : « Où la trouver » sous l'offrande montre qui lâche la ressource (zone, chance) et « Y aller » lance la chasse.

## 2.1.9 « Équipement verrouillé »

Un emplacement d'équipement se verrouille (cadenas) : « Équiper au mieux » et « Tout équiper au mieux » n'y touchent plus.

## 2.1.8 « Copier le setup »

Fiche du héros › ⋯ Plus › « Copier le setup », puis « Coller » sur un autre héros : caractéristiques, sorts et stratégies, Maîtrise (même classe) et équipement pris dans le sac, jamais dupliqué.

## 2.1.7 « Raccourcis de l'Ascension »

L'Ascension sur PC : 1 à 9 lancent les sorts et prennent les choix des paliers, Entrée ou Espace finit le tour ou lance l'étage, Échap passe, ← → changent de cible.

## 2.1.6 « Tous les points d'un coup »

Maîtrise : un bouton place tous les points libres sur les meilleurs bonus, sans prendre de clé de voûte.

## 2.1.5 « Donjons finis masqués »

Donjons : filtre « Masquer stasis 15 » qui cache les donjons déjà finis en stasis 15 (choix gardé, nombre masqué indiqué).

## 2.1.4 « L'album épinglé »

L'Album des archimonstres s'épingle dans le menu, et l'album comme la fiche d'un monstre se mettent à jour tout seuls après chaque combat.

## 2.1.3 « Tout ouvrir »

Coffres : « Tout ouvrir » les ouvre tous d'un coup (un seul écran de butin), et le mode Auto ouvre chaque coffre gagné tout seul.

## 2.1.2 « L'arbre fluide »

L'arbre de Maîtrise ne rame plus : un seul dessin par image, ciel gardé en image pendant le survol, déplacement allégé.

## 2.1.1 « L'arbre qui aide »

Brouillon et placement automatique, objectif épinglé, recherche qui guide, image de l'arbre, arbres des meilleurs joueurs, branches complètes (aura et titre), joyaux dans les branches, récolte de l'Artisan relevée, son des étoiles, récap en phrases.

## 2.1 « Branches lointaines »

10 branches lointaines dans chaque ciel de Maîtrise, ouvertes par 5 Portes des étoiles (Kabahal, Roi Imagami, L'Éternel Conflit, Belladone, Déchireuse) ; soins de Maîtrise appliqués aussi aux boucliers ; arbre plus lisible.

## 2.0.10 « Derniers bugs de la Maîtrise »

Anciennes défenses du Kolizéum sans les Éveils ; arbre de Maîtrise sans observateur en double et relu après un changement de partie ; pas de Premier de donjon pour un compte en vérification.

## 2.0.9 « Clés de voûte reliées »

Maîtrise : dans les 19 ciels, les 3 clés de voûte de chaque domaine sont reliées par le dernier cercle (129 étoiles de passage ajoutées, les étoiles déjà prises ne changent pas).

## 2.0.8 « Maîtrise plafonnée »

Arbre de Maîtrise : en combat, un héros ne profite jamais de plus d'étoiles que de points de Maîtrise (E.mtClean). Rien ne change pour un arbre construit dans le jeu. Étape « wb-retrait » du workflow Serveur OVH prête pour retirer les essais du bug du Dom de Pin (choix 3B, avec la phrase de Mathis).

## 2.0.7 « Notables uniques »

Maîtrise : les 126 notables de chaque ciel ont leur propre nom et bonus (nouveaux : dégâts critiques, premier tour, sous la moitié des PV, bouclier de départ). Rendre des étoiles est gratuit jusqu'au 22/10 à 23 h. La fiche du héros montre sa Maîtrise et ses bonus.

## 2.0.6 « Boss des mondes réparé »

Boss des mondes et boss de guilde : le Dom de Pin et le Lance-Éclair de Menalt (coups en % des PV de la cible) comptent sur les PV normaux du boss et plus sur ses PV ×1 000 (un essai pouvait faire 10 millions de PV).

## 2.0.5 « Étoiles au bon endroit »

Arbre de Maîtrise : la souris vise la bonne étoile avec le zoom de l'interface, zones de clic plus grandes, un petit glissement n'annule plus le clic.

## 2.0.4 « Étoiles rendues »

Rendre des étoiles de l'arbre de Maîtrise coûte pareil partout (une étoile, un autre arbre enregistré, un code, Tout rendre) : gratuit jusqu'à 50 points placés, puis 20 000 kamas par point rendu. Titre souvenir de la Renaissance aussi pour les comptes dont le héros rené a été congédié. Classement de niveau sans les anciennes vies.

## 2.0.3 « Chasse aux bugs de la Maîtrise »

L'XP en trop au passage du niveau 200 va dans la Maîtrise ; codes d'arbre et sauvegardes abîmées vérifiés (étoiles reliées, Nébuleuse à 1 000 points) ; un joyau pour un seul héros ; « Tout rendre » confirmé et non annulable gratuitement ; titres du Bestiaire déjà mérités ; classement de la Maîtrise robuste ; compteurs de succès et textes du Guide sans la Renaissance.

## 2.0.2 « Chemins du ciel »

Maîtrise : le ciel de chaque classe est redessiné (mêmes étoiles et mêmes liens) pour que les chemins suivent les liens visibles, sans branches qui se croisent ni cercles qui se chevauchent.

## 2.0.1 « Étoiles expliquées »

Maîtrise : l'effet de chaque étoile et le gain du chemin s'affichent sur l'arbre (survol sur PC, premier toucher sur téléphone ; second toucher pour prendre).

## 2.0 « La Maîtrise »

Après le niveau 200, l'expérience remplit la Maîtrise : un point par niveau à placer dans la Constellation, un arbre de talents par classe (six domaines, étoiles clés, Nébuleuse cachée à 1 000 points). Maîtrise du Bestiaire (20 paliers par famille), joyaux de Maîtrise sur les boss de stasis 10+, classement de la Maîtrise, part d'expérience de la monture au choix (0 à 50 %). La Renaissance disparaît : 2 % de l'expérience des vies passées devient de la Maîtrise, 2 points par Éveil et par sort appris, titre « Le Phénix renaît de ses cendres ». Nouveau départ des classements de donjons (« Premiers », titre « Pionnier des boss »). Semaine de la Maîtrise : XP et butin x2 jusqu'au 22 octobre 23 h.

## 1.2.10.5 « Compteurs en direct »

Le nombre de monstres tués (fiche de zone, Encyclopédie) se met à jour pendant les combats, sans changer d'onglet.

## 1.2.10.4 « Placement en un clic »

Mathis (15/10/2026) : « comment on déplace un perso « arrière » devant ? » puis « c'est le plus ergonomique ? » → choix A. `rowBtn(c, cls)` (js/ui.js) : flèche `.tr-mv` à côté de chaque héros de l'équipe dans la liste (enveloppe `.trw`, visible au survol, toujours sur écran tactile) et bouton « Passer devant / derrière » sur la fiche, via `E.setRow`. `placementHtml` ne garde que la case « Placement automatique » (le cadre à boutons en double est retiré, `#placement` reste la cible de « Ouvrir le placement »). Chapitre Équipe du guide mis à jour.

## 1.2.10.3 « Idole Djim revue »

Mathis (15/10/2026, choix « Changer l'effet ») : l'idole Djim donnait un Champion à chaque combat, et chacun faisait monter les Sceaux. Le Champion de Djim porte `idolChamp` (js/engine.js) ; `E.champKill` (js/champions.js) l'ignore : ni Sceau, ni trophée de zone, ni piste. Difficulté et butin doublé gardés. Rien de retiré aux joueurs.

## 1.2.10.2 « Rayonnants sans PA en plus »

Le bonus d'un objet Rayonnant ne donne plus de PA, de Portée ni d'Invocation en plus (un objet à 1 PA restait arrondi à 2 PA). Les Rayonnants déjà obtenus reviennent à leur PA, Portée et Invocation normaux, le reste du bonus est gardé.

## 1.2.10.1 « Le chat entre de bonnes mains »

Modération du chat pour le compte admin Xener : supprimer un message, sanctions depuis le pseudo (muet 10 min à 7 jours, bannir), effacer les messages publics d'un joueur, vider un salon, fermer le chat (supabase/chat.sql : adm_msg_del, adm_msg_purge, adm_chat_clear, adm_chat_close ; suppression en direct par le temps réel DELETE).

## 1.2.10 « Le Poutch »

Mathis (15/10/2026) : « le simuler vs un poutch qui a 100k hp, qu'il ait le temps de dérouler toute la séquence, pour valider ce qu'on a mis comme instruction » ; « uniquement un poutch comme dans dofus » ; choix 1A (8 tours) 2A et B (seul ou avec l'équipe). `E.poutchPreview` (js/engine.js) remplace `E.spellPreview` : copie de la partie, un seul monstre devenu Poutch (100 000 PV, ne frappe pas, sans résistances), PV des héros remis au maximum à chaque pas, 8 tours, aléatoire fixe restauré ensuite. `spPreviewHtml` (js/ui.js) : boutons Seul / Avec l'équipe, sorts avec dégâts et mécaniques, PA par tour, lancers sur 8 tours ; « Ranger au mieux » note les ordres sur le Poutch. Mesure qui a motivé le changement (19 classes, niveaux 60/120/200, 2 052 combats) : un vrai combat dure ≈ 6,3 tours, 40 % des dégâts tombaient après le tour 3.

## 1.2.9.4 « Poisons des monstres »

Choix de Mathis 1A 2A 3B après la relecture de la 1.2.8. `monsterTurn` (js/engine.js) appelle `E.midHit` aussi pour les sorts de poison (valeur d'un tick), les mécaniques des sorts « dot » et les uniques du Minotot et du Kabahal marchent. `minionKey` (js/identboss.js) : un boss invoque les `bossMobs` de son donjon, même hors donjon (Songe infini), jamais une copie de lui-même. js/identmon.js : « prépare son attaque signature… » sans nom. js/pluie.js : bouton désactivé à 00:00. Difficulté de la 1.2.8 gardée (3B). Simulation `--essais 2` avant / après : écarts dans le bruit.

## 1.2.9.3 « Le menu reste en place »

Le menu de gauche ne remonte plus tout seul en haut quand on le fait défiler pendant un combat.

## 1.2.9.2 « Nouvelle stratégie réparée »

Le bouton « + Nouvelle stratégie » (Héros › Sorts & stratégies) ne créait rien : js/idols.js redéfinissait `E.savePreset` / `E.loadPreset` pour les jeux d'idoles et écrasait la version des stratégies de sorts (js/engine.js). Les fonctions des idoles s'appellent maintenant `E.saveIdolPreset` / `E.loadIdolPreset`. Au chargement, `S.idols.presets` est ramené à 3 jeux (les anciens clics y rangeaient un jeu fantôme au numéro du héros).

## 1.2.9.1 « Reliques au bon tour »

Choix de Mathis après l'audit (1A 2A 3A 4A 5B 6A). `E.roundHook(F)` dans `E.step` (js/engine.js) juste après `newRound` : L'Ascension y branche `roundFx`, les effets du tour arrivent avant le premier à jouer. `E.relCommit` (js/reliques.js) : Fragments, Phénix, Glouton et PA du Talisman gagnés en combat sont gardés dans `W.rel` et appliqués au début de `E.ascApply`. Anneau du Change 20 → 7 %. `E.idHealIn(t, F)` : l'Érosion expire (`ero >= F.round`). `E.percoSim` vide `S.ch.pend`. `autoPickMs` retiré : en Auto le choix se fait seul, en Manuel la tour attend. Simulation 30 × 20 montées, Normal et Difficile : médianes inchangées (32 / 23 à la 1re montée).

## 1.2.9 « Pluie de kamas »

Xener lance depuis Panel › Annonces une pluie de kamas pris sur son propre compte (2 à 30 min, bandeau + chat Général). Les joueurs connectés à un compte cliquent « Je participe » (carte sur l'accueil, pastille ailleurs) ; à la fin, le serveur partage à parts égales et envoie les kamas par les opérations de l'hôtel de vente. Reste de la division, pluie sans participant ou annulée : retour à Xener (supabase/pluie.sql, js/pluie.js).

## 1.2.8 « Les sorts des monstres et des boss »

Chaque sort de monstre a sa mécanique (saignement, venin, gel, zone, charge, carapace, rage…), visible sur les cartes de monstres. Les boss préparent une attaque signature un tour sur trois (⚠) puis frappent toute l'équipe. Chacun des 131 boss a un sort unique (✦), expliqué dans « Sorts du boss » sur la fiche du donjon après le premier combat (js/identmon.js, js/identboss.js). Simulation : bon équipement 6,50 → 5,88 de stasis, équipe optimisée 7,75 → 6,96 (réglage plus dur choisi par Mathis).

## 1.2.7.2 « Chasse aux bugs du soir »

Audit après les mises à jour du 15/10 (1.2 à 1.2.7). Reliques (`js/reliques.js`) : `relAuto` compare à la relique portée, `pickMore` et `ini` lus sur toutes les reliques (`relAll`), `ignoreRes` sur l'élément du sort, la relance garde `pend.lg`, PM de la Couronne du Sommet au tour 1 seulement (`rl.pmX`). L'Ascension : auto des glyphes avec `relGlyphMax`, compteur des reliques de départ, bandeau de course masqué si `ui.raceInfo.left <= 0`. Menu (`js/ui.js`) : `renderNav` garde le focus de `#navq`, `navSearchHits` classe nom puis description, `navpin` sur la liste brute, `hotPages` sans `bug`/`admin` et avec `home`. Guide : liens « Voir aussi », icônes, `E.ALTAR.per`, thèmes, `scroll-margin-top`. `sw.js` : PRECACHE complété.

## 1.2.7.1 « Monstres immortels corrigés »

Quelques sorts recevaient la mécanique d'identité « cumul » sans ses réglages (`a`, `max`) quand elle était ajoutée pour départager deux sorts d'une même classe (`js/identite.js`, build) : `1 + undefined × n` donnait des dégâts NaN, et un monstre à PV NaN ne meurt jamais. Les mécaniques ajoutées reçoivent maintenant leurs réglages, `dealDamage` remplace un coup non fini par 1 (filet de sécurité), et les rapports de défaite enregistrés pendant le bug sont réécrits au chargement. Test dans `tests/fight.test.js`.

## 1.2.7 « La refonte des sons »

Sons de l'interface, du combat et des grands moments dans `js/sons.js` (window.SONS), joués avec les instruments de `js/musique.js` (`IdlusAudio._h`), aucun fichier. Un timbre par thème (`KIT`), réglage « Timbre » (`snd.sty`, « theme » par défaut). Table de mixage dans Options › Sons : `gvol`, `mvol`, `rvol` (fanfares et récompenses, `A.setFanVol`), `ivol` (interface, `snd.ui`), `cvol` (combat, `snd.cmode` scene / impacts / fin), `avol`. Reliques de l'Ascension : son selon la rareté (`relSnd` dans `js/ascensionui.js`). Les joueurs déjà installés voient une fois la bulle « Nouveaux sons » (`snd.nv13`). Volumes égalisés par `node tools/mesure_sons.js` (réécrit la table `LV`).

## 1.2.6.3 « Boss sans nom »

Les attaques spéciales des boss n'affichent plus leur nom dans le bandeau du combat, comme les sorts des héros depuis la 1.2.6.

## 1.2.6.2 « Jeu fluide »

Baisse d'images par seconde depuis la 1.2 corrigée : le fond de page animé est peint dans une petite toile au lieu de deux couches CSS géantes, et les effets d'ambiance tournent à 30 images/s (environ 20 → 40 images/s mesurées avec l'ambiance active).

## 1.2.6.1 « Nouveau logo »

Logo « i » à l'œuf : `assets/ui/logo.webp` (emblème sans fond, menu et médaillons), `assets/ui/logo-nom.svg` (nom dessiné des écrans de départ), `assets/ui/logo-embleme.svg` (fenêtre de bienvenue), `icons/favicon.svg`, icônes de l'appli et `icons/discord.png` régénérés ; reflet `.shine` toutes les 6 s. Sources et générateur : dossier `logo/` du projet.

## 1.2.6 « L'identité des sorts »

Chacun des 836 sorts a sa propre mécanique tirée de sa description DOFUS (cumul, retardement, piège, glyphe, bombe, portail, téléportation…) et son motif animé en combat. La fiche du sort l'explique dans un bloc « Identité du sort ». Les noms des sorts et des attaques de boss ne s'affichent plus pendant le combat. Puissance des équipes vérifiée par simulation (bon équipement 6,35 → 6,46 de stasis).

## 1.2.5.5 « Plusieurs familles ouvertes »

Menu principal et sommaire du guide : plusieurs familles ouvertes à la fois, état gardé sur l'appareil (`idlus-menu-familles`, `idlus-guide-familles` dans localStorage) ; la famille de la page affichée s'ouvre, rien ne se referme tout seul.

## 1.2.5.4 « Volonté et reliques dans les codes cadeaux »

Le panel Xener peut mettre de la Volonté de L'Ascension dans un code cadeau (type Monnaie › « Volonté (L'Ascension) », au-delà du maximum de 30) et des reliques pour le Reliquaire (type « Relique (Reliquaire) »). Les Fioles de Volonté restaient déjà possibles (type Consommable).

## 1.2.5.3 « Sommaire du guide »

Guide : familles de chapitres repliables (menu déroulant, `st.fam` dans `js/guide.js`), celle du chapitre affiché ouverte ; bouton « Sommaire par famille » sur téléphone.

## 1.2.5.2 « Bugs signalés »

Bugs signalés par les joueurs : bouton +1 ◆ des Sceaux toujours visible, 6e épinglé à la ligne, fiche complète d'un objet au survol dans la liste pour équiper.

## 1.2.5.1 « Course de L'Ascension »
Classements › Course montre la course de lancement de L'Ascension (10 places du titre « Légende de la 1.1 », joueurs classés par meilleur étage en Difficile du mois). La pastille du haut suit cette course ; les Légendes de la 1.0 restent dessous.

## 1.2.5 « Les reliques »

Mathis (15/10/2026) : « ça serait possible de drop des équipements uniques au mode de jeu ? », réponses 1A 2 (tous les 5 étages) 3B 4A 5A 6A puis « rajoute un pool de reliques encore et des effets inédits, et chaque item est animé selon la rareté ». `js/reliques.js` : les 240 reliques (`E.ASC_RELICS`, 40 par emplacement, 18 communes / 14 rares / 8 légendaires), le tirage (`E.relChoices`, rareté selon l'étage, pitié, Anneau du Destin), l'équipement (`E.relEquip`, une par emplacement), le marchand (`E.relShopOffers`, remises, cashback), le Reliquaire (`S.asc.reliquaire`, `E.REL_REWARDS`) et les effets en combat : `E.relSetup` (stats, invocations, âmes), `E.relRound` (PA du tour, soins, boucliers), le hook `E.legPre` du moteur (dégâts donnés et subis, esquive, renvoi, survie), `E.relDie` (tués), `E.relFrag` / `E.relWin` / `E.relLose` (fin d'étage). `js/ascension.js` branche tout cela (`R.relics`, `R.relDue`, `P.t === "relic"`, offres `i >= 100` du marchand, `E.ASC_RUN` pour `ascDef`). Équilibrage `tools/ascension_sim.js` (monHpLv 0,012, monDmgLv 0,006, relVit 40, relPui 80). Animations de rareté en `css/ascension.css` (transform et opacity seulement). Au-delà (Mathis « et pour la tour infinie ? ») : `R.relExtra` = `A.relStart` (6) reliques de départ après les 8 sorts, `P.start` sur le choix.

## 1.2.4.1 « Une idée ? »

La fenêtre « Signaler un bug » a maintenant deux onglets, Bug et Idée. Une idée envoyée depuis là part dans la Boîte à idées (forum Idées du Discord, votes 👍), jamais en ticket de bug.

## 1.2.4 « Le Guide »

Guide en jeu (`js/guide.js`, `css/guide.css`) : page Journal › Guide et bouton « ? » en haut de chaque page, 73 chapitres dont les chiffres sont lus dans ENGINE et DATA à l'ouverture (rien dans la boucle de 3 s). Parcours calculé sur la partie, calculateurs, glossaire, stratégie, fiches de classe, FAQ, favoris et chapitres lus (`S.guideLu`, `S.guideFav`, succès « Érudit d'Idlus »), lien `?guide=<chapitre>`, astuce du jour au Havre-Sac, boutons `GUIDE.q()` dans les pages.

## 1.2.3.1 « Cadeaux rendus »

Bugs signalés par les joueurs : le Jyfus revient aux comptes fondateurs qui l'avaient perdu, et l'XP de guilde au-dessus du plafond du serveur attend l'envoi suivant au lieu d'être perdue.

## 1.2.3 « Sablier de 24 h »

Réserve du Sablier de Xélor à 24 h (`E.SAB_MAX`, `js/engine.js`), les heures achetées ou offertes montent jusqu'à 36 h (`E.SAB_GIFT_MAX`). Recharge inchangée (3 h par jour).

## 1.2.2 « Sablier plus grand »

Réserve du Sablier de Xélor à 15 h (`E.SAB_MAX`, `js/engine.js`), recharge inchangée (3 h par jour). La fenêtre du Sablier liste les sources d'heures avec un bouton « Y aller » (`sabWhereHtml`, `sabGo` dans `js/ui.js`).

## 1.2.1 « Fond de page allégé »

Mathis (15/10/2026 18:44) : « le jeu est lent depuis la maj menu ». Cause mesurée avec Playwright (1280 px, Chromium) : le fond animé `mix` posait `filter:blur(22px)` sur `body::after`, une couche fixe de 150 % de l'écran animée en opacité et transform ; le flou était recalculé à chaque image et le jeu tombait à 20 images/s (18 sans l'ambiance, donc le canvas de `js/ambiance.js` n'y était pour rien : 60 images/s seul). Correctif : plus aucun `filter:blur` sur les couches `data-bgfx` (aur, rid, vag, neb, mix), les dégradés sont adoucis à la place ; 60 images/s PC et téléphone après. Scripts de mesure : scratchpad perf.js / perf2.js.

## 1.2 « Les menus »

Mathis (15/10/2026) : « Réorganiser tout les menus et fait moi des prototype cliquable », puis 28 réponses sur deux maquettes. `NAV` (js/ui.js) passe à six familles (`av df he ec co jo`) ; `NAV_MERGE` range Élevage, Cours des ressources et Succès en onglets de Familiers, HdV et Quêtes (`#subnav` : bandeau de famille + onglets + étoile d'épinglage, `S.settings.pins`) ; `renderNav` redessine la colonne (une famille ouverte `ui.navOpen`, recherche `ui.navQ` sur `NAV_DESC`, mode icônes `ui.navFly`), la barre du téléphone et la fenêtre Menu ; `NAV_NEW` pose l'étiquette « nouveau » jusqu'au 22/10. Options et Signaler un bug quittent la barre du haut. Thèmes : `THEMES`/`applySkin` posent `html[data-skin]` par-dessus Émeraude (blocs CSS en fin de style.css, palettes de la maquette) ; `js/ambiance.js` (`AMB.start/stop`) dessine l'effet du thème sur un canvas fixe, `html[data-bgfx="mix"]` anime le fond (CSS seul) ; les deux suivent `S.settings.ambiance`. Animations du menu en CSS (`.sn-ripple`, `.bpulse`, `#main.pgin`, `.sn-fight.on`), coupées par `body.reduced`/`.nomotion`. Maquettes : https://claude.ai/artifact/WChVczjZzGRTZ8Nmegqkoq et https://claude.ai/artifact/W6MKGmYu6E1zMdnc19fyLT ; scripts dans /mnt/project-files/menus/.

## 1.1.2.10 « Bugs signalés »

Premiers bugs envoyés par le bouton « Signaler un bug » (tickets 110, 112, 113). Ascension : la règle « Un seul élément » prend l'élément du premier sort élémentaire (`E.ascSetup`, `js/ascension.js`) ; les recrues et l'âme de boss ne comptent plus dans la limite d'invocations du héros (`ownSums` dans `js/engine.js`). Jyfus : une étape « cadeau » est terminée dès que le Dofus est possédé (`advance` de `js/archis.js`).

## 1.1.2.9 « Le Havre-Sac en scène »

Mathis (15/10/2026) : « Avoir une scène quand on est dans l'havre sac ». `assets/hs/{jardin,nuit,halouine}.webp` = trois cartes de la sous-zone DofusDB « Havres-Sacs » (id 851 ; cartes 162793486, 162793490, 162795540), même traitement que les zones. `DECORS.of({ home })` choisit selon le thème (data-theme, data-hal) ; `homeHtml` l'affiche quand aucune chasse ni donjon n'est en cours.

## 1.1.2.8 « La tour t'attend »

Mathis (15/10/2026) : « Ne pas rentrer directement dans le prochain combat pour l'ascension ». En manuel, la boucle de js/ascensionui.js ne lance plus `liveStart` toute seule : `readyHtml` affiche l'étage qui vient et le bouton `as-next` lance le combat. Le mode auto et la montée en arrière-plan (`E.ascTick`) ne changent pas.

## 1.1.2.7 « Taux des montures »

Demande de Mathis (15/10/2026) : « connaître le taux de drop des dragodindes, muldos et volkornes comme sur les loots de la zone ». Section « Montures sauvages » dans la fiche des trois zones de capture (`mountZoneBox` de `js/ui.js`) : chance par couleur et par victoire, au format des butins ; taux aussi dans Élevage › Capture, la fiche Monture des héros et la collection. `E.mountCatch` (`js/mounts.js`) donne le taux réel (`E.MOUNT_SP[sp].rate`, une chance par victoire avec un filet, sans bonus de butin) et l'estimation par heure d'après `S.zoneStats`.

## 1.1.2.6 « La zone à l'accueil »

Mathis (15/10/2026) : « Pouvoir voir les zones ici aussi » (capture du bandeau du Havre-Sac). `homeHtml` et `renderZoneView` (js/ui.js) ajoutent les couches de `DECORS.html` (carte, poussières, voile) derrière le bandeau d'accueil pendant une chasse ou un donjon, et sur la fiche de sous-zone.

## 1.1.2.5 « Bouton des Éclats »

Héros › Chasse : le bouton des Éclats de champion reste visible sur chaque Sceau, grisé (« 0 ◆ ») quand on n'a pas d'Éclat.

## 1.1.2.4 « Annonces en boucle »

Demande de Mathis (15/10/2026) : « créer un système d'annonce programmé en boucle par exemple toutes les 1H ». Panel Xener › Annonces › « Annonces en boucle » (`loopBox` de `js/chat.js`), serveur `supabase/annonces_boucle.sql` (table `announce_loops`, fonctions `adm_loop_save`, `adm_loop_on`, `adm_loop_del`, `adm_loops`). Pas de tâche planifiée : le jeu des joueurs connectés appelle `ann_tick()` quand une annonce est due (au plus toutes les 2 minutes) ; le premier appel publie le bandeau (`announces.loop_id`) et/ou le message du Général au nom de Xener, les passages manqués sont sautés. Si une annonce ponctuelle occupe le bandeau, la boucle passe seulement dans le chat.

## 1.1.2.3 « Sceaux mieux expliqués »

Héros › Chasse : un encadré explique comment monter un Sceau (chaque Champion vaincu en chasse fait monter le Sceau de son pouvoir) et à quoi servent les Éclats de champion (10 par Champion légendaire, un Éclat = un Champion vaincu pour le Sceau de son choix).

## 1.1.2.2 « Bouton bug à l'écran »

Demande de Mathis (15/10/2026) : « Mettre le bouton sur l'écran du joueur ». Bouton coccinelle `ic-bug` dans la barre du haut (`renderStatus` de `js/ui.js`), juste avant la recherche ; il ouvre la fenêtre de `js/bugs.js`.

## 1.1.2.1 « Dofus dans les codes cadeaux »

Le panel Xener peut mettre un Dofus dans un code cadeau (cas rares : compensation, concours). Un Dofus déjà possédé n'est pas redonné.

## 1.1.2 « Les décors »

Mathis (15/10/2026) : « Pour le mode manuel de l'ascension je veux que ce soit nous qui choisissions les sorts », « créer moi une vraie scène de combat pour le mode », « Non pas sur ce modèle » (pas La Scène), « Je veux des véritables décors animés, en lien avec DOFUS », « applique les nouvelles scènes sur les zones et donjon » ; réponses 1A à 8A sur le prototype, puis « Garder avec crédit » pour la licence DofusDB et « sans crédit pour les scènes ». Ascension manuelle : `E.ascManual`, `E.ascManualCast`, `E.ascManualEnd`, `E.ascCanCast` (js/ascension.js), le combat attend le joueur sans limite (`F.dur` n'avance pas dans `ascStep`) ; scène face à face `arenaHtml` / `playFx` (js/ascensionui.js, css/ascension.css : `.as-stage`, `.as-u`, projectiles `.as-orb`, chiffres `.as-num`). Décors : rendus de cartes DofusDB (`api.dofusdb.fr/img/maps/1/<id>.jpg`, filigrane coupé, 1100 px webp) — `assets/asc/<donjon>.webp` = dernière carte du donjon (121, 3,9 Mo), `assets/z/<sous-zone>.webp` = une carte extérieure de la sous-zone (`map-positions` avec `outdoor`, 187, 8,5 Mo ; 3 sous-zones sans carte propre prennent celle d'une voisine) ; `E.ascDecor` (salle du boss de la dizaine) et `js/decors.js` (`DECORS.of(F)` : donjon → salle du boss, sinon sous-zone ; Kolizéum, Boss des mondes et PvP gardent leur décor, 8A) branché dans `buildArena` (vue Scène seulement). Pas de crédit sur la scène (Mathis : « sans crédit pour les scènes ») : la mention ci-dessous et la ligne d'Options › À propos tiennent lieu d'attribution.

**Données issues de DofusDB. Utilisation soumise à la LPNC-IA 1.0** (https://api.dofusdb.fr/ : usage non commercial, attribution, partage aux mêmes conditions). Idlus est un jeu de fan gratuit, sans publicité ni paiement.

## 1.1.1.4 « Tout dans les codes cadeaux »

Les codes cadeaux (panel Xener › Codes cadeaux) peuvent offrir presque tout ce qui se gagne : monnaies (Kolizetons, Doplons, jetons, insignes, Bribes, Éclats, Essence, Fragments, Écus, heures de donjon), familiers, montures, idoles, légendaires, runes, meubles, trophées de zone, objets d'élevage, ailes, palettes, aura, partitions, plusieurs titres et ornements, cadres de héros. Les âmes d'archimonstres restent hors des codes.

## 1.1.1.3 « Signaler un bug »

Demande de Mathis (15/10/2026) : « Créer un bouton report bug, pour te permettre d'automatiser les corrections de bug », plus « une liaison sur le serveur discord ». Fenêtre `js/bugs.js` (Communauté › Signaler un bug, Options › Aide, page Suggestions ; diagnostic de `diagText()` joint), table et fonctions `supabase/bugs.sql` (`bug_send` avec ou sans compte, `bug_mine`, `adm_bugs`, onglet admin « Bugs »). Le workflow « Bugs signalés » (`bugs-signales.yml`, toutes les 15 min) en fait un ticket GitHub `bug-joueur` sans pseudo (`tools/bugs_github.js`) et un fil dans le forum #bugs du Discord (`discord_bot.js bugs`), puis recopie l'état des tickets (fermé + « Corrigé dans la x » → le joueur et le fil Discord le voient). Une tâche planifiée de Claude reprend les tickets ouverts pour les corriger.

## 1.1.1.2 « Chances des stasis 11 à 15 »

Signalé par Mathis (15/10/2026) : « on voit pas le coef de drop des stasis + que 10 ». `dofLadder()` (`js/ui.js`) complète l'échelle des chances jusqu'à `E.STASIS_MAX` avec la valeur de la stasis 10 (les chances sont plafondées à la 10 depuis la 1.1) et met la stasis choisie en surbrillance.

## 1.1.1.1 « Chasse aux bugs de la 1.1 »

Demande de Mathis (15/10/2026) : « Vérifie tous les bugs possibles du jeu et corrige ». Balayage Playwright de toutes les pages et de leurs boutons (PC et téléphone, partie neuve et avancée, en ligne simulé) : aucune erreur. Relecture du code de la 1.1 : `enclosTick` avance par étapes (`js/elevage.js`), commandes du jour gardées dans `elev.ord.list`, `E.catchingUp` pendant `catchUp` (le Champion légendaire n'apparaît pas hors ligne), auto de L'Ascension (mercenaire, fin de montée au changement de mois via `ascEnd(S, "reset")`, fiole du Défi une fois par jour), fiche de donjon stasis 11+, `invTrash` sans Parfaits, `legFuse` garde le surplus, Échap ferme `#sheet`, copies restaurées par leur date.

## 1.1.1 « Fonder une alliance »
- Le nom et le sigle de l'alliance tapés ne s'effacent plus ; la page dit ce qui manque quand le bouton est grisé (niveau de guilde, kamas du coffre, Meneur seulement).
- Un refus du serveur affiche son vrai message.

## 1.1 « La 1.1 »

Grosse mise à jour validée par Mathis sur maquette (15/10/2026, 1A 2D 3A), assemblée depuis les branches de chaque fil : L'Ascension (`js/ascension.js`, `js/ascensionui.js`, `supabase/ascension.sql`, course `race11`), stasis 11 à 15 (`E.STASIS_MAX`, `E.STASIS_UP` dans `js/engine.js`, chances de Dofus plafonnées à la stasis 10), 4 nouveaux Dofus (`js/dofusp.js`, Premiers `gardien11`), menu Dofus (`js/dofusui.js`), Champions (`js/champions.js`, `js/champui.js`), élevage (`js/elevage.js`, `supabase/elevage.sql`), familiers et montiliers, Défi du jour, inventaire, boss de guilde (`supabase/gboss.sql`), Chasse aux Percepteurs (`js/chasse.js`), Alliances et prismes (`js/alliance.js`, `supabase/alliances.sql`) et raccourcis clavier (`HOTKEYS` dans `js/ui.js`). Simulation : stasis 1 à 10 inchangées, équipes au maximum ≈ 10,5 à Nileza. Le workflow « Serveur en ligne » applique les SQL modifiés et redéploie la fonction « record ».

## 1.0.36.1 « Compteurs complets en vert »

Demande de Mathis (15/10/2026) : « dans quêtes de région, quand on a 32/32 ce n'est pas en vert comme les autres ». `counter()` de `js/questui.js` met la classe `ok` sur les compteurs région, Dofus, succès et ornements quand ils sont complets.

## 1.0.36 « La Scène »

Choix de Mathis (15/10/2026) : vue Scène en plateau isométrique avec bandeau d'infos (1A 2A), nouvelles animations (1A-4A), sorts et boss animés (1A 2A 3A 4A + mise en scène de Gargandyas, puis 1A-6A sur la seconde maquette), publiés ensemble. La Formation reste la vue par défaut. Code : `arenaLayout`/`sceneHud`/`anStart` dans `js/ui.js`, sorts et boss des lots 1 et 2 dans `js/animsorts.js` (complète `SG` et `BXSP` via `window.DX.anim`). Le moteur ajoute `msp` (nom du sort de monstre) aux évènements de lancer, purement visuel.

## 1.0.35.1 « Textes de la Renaissance »

Demande de Mathis (15/10/2026) : « enleve Chaque renaissance lui donne +30 % d'XP ». Conseil d'accueil (`js/welcome.js`) et ancienne note 0.1.12 (`js/ui.js`) corrigés : plus de bonus d'XP depuis la 1.0.35.

## 1.0.35 « Mémoire des vies »

Demande de Mathis (15/10/2026) : « Nerf l'xp de la Renaissance et trouvé un véritable intérêt », choix 1A 2A 3A avec +50 %. `E.REN_XP = 0` (plus de bonus d'XP) et `E.heroXpNeed(c, l)` = `E.xpNeed(l) × (1 + 0,5 × ren)`, utilisé partout à la place de `E.xpNeed(c.lvl)`. Mémoire des vies (`js/renaissance.js`) : `E.memOffer` (3 sorts de 3 autres classes, sans invocation, gardés dans `c.memOffer`), action `memPick`, `c.mem` / `c.memPend` ; `E.spellDef` retrouve un sort d'une autre classe (`E.memDef`, paire `m:<id>`), limite `E.MEM_SLOTS` (1, 2 dès la V, 3 à la X) appliquée par `E.memFit`, `E.equipSpell`, `E.autoLoadout`. `E.VERSION` 10 : les héros déjà renés reçoivent `memPend = ren`. Écrans : `memSheet`, section du Grimoire, `spPlace`. Simulation : +2 % de dégâts en moyenne à la Ren I, +8 % à la X. Test : `tests/memoire.test.js`.

## 1.0.34.3 « Cours rééquilibré »

Demande de Mathis (15/10/2026) : « réequilibre le cours des ressources », choix 1A 2B 3A sur la maquette https://claude.ai/artifact/KzhF1woyfPJ3Zvsp8vbQ9r. `E.resPrice` prenait le niveau du monstre le plus fort qui donne la ressource : Pollenectar et Oueille (624 et 547 monstres, dès les Pious niveau 11-15, à 100 %) valaient 142 et rapportaient la moitié des 114 M de kamas de la vente directe en 13 h. Désormais `E.resPriceLvl` prend le monstre le plus faible (`E.PRICE_LVL = "min"`) ; `E.resLvl` (niveau affiché, tranches de la Foire) ne change pas. Rejouées sur les vraies ventes du serveur : 53 M au lieu de 114 M. `supabase/vente_data.sql` régénéré (`node tools/build_vente.js`, 183 prix). Le cours (VOL 2 000, ×0,1 à ×3) ne change pas (2B).

## 1.0.34.2 « Tout prendre »

Demande de Mathis (15/10/2026) : « Avoir un bouton "tout prendre" dans le trop plein pour tout récupérer si on ne veut pas briser ». `E.overTakeAll(S)` remet les objets du trop-plein (les plus récents d'abord) dans la limite de `E.itemCap`, renvoie `{ n, left }` ; bouton `overtakeall` dans `overHtml()`. Test : `tests/sac.test.js`.

## 1.0.34.1 « Quitter la guilde »

Demande de Mathis (15/10/2026) : « avoir une option pour quitter la guilde ». Le départ existait déjà (`guild_leave` dans `supabase/guildes.sql`, le Meneur est remplacé par `g_heir`, guilde dissoute si seul) mais le bouton était caché tout en bas de l'onglet Membres. Bouton « Quitter la guilde » ajouté dans le bandeau (`leaveBtns`, `leaveTxt` dans `js/guilds.js`), avec confirmation « Oui, quitter » / « Annuler » (`g-leave0`). Aucun changement côté serveur. Tests : `tests/online.test.js`.

## 1.0.34 « Les 19 classes »

Demande de Mathis (15/10/2026) : « J'aurai bien aimé pouvoir monter toutes les classes au lvl 200 mais on manque de slot, fait des propals », réponse « 1B 2B 3C 4A » sur la maquette. `E.HERO_MAX` 13 → 19, toutes classes ; places 14 à 19 au prix de `E.RECRUIT_HIGH` (2,5 / 3,5 / 5 / 7 / 10 / 15 M, la courbe ×2,2 aurait mené le 19e à 199 M). Collection `S.cls200` (`E.classesDone`, `E.classesN`) : une classe compte pour toujours dès qu'un héros de cette classe a atteint le niveau 200 (ou a renu). `E.classesMult` : +1 % d'XP et de kamas par classe, hors plafond, dans `giveRewards`. Succès `cls5`, `cls10`, `cls19` (titre « Maître des 19 classes »), ornement `classes19`. Tableau repliable en haut de la page Équipe et héros (`classesBoardHtml`, `S.settings.c19Shut`). Tests : `tests/core.test.js`.

## 1.0.33.1 « Sac de 3 000 places »

Demande de Mathis (15/10/2026) : « Enlever la limite de stockage dans les sacs ou propose moi d'autres idées », réponse « 1B 2A 3A » sur la maquette. `E.ITEM_CAP` 1 000 → 3 000, Grenier `per` 50 → 100 (max 5 000). Rangement compact dans le navigateur seulement (`E.packSave` / `E.unpackSave`, appelés par `js/save.js` quand le support est `SV.local`) : `items` devient `zItems` (uid, n° de modèle, valeurs, autres champs) avec la liste `zk` « modèle:caractéristiques » écrite dans la sauvegarde ; `SV.read()` (envoyé en ligne) et `E.serialize` gardent le format normal, `E.deserialize` lit les deux. Jauge `SV.usage()` dans Options › Sauvegarde. Règle automatique « Bas niveau » (`S.settings.auto.low`, `E.lowItem`). Tests : `tests/sac.test.js`.

## 1.0.33 « Chromatiques »
- Monstres chromatiques : 1 monstre sur 4 096, en chasse et en donjon (boss compris), a les couleurs inversées et un halo doré. Même force, mais butin et XP ×3 et 1 Éclat chromatique.
- La chaîne : rester dans la même zone fait monter la chance, jusqu'à ×3 après 500 victoires d'affilée. Elle repart à zéro quand on change de zone.
- Prismatiques : 1 chromatique sur 50 est arc-en-ciel (5 Éclats, titre « Prisme vivant » pour le premier).
- Album chromatique (Encyclopédie › Chromatiques) : paliers 5, 10, 25, 50 et 100 (titres, ornement, teinture, Charme ×1,5, cadre), trophée chromatique d'une sous-zone complète (+3 % de butin et d'XP), vitrine de 3, compteur de chasse, espèce recherchée ×2 (1 changement par jour).
- Atelier du prisme : teinture chromatique d'un héros, ornement et cadre « Prisme », aura chromatique en combat, payés en Éclats.
- Fiche de rencontre, célébration à la première trouvaille de chaque espèce, chromatiques trouvés pendant l'absence, onglet « Chromatiques » dans les Classements et annonce dans les Hauts faits.
- Les Dofus ne changent jamais.

## 1.0.32.13 « Mathis décide »

Demande de Mathis (15/10/2026) : « C'est à moi de décider si oui ou non il triche ». La vérification automatique (ladder_from_save) ne met plus `flagged` : elle met `suspect` + `flag_reason`, le joueur reste classé et apparaît dans l'onglet « En vérification » du panel Xener avec « C'est bon » (verified) ou « Retirer » (flagged). Pas de « Premier » tant qu'il est signalé. Exception : la partie de Mathis retouchée par le panel de test reste hors classement.

## 1.0.32.12 « Vérifié, il reste classé »

Un joueur vérifié et remis dans les classements par Mathis y reste : il n'est plus remis « en vérification » automatiquement (colonne `ladder.verified`, supabase/classements.sql et chat.sql). Badge « Vérifié » dans le panel Xener.

## 1.0.32.11 « Dofus retrouvé »

Retour de joueurs relayé par Mathis le 15/10/2026 : quêtes du Dofus Verdoyant et du Dofus du Cauchemar « Quête terminée » sans Dofus. Cause : E.bagFlush (js/engine.js) range au trop-plein les objets les plus récents quand le sac dépasse sa taille, donc le Dofus tout juste donné par la quête ; E.dofusOwned ne regarde que le sac, et le trop-plein plein brise le plus ancien en runes. Correction : bagFlush ne range jamais un Dofus, le trop-plein ne brise jamais un Dofus, E.breakItem refuse un Dofus ; E.dofusRepair (js/archis.js, à chaque E.deserialize) remet au sac les Dofus du trop-plein et redonne le Dofus d'une quête terminée qui n'est nulle part (un Dofus ne se vend pas à l'HdV), avec un message de migration. Test : tests/dofusp.test.js.

## 1.0.32.10 « Équiper en Sagesse »

Demande de Mathis le 15/10/2026 : « qu'on peut focus une stat en particulier avec l'auto équipement ? Pour les renaissances […] les stuffs sagesse ». js/ui.js : réglage par héros c.gearFocus (GEAR_FOCUS : sa, pp, vit, pui, do, cri, so, ini, res, pa, pm, tac, fui), choisi dans le menu « Privilégier » de l'onglet Équipement ; itemScore compte la caractéristique choisie 10 fois (GEAR_FOCUS_X = 9 en plus), donc gearPlan, la pastille verte, « Équiper au mieux » et « Tout équiper au mieux » la suivent ; planKey inclut c.gearFocus. Sans choix, rien ne change.

## 1.0.32.9 « Boss sur l'accueil de la guilde »

Demande de Mathis le 15/10/2026. js/guilds.js : la carte du boss (vie en 5 phases, essais en réserve, bouton « Affronter le boss ») devient bossCard(), affichée en haut de l'accueil de la guilde (version courte, bouton « Classement et récompenses ») et dans l'onglet Boss. La ligne du boss des « Activités de guilde » est retirée. Test tests/online.test.js.

## 1.0.32.8 « Sauvegarde à l'abri »

Signalement relayé par Mathis le 15/10/2026 (joueur JustEver : héros 200 revenus à 115, Dofus 14 → 8 après avoir fermé le navigateur). Une partie de 640 Ko plus ses 6 copies de secours approche la limite du navigateur (environ 5 millions de caractères) ; l'écriture de la partie échouait alors sans rien dire. js/save.js : SV.makeRoom libère de la place (copies de cette partie, puis des autres parties, puis parties de test du panel) et réessaie ; copies limitées à 3 millions de caractères (COPY_BUDGET) ; js/ui.js : message si une sauvegarde échoue ; SV.lastCopy ignore une copie datée dans le futur (horloge en avance de 21 h chez le joueur : plus aucune copie automatique ensuite). Test tests/sauvegarde.test.js.

## 1.0.32.7 « Dofus épinglés »

Demande de Mathis du 14/10/2026 : « tu penses pouvoir ajouter le fait de pin les quetes pour les dofus ? ». Nouvel objectif épinglé `{ k: "dof", id }` (E.pinInfo dans js/quetes.js : étape en cours, avancement, terminé) ; bouton « Suivre » sur la fiche du Dofus (js/questui.js) ; dans la bande d'objectifs, la pastille porte l'œuf du Dofus et le bouton « Y aller » de l'étape (dofusStepGo(st, cls) dans js/ui.js), et un clic ouvre la quête (pingo → QUI.pick).

## 1.0.32.6 « Jackpot sans limite »

Jackpot du Trool : la limite de 100 tickets par jour et par joueur est retirée (Mathis, 14/10/2026 : « ticket illimité pour le jackpot ») ; foire_jackpot_buy (supabase/foire.sql) ne vérifie plus que les kamas, et accepte 1 à 100 tickets d'un coup (bouton « 100 tickets · 1 M » dans js/foireui.js). foire_state renvoie max 0 (pas de limite).

## 1.0.32.5 « Y aller au donjon »

Demande de Mathis du 14/10/2026 : « quand il manque une ressource pour un craft et que c'est dans un donj il manque un bouton pour s'y rendre directement (comme pour une zone) ». Nouveaux `dgOfMon` (donjon ouvert d'abord, puis le plus proche du niveau de l'équipe), `dgLockTxt` (ce qui ouvre un donjon fermé) et `dgGoBtn` dans js/ui.js. « Y aller » vers la fiche du donjon dans la fiche ressource (resDetail, ouverte par « Où ? »), la liste de courses (resGo), le panneau des clés (keySource) et les commandes de ressources (gbCard).

## 1.0.32.4 « Airs des nouveaux menus »

Quatre airs à l'orchestre pour les menus arrivés avec la 1.0.30, qui jouaient encore l'air de la zone de chasse (demande de Mathis du 14/10/2026 : « Il reste quel menu sans musique ? » puis « Go », écoutés et validés sur maquette) : Comptoirs des marchands (air de boutique : clochette de la porte, pièces, caisse ; js/musique.js `comptoirs`), Valse de la Foire du Trool (orgue de barbarie, `foire`), Galop des montures (Familiers et montures, `montures`), Cotations des ressources (la bourse : cloche d'ouverture, téléscripteur, cours qui montent, chutent et remontent ; Cours des ressources, `cours`). MUS_PAGE, le juke-box et les ambiances de js/ui.js les connaissent ; volumes calés sur la médiane des autres airs. Le succès « Mélomane » passe de 46 à 50 airs de l'année (ceux qui l'ont déjà le gardent).

## 1.0.32.3 « Montée de stasis »

Demande de Mathis (14/10/2026, « enchaîner de 1 à 5 sans attendre la fin du donjon, retourner sur la page, choisir le niveau ») : l'encadré Enchaîner de la fiche de donjon propose « Monter jusqu'à la stasis N ». `E.enterDungeon(S, did, stasis, chain, climb)` garde `S.dungeon.climb` (stasis visée) et `k0` (départ) ; à chaque victoire contre le boss, la course suivante prend la stasis du dessus jusqu'à la stasis visée. Défaite, plus de clé ou fin : résumé dans le journal. Les boutons « Y aller » des étapes de quête de Dofus passent `data-k` pour régler la montée. Les chances de Dofus ne changent pas.

## 1.0.32.2 « Le vrai visage du Dopeul »

Le petit module de combat (menu PC et bande du téléphone, js/formation.js mfPic) montrait l'image d'un monstre de la zone pour un Dopeul de quête : le Dopeul est un monstre de la zone déguisé (js/vie.js) qui garde son e.img. Le module regarde maintenant e.dop avant e.img et affiche la tête de la classe du Dopeul, comme la vue Formation (signalé par Mathis le 14/10/2026). tests/formation.test.js le vérifie.

## 1.0.32.1 « Compositions et métiers »

Chaque composition d'équipe garde son placement métier (demande de Mathis du 14/10/2026 : « quand je switch entre mes teams ça sauvegarde aussi le placement métier ») : E.compOf enregistre `jobs` (héros → métier et ressource, E.compJobs), E.applyComp retient le placement actuel dans la composition qu'on quitte puis remet celui de la nouvelle (les héros sans métier prévu reviennent au repos ; entraînement, atelier ou expédition : héros laissé tel quel et cité dans le message). Une composition sans `jobs` (enregistrée avant) ne touche pas à la récolte. Test : tests/compmetiers.test.js.

## 1.0.32 « Relâcher une monture »

Demande de Mathis (14/10/2026, « ajouter un bouton « Relâcher » tout de suite, en petite mise à jour avant la 1.1 ») : le jeu n'avait aucun moyen de libérer une place à l'écurie, si bien qu'une écurie pleine bloquait les naissances de l'enclos (« Le petit attend ») et les captures au filet. `E.releaseMount` (js/mounts.js, action `releaseMount`) supprime la monture après confirmation, la fait descendre de son héros et refuse une monture à l'enclos. Boutons dans la fiche de couleur (js/collui.js, `co-mfree`) et dans l'écurie du héros (js/ui.js, `mountfree`). Test dans tests/fight.test.js.

## 1.0.31 « Sorts expliqués »

Demande de Mathis (14/10/2026, « Préparer une refonte des sorts pour qu'il soit plus compréhensible », réponses 1A 2A 3A 4A) : spSentence (js/ui.js) écrit chaque sort en une phrase avec spellEstimate, roleBadge donne son rôle ; grimNew remplace la grille d'icônes par une liste triée par dégâts par tour ; spDouble signale une attaque du même élément et du même type qui fait 25 % de plus par PA ; spCondHtml ne garde que les conditions utiles par rôle (COND_BY_ROLE) ; logLineNew illustre les sorts dans le journal. Aucune règle de combat ne change.

## 1.0.30.8 « Malus de niveau affiché »

Demande de Mathis (14/10/2026, « les joueurs doivent être au courant de ce malus ») : giveRewards renvoie out.pen[cid] = [malus, écart, niveau du monstre] et le résultat de combat affiche « −X % » à côté de l'XP, avec une note sous le butin.

## 1.0.30.7 « Vente directe plus claire »

Bouton « Vendre » des ressources (Mathis, 14/10/2026 : « quand je clique sur vendre ça ne fait rien ») : la vente passait bien sur le serveur, mais vendre tout le stock fermait la fiche (elle ne s'affiche que pour une ressource possédée), sans trace visible à part une notification. La fiche reste maintenant ouverte une minute avec le résultat (js/venteui.js `V.last`, `VENTEUI.kept`), le bouton affiche « Vente en cours… » et toute erreur donne un message.

## 1.0.30.6 « Grande annonce du Jackpot »

Chaque tirage du Jackpot du Trool s'annonce à tout le serveur (demande de Mathis du 14/10/2026 : « Faire une grosse annonce sur le jeu pour chaque jackpot ») : foire_resolve (supabase/foire.sql) écrit une annonce dans le chat Général (kind 'ann', data.t 'jack' : pot, tickets, joueurs, heure) pour un tirage de moins de 2 h, et js/giga.js l'affiche en plein écran 6 s chez tous les joueurs connectés, comme la GIGA annonce d'un Dofus (même file d'attente), puis la ligne dorée reste dans le Général. Le bandeau des annonces de l'admin n'est pas touché.

## 1.0.30.5 « Compteur du Jackpot »

Une pastille dans la ligne du haut (#jpbar, js/foireui.js paintChip) montre le pot du Jackpot du Trool et le temps avant le tirage sur toutes les pages, pour les joueurs connectés à un compte (choix de Mathis 1A 2A 3A 4A, 14/10/2026). Le pot est relu toutes les 5 minutes quand le jeu est à l'écran (foire_jackpot, environ 12 lectures par heure et par joueur), après chaque achat et juste après le tirage ; la pastille se cache sur la page Foire, défile quand le pot monte et brille en or les 5 dernières minutes.

## 1.0.30.4 « Renaissance affichée »

Le résultat de combat montre le bonus de Renaissance (×1,3 par renaissance) à côté de l'XP des héros qui ont renu (signalé par Mathis le 14/10/2026 : « le boost xp des renaissances marche pas »), et la Salle d'entraînement affiche enfin l'XP avec ce bonus (engine.js giveRewards : out.xp de l'élève compte E.renXpMult).

## 1.0.30.3 « Boss des mondes et Kolizéum réparés »

Signalé par Mathis (14/10/2026, « le boss des mondes et le koli est bug ») : la fonction serveur `record` ne démarrait plus depuis la 1.0.30 (`worker boot error: Expected '}', got '<eof>'`, une accolade fermante perdue à la fusion entre `dofusAnn` et `songe` dans `supabase/functions/record/index.ts`), donc toutes ses requêtes (Boss des mondes, Kolizéum, Défi, guildes, records, GIGA annonce, Songe) répondaient 500. Accolade remise ; `tests/serveur.test.js` (dans `npm test`) vérifie que le fichier se lit (équilibre des accolades, puis chargement avec les types retirés sous Node 22) ; la CI passe à Node 22. Combat en formation : invocations et sbires tombés masqués (`.ent.tk.summon.dead`). `lookUrl` ignore les objets sans numéro DofusDB (légendaires `leg_…`, avant : `itemIds[]=NaN`, erreur 500).

## 1.0.30.2 « Équiper au mieux complet »

Bug signalé par Mathis (14/10/2026, « j'ai fait équiper au mieux j'ai perdu 200 de stat »). Le score d'objet de js/ui.js (itemScore, utilisé par gearPlan, « Équiper au mieux », la pastille verte et le tri du choix d'objet) lit maintenant les caractéristiques réelles comme E.charStats (itemStats : Parfait, exo, Potentiel des Dofus) ; buildEls lit les points placés aussi en mode automatique (profil Multi-élément) ; bonus de Vitalité pour le profil Tank ; paliers de panoplie avec E.setCountFx (Couture fine) ; planKey suit le Potentiel (S.dofPot).

## 1.0.30.1 « Jets remis à niveau »

Soft reset des jets (choix 40A), activé avec les mots de Mathis (14/10/2026, « active le soft reset ») après le comptage en lecture seule (Actions › Serveur OVH › soft-reset-comptage : 55 comptes, 15 touchés, 138 objets dont 15 Parfaits, 802 runes, 138 Cristaux, 13,8 M kamas). `E.SOFT_RESET_ON = true` (js/forge.js) : au lancement, une fois par partie (`S.softReset`), ce que la forgemagie d'avant la 1.0.30 a ajouté au-dessus de 80 % de la fourchette est retiré, avec la compensation et le titre « Forgemage d'antan ».

## 1.0.30 « La grande mise à jour »

Réponses de Mathis du 14/10/2026 (questions 1 à 43 de la maquette « Refonte des guildes », « Et tu fait tout en 1 seule fois »), construites en une seule version :

- Guildes refaites (js/guilds.js, js/gboss.js, supabase/guildes.sql, gboss.sql, percos_data.sql) : coffre, 5 à 15 places, 4 améliorations à rangs et 8 uniques, Percepteurs en zone ou en donjon (un par zone), attaques avec l'équipe d'arène rejouées par le serveur (supabase/functions/record), Guerre des Percepteurs, boss de guilde en 5 phases. Remise à zéro de toutes les guildes, compensation et code GUILDES : tools/serveur/guildes_reset.sql, lancé à part (Serveur OVH › guildes-zero).
- Économie : vente directe et Cours des ressources (js/vente.js, supabase/vente.sql, vente_data.sql), Foire du Trool et Jackpot (js/foire.js, supabase/foire.sql), page Comptoirs (js/comptoirs.js).
- Combat : vue Formation et petit module de combat (js/formation.js), top 5 dans la fiche du donjon avec l'équipe du record (js/dgrank.js, supabase/classements.sql), GIGA annonce de Dofus (js/giga.js).
- Absence : Expéditions et heures de donjon (js/expeditions.js ; tools/idle_sim.js : une expédition ≤ 61 % d'une heure de chasse, 8 h de donjon hors ligne ≈ 2 h jouées).
- Forge (js/forge.js) : forgemagie dure au-dessus de 80 % de la fourchette (E.FM_HARD : succès critique ×0,25, échec +20 points, ≈ 350 runes pour un objet niv. 200 Parfait contre 80), atelier de brisage avec coefficient de 10 à 200 % (supabase/brisage.sql), fiche d'objet en deux colonnes. Soft reset des jets construit mais éteint (E.SOFT_RESET_ON), comptage en lecture seule par tools/soft_reset_compte.js.
- Caractéristiques : PM, Tacle, Fuite et Dommages de poussée sur les équipements (tools/build_caracs.js), menu des caractéristiques avec mode automatique à profils ou plan en 4 étapes (tests/carac.test.js).
- Collections (js/collections.js, supabase/collections.sql) : page Familiers et montures, collection de panoplies, Potentiel des Dofus 0 à X (+5 % par rang) et Dofus Sublimé ; Almanax du Kaliptus et des Veilleurs passé au Dolmanax.
- Communauté : alignement à camp unique avec quêtes et guerre des cités (js/alignement.js, supabase/alignement.sql), Songe infini classé (supabase/songe.sql), Panel Xener qui réunit l'admin et le test (js/panel.js).
- Musique et sons : fanfares, partitions et titre « Mélomane », Gramophone, sons de combat, ambiances (js/musique.js).

## 1.0.29.6 « Connexion sans boucle »

Rapport du serveur du 14/10/2026 : une seule session renouvelait son jeton environ 3 fois par seconde (12 326 renouvellements en une heure, `auth.audit_log_entries` et `auth.refresh_tokens` à 66 des 100 Mo de la base). Cause probable : l'heure de l'appareil en avance d'une heure ou plus, la bibliothèque croit alors le jeton toujours expiré. Garde-fou dans js/online.js : au-delà de 20 renouvellements (`TOKEN_REFRESHED`) en une minute, la session est fermée sur cet appareil (`signOut({ scope: "local" })`) et le joueur prévenu, avec l'avance estimée de son horloge. Test 8 quater dans tests/online.test.js.

## 1.0.29.5 « Dofus au boss »

Dans une quête de Dofus, une étape « vaincre le boss » après la première se valide en battant le boss pendant l'étape : le Dofus ne tombe plus avant la salle du boss.

## 1.0.29.4 « Offrandes comptées »

Retour de Mathis (14/10/2026, « les offrandes almanax déjà réalisées ne comptent pas pour les quêtes de Dofus »). Cause : l'étape `almanax` des quêtes de Dofus (js/archis.js) n'avançait que sur l'évènement d'offrande reçu pendant l'étape (`Q.prog`). Elle lit maintenant le compteur de la sauvegarde `S.cnt.almanax` (toutes les offrandes depuis la 0.1.39), comme les étapes d'âmes ou d'objets Parfaits ; les joueurs qui avaient déjà le compte voient l'étape validée au chargement (`E.refreshArchis`). Prérequis inchangés (Kaliptus 7, Veilleurs 5). Test 5 dans tests/almanax.test.js.

## 1.0.29.3 « Ceinture Séculaire »

La Ceinture Séculaire et trois autres équipements oubliés (Plumodales, Cape Reski, Bottes des Voyageurs) peuvent maintenant tomber, avec la même règle que les autres. Les autres chances ne changent pas.

## 1.0.29.2 « Clés en silence »

Demande de Mathis (14/10/2026, « ajoute un truc pour désactiver toutes les notifs de drop de clé »). Nouvelle case dans Options › Jeu (`S.settings.keyToastOff`, cochée par défaut = messages affichés) : décochée, la boucle d'évènements de js/ui.js n'affiche plus le toast « Butin : Clef… » ; la clé est toujours ajoutée et notée dans le journal.

## 1.0.29.1 « Le Gelano à 1 PA »

Retour de Mathis (14/10/2026, « le Gelano est considéré à 2 PA même s'il y a écrit qu'un seul »). Cause : `E.perfectStats` (js/engine.js) ajoute +2 % à chaque caractéristique d'un objet Parfait avec un minimum de +1 ; le Gelano n'a qu'un jet, 1 PA (fourchette 1-1), il est donc toujours Parfait et donnait 2 PA en combat (6 → 8 PA au total). Pareil pour tout objet Parfait avec PA, PM, Portée ou Invocation. Maintenant `E.PERFECT_SKIP` exclut ces quatre caractéristiques du bonus Parfait ; les autres gardent +2 %. Test dans tests/forgemagie.test.js.

## 1.0.29 « Un air pour chaque menu »

Demande de Mathis (fil « Musique et sons du jeu », 14/10/2026) : « rajoute des nouvelles musiques pour les menus qui n'en ont pas, avec un thème plus orienté DOFUS 3 ». js/musique.js : instruments d'orchestre (`strings` pupitre de cordes à quatre archets désaccordés, `strl` violons en mélodie, `vln`, `cb`, `harp`, `cel`, `clar`, `fhorn`) et percussions (`bdrum`, `swell`, `tri`, `sroll`), niveaux mesurés hors ligne ; 13 airs (`monde`, `cles`, `defi`, `heros`, `sac`, `phenix`, `quetes`, `succes`, `biblio`, `carnet`, `champions`, `strateges`, `idees`), chacun avec son tempo, sa mesure et son instrument principal, volume aligné sur les airs déjà en jeu (sonie pondérée), écart vérifié avec les 35 autres. js/ui.js : `MUS_PAGE` couvre tous les menus ; Monde joue `monde`, la vue d'une zone joue l'air de la zone, Donjons `cles`, Encyclopédie `biblio`, Quêtes `quetes` et Succès `succes`. L'accueil et la page Combat gardent l'air de la zone de chasse.

## 1.0.28.1 « Brisage sans gel »

Retour de Mathis (14/10/2026, « briser des items fait aussi un gros freeze »). Mesures (Chromium, partie de test : 950 objets dans le sac, 13 héros niveau 180) : avant 1.0.24.3, ouvrir le Brisage prenait 72 s et chaque objet brisé 73 à 82 s (plan d'équipement de tous les héros recalculé à chaque objet en moins, voir 1.0.24.3) ; en 1.0.27, 0,15 à 0,22 s par clic (toute la page Forgemagie redessinée). Maintenant `brisageParts()` (js/ui.js) donne les morceaux de la page et `brisagePatch()` ne remplace que ce qui a changé depuis le dernier dessin (`brLast`) : barre de sélection, compte d'objets, listes des filtres si une panoplie disparaît, et dans la liste les seules lignes modifiées (repérées par `data-k`). Clics `brtog`, `brall`, `brnone`, `brask`, `brone`, `cancel`, `break`, `brgo`. Cocher : 0,02-0,03 s ; briser un objet : 0,08-0,13 s mise en page comprise. Vérifié : après chaque suite de clics, la page est identique à un redessin complet (PC et téléphone). `grpItems` calcule une seule fois la clé d'un objet.

## 1.0.28 « Thème d'Halouine »

Demande de Mathis (« Créer un thème d'halloween », 14/10/2026), choix 1A 2A 3A 4C 5B sur maquette. Du 24 octobre au 3 novembre (même période que le Cadre d'Halouine, `E.halWin` dans js/systems.js), `applyHal()` (js/ui.js) pose `data-hal="on"` sur `<html>` : palette Citrouille par-dessus Émeraude ou Nuit violette, citrouille près du logo (en bas sur téléphone), chauves-souris dans la barre du haut, toiles d'araignée dans le coin des panneaux (SVG en data URI, css/style.css), braises (`#halfx`, hors de `#main`, positions fixes) seulement avec les animations complètes. Le thème arrive et part tout seul (vérifié chaque seconde). Options › Affichage › Ambiance d'Halouine (`S.settings.halouine`) pour le couper, ligne visible seulement pendant la période. Panel de test : « Thème d'Halouine : Forcé ». Le Bal d'Halouine de la 1.0.26 (5B) suit le thème (`musEvent` passe par `halOn()`) : même période, forçage compris, et couper l'ambiance coupe aussi cet air. `window.IDLUS_HALOUINE()` dit si le thème est affiché.

## 1.0.27 « Choix d'objet sans gel »

Retour de Mathis (14/10/2026, « tjrs des gros freeze quand je clique sur un slot d'items équipés »). Mesures (Chromium, partie de test : 950 objets dans le sac, 8 héros niveau 160 équipés) : un clic sur un emplacement prenait 0,23 à 0,36 s quand le sac venait de changer (le plan d'équipement du héros, `gearPlan`, était recalculé d'un bloc pour les flèches vertes et le « Meilleur choix »), puis toute la page Équipe était redessinée. Maintenant : `planView(c)` rend le dernier plan connu et demande le nouveau en priorité au calcul en coulisses (`planHot`, tranches de 12 ms) ; quand il arrive, seule la fiche (`#fiche`) se redessine. Les clics `slot`, `pmore` et `pgrp` ne redessinent que la fiche (`ficheOnly`). Score de l'équipement actuel calculé une fois par ouverture (`gainFor(..., base)`). Résultat : 0,08 à 0,10 s par clic, même liste, mêmes flèches et même « Meilleur choix » une fois le plan à jour. « Équiper au mieux » attend toujours le plan à jour (`gearPlan`).

## 1.0.26 « Une musique par zone »

Choix de Mathis 1A 2A 3A 4A 5A 6B 7A (fil « Musique et sons du jeu », 14/10/2026, maquette d'écoute des 35 airs). js/musique.js : 31 airs de plus écrits en notation courte (`song()`), un genre par air, 25 instruments de plus (niveau de chaque instrument mesuré hors ligne), réverbération et écho par air ; les 4 airs de la 1.0.22 sont inchangés. js/ui.js : `musPlace()` choisit l'air (page du Havre-Sac : événement, sinon nuit de 21 h à 7 h, sinon boîte à musique ; pages `MUS_PAGE` ; Songe actif ; donjon, salle du boss à part ; sinon zone de chasse `MUS_ZONE`, Bonta et Brâkmar selon la sous-zone `MUS_SUB`), fondu de 2 s d'un air à l'autre. 6B : les airs d'événement jouent seulement au Havre-Sac, jour et nuit. Juke-box (Options › Sons) : `S.settings.snd.juke` (« zone » ou « fixe ») et `fix` remplacent `tH`, `tD`, `tV` ; « Écouter » joue un air tant que la fenêtre est ouverte.

## 1.0.25.11 « Tenues verrouillées »

Demande de Mathis : enregistrer une tenue (Héros › Tenues) verrouille ses objets. `E.syncGearLocks` (js/engine.js) pose `locked` + `glock` sur chaque objet rangé dans une tenue et retire le cadenas des objets marqués `glock` qui ne sont plus dans aucune tenue (Écraser, ✕) ; un cadenas posé à la main reste. Appelé à l'enregistrement, à la suppression et au chargement (tenues déjà enregistrées). Le bouton cadenas refuse de retirer un verrou de tenue et le détail de l'inventaire affiche le nom de la tenue. La fusion de légendaires refuse une copie rangée dans une tenue. Test : tests/tenues.test.js.

## 1.0.25.10 « Récolte et Équipe sans saut »

Suite du choix de Mathis 3A (fil « Nettoyage du code », « Go ») : la boucle du jeu passe aussi la Récolte (`renderMetiers(soft)`, toutes les 4 s) et la liste de l'Équipe (`#teamtop` / `#tlist`, toutes les 4 s) en mise à jour ciblée `morphTo` au lieu de `innerHTML`. `renderMetiers(soft)` ne fait la mise à jour ciblée que si la page affichée est la même (`ui.plKey`), sinon redessin complet comme avant (`keepList`). Vérifié dans Chromium (PC 1280 et téléphone 390, annonce admin affichée) : même DOM qu'un redessin complet sur Récolte, Artisanat et Équipe après un changement d'état ; dans la vraie boucle les éléments restent les mêmes et le défilement est gardé. Les quatre pages que la boucle du jeu redessinait en entier (accueil, Quêtes, Récolte, Équipe) sont toutes passées en mise à jour ciblée.

## 1.0.25.9 « Vérification plus juste »

Choix de Mathis 1A 2A (fil « en vérif », 14/10/2026). Le serveur (`ladder_from_save`, supabase/classements.sql) met un joueur « en vérification » si son niveau d'équipe monte de plus de 60 niveaux + 1 par minute depuis l'envoi précédent. Simulation : un héros niveau 60 avec 7 recrues niveau 1 gagne ~77 niveaux en 2 min au Sablier ×3 (limite 62), ~84 en 5 min sans Sablier (limite 65) : une coupure de connexion pendant le jeu suffisait à le signaler. Nouvelle limite : 120 niveaux + 15 par minute (2 min : 150, 10 min : 270). Une partie retouchée (héros mis au niveau 200) saute de centaines de niveaux et reste repérée. Règles des métiers et du temps de jeu inchangées (2A).

## 1.0.25.8 « Jeu fluide avec une grosse banque »

Retour d'un joueur relayé par Mathis (14/10/2026, « je lag bcp sur tous les onglets … c ptet lié à ma banque »). Mesures (Chromium, partie de test : 2 376 ressources en banque, 900 objets dans le sac, coffre plein, 13 héros niveau 180, un objet toutes les 2 s) : avant 1.0.24.3, un gel de 58 s sur l'Accueil ; depuis, aucune tâche longue sur Accueil, Équipe, Défi, Kolizéum, Encyclopédie. Restait : textes du haut réécrits à chaque tour de boucle (120 ms) même inchangés, d'où une remise en page complète 8 fois par seconde (setTxt) ; estimation de la bourse du Défi (defiSim complet, ≈ 0,5 s) faite au repos par pas (defiEstimate) ; E.koliChanceAsync rend la main au milieu d'un combat (un combat = 30 à 50 ms d'un bloc) ; plan d'équipement en coulisses au plus toutes les 20 s par héros (PLAN_GAP).

## 1.0.25.7 « Pages qui ne sautent plus »

Choix de Mathis 3A (audit du code, fil « Nettoyage du code ») : la boucle du jeu (`loop`, js/ui.js) redessinait l'accueil (Havre-Sac, `ui.home` « apercu ») et les Quêtes en entier toutes les 3 s (`innerHTML`), ce qui remettait à zéro défilements, champs et listes ouvertes. Nouveau `morphTo(m, html)` (js/ui.js, exposé en `DX.morph`) : compare le nouveau HTML à la page et ne touche que les textes, attributs et éléments qui changent (même balise et même `id` à la même place = élément gardé ; `<details open>` ouvert à la main gardé ; champ ou liste déroulante qui a le focus intouchés ; champs libres sans `data-act` gardent leur saisie, comme `repaintKeep`). `renderHome(soft)` (le HTML vient maintenant de `homeHtml()`, ancien `renderHomeInner`) et `QUI.render(main, soft)` / `renderQuests(soft)` : `soft` seulement depuis la boucle ; un clic redessine toujours en entier. Vérifié dans Chromium (PC 1280 et téléphone 390) : sur 15 pages et sous-pages, morph donne exactement le même DOM qu'un redessin complet, et 420 passages d'une page à n'importe quelle autre aussi ; dans la vraie boucle, les éléments de l'accueil et des Quêtes restent les mêmes et le défilement est gardé. Restent à passer en mise à jour ciblée : Récolte et liste de l'Équipe (4 s).

## 1.0.25.6 « Panoplies de boss »

Chaque pièce d'une panoplie au nom d'un boss de donjon (Minotot, Blop Multicolore Royal, Strigide…) tombe sur ce boss, au lieu du donjon voisin qui donnait le plus d'ingrédients. 71 panoplies corrigées.

## 1.0.25.5 « Toutes les coiffes et capes »

Mathis (14/10/2026, « ça ne fonctionne pas pour tout. Revérifie chaque item »). Seules les 64 coiffes et capes d'ITEM_SKINS (js/looks.js) se dessinaient sur le héros. Vérification des 569 : l'API look de DofusDB (jeton par objet) connaît 542 objets ; chaque rendu comparé au héros nu (539 changent le dessin) ; les 64 apparences connues comparées au pixel près au rendu DofusDB : 57 justes, Piou Jaune et Vert inversés (cape 168/170, chapeau 283/284, corrigés), Ailes en bois, Coiffe du Koulosse et Casque de Boufbowl faux (retirés, dessinés par DofusDB). `lookUrl` (js/ui.js) dessine toute coiffe ou cape sans apparence connue par le jeton DofusDB (tête et couleurs d'origine de la classe), sauf `LOOKS.NO_LOOK` (30 : Coiffe et Cape Invisibles, Bandana de Mama Ayuto dessiné vide, 27 objets récents inconnus de DofusDB), marqués « Invisible » dans la garde-robe. Jetons DofusDB gardés 7 jours dans le navigateur (`idlus-looktok`). Liste complète : verif-coiffes-capes.csv dans les fichiers du projet.

## 1.0.25.4 « Code allégé »

Choix de Mathis 2A (audit du code, fil « Nettoyage du code »). Aucun changement pour les joueurs : 252 règles de style jamais utilisées retirées de `css/style.css` (511 → 490 Ko ; classes absentes du code, vérifiées une à une, dont l'ancienne Expédition `xp-*`, l'ancienne fiche `hr-*`/`fiche*`, `dfhome`) et 7 sélecteurs allégés ; vérification dans Chromium : mêmes styles calculés avec l'ancienne et la nouvelle feuille sur toutes les pages, PC 1280 et téléphone 390. `defiHomeCard`, `defiLeftTxt` et `logoImg` (jamais appelés) retirés de js/ui.js. builds.js, codes.js, fiches.js et idees.js réutilisent l'échappement `h` du jeu au lieu de leur copie. js/chat.js : plus de renvoi `?testeur=1` vers /beta/ (fermée). `test-serveur.html` (test du déménagement OVH) rangé dans `tools/serveur/`.

## 1.0.25.3 « Commandes renouvelées »

Les commandes d'artisans déjà livrées (parties d'avant la 1.0.24.1) sont remplacées à l'ouverture (refill dans js/vie.js), jusqu'à 10 par jour.

## 1.0.25.2 « Mes builds »

Mathis (14/10/2026, « avoir un onglet "mes builds" et augmente la limite à 30 builds par compte »). Page Communauté › Builds : onglets « Tous les builds » / « Mes builds n/30 » (`U().bdTab`, js/builds.js). « Mes builds » liste ses builds publiés sans filtre (builds_list p_sort 'mine', jusqu'à 30 d'un coup), avec un compteur, « Publier un build », et sur chaque carte le héros relié (« Mettre à jour depuis … » s'il a changé) et « Supprimer ». Le tri « Mes builds » du menu disparaît. Limite de publication 10 → 30 (supabase/builds.sql, build_publish). Test dans tests/online.test.js.

## 1.0.25.1 « XP/h en donjon »

Mathis (14/10/2026, « afficher l'xp/h quand on enchaîne les donjons, de la même façon que le farm d'une zone »). `S.dungeon.cs` cumule durée, combats, XP, kamas, ressources, objets, poussières de stasis et donjons finis sur l'enchaînement (passé à la course suivante dans `endFight`, js/engine.js) ; `E.dgChainRate` donne les taux par heure. Affiché dans l'encadré du Havre-Sac (tuiles XP/h, kamas/h, donjons/h, poussières/h), sous le titre de Combat et en haut de la fiche du donjon. Défi du jour exclu.

## 1.0.25 « Renaissance des métiers »

Un métier d'artisanat ou de forgemagie au niveau 200 peut renaître (10 fois au plus, 1 million de kamas × le numéro de la renaissance). Artisanat : +30 % d'XP par fabrication et un plancher de jet relevé de 10 % par renaissance, jets parfaits à la X. Forgemagie : +30 % d'XP par rune qui passe, +1 point de succès critique et −0,5 point d'échec critique par renaissance (pas sur les runes Ga). Titres « Artisan renaissant », « Main d'or », « Maître éternel », ornement « Enclume du Phénix », succès « Sept vies ». Les classements des métiers trient par renaissance puis niveau, et l'XP de la semaine compte toutes les vies (supabase/classements.sql, supabase/guildes.sql). Test tests/renmetiers.test.js.

## 1.0.24.5 « Recettes instantanées »

Mathis (14/10/2026, « dès que je swipe de recette ou que je modifie les qt de craft », PC Chrome). Sur PC, les actions recsel / recqty / recqtyd ne font plus render() de toute la page : recPanel() redessine seulement le panneau de la recette et la ligne sélectionnée (≈ 65 ms → 12 ms par clic sur la partie de test). Le téléphone gardait déjà la fiche seule.

## 1.0.24.4 « Places libres cliquables »

Une place vide de pièce (« + » de « Ma maison » et de la page Havre-Sac) se clique même sans meuble à placer : fenêtre avec les meubles de la pièce, leur bonus, où les trouver et un bouton pour y aller ; infobulle au survol sur PC. Publiée en 1.0.24.2 (32f124d), effacée par 4b069c1 (envoyé depuis une copie d'avant), rétablie telle quelle.

## 1.0.24.3 « Métiers sans lag »

Mathis (14/10/2026, « les métiers de craft me font lag de zinzin »). Cause : chaque nouvel objet dans le sac (fabrication, butin) invalidait le plan d'équipement de tous les héros (gearPlan, pastille « Meilleur équipement dispo » du menu Héros, recalculée à chaque affichage) ; avec ~950 objets et 8 héros, un seul affichage prenait 88 s dans Chromium. gearPlan calcule maintenant le score de chaque objet et de chaque palier de panoplie une fois par plan, évalue chaque essai par différence, n'essaie plus au-delà de 2 exemplaires identiques et saute les essais de panoplie sans pièce posée (plans identiques vérifiés sur la même partie) ; teamAlerts le fait au repos (requestIdleCallback, par panoplie essayée). Artisanat : recettes par métier rangées une fois (recipesRaw), place du sac comptée une fois, pastilles des métiers sans liste complète (recCanN), score porté mis en cache (curScore). Affichage d'un métier : ~100 → ~40 ms.

## 1.0.24.2 « Coiffes et capes visibles »

Mathis (14/10/2026, « les 37 coiffes et 27 capes ne sont pas visibles actuellement », carte « DofusDB partout »). Le moteur de rendu d'Ankama (static.ankama.com/dofus/renderer) répond 403 aux images demandées depuis idlus.github.io : les héros avec une coiffe, une cape ou des couleurs choisies retombaient sur l'image locale. `lookUrl` (js/ui.js) envoie la même description d'apparence à renderer.dofusdb.fr/look (tête, couleurs, coiffe, cape), qui l'accepte depuis le jeu et se met en cache longtemps ; cache des images renouvelé (media-v10) pour oublier les réponses 403 gardées.

## 1.0.24.1 « 10 commandes par jour »

Une commande d'artisan livrée est remplacée aussitôt, jusqu'à 10 livrées par jour (E.CMD_DAY_MAX, js/vie.js) ; primes à 3 (bois ou argent) et à 10 (Coffre en or). Retour de la boîte de la 1.0.23.1 effacée par la 1.0.24.

## 1.0.24 « Boutique du Kolizéum »

Mathis (14/10/2026, « réajuste le prix des galets dans le koli et rajoute de nouveaux produits dans la boutique », maquette puis « 1c, 2a mais avec des prix plus haut, 3 2h par jour, 4a, 5a, 6a mais beaucoup plus cher, 7b »). Simulation (tools/koli_kz_sim.js, adversaire Conseillé contre les Fantômes) : 2,3 à 2,8 Kolizetons par combat (1,7 à 2,1 en auto), soit ≈ 25 par jour avec les seuls tickets offerts, ≈ 65 pour un joueur régulier en auto, ≈ 100 pour un gros joueur. Galets ×10 (20 à 60 ; la reprise des Galets d'avant la 1.0.6 garde l'ancien prix, champ `paid`). Onglets Progression (Sablier 1 h à 60, 2 par jour ; Trousseau de clés à 40, clé d'un donjon débloqué au choix, 3 par semaine ; Potion de Savoir 60, Cristal de Forgemagie 40, Fiole 10, Pierre d'âme 6) et Havre-Sac (Statue du Gladiateur +2 % d'XP, Bourse du Kolizéum +2 % de kamas, 350). Titres « Briseur de cotes » 250 et « Maître de l'arène » 600, ornement « Écusson du Kolizéum » 450, Coffre en obsidienne 800. Limites par jour / semaine : `it.day`, `it.week`, `S.shopLim`, `E.shopWeekLeft` ; clés : `it.key`, `E.shopKeys`, 5e argument de `E.buyShop`.

## 1.0.23 « Builds partagés »

Mathis (14/10/2026, « un menu pour partager nos builds … un peu comme sur le site Huzounet », maquette puis réponses 1A à 17A). Page Communauté › Builds (js/builds.js) : cartes (héros dessiné par DofusDB avec coiffe, cape et bouclier du build, objets, Dofus, ❤, vues), filtres classe / tranche de niveau / élément / budget (calculé depuis le prix des ressources) / recherche d'objet, de Dofus ou de titre, tris semaine / nouveautés / meilleurs / vues / favoris / mes builds, bandeau « Build de la semaine ». Fiche : poupée, caractéristiques aux jets moyens (sans les bonus de compte), panoplies, passifs des Dofus, « Comparer avec mon héros », Appliquer / Liste de courses / Copier le code, Signaler. Publication depuis la fenêtre « Partager le build » (compte Discord, 10 builds, mise à jour en un clic quand le héros change, `c.bd` et `c.bdH` dans la sauvegarde). Serveur : supabase/builds.sql (tables builds, build_likes, build_views, build_reports ; RPC builds_list, builds_me, build_publish qui relit le code du build côté serveur, build_delete, build_like, build_view, build_report caché à 3 signalements, adm_builds et adm_build_set pour l'onglet Builds du panel admin). Titre « Théorycrafteur » à 25 ❤. Test dans tests/online.test.js.

## 1.0.22.2 « Un logo par meuble »

Chaque meuble de la maison a son propre logo (35 SVG dans assets/ui/meubles, style des coffres), visible dans la boutique, les tuiles de « Ma maison », les meubles à placer, les pièces et le catalogue. Les trophées de boss gardent le portrait du boss.

## 1.0.22.1 « Recherche dans l'Encyclopédie »

Une barre de recherche sous les onglets de l'Encyclopédie filtre l'onglet ouvert (monstres et butins, familles, boss et donjons, équipements de tous emplacements et niveaux, trophées de zone), sans accents ni majuscules, avec une croix pour vider et un message quand rien ne correspond.

## 1.0.22 « Musique et sons »

Musique composée pour Idlus (Taverne d'Astrub en chasse, Profondeurs du donjon, Boîte à musique au Havre-Sac), jouée par le navigateur (js/musique.js, Web Audio, aucun fichier). Bulle « Jouer en musique ? » une fois, pause quand l'onglet est caché, icône haut-parleur à côté des Options, sons « Bois et cristal » et clic sur les boutons importants, réglages dans Options › Sons.

## 1.0.21.3 « Logos des meubles »

Les lignes « Meubles » et « Trophées de boss » de « Ma maison » (et les tuiles, et la page Havre-Sac) ont de vraies icônes : commode en bois et coupe dorée, dans le style des coffres.

## 1.0.21.2 « Chat sans message perdu »
Le test du chat (tests/online.test.js, « mention mal surlignée ») échouait sur main : 1,5 s après l'envoi d'un message, js/chat.js relit le salon et remplaçait la liste, ce qui effaçait les messages reçus en direct pendant ce temps (en jeu aussi, jusqu'au rechargement suivant). `keepLive` garde les messages plus récents que la liste relue, à l'envoi, au rattrapage et au rechargement.

## 1.0.21.1 « Absence en donjon »

Hors ligne, un donjon ne continue pas : l'équipe chasse dans sa dernière zone de chasse. Le résumé « Pendant votre absence » le dit et nomme la zone.

## 1.0.21 « Havre-Sac en accueil »
L'accueil est le Havre-Sac : bandeau « Havre-Sac de <héros> » avec les bonus en pastilles, bloc « Ma maison » (une tuile par pièce, amélioration sur place, meubles placés, places libres) sous « Aujourd'hui », trois lignes (meubles à placer, trophées de boss, boutique) qui ouvrent la page détaillée ; onglet Accueil renommé Havre-Sac, plus d'entrée Artisanat › Havre-Sac. Choix de Mathis 1A 2B 3A.
## 1.0.20 « Trophées passifs »
Mathis (13-14/10/2026, propal « trophées de zone », réponses 1A 2A puis 1B 2A 3A 4A 5A ; idée présentée dans le forum #idées). Un trophée de sous-zone (S.trophies) ne s'équipe plus : `E.equip` le refuse, `checkHunt` ne crée plus d'objet et émet `trophy` (fenêtre « Nouveau trophée »), et au chargement les objets `trophee_*` portés ou en sac sont retirés (le trophée reste acquis). `E.trophyZoneMult` (js/engine.js) : +3 % d'XP, de butin et de kamas par trophée de la région chassée (hors donjon et Songe), hors plafond, appliqué avec `E.zoneRew` et au multiplicateur de butin. `E.trophyVitrine` : Vitalité et Sagesse des 6 meilleurs trophées ajoutées à tous les héros dans `E.charStats` (simulation : autant de PV qu'en portant les trophées, +583 Vitalité au niveau 70). Emplacements renommés « Dofus ». UI : onglet Trophées de l'Encyclopédie, bandeau de région et compteurs sur 250 sur la page de sous-zone, ligne dans « Mes bonus ». Test tests/trophees.test.js.

## 1.0.19.1 « Havre-Sac réparé »
Mathis (14/10/2026 : « le havre sac ne fonctionne pas chez certain joueurs »). Depuis 1.0.16, `E.bonusParts` (js/systems.js) renvoie une source `dofus` (Dokille pour le butin, Argenté pour les kamas) que le cadre « Mes bonus » (`BSRC`, js/ui.js) ne connaissait pas : la page plantait pour les joueurs dont un héros de l'équipe porte l'un de ces Dofus. Source ajoutée, et `bsrc()` donne un libellé neutre à toute source inconnue. Test dans tests/smoke.test.js.

## 1.0.19 « Métiers comme dans DOFUS »
Mathis (14/10/2026 : « je suis level 30 tailleur mais je peux craft des objets lvl 80 »), choix 1B puis 1A 2A 3A. `E.craftReq` (js/engine.js) = niveau de l'objet (0.1.14.4 à 1.0.16 : le tiers). Pour garder le même effort par objet, `E.craftStep(job)` vaut 3 pour les métiers d'objets (la meilleure recette ≈ 1/3 de niveau ; métier 200 en ~660 fabrications et ~64 000 ressources, contre 640 fabrications et ~71 000 ressources avant pour le métier 66 ; simulation /mnt/project-files/nerf-recettes/metier-niveau-objet/sim2.js) et 10 pour le Bricoleur (inchangé, ses recettes étaient déjà au niveau du métier). Baisse « trop facile » : `E.craftFall(job)`, 30/90 niveaux pour les objets (la même règle qu'avant comptée en niveaux d'objet), 10/30 pour le Bricoleur. Conversion des parties (`E.craftObjConvert`, appelée par `E.deserialize` quand `S.craftObj` manque ; les parties neuves ont `craftObj: 1`) : chaque métier d'objets passe à min(200, 3 × niveau + 2), soit exactement les mêmes recettes, avec la même part de la barre d'XP ; un métier jamais monté reste au niveau 1 ; fenêtre de migration pour le joueur. Serveur (supabase/classements.sql) : le résumé envoyé porte `cobj` ; colonne `ladder.jobs_cobj` ; le premier envoi converti ne compte pas dans la semaine (le gain de la semaine est gardé), n'est pas vérifié et ne donne pas de « Premier » ; un vieil onglet pas converti ne touche plus aux métiers ; vérification de vitesse portée à 150 niveaux en 10 min ; `public.jobs_shown` montre convertis, dans lb_jobs et lb_jobs_week, les comptes pas encore revenus (rien n'est modifié en base). Testé sur une base PostgreSQL locale. Fiches joueurs (admin) : métiers montrés convertis.

## 1.0.18 « Panoplies complètes »
Choix de Mathis après l'audit des panoplies (maquette https://claude.ai/artifact/1sVH8YWiJxz6dHmkoNrC5C, réponse 1A 2B 3A). `tools/build_data.py` n'avait gardé que les recettes à 2 ingrédients absents au plus et jamais les faux : 60 panoplies avaient un dernier bonus impossible. `tools/build_pieces.js` récupère sur DofusDB les 79 pièces manquantes de ces panoplies et les 5 autres faux de DOFUS à recette (13 faux en tout, Jugement de Thanatena exclu car légendaire du Songe), avec leur recette DOFUS sans les ingrédients absents d'Idlus (`craft.simpl` = nombre retiré), et écrit `js/pieces.js` ; `js/data.js` les ajoute aux objets. Les Bottes de Stroud (sans recette) tombent sur les monstres de la Ceinture de Stroud à la même chance. Ensuite `tools/build_armes.js` (dégâts des armes) et `tools/build_drops.js` (drop des équipements, 1.0.15) les prennent comme les autres ; pour cette version, seules les lignes des 84 nouveaux objets ont été ajoutées à `js/drops.js`, les chances des autres équipements ne bougent pas. Caractéristiques et bonus de panoplie inchangés (3A). `js/pieces.js` fait partie du paquet du serveur (`tools/build_server.js`). Test : `tests/pieces.test.js` ; `tests/songe.test.js` fait jusqu'à 3 essais du Rêve (le résultat dépendait du nombre de tirages de butin).

## 1.0.17.1 « Bon donjon »
Bug signalé par un joueur (relayé par Mathis) : dans la fiche d'un donjon ouverte depuis la recherche, choisir une stasis ou un nombre de donjons à enchaîner rouvrait le donjon vu juste avant. La fiche (`dungeonSheet`, js/ui.js) retient maintenant elle-même son donjon (`dgPick`), et les boutons de stasis et d'enchaînement portent l'identifiant du donjon. Test ajouté dans tests/smoke.test.js.

## 1.0.17 « Hôtel de vente façon DOFUS 3 »
Demande de Mathis (« améliore l'hdv pour qu'il soit comme sur dofus 3 », réponses 1A à 9A sur la maquette). `js/market.js` : onglet Acheter refait (arbre de catégories, tableau ×1 / ×10 / ×100 + prix moyen triable, ligne choisie ouverte en dessous, filtres niveau / caractéristique / panoplie / « À ma portée » calculés sur l'appareil), courbe 7 / 30 jours avec volumes, repères ±15 % autour du prix moyen, prix conseillé à la vente, « Acheter une quantité » (lots les moins chers combinés), favoris (`S.hdv.fav`), « Mes ventes et achats » (En vente / Vendus / Achats) avec pastille dans le menu (`MARKET.newSales`, journal local, rien de plus envoyé au serveur). Serveur (`supabase/hdv.sql`) : fonctions en lecture seule `hdv_market`, `hdv_history`, `hdv_bought` et `hdv_fold` (recherche sans accents), index `hdv_sales_buyer` ; `hdv_search` et `hdv_stats` gardées pour les anciennes versions du jeu.

## 1.0.16 « Passifs des Dofus »
Demande de Mathis (« un passif unique pour chaque Dofus », réponses 1A 2A 3A 4A 5A puis 1B 2A 3A sur la maquette). `js/dofusp.js` donne à chacun des 31 Dofus un passif (`E.DOFP_LIST` : nom, texte, valeur, famille, déclencheur, rôle conseillé) qui s'ajoute à ses caractéristiques. Branché dans `js/engine.js` (début de combat, coups donnés et reçus, soins, mort d'un allié, invocations, XP) et `js/systems.js` (kamas et butin d'équipe une seule fois, dans les plafonds). Éveil des Dragons : les 6 primordiaux sur un héros renforcent leurs passifs de 25 % (`E.DOFP_RESO`). Kolizéum à moitié (`E.DOFP_PVP`), passifs copiés dans l'instantané de défense. Journal de combat seul (ligne dorée pour les passifs marquants). Interface : encadré « Passif », panneau « Passifs des Dofus » sous le héros, nouveau choix du Dofus, filtre par famille dans Quêtes › Dofus. Aucun effet sur `E.dofusDrop`. Fonction serveur : `dofusp` ajouté à `tools/build_server.js`. Test : `tests/dofusp.test.js`.

## 1.0.15.1 « Reliquats remis à zéro »
Choix de Mathis après la 1.0.14.3 : au chargement, `E.deserialize` (js/engine.js) remet à 0 le reliquat (`it.well`) de tous les objets une seule fois (drapeau `S.wellReset`), caractéristiques inchangées.

## 1.0.15 « Tout se drope »
Demande de Mathis (« tous les stuffs droppables, un peu comme DOFUS 3 », réponses 1A, rareté ×15, 3A 4A 5A 6A 7C sur la maquette). `tools/build_drops.js` fait jouer au vrai moteur une heure de chasse dans chaque sous-zone et un passage de chaque donjon, puis écrit `js/drops.js` : chaque équipement fabricable tombe sur les monstres de la sous-zone qui donne ses principaux ingrédients (ou sur le boss quand ses ingrédients viennent surtout de lui), avec une chance par héros réglée pour que droper un objet précis prenne environ 15 fois le temps de chasse de ses ingrédients (bonus de butin de l'équipe comptés une seule fois). Les objets sans recette gardent leurs drops DofusDB. `js/engine.js` remplace les drops DofusDB par ces tables (gardés dans `m.dbItems` pour la rareté de l'HdV), `E.ITEM_DROP_SCALE` = 1, un tirage par héros, `E.bossDropMult` (×1 à ×3,25 selon la stasis) et l'annonce `dropit` pour un équipement jamais obtenu. Dofus, légendaires et trophées exclus. Test : `tests/drops.test.js`.

## 1.0.14.3 « Reliquat corrigé »
Forgemagie : une rune qui passe consomme le reliquat de l'objet (comme dans DOFUS) ; on ne peut plus remplir le reliquat à l'infini en faisant baisser puis remonter une caractéristique. Objets déjà forgemagés inchangés.

## 1.0.14.2 « Menu de la poussière »
Demande de Mathis (« un menu quand on clique sur la poussière », maquette https://claude.ai/artifact/BZJZ8paM4NVqbPKR4qkr9Z, réponse 1A 2A 3A 4A). La pastille de poussière de la barre du haut (`#dustchip`, js/ui.js `statusHtml`) devient un bouton visible aussi au téléphone ; elle ouvre `#dustpop` (`dustOpen`/`dustMenuHtml`), fenêtre accrochée sous la pastille sur PC et pleine largeur au téléphone, fermée par ✕, Échap ou un clic ailleurs, rafraîchie avec la barre du haut quand la poussière, les kamas ou les parchemins changent (`dustRefresh`). Dépenser : 6 boutons `craftscroll` (prix `E.scrollCraftCost`), Idoles (`idolSheet`), Pierre d'âme et Parfum de pistage (action `dustgo` vers la recette du Bricoleur). Gagner : donjons en stasis, coffres, Défi du jour, Kolizéum, Songe/guilde/chasses. Styles `.dm-*` en fin de css/style.css.

## 1.0.14.1 « Clés un peu plus rares »
Demande de Mathis (« baisser un peu le taux de drop des clés de donjon »). `E.KEY_DROP_SCALE = 0.7` (js/engine.js) multiplie la chance de clé des monstres de chasse (et le rythme affiché par `E.resRateH`). Simulation (bon équipement, sans Double gain, 4 h par zone, 4 sous-zones à donjon par niveau), clés par heure avant → après : niv. 50 : 29 → 21 (4 héros), 36 → 23 (8) ; niv. 100 : 43 → 30, 68 → 47 ; niv. 150 : 55 → 40, 97 → 66 ; niv. 200 : 57 → 41, 102 → 72. Clés de quêtes, commandes et récompenses inchangées.

## 1.0.14 « Cadres spéciaux »
Demande de Mathis (question 2B de la maquette des cadres). Le portrait rond `.head` porte `data-fr` (`E.heroFrame` dans js/systems.js : cadre spécial choisi, sinon feu si rené, sinon métal du niveau). `E.SFRAMES` liste 9 cadres spéciaux avec leur condition, `E.setFrame` / action `setFrame` enregistre le choix (`c.frame`). Choix dans la feuille Apparence (`frameHtml` dans js/ui.js). Le cadre du Kolizéum reste acquis après la remise à zéro de la semaine (`S.unlocks.frKoli`), celui d'Halouine se débloque en gagnant un combat du 24/10 au 3/11 (`S.unlocks.frHal`). Styles en fin de css/style.css.

## 1.0.13 « Interface plus nette »
Demande de Mathis (maquette https://claude.ai/artifact/VnzZRvd1troVA6gjeakeS9, réponse 1A 2A 3A 4A 5A 6A 7A). Barre du haut : libellés Options/Admin/« tués »/« en ligne » retirés au profit des icônes, zone en `.st-wt` raccourcie. Annonce : une ligne partout (`-webkit-line-clamp:1` sur `.atx`, « Lire la suite » géré par `annClip` de chat.js). Menu de gauche : rangées de 27 px. Menu du téléphone : 4 colonnes. Onglets `.subtabs` / `.catchips` au téléphone : une ligne défilante, position gardée par `tabsKeep` (ui.js, clé page + rang de la rangée, observateur sur #main). `deltaHtml` : verdict par `gainFor` + 4 gains / 4 pertes en colonnes (`.cmpbox`). Bulle `.chmin` sur PC : sans aperçu ni pastille d'événement.

## 1.0.12.9 « Forgemagie pour tous »
Demande de Mathis (« ne pas bloquer les métiers de forgemagie, enlever la condition des métiers de craft »). `E.fmLearned` (js/systems.js) renvoie toujours vrai : Costumage, Joaillomage, Cordomage, Forgemage, Sculptemage et Façomage sont ouverts dès le départ, sans le niveau 65 du métier d'artisanat lié. Textes de l'atelier et de l'étape « Briseur de runes » de la quête principale mis à jour ; niveaux et XP déjà gagnés inchangés.

## 1.0.12.8 « Grand nettoyage »
Demande de Mathis (« B » : tous les points restants de l'état des lieux du 13/10, /mnt/project-files/audit-bugs/). 46 points corrigés en 4 groupes, le 39 était déjà réglé (marge basse du bouton du chat) et le 29 l'était par la 1.0.10.3. Recherches : `E.searchNorm` / `txtHas` (sans accents, œ/æ) dans les succès, l'Encyclopédie, l'inventaire, les ressources, les panoplies, les recettes, la forgemagie et le brisage. Fiche d'objet et de ressource en fenêtre sous 861 px. Grimoire au doigt : fiche puis « Ajouter à la barre ». Panoplies actives = palier atteint, paliers impossibles signalés (60 panoplies, affichage seulement). Recherche de l'inventaire différée de 150 ms. Chat : brouillons gardés (panel admin, téléphone), bandeau d'annonce sur 2 lignes au téléphone, menu de pseudo au-dessus, compteur qui décompte ; de 1280 à 1599 px chat ouvert, le menu de gauche passe en icônes ; barre du haut sur une ligne connecté (requête de conteneur). `navBadges` : une seule pastille sur Héros. Kolizéum : réponse `ok` sans `opps` = erreur, plus de relance en boucle ; cadence affichée (4 s, 10 s en ligne) ; une colonne sous 1150 px et de 1100 à 1550 px chat ouvert. HdV et guilde : message de panne avec Réessayer, « Acheter » grisé sans kamas, écart plafonné à 99 %. `deNom` (élision « d'Auditeur »). Emblème Vulkania ajouté à `tools/gen_ornements.js`. Bulles de découverte : anneau redonné après chaque redessin, bulle dans le menu sur PC, « Relecture ». Harnais d'audit : écran « Choisis ta partie » et serveur OVH coupé.

## 1.0.12.7 « Recrues au niveau 1 »
Demande de Mathis (« quand on recrute un nouveau héros il soit forcément lvl 1 »). `E.recruit` (js/engine.js) crée la recrue au niveau 1 au lieu de la moitié du niveau du meilleur héros ; la fiche de recrutement l'annonce. `S.recLv` compte toujours le niveau donné (1), le contrôle du classement (supabase/classements.sql) ne change pas. Héros existants inchangés.

## 1.0.12.6 « Grades de guilde »
Demande de Mathis (retour de joueurs : « avoir le grade en guilde pour modifier l'XP des gens » et « avec le grade Membre on ne peut pas poser de perco »), choix 1A 2A. Nouvelle RPC `guild_share(p_user, p_share)` (supabase/guildes.sql) : le Meneur ou un Bras droit règle la part d'un membre de rang plus bas, nom gardé dans `guild_members.share_by` et affiché au joueur, qui peut toujours la changer. `guild_give` ne réécrit plus la part quand le jeu envoie `p_share` vide (envois réguliers) et le jeu reprend la part du serveur à chaque lecture de la guilde. `perco_place` (supabase/gboss.sql) accepte le rang Membre (Recrues refusées), retirer reste Meneur et Bras droits.

## 1.0.12.5 « Liste de courses plus pratique »
Demande de Mathis (« un total du contenu de sa liste de course, et un lien vers le métier quand la recette est faisable »). `shopTotalHtml` (js/ui.js) additionne les ingrédients de toutes les entrées de `S.shop` (dès 2 entrées), ressources manquantes en premier. Une entrée prête affiche « Fabriquer » (`shopgo`) : objet ou recette du Bricoleur → page Métiers › Artisanat, métier et recette sélectionnés (fiche ouverte sur téléphone) ; amélioration d'outil → Métiers › Récolte, outil déplié.

## 1.0.12.4 « Bricoleur après 120 »
Signalement de Mathis (14/10/2026 : « Jsuis 130, les recettes me rapportent plus d'xp sur bricoleur »). Cause : `E.craftTop` (js/engine.js, référence de la baisse « recette trop facile » de 1.0.9.2) comptait aussi les recettes uniques ; le Coffre en merisier (meuble unique, niveau 120) mettait la référence du Bricoleur à 120 au lieu de 100. Passé le métier 120, les recettes niveau 100 tombaient à la moitié de leur XP et tout le reste à 1 XP (au Bricoleur 130 : 0 recette à XP pleine, 160 à 1 XP ; maintenant 7 à XP pleine, environ 10 fabrications par niveau jusqu'au 200). `E.craftTop` ne compte plus que les recettes refaisables, comme `E.craftTopXp`. Les 6 autres métiers ne changent pas (référence 66 dans les deux cas). Le message « recette trop facile » de la fiche de recette donne la référence du métier quand ton niveau la dépasse, et `#recnext` est masqué pour les recettes à 1 XP (il affichait « dans 56 719 fabrications »). Test avec la vraie baisse de chaque recette dans tests/artisanat.test.js (l'ancien test l'esquivait).

## 1.0.12.3 « Compteur des joueurs en ligne »
Mathis : « il ne fonctionne pas le compteur de joueur en ligne » (« 1 en ligne » alors que 15 parties étaient envoyées dans le quart d'heure). Le Realtime du serveur OVH (v2.134) n'active la présence d'un canal que si le client l'annonce (`config.presence.enabled`) ou si le réglage du serveur l'impose ; le Supabase d'avant l'activait pour tous. `ON.chatLive` (js/online.js) envoie maintenant `enabled: true`. Vérifié sur le serveur avec deux clients de test : sans le réglage, le second ne voit que lui ; avec, les deux voient les 17 présents.

## 1.0.12.2 « Récolte qui monte jusqu'au bout »
Demande de Mathis : `E.gatherYield` (js/engine.js) reste linéaire jusqu'au niveau 150 (`E.YIELD.from`), puis la quantité par coup monte en ligne droite jusqu'à `E.YIELD.top` au niveau 200 (≈ 6 par coup de 30 s sans outil, au lieu de 4,7). L'XP de métier suit le même rendement (montée 150 → 200 un peu plus rapide). Test de croissance dans tests/recolte.test.js.

## 1.0.12.1 « Artisanat haut niveau »
Signalement de Mathis (14/10/2026 : « on xp rien sur les craft hl, 30 items par niveau »), choix 1A 2A. Cause : l'XP d'une fabrication plafonne à 612 (objet niveau 200) dès le métier 66 alors que `E.jobXpNeed` continue de grimper (33 fabrications par niveau au 66, 180 au 199 ; Bricoleur 100 puis 343). `E.craftBoost` (js/engine.js) multiplie l'XP pour que la recette la plus haute faisable (`E.craftTopXp`, recettes refaisables) vaille au moins 1/`E.CRAFT_STEP` (10) de niveau ; jamais moins qu'avant, rien au niveau 200 ; la baisse de `E.craftXpMult` (1.0.9.2) s'applique toujours. Les mentions « XP −x % » lisent maintenant `E.craftXpMult`. Fiche de recette : `#recnext` (fabrications restantes pour le niveau suivant). Simulation : /mnt/project-files/nerf-recettes/haut-niveau/ (ressources pour les 7 métiers au 200 : ~5 millions avant, ~550 000 après). Serveur : seuil du contrôle de vitesse des métiers d'artisanat porté de 60 à 120 niveaux en 10 min (supabase/classements.sql).

Semaine des métiers à zéro, demande de Mathis (13/10/2026 23:47 Paris, écrit en toutes lettres : « remets à zéro la semaine des métiers ») après le nerf des recettes 1.0.9.2 : un compte avait gagné 654 801 XP d'artisanat dans la semaine juste avant le nerf. Opération ponctuelle à la fin de supabase/classements.sql, protégée par la table `ops_done` (jouée une seule fois même si le fichier est réappliqué) : pour les comptes de la semaine en cours, `jobs_base` = XP totale actuelle de chaque métier et le 4e nombre de `jobs` (gain de la semaine) = 0. Niveaux, XP totale et semaine passée inchangés. Testé sur une base PostgreSQL locale. Côté jeu : `ui.outdated` (js/ui.js, `checkNewVersion`, toutes les 5 min) remplace « Fabriquer » par « Recharger pour fabriquer » quand une version plus récente est en ligne, même après « Plus tard », pour qu'un onglet resté ouvert ne garde pas l'ancienne XP des recettes.

## 1.0.12 « Nouveau serveur »
Demande de Mathis (« J'en ai marre de supabase »), choix 1B (Supabase auto-hébergé sur un VPS OVH), VPS-3, bascule le 14/10 à 10h. Le serveur en ligne passe de l'offre gratuite de Supabase à https://159-173-129-109.sslip.io (installé par le workflow « Serveur OVH », `tools/serveur/`). `SERVERS.public` (js/online.js) prend la nouvelle adresse et la clé anon publique. L'ancien serveur signait les connexions avec une clé qu'on ne peut pas exporter : chaque joueur se reconnecte une fois avec Discord (mêmes comptes, copiés). `ON.moved` (session de l'ancien serveur encore dans le localStorage) affiche un message à l'écran de choix. `slotPlan` (js/ui.js) : si la partie en ligne est plus ancienne que le dernier envoi connu de l'appareil (`link.base`), la partie d'ici est renvoyée (« own »). Les workflows qui lisaient la base par l'API de Supabase (Serveur en ligne, Rapport du serveur, Suggestions et Boss des mondes sur Discord) passent par SSH : `.github/actions/vps` et `tools/serveur/vps_sql.sh`.

## 1.0.11 « Choisis ta partie »
Demande de Mathis (« un menu de connexion comme à la Melvor Idle pour le choix des parties »), réponses 1A 2A 3A 4A 5A sur la maquette. Au lancement, `menuStart` (js/ui.js) montre trois parties : la 1 garde la clé `dofousxen-save` et la table `saves` (classements, course, Hôtel de vente, guilde, Kolizéum classé, boss des mondes : le serveur les vérifie avec elle), la 2 et la 3 (clés `dofousxen-save-2` et `-3`) se jouent en solo : `ON.solo()` (js/online.js) bloque les envois qui touchent à l'économie ou aux classements. Chaque carte montre la partie de l'appareil et, avec un compte, sa version en ligne ; quand les deux ont avancé, les deux sont proposées (même logique que l'ancien `onAfterLogin`). Case « Ouvrir directement ma dernière partie » (`idlus-parties` dans le localStorage). Sans serveur, les parties de l'appareil restent jouables. Les parties 2 et 3 en ligne attendent l'accord écrit de Mathis : `tools/emplacements.sql` (nouvelle table `save_slots`) à passer dans supabase/ et `slots: true` dans js/online.js.

## 1.0.10.6 « Jouer pendant une panne »
Pendant la panne Supabase du 13/10, un compte dont le jeton devait être renouvelé (plus d'une heure) tombait sur l'écran de connexion après F5 : `getSession` échouait, `ON.user` restait vide et le lien avait `skip: false`. `ON.ready` (js/online.js) pose `ON.stuck` quand la session est encore dans le localStorage ; `onBoot` (js/ui.js) lance alors la partie de l'appareil, état « hors ligne », avec un message. Une vraie déconnexion efface la session : l'écran de connexion reste affiché dans ce cas.

## 1.0.10.5 « Bouton du chat plus clair »
Demande de Mathis : pendant la panne du serveur, « Réessayer maintenant » semblait ne rien faire (chaque essai attend jusqu'à 12 s, les clics pendant l'attente étaient ignorés). `refresh` (js/chat.js) redessine le chat au début de l'essai et la ligne affiche « Nouvel essai en cours… » tant que `busy`.

## 1.0.10.4 « Songe pour tous »
Le dernier résultat d'une ancienne Expédition (`S.expLast` sans `ii`) faisait planter la page du Songe (`intName(undefined)` dans `puitsHtml`) : il est oublié au chargement (`E.sgConvert`, appelé à chaque chargement) et la page ignore un résultat sans intensité. Test 10 de `tests/songe.test.js`.

## 1.0.10.3 « Bugs corrigés »
Demande de Mathis : points 1 à 13 et 24 de l'état des lieux du 13/10 (/mnt/project-files/audit-bugs/). Renaissance : la Statue utilise `data-act="renaitre"` (le `case "rengo"` du renommage passait avant). Galets : `E.newState` pose `galRef` et la reprise de `E.deserialize` (js/koli.js) ne vise que les sauvegardes sans `galRef` dans le texte d'origine et créées avant la 1.0.6 (`created` < 13/10 16 h 45 UTC). `equipBlocked` (js/ui.js) écarte du plan d'équipement et de « Meilleur choix » un 2e légendaire ou un 2e exo PA/PM/PO. Kolizéum : `Q.picked` (choix du joueur) ; sans lui, l'équipe d'arène se complète à `K.size`. Zoom du texte : `--vz` posé par `applyDisplay`, hauteurs en vh des fenêtres, du chat et de la recherche divisées par le zoom. Challenges sur leur ligne (`.cstrip`), `stickyCheck` à chaque mise à jour du combat, taux `E.resRate` sur la fiche de zone, `scrollTo` à l'entrée en donjon, butin du 1er combat, carte du Songe (`SGUI.ui.mapT`), tuile Défi du jour (`near`), `IDEES.render` relit le formulaire.

## 1.0.10.2 « Sauvegarde sans fausse alerte »
Faux conflits de sauvegarde (« Deux versions de ta partie ») signalés par Mathis : quand le serveur était lent, `push_save` pouvait être enregistré sans que la réponse revienne (délai de 20 s), l'appareil gardait l'ancienne date (`base`) et l'envoi suivant était refusé. Chaque envoi porte un numéro `meta.pid` (et `meta.sa` = savedAt), les 10 derniers sont gardés dans le lien de l'appareil ; `ON.ownPush(info)` reconnaît la version en ligne comme notre propre envoi : nouvel essai avec la bonne date (`ON.push`), pas de question au lancement (`onAfterLogin`) ni en jeu (`onConflictLive`). Aucun changement côté serveur. L'écran de conflit compare l'avancement (`saveAdv` : niveaux cumulés, succès, album, héros) avant la date. Chat sans direct : `catchUp` (js/chat.js) ne lit que le salon affiché, chat ouvert et onglet visible, au plus une fois par minute, jusqu'à 5 min si ça échoue ; nouvel essai du premier chargement 10 s → 2 min.

## 1.0.10.1 « Chat malgré la panne »
Incident Supabase Realtime (présence instable, connexions qui n'aboutissent pas). Message « Chat momentanément indisponible, reconnexion automatique… » au bout de 6 s ; `ON.chatLost()` (js/online.js) vrai tant que le canal n'est pas revenu à SUBSCRIBED : messages rechargés toutes les 30 s (onglet visible) avec une ligne d'explication. L'envoi passe par `chat_send` (RPC), indépendant du temps réel.

## 1.0.10 « Dofus dès la stasis 1 »
Demande de Mathis (réponses 1B 2 3B 4A 5 6A sur la maquette, équilibrage simulé). js/archis.js : `E.DOFUS_ODDS` (1 chance sur … par héros, stasis 1 à 10 : 160 000, 80 000, 40 000, 20 000, 8 000, 7 200, 6 400, 5 600, 4 800, 4 000), `E.OCRE_ODDS` (×5, boss de niveau 200), `E.ocreMult(lvl)` = niveau/200, `E.ocreOdds(k, lvl)`. `E.dofusDrop` tire une fois par héros de l'équipe (`E.team`), sans aucun multiplicateur (choix de Mathis : aucun bonus ne touche les Dofus). `E.dofusDropInfo(id).lad` = les 10 chances, affichées par `dofLadder` (fenêtre du donjon `dgDofusBox`, fiche `dofusDropHtml`). Simulation (clefs chassées + donjon, 13 à 25 victoires de boss par heure) : en stasis 5, ≈ 74 h pour un Dofus à 8 héros, 150 h à 4, 590 h en solo ; en stasis 1, ≈ 1 000 h à 8 héros. L'ancien `E.DOFUS_DROP` (1/1 000 par victoire dès la stasis 5) et `E.OCRE_DROP` (1/5 000 dès la stasis 8 sur les boss 160+) sont retirés.

## 1.0.9.2 « Recettes trop faciles »
Demande de Mathis : nerfer les recettes bas niveau des métiers d'artisanat (choix 1B jusqu'à 1 XP, 2A, 3A). Simulation : l'XP d'une recette (12 + 3 × niveau) ne dépendait pas du niveau du métier, donc fabriquer en boucle une recette facile à 2-3 ressources (Casque niv. 20, Bottes de Chance niv. 7) montait un métier de 1 à 200 avec 4 à 27 fois moins de ressources qu'à son niveau. `E.craftXpMult` / `E.craftXpOf` (js/engine.js) : écart = min(niveau du métier, `E.craftTop(job)`) − niveau requis de la recette ; XP pleine jusqu'à 10 niveaux de métier d'écart (`E.CRAFT_FALL`), baisse linéaire jusqu'à 1 XP à 30. Clés et alliages compris. Affichage dans la liste et la fiche des recettes. Test : tests/artisanat.test.js.

## 1.0.9.1 « Chat qui se reconnecte »
Capture de Mathis : chat bloqué sur « Connexion au chat… » alors que « 15 en ligne » s'affichait. Le premier chargement des messages (`ON.chatLoad`, délai de 12 s) avait échoué pendant un pic de lenteur du serveur et `C.loaded` restait faux pour toujours (aucun nouvel essai). `refresh()` dans js/chat.js réessaie maintenant seul (5, 10, 20 puis 30 s), avec un bouton « Réessayer maintenant » ; une erreur du serveur compte comme « pas chargé » ; `ON.chatLive` reçoit un 3e rappel appelé quand le canal temps réel revient après une coupure (messages manqués rechargés, étalé sur 5 s).

## 1.0.9 « Métiers de la semaine »
Demande de Mathis (réponses 1A à 6A sur la maquette des améliorations du classement des métiers). La sauvegarde envoyée en ligne (meta, `VF.summary` dans js/verify.js) porte maintenant les métiers d'artisanat, de récolte et de forgemagie appris, avec l'XP totale depuis le niveau 1 : aucun envoi en plus. Le déclencheur `ladder_from_save` (supabase/classements.sql) garde l'XP totale de chaque métier au début de la semaine (`jobs_base`, semaine `jobs_w`, celle des donjons de la semaine) et la semaine passée (`jobs_prev`, `jobs_pw`) ; vues `lb_jobs` (+ `total`), `lb_jobs_week` (XP gagnée, place `r`), et `lb_jobs_guild` / `lb_jobs_guild_week` (supabase/guildes.sql). Sommes par groupe : `tous`, `tous_recolte`, `tous_fm`. Titre « Artisan de la semaine » (podium d'un métier la semaine passée, vérifié au lancement comme « Maître de la semaine »), « Grand Maître artisan » (Premiers, kind `job200all`). Un Premier au niveau 200 n'est gravé que si le serveur a vu le métier sous le niveau 200 (artisanat seulement). La vérification de vitesse (+60 niveaux en moins de 10 min) ne regarde que l'artisanat.

## 1.0.8.8 « Objets regroupés »
Demande de Mathis : les objets identiques sont regroupés sur une ligne (×N). `grpItems(L, byTpl, solo)` dans js/ui.js : même modèle et mêmes jets = même `itemKey` ; cadenas, tenue, exo, légendaire et Rayonnant restent à part (`itemSolo`). Choix d'équipement : une ligne par modèle, le meilleur exemplaire en tête, « N jets différents » déplie les variantes (`ui.pgrp`, gardé au redessin). Fiche d'objet du sac, Forgemagie, Brisage (la case coche tout le groupe, `data-uids`) et « Ton sac » de l'HdV regroupent les exemplaires identiques.

## 1.0.8.7 « Donjons par zone »
La liste des donjons est rangée par zone (groupes repliables), avec une barre de recherche (donjon, boss ou zone) et des filtres : niveau, accessibles ou fermés, stasis atteinte, clé en stock, Dofus à gagner, favoris. Filtres et groupes ouverts sont gardés.

## 1.0.8.6 « Coups de récolte longs »
Demande de Mathis (30 s partout, 2A 3A 4A 5A 6A) : un coup de récolte dure `E.HIT_S` (30 s à tous les niveaux) et vaut `E.hitScale` récoltes de l'ancien rythme (`E.basePeriod`), donc même production et même XP par heure qu'en 1.0.7.9. Trouvailles, filons et protecteur gardent leur fréquence par heure (`E.protSpawn(S, c, W, k)`). `E.gatherPartial` paie la part du coup quand le héros est rappelé. L'évènement `harvest` compte les ressources. Affichage : temps restant et « +N à la fin du coup ». Tests dans tests/recolte.test.js.

## 1.0.8.5 « Équipements sur téléphone »
Encyclopédie › Équipements sur téléphone : filtres de niveau qui passent à la ligne, compteurs du haut deux par deux.

## 1.0.8.4 « Recherche revérifiée »
Demande de Mathis : vérifier tous les bugs possibles de la recherche rapide. Chaque entrée de l'index (≈ 8 000) a été ouverte une à une : 318 monstres menaient « nulle part » (archimonstres, co-boss `coBoss` de donjon, boss des mondes). `monHome`/`dgHasMon` (js/ui.js) servent maintenant à `subOfMon` et à `encWhereHtml` ; un monstre connu ouvre `encMonSheet`. Pages Kolizéum, Boss des mondes, Métiers, Suggestions (+ Hôtel de vente et Guilde en ligne) ajoutées à `E.SEARCH_PAGES` (js/welcome.js). Historique dédoublonné par `E.searchNorm` + bouton Effacer, ↑ ↓ Entrée sur les dernières recherches, surlignage de tous les mots, hauteur réglée sur `visualViewport` (clavier du téléphone), z-index au-dessus de #cele. Contrôles ajoutés dans tests/smoke.test.js.

## 1.0.8.3 « Équipements de l'Encyclopédie »
Onglet Équipements (`encEqHtml`, filtres niveau / origine / obtenus, panoplie, fiche objet), collection des équipements déjà obtenus (`E.itemDex`, `S.itemDex`, comptée au premier passage depuis le sac, le surplus et la garde-robe), « Équipements qu'il lâche » sur la fiche du monstre, tuile « Équipements obtenus ». Test `tests/encyclopedie.test.js`.

## 1.0.8.2 « Panel de test sur le jeu public »
Demande de Mathis (13/10/2026 : « je veux avoir un panel de test utilisable sur le public. Uniquement pour moi »). Panel admin (js/chat.js) : « Panel de test » (rôle admin vérifié par le serveur) envoie la vraie partie en ligne puis pose `idlus-partie-test` ; js/online.js passe alors en monde « beta » (aucun serveur) et js/ui.js en mode test (`TESTMODE` : même sauvegarde que la bêta, pastille « Partie de test » avec « Revenir à ma partie »). js/admin.js (copie du panel de la bêta) est chargé sur le jeu public mais ne s'active que si `DX.testerOk` existe.

## 1.0.8.1 « Quantité au choix »
Artisanat : champ `#recqtyn` avec − / + (`recqtyd`) à côté de 1/10/Max, borné à 1…Max fabricable (Galet compris, 1 000 au plus comme `E.craftMany`). Valeur gardée dans `ui.recQty`, mise à jour en place à la frappe (`recQtyLive`), lue directement par « Fabriquer » (`recQtyOf`).

## 1.0.8 « Classement des métiers »
Demande de Mathis (réponses 1A à 7A sur la maquette). `VF.summary` (js/verify.js) ajoute `jobs` (niveau et XP des métiers d'artisanat) au résumé déjà envoyé avec la sauvegarde : aucun envoi en plus. `ladder_from_save` (supabase/classements.sql) ne garde que les 7 métiers connus (niveau 1 à 200) dans `ladder.jobs`, plus `tous` = somme des niveaux ; vue `lb_jobs` (une ligne par compte et par métier). Contrôle : un métier qui gagne plus de 60 niveaux entre deux envois à moins de 10 minutes d'écart met le compte en vérification (pas au premier envoi des métiers). Premier compte au niveau 200 d'un métier : `firsts` kind `job200`, annonce Hauts faits par `firsts_ann`, titre `E.jobFirstTitle` donné par `jobFirstCheck` (js/ui.js, une seule requête par métier, mémorisée dans `S.unlocks.jobFirst`). Onglet `job` des Classements (`jobLbHead`, `jobLbFetch`, `LB.job`), bouton `lb-jobgo` dans Métiers › Artisanat, métiers dans la fiche d'un joueur. Test dans tests/online.test.js.

## 1.0.7.12 « Encyclopédie pratique »
Fiche du monstre (`encMonSheet`), butins cliquables (`reswhere`), bouton ⚔ de chasse à côté des lieux ouverts (caché en donjon), retour « ← Encyclopédie » après « Y aller » (`ui.zoneFromEnc`, position gardée), familles dépliables (`ui.encFamOpen`), filtre « À ma portée ».

## 1.0.7.11 « Dernières recherches »
Bug signalé par Mathis : dans la recherche rapide, cliquer une ligne des « Dernières recherches » ne faisait rien. `searchOpen` (js/ui.js) se contentait de remettre le focus quand la fenêtre était déjà ouverte ; il remplit maintenant le champ et relance la recherche. Flèches, Entrée, → (aller chez le monstre), Échap et clic sur un résultat revérifiés sur PC et téléphone ; contrôle ajouté dans tests/smoke.test.js.

## 1.0.7.10 « Montée réglée »
`E.XP_SHARE` (js/engine.js) : part d'XP par héros selon la taille de l'équipe [—, 0,569, 0,477, 0,43, 0,396, 0,37, 0,347, 0,33, 0,315], réglée par simulation pour une montée 1 → 200 en 240 h solo, 150 h à 4, 120 h à 8 (bon équipement, sans bonus). Avant (1.0.6.1) : 0,8 × n^-0,1 (183 / 91 / 61 h). Vérification zone par zone : `E.ZONE_REW` multiplie l'XP et les kamas de 44 sous-zones de chasse (hors donjons et expéditions ; butin inchangé), et des `E.HUNT_EASE` en plus adoucissent les zones où une équipe de 4 perdait plus de 8 % des combats. Tableau : /mnt/project-files/equilibrage/zones-apres-reglage.md.

## 1.0.7.9 « Récolte rééquilibrée »
Demande de Mathis (choix 1C 2B 3A 4A) : `E.gatherYield(lvl)` (js/engine.js) garde 35 % des ressources au niveau 1 et 10 % au niveau 200 (`E.YIELD`), arrondi aléatoire ; l'XP de métier par coup est multipliée par le même rendement. Filons, trouvailles, protecteur et Almanax inchangés. Simulation : un récolteur niveau 200 tout équipé passe d'environ 27 000 à 2 700 ressources par heure. Tests dans tests/recolte.test.js.

## 1.0.7.8 « Récolte silencieuse »
Demande de Mathis : plus de toasts pour la récolte. Dans `gatherTick` (js/engine.js), filon, trouvaille et niveau de métier de récolte passent en `note(..., "info")` (journal seulement) ; le protecteur garde son avertissement.

## 1.0.7.7 « Chasses au trésor réparées »
Indice de donjon de la chasse légendaire : la clé est fournie tant que l'indice n'est pas résolu (`dgKey`, js/suivi.js). Hors ligne, `E.catchUp` suit les indices (trajet dans `r.tresor`). Chasse lancée en donjon : `move` reste vrai. Consigne « Retour à ta zone » ignorée pendant un trésor. Bandeau du Monde et limite du Comptoir des temples corrigés. Tests dans tests/suivi.test.js.

## 1.0.7.6 « Métiers revérifiés »
Revue des panneaux Métiers et Forgemagie (PC 1280 px et téléphone 390 px, partie avec métiers montés) : `keepList()` garde le défilement des listes `.plist` au redessin, `ui.recStick` garde la recette fabriquée affichée, `ui.toolOpen` garde le menu d'outil ouvert (événement `toggle`), barre de brisage collée en haut au téléphone (`--sth`), `brLock()` (cadenas/tenue) et confirmation pour un Rayonnant au brisage, coefficient de brisage dans la ligne de l'objet, retour à la liste de l'Établi à la même position, malus de forgemagie au-dessus de ses runes.

## 1.0.7.5 « Y aller depuis l'Encyclopédie »
Fiche de monstre de l'Encyclopédie : un bouton par sous-zone ou donjon où il vit, verrou affiché pour les lieux fermés.

## 1.0.7.4 « Kolizéum sans freeze »
Plaintes de freeze après la 1.0.7 : le calcul du « Conseillé » (20 combats d'essai par adversaire, 130 à 380 ms d'un bloc) passe par `E.koliChanceAsync`, qui rend la main au navigateur toutes les ~10 ms (même résultat). Mode auto en ligne : un combat toutes les `KOLI.autoGapOn` = 8 s et un seul envoi de la partie par série (avant : à chaque combat, toutes les 3 s), pour soulager le serveur (charge 2,6 sur 2 processeurs à 20 h 48). Pastille « Koli auto » sur une ligne comme les autres pastilles du haut.

## 1.0.7.3 « Panel de test depuis le jeu »
Panel admin du jeu public (js/chat.js) : bouton « Panel de test » pour le compte admin, qui ouvre beta/?panel=1 dans un nouvel onglet ; la bêta (beta/js/ui.js) lance alors directement la partie de test et ouvre le panel si le rôle admin est confirmé.

## 1.0.7.2 « Vœux de la Fontaine »
Fontaine onirique du Songe : un vœu acheté (`o.sold`, déjà sauvegardé) s'affiche en vert avec « ✓ Obtenu » (`.sg-of.sold`, `.sg-got`), compteur « N vœux pris » en haut de la fiche, petit éclat sur la carte achetée et message de confirmation ; cartes rangées en grille sur téléphone. Test 9 de `tests/songe.test.js`.

## 1.0.7.1 « Chemins des menus »
Les étapes de la quête principale donnent le bon chemin du menu (le Havre-Sac est dans Artisanat › Havre-Sac) et ont un bouton « Y aller » ; tous les chemins de menu des textes suivent les 5 groupes, vérifiés par un test.

## 1.0.7 « Kolizéum automatique »
Mode auto dans `js/koliui.js` (objet `AU`, boucle `aLoop` toutes les secondes, un combat toutes les 3 s via `aStep`) : adversaire au meilleur gain attendu (`aPick`, 20 combats d'essai), hors ligne `E.koliFight(S, i, true)`, en ligne `ON().koli` puis `E.koliOnline(S, R, true)` ; Kolizetons ×`K.autoKz` (0,75, fractions dans `Q.kzf`) ; arrêt après `K.autoStreak` défaites, au nombre choisi ou sans ticket ; réglages sauvés dans `S.koli.auto` ({ cnt, hunt }), interrupteur « Tickets de chasse » qui garde `K.autoReserve` tickets ; pastille `window.KZAUTO.chip()` dans `protChip`. Tickets de Koli en combat : `E.tkLoot` dans `giveRewards` (`E.TK_LOOT` : 0,25 % par héros, 10 % boss, archimonstre sûr, 40 par jour via `S.tkFound`), bonus de butin à moitié (`E.tkMult`).

## 1.0.6.3 « Codes cadeaux récupérés »
Les récompenses d'un code cadeau accepté mais perdu en route (code MERCI) sont redonnées toutes seules au chargement (`gift_mine` dans supabase/codes.sql).

## 1.0.6.2 « Où trouver les Dofus »
Chaque Dofus dit clairement comment et où l'obtenir (Mathis, 13/10/2026 : « Mieux savoir comment et où drop les Dofus »). Taux inchangés. js/archis.js : `E.dofusDropInfo(id)` (donjon, boss, chance, stasis minimale ; Ocre = boss niv. 160+, stasis 8), `E.ocreDungeons()`. js/ui.js : `dofusDropHtml`, `dofusQuestLineHtml`, `dofusStepGo` (bouton « Y aller » de l'étape en cours), `dgDofusBox` (fiche du donjon), icône du Dofus sur les cartes de donjon, actions `dofgo` / `dofalm`. js/questui.js : fiche en « ① Sa quête » / « ② Le butin du boss », `QUI.pick(id)` (recherche). Test : tests/quetes.test.js vérifie que chaque Dofus a des sources atteignables.

## 1.0.6.1 « Force du nombre »
Part d'XP par héros : `E.xpShare(n)` = 0,8 × n^-0,1 dans `giveRewards` (avant 2/(n+1) × Esprit Libre). `E.freeSpirit` renvoie 0 (Esprit Libre supprimé : XP, butin, PV, dégâts) ; `E.HUNT_SMALL` (chasse) et `E.SMALL_TEAM` (donjon) relevés et étendus à 4 héros pour garder les petites équipes équipées hors de danger. Jauge `fsGauge` = taille de l'équipe + Synergie. Simulation 1 → 200 (bon équipement, sans bonus) : solo 179 h, 2 héros 140 h, 4 héros 89 h, 8 héros 61 h ; stasis des donjons inchangées (`npm run sim`).

## 1.0.6 « Galets en bonus »
Galets du Kolizéum en bonus facultatif de fabrication (Mathis, 13/10/2026 : 1A 2A 3A puis 4A à 11A, bonus rééquilibrés sur sa demande). js/koli.js : `E.KOLI_GALETS` (lo/hi = niveaux des objets, `roll` = options de `E.rollItem` : `one`, `best2`, `floor`, `rad` ; `double` = chance d'un 2e objet), `E.galetsFor(tpl)`, `E.galetFx`, `E.koliGaletRefund` (Galets des sacs repris une fois au prix en Kolizetons, branché sur `E.deserialize`, drapeau `S.galRef`). js/engine.js : `E.craftItem(S, tpl, galet)` / `E.craftMany(..., galet)`. js/ui.js : encadré « Bonus facultatif » dans la fiche de recette (`galetBox`, `ui.recGalet`). Gains moyens simulés : +2 à +5 % de caractéristiques. Recettes toujours sans Galet obligatoire (`E.KOLI_GALET_RECIPES = false`).

## 1.0.5.3 « Accès au panel de test »
Version de test : le panel de test se rouvre pour le compte admin (rôle vérifié auprès du serveur avec la connexion du jeu public), et un lien « Accès testeur » passe par le jeu public pour reconnaître le compte puis revient sur la bêta.

## 1.0.5.2 « Codes cadeaux : choix qui restent ouverts »
Retour de Mathis (13/10/2026 : « les choix se referment souvent »). js/codes.js : la `<datalist>` du navigateur (refermée dès que la mise en page bougeait) est remplacée par une liste maison `.gc-sug` (recherche sans accents, débuts de nom d'abord, 40 résultats, flèches/Entrée/Échap, `mousedown` bloqué pour garder le focus, puis focus sur la quantité). Les actions du formulaire redessinent via `CHAT.repaintAdmin()` sans recharger le serveur. js/chat.js : `keepFocus()` remet le focus et le curseur sur le champ actif après chaque redessin du panel. css/style.css : `.gc-form` en conteneur, lignes repliées sous 440 px.

## 1.0.5.1 « Monstres oubliés et Vulkania »
Suite du répertoire du contenu (Mathis, 13/10/2026 : « 1A 2A 6A »). tools/build_data.py : zone `vulkania` (8 sous-zones DofusDB 763-770, `requires` Bouftou Royal), sous-zones `ama_cryptes_entree` (7), `can_rives_lac` (56), `oto_tourbiere_fond` (457) ; `EXTRA_SUB` force dans une sous-zone un monstre hors fenêtre de niveau (Trooll Apprivoisé, Vampire Dupyr, Coffre Sombre, Wabbit GM, Dopeul Dark Vlad, Méga Craqueleur des plaines, Gardienne des Égouts, Sousouris Grise) ; `DROP_FIX` donne 1 % aux objets du Chef Bwork dont DofusDB met le taux à 0 (sur les 4 Bworks des Pics de Cania). Fusion additive dans js/gamedata.js (clés nouvelles seulement). js/archis.js : Vulkania dans le palier 3 de l'Ocre (304 archimonstres, 15 zones ; tests/fight.test.js). `E.HUNT_EASE` réglé par simulation (`vul_nehr` 0,9, le reste au niveau des zones voisines). js/armes.js et js/koli.js regénérés (+5 armes).

## 1.0.5 « Course en direct »
Course de lancement en direct. js/verify.js : le résumé envoyé avec la partie contient `qstep` (étape de la quête principale). supabase/classements.sql : colonnes `ladder.qstep` / `qstep_at` (heure où l'étape a augmenté), vue `lb_race` (comptes non signalés, qstep > 0). js/ui.js : onglet `race` de Classements (`raceFetch`, `raceHtml` : 10 places venant de `firsts` kind race10, joueurs en course triés par qstep puis qstep_at), pastille `raceChip` (tchip `k-race`, rafraîchie toutes les 5 min par `raceInfoFetch`, `DX.raceRefresh`), action `race-open`. js/chat.js : annonce race10 = carte dorée dans le Général (plus dans Hauts faits) + notification pour tous.

## 1.0.4.7 « Pastilles du haut »
js/ui.js `tchip(o)` (exposé dans `DX.social.tchip`) : une seule forme de pastille pour la ligne `#topchips` (objectifs `objsHtml`, `renderUpdBar`, `protChip`, boss des mondes `paintBar` de js/wbossui.js). Classes `k-quest/pin/done/ev/bonus/boss/prot/sys` (couleur `--tc`), `.tc-s` = texte court montré à la place du titre sur téléphone, `.tc-x` = croix (aussi sur l'annonce admin de js/chat.js). PC : une ligne sans retour (défile si trop long) ; téléphone ≤ 640 px : pastille + chiffre clé.

## 1.0.4.6 « Boss des mondes : les 3 combats comptent »
js/wboss.js : `E.wbSim` renvoie le TOTAL des `E.WB_FIGHTS` combats (avant : la moyenne ; `raw` reste la moyenne pour tools/wboss_calib.js), `fights[].seed` ; grille `E.WB_GRADES` ×3 (150/300/600/1050/1500), même chose dans `wb_grade` (supabase/wboss.sql). Remise à l'échelle unique `wb_resets` '1.0.4.6' : points des essais du boss en cours (wb_hits et wb_hits_old), PV et dégâts ×3. PV minimum du boss suivant 1 800 points. js/wbossui.js : pendant « Revoir le combat », le compteur = autres combats + combat regardé, × `E.wbMult` (il l'oubliait) ; `LOCAL_HP` 900.

## 1.0.4.5 « Sorts sans dézoomer »
Sorts & stratégies (js/ui.js `charSpellsView`, css/style.css) : grille « bar det / grim det / prev det » (Grimoire sous la barre, aperçu en dessous) ; rappel `.spmini` « Ta barre » collé en haut du Grimoire (cases cliquables `spsel` et cibles de dépôt `data-spslot`, hauteur des onglets du héros mesurée dans `--spmt`) ; défilement auto pendant un glisser ; « Comment ton héros choisit ses sorts » replié par défaut (`ui.spHowOpen`). Avant, à 100 % de zoom, le Grimoire était ~1 150 px sous la barre : impossible de glisser un sort sans dézoomer.

## 1.0.4.4 « Fabriquer sac plein »
Artisanat (js/engine.js) : `E.craftRoom` = place du sac + place du trop-plein ; `craftItem` range l'objet fabriqué dans `S.over` si le sac est plein (avant : `craftCount` tombait à 0 et le bouton restait grisé sans raison). `craftMany` renvoie `over`. Recette : étiquette « sac plein » et message si sac et trop-plein sont pleins. Test : tests/artisanat.test.js.

## 1.0.4.3 « Galets retirés »
Galets du Kolizéum retirés pour l'instant (Mathis, 13/10/2026) : `E.KOLI_GALETS_ON = false` dans js/koli.js coupe l'ajout des Galets aux recettes (`E.KOLI_GALET_RECIPES`) et leur rayon dans la boutique (onglet caché par js/koliui.js). Les Galets restent des ressources (`D.RES`) : ceux déjà possédés restent dans le sac, revendables à l'HdV. Remettre le drapeau à `true` les fait revenir.

## 1.0.4.2 « Gelées à parts égales »
Boss jumeaux (js/engine.js, `dg.coBossEq` posé dans js/data.js pour gelaxieme_dimension et clos_blops) : les PV totaux du boss et de ses `coBoss` sont partagés à parts égales, × `E.COBOSS_EQ` (0,75, réglé par simulation : bon équipement stasis 5, optimisé 9, comme avant).

## 1.0.4.1 « Chat et écrans pliables »
Chat entre 641 et 859 px (menu en bas, ex. Fold déplié) : `.chmin` en bulle ronde au-dessus de la barre de menu (règles passées de `max-width:640px` à `859px`), `#chat` ouvert posé au-dessus de la barre. Options › Affichage › « Format d'affichage » (`S.settings.layout` : `phone`/`pc`, action `setlayout`) : `applyDisplay` réécrit la balise viewport (`width=480` ou `width=1180`) ; sans effet dans un navigateur d'ordinateur.

## 1.0.4 « Statistiques de combat »
Par héros et par combat : dégâts infligés (invocations et poisons compris, via `F.dotSrc`), soins donnés (`F.actor`), dégâts subis, ennemis achevés (`F.lastBy`). `E.fightStats(F)` dans js/engine.js, gardé dans `S.history[].s` et cumulé dans `S.fstat` (`E.addFightStats`, `E.resetFightStats`). Interface js/ui.js : `fstTable`, `fstPanel` (panneau « Statistiques » de l'écran de combat, onglet Stats au téléphone), `fstSheet` (clic sur « Derniers combats » ou « Stats » à l'accueil).

## 1.0.3.3 « Copier-coller dans le chat »
Chat (js/chat.js `paint`) : la zone d'écriture `.ch-foot` n'est plus recréée quand son contenu ne change pas (signature `footHtml("")` sans le compteur), seul le reste du chat est redessiné : le clavier du téléphone et la bulle « Coller » restent ouverts quand un message arrive. Un texte surligné dans le chat retient le redessin (`C.held`, relancé par `selectionchange`). Menu du pseudo : « Copier le message » (`ch-copy`, presse-papiers avec repli `execCommand`), icône `copy` dans `GL`. `.msg .tx` sélectionnable explicitement. Test dans tests/online.test.js.

## 1.0.3.2 « Petits bugs corrigés »
Rangée des pages de Quêtes au téléphone en grille (2 ou 3 colonnes, `.qj-chips` dans css/quetes.css) au lieu d'un défilement horizontal coupé ; la page Quêtes se redessinant toutes les 3 s, elle garde maintenant le défilement des rangées horizontales (chapitres) ; tranches de niveaux du Monde compactes au téléphone.

## 1.0.3.1 « Baguette Rikiki »
La Planque des Vilinsekts (`ast_planque`) demandait la Baguette Rikiki du Bricoleur (ressource `S.res`), mais l'arme Baguette Rikiki (`i15990`, Sculpteur, ajoutée avec les armes) ne l'ouvrait pas : `E.subUnlocked` accepte maintenant l'arme dans le sac ou équipée et garde l'accès dans `S.progress.hiddenOpen`.

## 1.0.3 « Butin par héros »
Un tirage de ressource par héros sur chaque monstre, chance partagée (Mathis, 13/10/2026, carte « Chance partagée ») : `E.lootRolls` dans js/engine.js, chance par tirage = min(100 %, chance × bonus / nombre de héros). Simulation (bonus ×2 + Double gain) : 3,5 → 6,7 ressources par monstre à 4 héros, 3,2 → 4,8 à 8, inchangé en solo et sans bonus.

## 1.0.2 « Encadré de chasse »
Accueil (js/ui.js `renderHomeInner`) : en chasse, carte `.ac-hunt` avec la zone en titre, tuiles `.ac-kt` (XP/h, kamas/h, ressources/h, victoires via `E.zoneRate`), ligne `.ac-lf` du dernier combat (`S.history[0]`), barre d'XP `.ac-x` sous chaque tête, boutons-icônes `.ac-ib` au téléphone (CSS en fin de style.css).

## 1.0.1 « Défis à toutes les tailles »
Dopeuls (js/vie.js), Protecteurs (js/systems.js `E.protGroup`) et gardiens du trésor (js/suivi.js) : force × `E.foeSize(n, niveau)` = `E.FOE_SIZE` par taille d'équipe (solo plus fort, duo et trio plus doux, compense `E.HUNT_SMALL`) × `E.FOE_LVL` par niveau (adouci vers 40 et 200 ; `E.FOE_LVL_SOLO` pour un héros seul). Réglé par simulation : bien équipé 80-100 % de victoires à toutes les tailles, sans équipement le plus souvent battu.

## 1.0 « Idlus 1.0 »
Sortie officielle (Mathis, 13/10/2026 : « 1B 2A 4A 5A et un cosmétique unique 6A 7A 8A »). Dofus : 13 nouveaux dans la liste `L` de js/archis.js (31 en tout), icônes DofusDB dans assets/i ; le Jyfus a l'étape `gift` (pas de butin, pas de quête : donné par `E.grantFounder`). Succès `dofus31`. Cadeau de lancement : `E.grantFounder` (systems.js) jusqu'à `E.LAUNCH_END` (20/10 23 h 59 Paris) : titre « Fondateur d'Idlus », ornement `fondateur`, Jyfus, Coffre des Douze ; écran `launchSheet()` (ui.js, classes `.launch10`). Course de lancement : `meta.mainq` (verify.js) ; `ladder_from_save` (supabase/classements.sql) grave les 10 premiers dans `firsts` (kind `race10`, key = rang) à partir du 13/10 16 h ; `raceCheck()` (ui.js) donne le titre « Légende de la 1.0 » et l'ornement unique `legende` (`E.grantLegend`). Ornements SVG : assets/ui/orn/orn_fondateur.svg, orn_legende.svg. Sous-zones : 15 sous-zones ajoutées dans `ZONES` de tools/build_data.py, fusion additive dans js/gamedata.js, `E.HUNT_EASE` réglé par simulation de chasse (`--chasse`) ; les 3 zones de montures sauvages sont écartées (doublon avec le filet de js/mounts.js). Quête principale (js/quetes.js) : l'étape `B("cimetiere_mastodontes", "Le Mantiscore")` du chapitre 1 (Saharach fermée jusqu'au Minotoror) devient `B("antre_reine_nyee", "La Reine Nyée")` ; tests/quetes.test.js vérifie que chaque étape est dans une zone déjà ouverte.

## 0.1.57.2 « Accueil réparé sur téléphone »
chat.js : `#annbar` (annonce admin) est inséré après `#topchips` et non plus dans la ligne de pastilles, où, rétréci par le flex sans retour à la ligne, il devenait très haut et poussait la page hors de l'écran. CSS : tout autre enfant direct de `.topchips` que `#objs` et `#updbar` est caché.

## 0.1.57.1 « Sorts plus clairs »
Aperçu des sorts (`E.spellPreview`, js/engine.js) : le coup d'arme (`"arme"`) compte ses PA via `he.wsp`, chaque tour garde `why` (cuve, ko, stun, gold, over, none, lu dans le journal du combat) et `dmg1` (dégâts du combat affiché). Interface (js/ui.js) : `spPreviewHtml` affiche l'arme et la raison des tours sautés, `spTips` ignore ces tours, barre en deux groupes `spBarGroups` (soutien numéroté / attaques sans ordre), aide `spHowHtml` ; styles `.spgrp`, `.spgl`, `.spwhy`, `.sphow`.

## 0.1.57 « Affichage plus clair »
Ligne de pastilles `#topchips` (index.html) qui contient `#objs` et `#updbar` (et `#wbbar`, créé par wbossui.js) ; `protChip()` (ui.js) y met le protecteur, l'Accueil n'a plus `protBar()` (Métiers le garde). `renderUpdBar()` est appelée à chaque `renderStatus()` et n'écrit que si le HTML change. Barre du haut sans logo ; téléphone : le sablier n'affiche que la vitesse choisie (`sabspd` fait tourner ×1→×2→×3). Notifications : une seule (la dernière), en haut sous la barre, sauf « En bas ». Combat : `combatSetHtml()` / `combatSetSheet()`, bouton « Réglages » sur téléphone. CSS en fin de style.css (bloc 0.1.57).

## 0.1.56 « Boss des mondes rééquilibré »
Boss des mondes (js/wboss.js) : un essai = moyenne de `E.WB_FIGHTS` (3) combats (total depuis 1.0.4.6) (`E.wbFight` = un combat, `E.wbSim` = l'essai, renvoie `fights` et `watchSeed` du combat revu). Points × `E.wbMult(niveau, nb de héros)` (courbe `E.WB_LVLPOW`, équipe de référence 8). Charge du boss ×`E.WB_CHARGE` (1,5). Grades 50/100/200/350/500 points. supabase/wboss.sql : remise à zéro unique (`wb_resets` '0.1.56') qui archive les essais du boss en cours dans `wb_hits_old` (essais du jour rendus) et divise PV et dégâts par 5 ; ceux de `wb_hits_old` comptent pour la récompense de mort.

## 0.1.55.1 « Sac sans l'équipé »
Inventaire › Équipements : les objets portés sont cachés (`invGroups`, `invDetail` dans js/ui.js, via `wornMap`) sauf si la case « Afficher l'équipé » est cochée (`S.settings.invShowEq`, sauvegardée) ; une pastille avec la tête du héros (`.ieq`) marque alors l'objet porté.

## 0.1.55 « Plafonds relevés »
Plafonds des bonus (js/systems.js) : Autel des Douze `E.ALTAR` (`S.havre.autel`, `E.buyAltar`, `E.altarCost`), plafond effectif `E.capOf(S, kind)` = `E.BONUS_CAP` + 5 par niveau d'Autel pour xp/drop/kamas (`E.capMax`). Détail par source `E.bonusParts`, total brut `E.bonusRaw`. Interface : cadre « Mes bonus » `bonusBox`/`bonusCard`/`altarHtml` (js/ui.js), styles `.bonbox`, `.bcard`, `.bbar`, `.altar`.

## 0.1.54 « Commandes du jour »
Commandes du jour (js/systems.js `E.gameBuys`, `E.gameBuyAll`) : 2 000 ressources par tranche de 20 niveaux jusqu'au meilleur héros, payées `E.GBUY.perLvl` × niveau du meilleur héros par unité. Interface : `gameBuysHtml` (js/ui.js). Havre-Sac : boutique de la maison (`FURN[n].shop`, `E.buyFurn`) et agrandissement des pièces (`S.hvGrow`, `E.growRoom`, `E.GROW`).

## 0.1.53.7 « Mentions dans le chat »
Chat (js/chat.js) : mentions `@pseudo` détectées côté client (`mentions()`, `pingsMe()` : 3 premières mentions, joueurs ignorés exclus), surlignées (`.mt`, `.msg.ment`) ; pastille `@` par salon (dernier message lu par salon dans la préférence `ms`) et sur le bouton du chat, toast hors du salon ; suggestions de pseudos en tapant « @ » (`#chAc`, auteurs récents puis joueurs connectés via `ONLINE.onlinePseudos()`), bouton « Le mentionner » dans le menu d'un joueur. Aucun changement serveur.

## 0.1.53.6 « Droit au monstre, en mieux »
Recherche rapide : `.wsrow` surlignée en entier, `.wsmon` en colonne fixe (PC) ou sous le résultat (téléphone), zone + verrou (`monWhere` renvoie `lvl` et `open`) ; flèche droite / Maj+Entrée (`searchMonKey`). Fiches : `monLineHtml()` commun à `resSheet` (avec lignes de récolte) et `itemSheet`.

## 0.1.53.5 « Droit au monstre »
Recherche rapide (js/ui.js) : `dropMons()` / `monWhere()` donnent les monstres qui lâchent une ressource ou un objet et leur zone visible (sinon leur donjon) ; bouton `.wsmon` (act `searchmon`) à côté du résultat, et liste « Monstres qui la lâchent » dans `resSheet`.

## 0.1.53.4 « XP de monture arrondie »
Montures (js/ui.js `mountBar`) : pourcentage d'XP arrondi à l'entier inférieur ; XP restante arrondie au-dessus. Calcul inchangé.

## 0.1.53.3 « Boss qui respirent »
Boss des mondes (js/wbossui.js, css) : portraits animés en CSS (`img.wb-an` + `wb-p1..3` selon la phase) sur la page, la rotation, les cartes du chat en cours, le haut du combat et le bandeau ; coupé par `pref.fx` et `prefers-reduced-motion`.

## 0.1.53.2 « Treizième héros »
`E.HERO_MAX` passe de 12 à 13 (équipe toujours limitée à `E.TEAM_MAX` = 8). Prix du 13e héros : `recruitCost(13)` = 1 752 955 kamas (courbe inchangée).

## 0.1.53.1 « Classement du boss clarifié »
Boss des mondes (js/wbossui.js) : classement avec le total (somme des essais) et le meilleur essai (`best`) sous le nom ; la lettre = grade du meilleur essai, expliqué au-dessus.

## 0.1.53 « Armes »
Mathis : « ajouter un véritable intérêt aux armes » (maquette, réponses 1A 2C 3A 4A 5A), puis « chaque carac son logo, de même pour les ressources » et deux retouches d'ergonomie. `tools/build_armes.js` récupère sur DofusDB les dégâts propres de chaque arme (type, PA, critique, portée, lancers, lignes 91-100 / 2822 / 2828 / 108, PA retirés) et écrit `js/armes.js` (chargé avant data.js, aussi dans `tools/build_server.js`). engine.js : `E.weaponSpellOf` fait de l'arme un sort `id:"arme"` (×`E.WEAPON.mult` 1,5, maîtrise +20 % via `E.CLASS_WEAPONS`), case en plus `E.WSLOT` dans `charTurn`, effets par type `E.WTYPES` (`weaponFx`, `wguard`, perce, grâce, précision), potions `E.weaponPotion` (`it.wel`, `it.welh` moitié) et `E.brewPotion` (Alchimiste 20 / 80, herbes + kamas), arme dans `koliSnap` (`wp`). ui.js : bloc arme de la fiche (`wpBlockHtml`), `wpPickTag` dans le choix de l'arme, case sous la barre de sorts, bloc « Élément de l'arme » à l'Établi (potions possédées, le reste sous `ui.wpPrep`), coup d'arme dans `itemScore`. Icônes : `assets/c` complété (DofusDB `tx_*`), `sIco` couvre toutes les caractéristiques (`SICO_OF` : dommages élémentaires et résistances fixes reprennent l'icône DOFUS), `statIc` et `resTag`. Simulation : bon équipement stasis 6,28 (6,34 avant), sans équipement inchangé, chasses 0-0,9 % de défaites, arme ≈ 15 % des lancers. tests/armes.test.js.
## 0.1.52.1 « Fiches joueurs »
Mathis : un menu du panel admin avec une fiche détaillée de chaque joueur. Serveur : supabase/fiches.sql (lecture seule, réservé à l'admin par `adm_need(true)`) : `adm_roster(recherche, tri)` liste tous les comptes (500 au plus), `adm_player(id)` renvoie le compte (connexion Discord ou e-mail, sans adresse), la partie en ligne complète, le classement, la guilde, le Kolizéum, l'Hôtel de vente, les échanges, les boss, les codes cadeaux, les idées, le chat (nombres seulement, pas de messages privés) et la modération. Jeu : js/fiches.js (onglet « Fiches joueurs » enregistré dans `ATABS` de js/chat.js, bouton « Fiche détaillée » dans l'onglet Joueurs) lit la partie avec `readSave` pour détailler héros, équipement, progression, inventaire, métiers et journal ; bouton « Télécharger sa partie » (fichier JSON). Mise en page par requêtes de conteneur (`.adm .fj`), pour rester lisible avec le chat ouvert.

## 0.1.52 « Songe plus clair »
Écrans du Songe infini repensés (js/songeui.js, classes `.sgx-*` en fin de css/style.css) : en-tête et onglets avec compteurs, Puits en rangée de logos et fiche d'intensité, « Ta prochaine salle » avant la carte (carte horizontale défilante sur téléphone, `.sgx-mapscroll`), barre compacte dans l'onglet Combat (`runHead`), collection de légendaires par niveau, Marché trié avec « il te manque N Bribes ». Emblèmes des 8 intensités en SVG, métal ciselé façon DOFUS 3 (lunes ciselées, `sgIcon(i)` en tête de songeui.js).

## 0.1.50.4 « Kamas de DOFUS 3 »
Mathis : icône des kamas comme celle de DOFUS 3. `assets/ui/kamas.webp` (128 px) redessinée : pièce d'or à 24 facettes et symbole des kamas (K à deux barres) en relief, même méthode que le Kolizeton (script de génération SVG puis rendu Chromium). `MEDIA` passe à `media-v9` dans sw.js pour que l'ancienne image ne reste pas en cache.

## 0.1.50.3 « Boss des mondes corrigé »
`E.chestItemPool` (systems.js) exclut les objets `leg` (Songe) et `wboss`. Gargandyas : `E.WB_HP0` 10 000 points et `wb_state.hp` ramené à 10 000 s'il valait 20 000 (supabase/wboss.sql) ; `wb_done` renvoie `before` (dégâts avant l'essai). js/wbossui.js : bandeau et effet cachés seulement pendant `ui.watch`, tuile d'Accueil redessinée au chargement. tests/wboss.test.js vérifie que index.html charge wboss.js et wbossui.js.

## 0.1.50.2 « Boîte à idées épinglée »
Mathis : message semi-permanent dans le chat pour les idées (maquette avec une capture par option, réponses « 1A 2A 3A 4A 5A 6A »). Serveur : colonnes `pin_body`, `pin_chs`, `pin_at` dans `chat_settings` (supabase/chat.sql), fonction `adm_pin(texte, salons)`. Jeu : `ON.chatPin()`, `pinHtml()` dans js/chat.js (carte `.ch-pin` au-dessus des messages, ampoule `idee.webp` à la place de l'emoji, bouton vers la page Suggestions, croix = caché jusqu'au lendemain ou jusqu'au prochain changement, `pref.pinHide`), rechargé toutes les 2 min. Panel admin, onglet Annonces : encadré « Message épinglé du chat » (texte 200 caractères, salons Général / Commerce / PvP, Retirer).

## 0.1.50.1 « Nouveaux noms »
Mathis : pouvoir changer le nom des héros et son pseudo (maquette, réponses « 1A crayon plus visible, 2B, 3A, 4A »). Héros : `E.renameChar(S, cid, nom)` (premier changement gratuit par héros, `c.renamed`, ensuite `E.RENAME_COST` = 50 000 kamas), filtre `E.nameBad` / `E.nameProblem` (liste `E.BAD_WORDS`, mots de 3 lettres seulement en mot entier) aussi au départ et dans `E.recruit`. Fiche : `renameHtml(c)` (bouton `.hb-ren`, champ `#renName`, Entrée / Échap). Pseudo : `pseudo_change(p_pseudo)` et `pseudo_info()` dans supabase/chat.sql (30 jours entre deux changements via `profiles.pseudo_at`, ancien pseudo gardé dans `pseudo_holds` 30 jours, vérifié aussi par `pseudo_guard`), `ON.changePseudo/pseudoInfo`, `pseudoChangeHtml()` dans Options › Sauvegarde.

## 0.1.50 « Quêtes, succès et chasses »
js/quetes.js (sans DOM) : chapitres 2 à 5 de la quête principale (`E.QUEST_CHAPTERS`, `E.MAIN_CH1` = 22 garde « Héros d'Amakna »), quêtes de région (`E.REGIONS`, `E.rqGive/rqClaim`, état `S.rq`, ornements `reg_<zone>`), quêtes de la semaine (`E.wkState`, `S.wk`), rang de chasseur et avis d'élite (`E.hunterRank`, `E.eliteState`, `S.belite`), ~315 succès (`prog`, `grp`, `secret`, `hint`), points et paliers (`E.achPoints`, `E.ACH_PALIERS`, `S.achPal`, ornements `pal1/pal2`). Avis : 3 monstres + 1 boss (`E.BOSS_SLOTS`) dans systems.js. Trésor en 3 tailles (`E.TRESOR_SIZES`, parchemin `{ l, k }`, `E.tresorLegClaim`) et nouveaux indices dans suivi.js. Interface : js/questui.js, css/quetes.css ; ornements générés par `node tools/gen_ornements.js` (assets/ui/orn). Classement des points : colonne `pts` de `ladder` (supabase/classements.sql).

## 0.1.49.2 « Roue des Options »
Mathis : rendre l'icône des Options plus reconnaissable (maquette à 3 versions, réponses « 1A 2A 3A »). Glyphe `gear` passé de `GL` (trait, qui ressemblait à un soleil) à `GLF` : roue dentée dorée pleine. Bouton de la barre du haut avec le libellé `.optlbl` (caché sous 600 px). `hOpt(s)` = `h(s)` avec la roue devant chaque « Options » : notes de mise à jour, bulles de découverte, Carnet des découvertes.

## 0.1.49 « Boss des mondes »
Boss commun à tout le serveur (comme le World Boss de Summoners War). js/wboss.js : règles et combat (Gargandyas `m8062`, Fragment d'anomalie, 4 objets, `E.WB_*`, `E.wbDef(n)` rotation de 9 boss, `E.wbWatch/wbWatchStep/wbResult/wbSim` avec hasard `E.wbSeed(n, uid, k)`, boutique `E.wbBuy`, bonus d'XP `E.wbXpUntil`). Force calibrée par `node tools/wboss_calib.js` (équipe équipée ≈ 300 points, grade S). js/wbossui.js : page, carte du chat (`WBUI.card`), effet d'arrivée, bandeau `#wbbar`, tuile d'accueil, option. Serveur : supabase/wboss.sql (`wb_state`, `wb_hits`, `wb_kills`, `wb_info()` public, `wb_start`/`wb_done` pour la fonction « record » `{ wboss: 1 }` qui rejoue l'essai) ; récompenses par `hdv_op` (nouveau champ `untitle` dans market.js) ; annonces `chat_msgs` kind `ann`, data `{ t: "wb", ev: "arr" | "ph" | "dead" }`. Version de test sans serveur : boss local de 1 200 points.

## 0.1.48.6 « Double gain prolongé »
Fin de l'événement repoussée au dimanche 18 octobre 23 h (Paris) : `E.EVENT.to` = 2026-10-18T21:00:00Z (engine.js).

## 0.1.48.5 « Sablier en cadeau »
Récompense de code cadeau `s` (heures de sablier, 24 au plus) : `E.sabGift` (engine.js, plafond `E.SAB_GIFT_MAX`), `E.giveGift`/`E.giftText` (systems.js), type « Heures de sablier » dans l'onglet Codes cadeaux (js/codes.js). `E.sab` ne recharge plus au-dessus de `E.SAB_MAX` mais ne coupe pas les heures offertes.

## 0.1.48.4 « Titre du songe »
Combat (renderCombat, ui.js) : le titre d'un combat du Songe infini lit `E.SG_INT[XP.ii].name` (et le règne dès Paradoxe 1) au lieu de l'ancien `XP.floor` de l'Expédition.

## 0.1.48.2 « Salons Commerce et PvP »
Chat : salons `c` (Commerce) et `v` (PvP) dans `chat_msgs.ch`. Serveur (supabase/chat.sql) : `chat_send` prend `p_ch` (l'ancienne version à 3 paramètres est supprimée), Commerce limité à un message toutes les 30 s, salons lisibles par tous ; supabase/koli.sql annonce les grades dans `v`. Jeu (js/chat.js) : `C.c` / `C.v`, pastilles comptées dans le chat réduit, barre `.ch-top` + `.ch-tabs`, ligne `.ch-strip` (événement + Discord).

## 0.1.48.1 « Multi-élément »
`buildEls(c)` (js/ui.js) : éléments joués (répartition auto élémentaire, sinon parts ≥ 20 % de `c.alloc`, sinon élément de la classe) ; `itemScore` pondère stat 0,1 + 1,3 × part et dommages 0,1 + 0,9 × part.

## 0.1.48 « Le Songe infini »
L'Expédition sans fin (js/expedition.js, js/expui.js) est remplacée par le Songe infini : js/songe.js (moteur, garde les noms `E.exp*` appelés par engine.js ; carte seedée `E.sgMap(w)`, 26 salles, `E.SG_INT` 8 intensités, `E.sgStasis`, Bribes `S.songe`, Marché `E.SG_SHOP`, conversion `E.sgConvert` dans `migrate`), js/songeui.js (`window.SGUI`, actions `sg-*`) et js/legendaires.js (38 objets `E.LEG_LIST`, stats 80-90 % du meilleur objet calculées au chargement `E.legBuild`, Éveil `lgc`, un par héros via `E.equip`, passifs branchés dans dealDamage/startOfTurn/soins/cooldowns et au Kolizéum). Visuel `.lx.cf` / `.lxn.cf` (style.css). Tests : tests/songe.test.js, tests/legendaires.test.js. Simulation : `npm run sim -- --songe`.

## 0.1.47.7 « Sablier économe »
`E.sabBusy` (engine.js) : `E.sabSpend` ne vide la réserve que si un combat, un donjon, l'expédition, une récolte, l'atelier ou un plan de forgemagie avance ; sinon vitesse ×1 et pastille `.sabpill.idle`.

## 0.1.47.6 « Notifications polies »
Notifications (`toast()` dans ui.js) : chat ouvert (`body.chat-open`), la pile `.toasts` passe à gauche du chat sur PC (`right:410px`) et en haut, une seule visible, au téléphone. Pendant la frappe dans `#chIn` (champ non vide), les notifications sont mises en file (3 au plus) et rendues dès que le champ est vide ou quitté. Réglage `S.settings.toastPos` (auto / top / bottom), classes `toast-top` / `toast-bot` posées par `applyDisplay()`.

## 0.1.47.5 « Panoplies d'abord »
`gearPlan(c)` (js/ui.js) : remplissage emplacement par emplacement puis essai de chaque panoplie du sac posée en entier avant de compléter ; mémorisé (`planMemo`). `bestFor`, `slotUpgrade`, `equipBest` et « Meilleur choix » suivent le plan.

## 0.1.47.4 « Curseur à sa place »
`repaintKeep(m, html)` dans ui.js (exposé en `DX.repaint`) : redessine une zone en gardant le focus et la sélection du champ actif, et la valeur des champs libres (sans `data-act`). Utilisé par `paint` et `render` de guilds.js et market.js ; avant, `paint` de la guilde refaisait `focus()` sans position (curseur au début, le nom s'écrivait à l'envers) et celui de l'HdV perdait le focus. Test dans tests/online.test.js.

## 0.1.47.3 « Bon élément »
`itemScore` (js/ui.js) : stats élémentaires et dommages d'un autre élément que celui du héros pondérés 0,1 (au lieu de 0,5 et 0,2) ; `buildMain` prend, sans répartition auto élémentaire, la stat élémentaire la plus investie (`c.alloc`), sinon celle de la classe.

## 0.1.47.2 « Équiper au mieux »
Bouton « Équiper au mieux (n) » pour un héros seul en haut de `charEquipView` (action `teamfix`/`gear` → `equipBest`), n = emplacements où `slotUpgrade` est vrai.

## 0.1.47.1 « Mutateur de l'heure »
Le mutateur de la semaine devient horaire (js/engine.js) : `E.hourIdx`/`E.hourEnd`, tirage pur `E.hourlyAt(S, n)` (mêmes règles : donjons proches du meilleur héros, `E.WEEKLY_MODS` sans « Véloces » ; par journées de 24 h, jamais le même donjon ni le même modificateur que l'heure d'avant), `E.weekly` garde son nom et met en cache `S.weekly = { h, did, mod }`, `E.nextHourly` pour « Ensuite ». `E.weekIdx`/`E.weekEnd` restent pour l'Expédition et les donjons de la semaine. Le post Discord du lundi (`discord_bot.js semaine`) est retiré du workflow.

## 0.1.47 « Galets du Kolizéum »
Les 6 Galets de DOFUS deviennent des ressources (`E.KOLI_GALETS` dans js/koli.js, icônes assets/i) vendues dans la boutique du Kolizéum et échangeables à l'HdV. Les recettes DOFUS des 358 objets du jeu qui en demandent les retrouvent au chargement (table `GALET_RECIPES` régénérée par `node tools/koli_galets.js` depuis DofusDB, à relancer après l'ajout d'objets ; drapeau `E.KOLI_GALET_RECIPES`). Boutique refaite (js/koliui.js `shop()`) : onglets par rayon (`sec`), grille, panneau d'achat collé en bas (quantité −/+/×5/×10/Max, `E.buyShop(S, shop, id, qty)` pour les articles `many`, articles `res`), badge « Pour ton équipe ». Source des ressources hors monstres via `E.RES_SOURCE`. Nouvelle pièce de Kolizeton (cache des images media-v8).

## 0.1.46.1 « Bon objet en tête »
Choix d'un objet (`charEquipView` dans js/ui.js) : tri par gain pour le héros avec `gainFor`/`gearScore` (somme d'`itemScore` + bonus de panoplie via `E.setBonus`) ; objet porté rappelé en haut, objets portés ailleurs (« Prendre ») et trop hauts repliés en bas (`ui.pmore`). `bestFor` (pastille verte, « Tout équiper au mieux ») utilise le même gain.

## 0.1.46 « Donjons de légende »
Lot 2 des donjons manquants : 22 donjons de niveau 200 (réponses de Mathis 1A à 8A, difficulté un peu relevée). tools/build_data.py : 21 sous-zones et 4 régions (cavaliers, wukin, possedes, ecailles) derrière le Kolosso, 22 entrées `DUNGEONS`, `CO_BOSS` += tempete_eliocalypse. Données ajoutées à js/gamedata.js sans modifier l'existant (245 objets, 61 panoplies, 124 monstres). js/data.js : `dg.needs` (la Tempête demande les boss des 4 Cavaliers, vérifié par `E.dungeonUnlocked`, texte `dgNeedTxt` dans ui.js), Fragment d'armure sur les 4 Cavaliers (35 %), `KEY_FIX` Dent de zarbivore et Shampoing Rhoarim. `E.DG_EASE` (1,1 à 1,55) réglé par simulation : bon équipement 6,1-7,3, optimisé 8,2-10. Trophées `TROPHY` (systems.js) et décors `DG_DECO` pour les 22. Zones de chasse : sans équipement 88-99 % de défaites, bon équipement 0-0,2 %.

## 0.1.44.2 « Offrande fixe »
Almanax : `E.almanax` tire l'offrande et la cible avec `S.almLvl = { day, lvl }`, le niveau du meilleur héros au premier passage du jour (seulement pour le jour en cours) ; récompenses (kamas, XP) au niveau actuel. Avant, chaque niveau gagné pouvait changer l'offrande demandée.

## 0.1.44.1 « Boss secondaires »
Suite de l'inventaire du contenu (contenu/inventaire-contenu-dofus.md). tools/build_data.py : `CO_BOSS` gagne le Laboratoire du Tynril, le Clos des Blops, le Dojo du Vent, la Tanière Givrefoux et les Cavernes du Kolosso (tous les boss DofusDB du donjon se battent ensemble) ; `POOL_FORCE` garde le Gorgouille (grades niveau 400) dans les salles de l'Antre du Dragon Cochon au niveau du boss ; `drop_ok` n'écarte plus que les « Fragment de carte » et « Fragment de mémoire » (et les types 173, 248). Données fusionnées dans js/gamedata.js sans toucher l'existant (10 monstres, 13 ressources, 55 équipements, 6 panoplies). js/engine.js : `dg.coBossHp` remplace `E.COBOSS_HP` par donjon ; js/data.js le règle (Tynril 0,2, Kolosso 0,15) d'après tools/simulate.js (bon équipement : stasis 5,2 et 5,0). `KEY_FIX` couvre 15 clés de plus et vise toutes les sous-zones d'accès (`sub.dungeons`) ; 5 récoltes niveau 200 ajoutées à `HARVEST.suf_embruns`.

## 0.1.44 « Kolizéum »
Kolizéum 3 contre 3 (réponses de Mathis : 1A à 12A, tickets de Koli, saisons d'une semaine, Kolizetons). Moteur (js/engine.js) : combat d'équipes de héros `E.koliSetup` (F.pvp ; les côtés sont échangés avant le tour d'un héros de l'équipe 1, `isHero`, glyphe Féca par équipe), érosion dès le tour 10, victoire aux PV au tour 20 (`E.KOLI`), puissance par classe et niveau `E.KOLI_POW` réglée par tools/koli_tune.js (tools/koli_sim.js pour vérifier). js/koli.js : état `S.koli` (équipe d'arène, cote Elo, tickets `ticket_koli` 10 par jour jusqu'à 30, journal), grades `E.KOLI_GRADES`, semaines `E.koliWeek` (comme gb_week), Fantômes `E.koliGhost`/`E.koliGhostOpp`, chance `E.koliChance` (20 combats d'essai), récompenses `E.koliReward`, boutique `E.SHOPS.koli`, ornements `koli` et `koli_ban`, en ligne `E.koliOnline`/`E.koliSync`. js/koliui.js : page Jouer › Kolizéum et écran de combat (`koliWatchStart` dans ui.js). Serveur : supabase/koli.sql (koli, koli_weeks, koli_fights, koli_row, koli_opps, koli_done, koli_me, lb_koli) et `{ koli }` dans la fonction « record » (adversaires, combat joué par le serveur). Emblèmes des grades : assets/ui/koli/. Test : tests/koli.test.js.

## 0.1.43 « Forgemagie de DOFUS »
Forgemagie fidèle à DOFUS (réponses 1A à 26A de Mathis). js/systems.js : six métiers `E.FM_JOBS` (appris au niveau `E.FM_LEARN` = 65 du métier d'artisanat lié ; `E.fmJobs` reprend l'ancien `S.fmJob` pour les six, `old` ouvre tout aux anciens forgemages), XP selon l'écart de niveau (`E.fmXpFor`), signature au niveau 200 (`E.signItem`). `E.forgemage` : trois issues (`E.fmOdds`, réglages `E.FM_ODDS`), reliquat `it.well` (effacé à l'HdV, js/market.js), over à `E.OVER_W` = 101 de poids, exo d'une caractéristique par le reliquat jusqu'à `E.EXO_STAT_W` = 20, plus de kamas ni de « Nourrir le Forgemage ». Exo PA/PM/Po/Invo sur tout objet (`E.EXO_STATS`, un seul PA/PM/Po porté par héros). Runes de transcendance (`ta:`, `E.TRANS`) dans les coffres de palier 20+ de l'Expédition. Coefficient de brisage commun en ligne : supabase/brisage.sql (`brisage_list`, `brisage_hit`), `E.netCoef`/`E.netCoefHits`, `brisageNet()` dans js/ui.js. Quête principale : l'étape 16 devient « Briseur de runes ». Simulation : tools/fm_sim.js (objets 100-200 : 104 à 111 % du poids au jet max après 250 runes d'over). Interface : `dayBar`, `recolteHtml`, `craftHtml`/`recDetail`, filtres `fltOf`/`filterBar` (retenus dans `S.settings`), `fmHtml`/`fmBench`, `brisageHtml`, `runesView`, `fmPlansHtml`. Test : tests/forgemagie.test.js.

## 0.1.42 « Accueil du jour »
Accueil refait (maquette validée par Mathis, réponses 1A à 12A) : `renderHomeInner` affiche un bandeau `.ac-ban` (zone + `diffTag`, rendement `E.zoneRate` en une ligne, têtes des héros `.ac-h` avec pastilles de `teamAlerts`, `fsGauge`), la ligne « Zone conseillée » (`bestSub`) quand l'équipe chasse ailleurs, les tuiles `homeTiles()` (défi, Almanax, avis, coffres, achats du jeu, sablier, prochain héros), `homeEvents()` (mutateur de la semaine + donjons éclair), la quête avec une ligne de chiffres et le panneau Journal / Derniers combats (`ui.hj`, `ui.hjAll`). Nouvelles actions : `homehero`, `hgo`, `hjtab`, `hjall`. La carte Discord devient une ligne `.dcline`. Les grandes cartes `heroCard`, les KPI et les Consommables quittent l'accueil. Test : `tests/smoke.test.js` vérifie les tuiles, les onglets, l'ouverture d'un coffre et la tête d'un héros.

## 0.1.41 « Donjons oubliés »
18 donjons classiques (niv. 40-110) absents de la liste `DUNGEONS` de tools/build_data.py, dont la Gelaxième Dimension (Gelano). Nouvelles sous-zones et régions (Albuera, Îlots de la mer d'Asse, Bonta et Brâkmar) dans `ZONES`. Les données ont été ajoutées à js/gamedata.js sans modifier l'existant (les recettes et PV des objets et monstres déjà présents ne bougent pas). `CO_BOSS` : les 4 Gelées Royales se battent ensemble (`dg.coBoss`, PV × `E.COBOSS_HP` = 0,4). `POOL_MIN` écarte les Larves Solitaires. Boss au grade aberrant (Maître des Pantins, niveau 400) ramené au niveau du donjon. `KEY_FIX` (js/data.js) : Blugely, Rougely, Vertgely, Pièce de Koffrefor, Larve pétrifiée d'Ecaflipuce ; recette de la Petite Larve Dorée. `HUNT_EASE` : Plage de Corail 0,9. Simulation : les 18 donjons dans les cibles (bon équipement stasis 5-7, optimisé 8-10).

## 0.1.40.2 « Équipe rangée » (bêta 0.1.40)
Page Équipe et héros refaite (maquette validée par Mathis, réponses 1A à 10A) : `renderTeam` affiche `teamTopHtml` (titre, compositions en puces, Idoles, Âmes, Partager), la liste `teamListHtml`/`teamRow` (groupes Première ligne, Arrière, Réserve, ligne dorée « Recruter un héros ») et la fiche `heroesHtml` (bannière `.hban` à la couleur de classe avec le symbole en filigrane, menu `ui.heroMore`, onglets `.htabs` collés). Au téléphone, `ui.tview` = "list" ou "hero". Les grandes cartes `teamCard` et la colonne de têtes `heroRail` (0.1.32.1) disparaissent ; ↑ ↓ suivent l'ordre de la liste. Le placement passe dans « Réorganiser » avec les compositions. Correctif : `.tag.soft` illisible en Émeraude.

## 0.1.40.1 « Annonces pour tous »
Bandeau d'annonce (js/chat.js) : `banner()` n'était appelé qu'au lancement et à l'arrivée d'une annonce dans le chat (temps réel). Il est maintenant relu toutes les 2 minutes : une annonce « bandeau seul » atteint les joueurs déjà connectés, et un bandeau expiré disparaît sans recharger.

## 0.1.39.2 « Idées à l'heure »
js/idees.js : le remerciement annonce la publication sur Discord « dans la demi-heure » (le workflow planifié toutes les 10 min n'est lancé par GitHub que toutes les 20 à 30 min environ).

## 0.1.39.1 « Almanax bien ouvert »
Le volet « Tous les bonus » de l'Almanax garde son état (`ui.almAll`, action `almall` sans rendu, comme `autotoggle`) : le rafraîchissement de la page le refermait.

## 0.1.39 « Les Mérydes de l'Almanax »
Almanax refait (systems.js) : calendrier de DOFUS `ALM_CAL` (366 jours, Méryde + type, généré par `tools/import_almanax.py` depuis DofusDB), 15 types `E.ALM_KINDS` (valeurs `v` équilibrées avec Mathis), cible `E.almTarget` (famille / zone / donjon tirés du jour et du niveau du meilleur héros), `E.almWhere` pour « Y aller ». Le bonus ne passe plus par `E.bonus` (plafond commun) : le moteur appelle `E.almMult(S, quoi, x)` (xp et kamas par monstre, butin, archi, chal, chal1, gather, filon, enclos) et `E.almChance` (eco, craft2, fm, brise), neutres sans offrande. `S.almanax = { day, kind, v, t, job }` ; un ancien `{ pct }` du jour ne donne plus de bonus. Offrande : + `E.almOfferXp(niveau)` XP par héros de l'équipe (`monsterXp × 750`, ≈ 15 min de chasse). Test : tests/almanax.test.js.

## 0.1.38 « Tout passe par l'HdV »
Fin de la vente au jeu : `E.sellItem` et `E.sellRes` supprimés (plus dans `E.ACTIONS`). Inventaire : « Vendre à l'HdV » (`MARKET.sellItem(uid)`, `MARKET.sellRes(key)`, visible seulement avec le serveur en ligne). Règles automatiques : `action`/`recycle` « sell » migrés en « break » à la lecture de la partie, défaut « break ». Marchand de secours `E.merchantRes` à `E.MERCHANT` = 30 % de `E.resPrice` pour `S.resCap` (systems.js) et la limite de banque (vie.js). Achats du jour : `E.gameBuys(S)` (3 ressources tirées du jour et de la tranche de niveau, prix `ceil(resPrice × 1,5)`, 100 chacune, `S.gbuy`), action `gameBuySell` (carnet : « Achats du jour »). HdV (market.js) : plancher 1 kama par unité, repères prix moyen / valeur de base, confirmation sous 50 % de la référence (`mk-lowok`), offres d'achat sous 50 % de la valeur de base rangées en bas avec « très bas ». Aucun changement SQL : le serveur n'imposait déjà que prix ≥ 1.

## 0.1.37.2 « Prix des héros »
`recruitPrice`, `canRecruit`, `recruitBtn` dans ui.js : prix sur le bouton « Recruter » (doré `.btn.kgold` si payable, sinon « il manque »), prix sous le « + » de la colonne des héros, pièce `.navcoin` sur « Équipe et héros », encadré `.rprice` dans la fenêtre de recrutement. Aucun changement de règle.

## 0.1.37.1 « Donjons à la chaîne »
Fiche de donjon : bloc `.chainbox` (1, 3, 5, 10, 20 sous le nombre de clés, « Toutes » = `ui.dgChain` -1, pas à pas − / +), retenu par donjon dans `S.dgChains`. `S.dungeon.tot` / `run` donnent « course n sur N » (en-tête du combat, menu « Combat en cours ») ; action `E.stopChain` (« Arrêter après celui-ci ») met `chain` à 1. Défaite ou clé manquante : arrêt comme avant.

## 0.1.37 « Sac agrandi »
`E.ITEM_CAP` 300 → 1 000, Grenier `per` 25 → 50. Coffre de trop-plein : `S.over` (objets complets avec `at`), taille `E.overCap(S)` = 200 + 10 × niveau de Grenier. `E.rollItem` marque le sac à vérifier ; `E.bagFlush(S)` (au début de `E.tick`, et à la fin de `E.catchUp` qui renvoie `over`) range les objets les plus récents non protégés au-delà de `E.itemCap`, puis brise les plus anciens du trop-plein en trop. Les règles automatiques passent avant (elles agissent au moment du butin). Actions `overTake`, `overBreak`, `overBreakAll`, `breakDupes` (`E.dupesList` : jamais portés, verrouillés, en tenue, Rayonnants, exo, parfaits, trophées). Les garde-fous « sac plein » des butins, coffres, quêtes, trophées et Expédition sont retirés (la fabrication refuse toujours un sac plein). Onglet `over` de l'Inventaire, bouton « Vendre à l'HdV » via `MARKET.sellItem(uid)`.

## 0.1.36.1 « Stats en combat »
Fiche › Caractéristiques : bloc « En combat » (`combatStats` dans ui.js) qui recalcule ce que `charEntity`, `applyFightBonuses` et `HUNT_SMALL`/`SMALL_TEAM` ajoutent en combat (PV, dégâts d'équipe, Fureur, dégâts reçus, critique réel, soins, XP, Prospection effective), résistances au-delà de 50 % signalées. Infobulles `STAT_HELP` alignées sur le moteur (critique ×1,25, Prospection dégressive, base PA et Initiative, Esprit Libre), « % » sur Rés. Neutre et Dommages aux sorts.

## 0.1.36 « Boîte à idées »
Page `sugg` (Communauté › Suggestions, toujours visible) et bouton dans Options › Aide : js/idees.js. Le jeu appelle `idea_send` (supabase/idees.sql, table `ideas`, avec ou sans compte : une idée / 10 min, 10 / jour, 30 / h pour les invités, pas de liens). Le workflow « Suggestions vers Discord » (toutes les 10 min) publie les idées en attente dans le forum #idées avec leur tag (`discord_bot.js suggestions`) et note l'adresse du fil. Panel admin : onglet « Suggestions » (`adm_ideas`, `adm_idea_hide`). Sans serveur, l'idée est copiée et le Discord s'ouvre.

## 0.1.35.3 « Chat refermable »
Chat : avec quatre onglets en `white-space:nowrap`, l'en-tête (`.ch-head`) dépassait les 380 px du chat sur PC et poussait `.ch-x` hors du cadre (`overflow:hidden`). En-tête compact, onglets qui rétrécissent au besoin, « en ligne » (`.ol`) qui se coupe en premier, `.ch-x` jamais réduit. Test : tests/online.test.js vérifie que le bouton reste dans le cadre sur PC et téléphone.

## 0.1.35 « Héros en réserve »
`E.HERO_MAX` = 12 héros, `E.TEAM_MAX` = 8 en équipe (`E.activeCount`). Un héros recruté ou rappelé de la récolte quand l'équipe est pleine passe au repos. `E.dismiss` congédie un héros (objets, familier et monture au sac, compositions, entraînement et atelier nettoyés) et rend `E.dismissRefund` = moitié de `recruitCost(nombre de héros)`. Classement « niveau » (`V.summary`) : 8 meilleurs héros. `S.recLv` (niveaux donnés par les recrutements) part dans `meta.rec` ; `ladder_from_save` (supabase/classements.sql, colonne `rec`) ne les compte pas comme un saut de niveaux suspect.

## 0.1.34.2 « Tout dans le sac »
Plus de conversion en kamas des objets 20 niveaux sous le meilleur héros (`E.LOW_ITEM_GAP` retiré de giveRewards) : ils passent par `E.applyAuto` puis le sac comme les autres.

## 0.1.34.1 « Butin entier »
`E.lootPenalty` renvoie toujours 1 : plus de baisse des ressources et objets sur les monstres faibles. `E.LOW_ITEM_GAP` (objets 20 niveaux sous le meilleur héros changés en kamas) inchangé.

## 0.1.34 « Zones à ta mesure »
Zone conseillée (`bestSub` dans ui.js) et « Suivre mon niveau » (`E.autoZoneTarget`) : milieu de la sous-zone (`E.subMid`) ≤ niveau moyen de l'équipe, sans malus d'XP, hors zones « Difficile ». `E.zoneDiff` : moyenne glissante des victoires (`zoneStats.ew`, ≈ 10 combats) et niveau moyen au dernier combat (`lv`), oubliée après 5 niveaux. Malus d'XP `E.XP_PEN` : libre jusqu'à 6 niveaux, −5 %/niveau, plancher 30 %. `E.HUNT_EASE` : PV et dégâts × par sous-zone (41 zones, calibré pour qu'une équipe de 4 aux objets 8 niveaux en dessous perde < 8 % au niveau du milieu de la zone), gains inchangés.

## 0.1.33.2 « Hauts faits à part »
Chat (js/chat.js) : onglet `h` « Hauts faits ». `isFeat(m)` = annonce automatique (`kind = 'ann'` sauf `data.t = 'admin'`) ; ces messages quittent le Général (liste, compteur non lu, aperçu du chat réduit) et ont leur compteur `unreadH`, qui ne s'ajoute pas à la pastille du chat réduit. Aucun changement serveur.

## 0.1.33.1 « Chat libre »
Chat : la liste de mots interdits de `chat_send` (supabase/chat.sql) est retirée. Restent le blocage des liens, le mode lent, l'anti-doublon, les signalements et les sanctions (muet, bannissement, suspension).

## 0.1.33 « Offres d'achat »
Hôtel de vente : table `hdv_orders` et RPC `hdv_order_new`, `hdv_order_fill`, `hdv_order_cancel`, `hdv_orders_list`, `hdv_orders_mine` (supabase/hdv.sql). Les kamas (prix × quantité + 2 %) sont retirés par une opération à la création ; chaque vente crée deux opérations (vendeur payé, acheteur livré avec `got`, qui affiche une notification). `hdv_order_close` rend `held − reçu × prix − taxe(reçu × prix)`. Expiration dans `hdv_sync`. Client : onglet `ord` de js/market.js (vues « On achète » et « Mes offres »), encadré `.mkobox` sur la fiche d'une ressource, proposition « Vendre directement » dans le formulaire de vente.

## 0.1.32.2 « Zones toujours visibles »
Encyclopédie : `.panel` a `overflow:hidden`, ce qui empêchait `position:sticky` de la colonne `.enczones`. Le panneau du Bestiaire (`.encpanel`) passe en `overflow:clip`, et la colonne se cale sous la barre du haut (`--sth`).

## 0.1.32.1 « Héros à portée de clic »
`heroRail(c)` (ui.js) : colonne `.hrail` dans `.fichewrap` à côté de `.fichemain` (fiche du héros), collée avec `position:sticky` sous la barre d'état ; au téléphone (< 860 px) elle devient une bande en haut de la fiche et remplace la rangée `.chips`. Pastilles : `hr-g` (meilleur objet, via `teamAlerts`), `hr-p` (points à répartir), `.out` (repos ou récolte). Flèches ↑ ↓ : `heroRailKey()` dans le gestionnaire `keydown`, seulement sur PC et quand la fiche occupe l'écran.

## 0.1.32 « Encyclopédie rangée »
`encyclopediaHtml()` (ui.js) : compteurs `.enckpis` (dont l'album des âmes, `data-act="archis"`), onglets `ui.enc.tab` (`best`, `fam`, `boss`) et lien vers Inventaire › Panoplies (`encsets`). Bestiaire : zones `.enczones` (menu `enczonesel` sur téléphone), zone par défaut = zone de chasse, recherche `encsearch` (nom de monstre ou butin connu, 60 résultats au plus), filtres `ui.enc.f`. Familles par zone (`encFamZone`) ou « presque finies ». Boss triés par niveau. `encCard` coupe les butins après 8 (`encmore`).

## 0.1.31.1 « Chat à sa place »
Chat : `paint()` (chat.js) lit la position de la liste avant de la redessiner (l'ancienne liste détachée renvoyait 0, d'où la remontée en haut à chaque rafraîchissement). En lisant plus haut, la position est gardée et `C.below` affiche le bouton « Nouveaux messages » (`ch-bottom`).

## 0.1.31 « Menus rangés »
Navigation en 5 groupes : `NAV` (ui.js, Communauté seulement en ligne), `navKey()` / `navGo(k)` traduisent l'état (`ui.tab`, `ui.world`, `ui.qt`) en clé de menu et inversement, `renderNav()` dessine la colonne PC (`.sn-side`, réduite par `S.settings.navMini`) et la barre téléphone (`.sn-mob`), `navMenuSheet()` les tuiles du bouton Menu. Donjons et Encyclopédie sont des pages seules de `renderWorld` ; `team` et `heroes` fusionnent (`#teamtop` rafraîchi seul, fiche `#fiche`) ; Succès et Ornements (`COL`, questui.js) quittent le journal. Bulle `NAV_NEWS` une fois (`S.navv`, `S.navNews`).

## 0.1.30.1 « Fabrication en série »
Artisanat : boutons « ×10 » et « Max ×N » à côté de « Fabriquer ». `E.craftCount` (engine.js) donne le nombre fabricable (ressources, niveau de métier, place dans le sac, 1 pour les recettes uniques) ; `E.craftMany` répète `craftItem` / `craftSpecial` (jets, XP et quêtes identiques à la fabrication une par une) et s'arrête à la première erreur.

## 0.1.30 « Coffres »
Cinq coffres du sac (`coffre_bois` … `coffre_obsidienne`, `coffre_douze`, data.js) ouverts par `E.openChest` (systems.js, table `E.CHEST_TIERS` : kamas = minutes de chasse × niveau du meilleur héros). Visuels SVG dans `assets/ui/coffres`, fenêtre d'ouverture `t: "chest"` (ui.js). Premier passage de stasis : `E.stasisChest(k)` (engine.js). Nouvelles sources : défi (série 7 et 30), record d'Expédition (`S.cnt.expChestRec`), trésor, Almanax 90 jours, Comptoir des temples.

## 0.1.29.5 « Dévotion débloquée »
Quête principale : `E.questProgress` (systems.js) compte l'étape `almanax` comme faite si `E.almanax(S).done` (offrande du jour faite avant l'étape) ; `checkQuest` dans `E.deserialize` débloque les sauvegardes coincées.

## 0.1.29.4 « Héros disponible »
« Envoyer un héros » d'un métier : `gatherPick(job)` (ui.js) choisit le héros par défaut : libre, puis au Havre-Sac, puis chasseur, puis récolteur d'un autre métier, et en dernier celui déjà sur ce métier (égalité : héros sélectionné).

## 0.1.29.3 « Protecteur à portée »
Protecteurs : `E.protWhy` (seuls bloquants : donjon, expédition, équipe vide) ; `E.protFight` rappelle les héros d'équipe qui récoltent et lance la chasse si besoin, mémorisé dans `protector.back` puis rendu par `E.protRestore` (via `S.protBack` dans `E.protExpire`) à la fin du combat ou au départ du protecteur. Bulle d'aide `protector` dans welcome.js.

## 0.1.29.1 « Badge du créateur »
Badge de l'équipe à côté du pseudo : `staff_list()` (supabase/chat.sql, lisible sans compte : créateur = `admins`, modérateurs = `mods`) chargé une fois par `staffLoad` (ui.js), puis `pname(pseudo, user_id)` / `staffCls` (exportés dans `DX.social`) dans le chat, les classements (podium, lignes, profil) et la guilde. Style `.xen` / `.xtag` / `.mtag` / `.is-crea`. Pseudos qui imitent l'équipe refusés : `pseudo_imite` + déclencheur `profiles_pseudo_guard` côté serveur, `ON.pseudoProblem` côté jeu.

## 0.1.29 « Sablier de Xélor »
Vitesse ×2 / ×3 limitée par une réserve : `E.sab`, `E.sabSpend`, `E.sabSet` (engine.js, `S.sablier` = réserve en secondes, recharge `E.SAB_RATE` en vrai temps jusqu'à `E.SAB_MAX`, débloqué à `E.SAB_UNLOCK_STEP` étapes de quête). La boucle (ui.js) appelle `E.tick(S, dt × vitesse, dt)` : le temps de jeu compté reste le vrai temps (contrôle des classements). Bouton `sabHtml` / fiche `sabSheet`, style `.sabpill`.

## 0.1.28.5 « Presque fabricable »
Ateliers : `ui.craftMiss` (-1 toutes, 0 fabricables, 1 à 3 = ressources différentes manquantes au plus) remplace `ui.craftOnly` ; `r.miss` calculé dans `craftHtml`, tri par manque puis niveau. (Bêta 0.1.29.2.)

## 0.1.28.4 « Double gain dans le chat »
Rappel de l'événement en cours en haut du chat (`eventHtml` dans js/chat.js, style `.ch-ev`), affiché tant que `E.eventOn()`.

## 0.1.28.3 « Double gain »
Événement XP et butin x2 pendant 48 h, du 12/10 21 h au 14/10 23 h (heure de Paris) : `E.EVENT`, `E.eventOn`, `E.evMult` dans engine.js, appliqués dans `giveRewards` (XP par héros et butin, donc aussi l'absence) et `resRateH`. Bandeau `.updbar.ev` pendant l'événement. Pour un prochain événement, changer `E.EVENT`.

## 0.1.28.1 « Idlus en ligne »
Le jeu public passe en ligne avec tout le contenu de la version de test 0.1.28.1 : comptes facultatifs (Discord ; l'e-mail attend un vrai service d'envoi), sauvegarde en ligne, classements, chat, Hôtel de vente et échanges, guildes, boss de guilde et Percepteurs, défi du jour, codes cadeaux, Expédition sans fin, carnet de bord, chasse au trésor, commandes d'artisans et temples, cadres de métal, journal de quêtes. Le public reprend le serveur Supabase de la bêta (`js/online.js` : un seul monde) ; la bêta n'a plus de serveur, et le workflow « Serveur en ligne » se déclenche désormais sur `main`. Le panel de test (`js/admin.js`) et la récompense Pionnier restent réservés à la bêta.

## 0.1.20.1 « Bouftous apprivoisés »
- Retour joueur : Bouftous à 700-1100 PV, équipe balayée en boucle. `E.MON_POW.hunt` passe de [[15,1,1],[30,4.5,4]] à [[20,1,1],[30,2.6,2.4],[40,4.5,4]] et `minGroup` (4 monstres au moins) ne s'applique plus qu'aux zones dont le niveau max atteint 33 (avant : 25). Même correctif que la bêta 0.1.23.1.
- Bonus « petit groupe » en chasse et soins seulement si un héros est blessé : même correctif que la bêta 0.1.24.3 (`E.HUNT_SMALL`, `E.huntMon`, `charTurn`).

## 0.1.20 « La grande mise à jour »
Le jeu public reçoit tout le contenu de la version de test : niveau 200 et 51 nouveaux donjons, mutateur éclair, combats animés, 19 classes, familiers, montiliers et montures, forgemagie exotique, idoles, Renaissance, archimonstres et Dofus, île des Wabbits, défi du jour, garde-robe, bulles de découverte et recherche rapide. La partie est gardée. Les comptes, classements, chat et hôtel de vente restent sur la version de test jusqu'au multijoueur ; le panel de test n'est pas publié.

## 3.4.4 « Nouvelle adresse »
- Le jeu s'ouvre maintenant sur **idlus.github.io** ; l'ancienne adresse y renvoie et la partie du navigateur suit le joueur.

## 3.4.3 « Passif visible »
- **Recruter un héros** : la description et le passif de la classe choisie s'affichent en entier (ils étaient écrasés sous la grille des classes).

## 3.4.2 « Symboles de classe »
- **Symboles de classe** sur l'écran de départ et au recrutement, avec le héros en pied dans le panneau de la classe.
- **Choix de la tête** dès la création du héros.
- **Forgelance** : apparence tirée de l'illustration officielle ; **Ouginak** : têtes défectueuses retirées.

## 3.4.1 « Discord »
- **Signaler un bug** ouvre directement le forum Bugs du Discord (modèle de rapport copié).
- **Serveur Discord** réorganisé : entraide, builds, captures, forums Bugs et Idées, version de test, mutateur de la semaine chaque lundi.

## 3.4.0 « Havre-Sac »
- **8 pièces** (Accueil → Havre-Sac) : les améliorations gardent leur niveau ; atelier à construire, enclos à venir.
- **Meubles placés** : 43 meubles (28 trophées de boss, Comptoir, Almanax, Bricoleur, butins rares, succès), 14 places ; un meuble n'agit qu'une fois placé.
- **Trophées de boss** : première victoire en stasis 5, +1 % à +4 % selon le niveau du donjon.
- **Salle d'entraînement** : un héros hors de l'équipe gagne 25 % de l'XP moyenne de l'équipe (moins au-delà de 10 niveaux d'écart).
- **Atelier** : fabrication automatique toutes les 20 minutes, même hors ligne.
- Plafond des bonus : +175 % d'XP, +175 % de butin, +200 % de kamas.

## 3.3.0 « Combat vivant »
- **Placement de l'équipe** (onglet Héros) : première ligne ou arrière. Les monstres visent la première ligne 3 fois sur 4 ; placement automatique par défaut, modifiable à la main.
- **Monstres à mécanique spéciale** : les Rôdeurs visent l'arrière, les Bondisseurs ignorent les rangées.
- **Champions en chasse** : environ un combat sur 100 ; PV ×2, dégâts +20 % et un pouvoir (Enragé, Blindé, Vampirique, Véloce, Meneur, Traqueur) ; XP ×3, butin ×2, une ressource garantie. Succès à 10, 100, 500 et 1 000 Champions.
- **Décors** : un décor par donjon, salle du boss assombrie, météo en chasse ; option « Effets de décor ».

## 3.2.3 « Répartition au choix »
- Points de caractéristiques : mode Automatique ou Manuel pour chaque héros, avec des boutons −1/−10 pour reprendre des points et une pastille quand il en reste à placer.

## 3.2.2 « Confort »
- **Pourquoi j'ai perdu ?** : après une défaite, l'onglet Butin explique en une phrase ce qui a manqué (« cause : action »), avec les faits du combat et jusqu'à trois objets conseillés (dans le sac, à fabriquer, à looter). Les six derniers rapports restent consultables depuis « Derniers combats ».
- **Objectifs épinglés** : une bande sous la barre du haut suit jusqu'à 3 objectifs sur tous les écrans (quête principale d'office, avis de recherche, mission d'alignement, liste de courses, niveau d'un héros, succès).
- **Temps estimé** : au survol (ou au toucher) de la barre d'XP d'un héros, dans la liste de courses et sur les clés de donjon.
- **Notifications** : six évènements au choix dans les Options, avec une notification du navigateur quand l'onglet est en arrière-plan.

## 3.2.1 « Petit lot »
- Tenues : 3 équipements complets enregistrables par héros, remis en un clic (objets protégés de la vente et du brisage)
- Mutateur de la semaine : un donjon par semaine avec un modificateur imposé, +25 % d'XP et de butin, +50 % de poussière
- Entrée des boss (nom, stasis, mécaniques) et flash de seconde phase
- Moments de récompense : objet Rayonnant, palier de 10 niveaux, premier passage de stasis
- Codes de build à partager (sorts, caractéristiques, équipement), à lire et appliquer

## 3.1.2 « Nouvelle interface »
- Thème Émeraude (couleurs du logo DOFUS 3), thème Nuit violette en option ; nouveau logo (œuf émeraude)
- Écran de combat : arène adaptative en quinconce, bande des challenges, vue compacte, arène fixe et onglets sur mobile
- Icônes : menus en médaillons, objets officiels DOFUS (kamas, poussières, clés, coffres, challenges) à la place des émojis
- 3.1.1 : stasis plus exigeante (dégâts ×1,2 par niveau), fabrication des parchemins

## 3.2 « Héros en pied »
- Raretés d'objets (Commun, Peu commun, Rare, Épique, Légendaire) selon leur origine, visibles partout, avec filtre et tri dans l'Inventaire
- Fiche héros en pied : le personnage au centre de son équipement
- Cartes de héros allégées : héros en pied, liseré et ruban à la couleur du cadre

## 3.1 « Donjons et classes »
- Héros en pied (rendus d'apparence DOFUS), têtes et palettes au choix, coiffes et capes visibles (64 objets pour commencer)
- Stasis 1 à 10 dans chaque donjon : synchronisation, élites, modificateurs, seconde phase, temps limité, boss légendaire ; coffres, poussière de stasis, parchemins, records, ornement
- Nouveau menu des donjons, challenges mis en avant (encart, série, détail), nouveaux passifs de classe avec jauge
- Caractéristiques : paliers DOFUS, restat gratuite, auto-répartition avec palier, parchemins Petit/Grand (+100 max par caractéristique)

## 3.0.3 (application installable)
- PWA : icône, plein écran, jeu hors connexion (service worker), bouton « Installer » et guide iPhone
- Nouvelle adresse : https://mathiss29.github.io/idlus/
- Serveur Discord, bouton « Rejoindre » sur l'Accueil et « Signaler un bug » dans les Options

## 3.0.2 (équilibrage des classes)
- Classes rééquilibrées par leurs sorts et passifs (Iop, Pandawa, Sadida, Zobal, Eliotrope, Crâ) ; correctif de puissance limité à ×0,8–×1,2
- Bandeau « mise à jour appliquée » avec résumé, notes de mise à jour dans les options, alerte quand une nouvelle version est en ligne (`version.json`)

## 3.0.1 (correctifs)
- Toutes les clés de donjon sont fabricables (Squelettes, Pitons, Dragon Cochon, Goulet : ingrédients ajoutés aux monstres de la zone)
- Les 178 sorts de placement ou d'état ont un effet adapté au combat automatique (bonus, bouclier, soin, affaiblissement, PA…) qui évolue avec leur niveau
- Nouvelles sous-zones de transition : Bordure de Kaliptus (68-78), Orée de la Forêt Sombre (74-82), Pentes du Canyon (76-86)
- Variantes au-delà du niveau 120 repliées ; équilibrage des classes recalculé

## Nouveautés v3 « Builds et contenu »
- Vrais sorts de DOFUS 3 pour les 19 classes (jusqu'au niveau 120) avec leurs variantes (gratuites) ; 6 emplacements, 7 au niveau 50, 8 au niveau 100
- IA de combat revue : protections et invocations d'abord, puis l'attaque la plus rentable par PA ; règle de ciblage par sort
- Profil de build par héros (élément principal, sélection automatique des sorts) et simulateur de dégâts
- Nouvelles caractéristiques : dommages critiques, dommages élémentaires, résistances fixes, % dommages aux sorts
- Sorts des monstres, mécaniques de boss (Rage, Renforts, Carapace, Attaque dévastatrice) et invocations simplifiées
- Challenges (1 par combat, 2 en donjon) : +5 à +12 % d'XP et de butin, série jusqu'à +5 % ; option « 🎯 Respecter » pour l'IA
- Contenu jusqu'au niveau 120 : Cania étendue, Sidimote, Koalaks, Abraknyde sombre, Moon, Dragœufs, Otomaï, Minotoror, Pandala, début de Frigost, 17 nouveaux donjons
- Progression plus rapide de 40 à 60, plus lente après 100 ; butin réduit sur les monstres trop faibles
- « Suivre mon niveau » (changement de zone automatique) et rapport d'absence détaillé (objets à équiper, niveaux, archimonstres)
- Équilibrage des 19 classes par simulation (solo, équipes, donjons)

## Nouveautés v2.7 « Équilibrage »
- Progression accélérée jusqu'au niveau 60, objets et ressources plus rares (recyclage des doublons, coffre garanti sur les boss)
- Prospection d'équipe dégressive, Synergie (+2 % par classe différente), passifs de métier personnels
- Récolte : choix direct de la ressource, outils fabriqués (recettes multi-métiers + Éclats de trouvaille), filons rares
- 13 consommables (bonbons, Fiole de Résurrection, Potion de Savoir, Parchemin d'Avis, Cristal de Forgemagie, coffres) et barre de raccourcis
- Récompenses à thème pour la quête principale, Bureau des primes (jetons), Comptoir de la cité (insignes), série d'Almanax, meubles en attente du housing
- Sac réorganisé (catégories, grille, filtres, fiche sources/usages, liste de courses, vente en masse) et forgemagie filtrable avec favoris et historique

## Contenu (v2.6 « Krosmoz »)
- 4 zones : Incarnam, Astrub, Amakna et les Plaines de Cania — 38 sous-zones, monstres réels jusqu'au niveau ~70 et leurs archimonstres
- 11 donjons avec leurs vrais boss et leurs clés (dont Tofus, Squelettes, Scarafeuilles, Bworks, Kwakwa, Blops)
- 474 équipements réels, 72 panoplies (bonus affichés palier par palier), objets Rayonnants
- 19 classes avec passif ; carte de héros avec 10 cadres (un tous les 20 niveaux) + cadre Krosmoz au niveau 200, ornements et titres
- Combat automatique ou manuel (choix du sort et de la cible, retour en auto après 10 s), effets visuels par élément
- Quête principale, avis de recherche, alignement Bonta / Brâkmar (ordres, rangs, missions), Almanax quotidien, 57 succès
- Havre-Sac (améliorations permanentes en kamas), forgemagie (runes + kamas, exo-jets), brisage, Emblème du Solitaire
- Métiers : un héros = une activité (chasse ou récolte dans une sous-zone), outils, trouvailles, vraie barre d'XP
- Paliers de chasse, familles, trophées, consommables, progression hors ligne

## Structure
- `index.html`, `css/`, `js/` : le jeu (sans dépendance, hébergé sur GitHub Pages)
- `js/gamedata.js` : données générées depuis DofusDB (ne pas modifier à la main)
- `js/data.js` : règles du jeu (classes, sorts, Emblème…) · `js/engine.js` : moteur · `js/systems.js` : Havre-Sac, quêtes, alignement, forgemagie, succès · `js/ui.js` : interface
- `assets/` : images (monstres `m/`, objets `i/`, sorts `s/`, héros `h/`, stats `c/`, métiers `j/`)
- `tools/import_dofusdb.py` puis `tools/build_data.py` : import et génération des données

## Publier une nouvelle version
Une seule commande met la version à jour partout (`GAME_VERSION` et notes de mise à jour dans `js/ui.js`, les `?v=` de `index.html`, `sw.js`, `version.json`, `changelog.json`) :

```
node tools/bump_version.js 3.1.2 "Nom de la version" "Nouveauté 1" "Nouveauté 2"
```

- Si l'entrée de la version est déjà écrite à la main dans le `CHANGELOG` de `js/ui.js`, il suffit de `node tools/bump_version.js 3.1.2`.
- `--dry-run` affiche les fichiers qui changeraient sans rien écrire.
- Le script s'arrête sans rien modifier s'il ne trouve pas tous les endroits attendus ou si la version est inférieure à l'actuelle.
- Une fois poussé sur `main`, le changement de `version.json` déclenche l'annonce Discord.

## Mentions
Projet de fan gratuit et non commercial, sans lien avec Ankama Games.
DOFUS, ses noms, images et contenus sont la propriété d'Ankama Games. Données : [DofusDB](https://dofusdb.fr).

## Annonce en jeu sans le panel admin

Le workflow « Annonce en jeu » (`.github/workflows/annonce-en-jeu.yml`) publie une annonce comme le bouton « Publier » du panel admin (`adm_announce` de supabase/chat.sql, au nom du compte admin Xener) : bandeau en haut du jeu (24 h par défaut ; 1h, 7j ou permanent) et message dans le Général. Texte brut, une ligne, 200 caractères au plus, sinon le workflow échoue (`tools/annonce_en_jeu.js --verifier`). Lancement depuis l'onglet Actions, avec `node tools/annonce_en_jeu.js "<texte>"` (gh connecté) ou par l'API GitHub sur `main` ; l'entrée `essai` fait tout puis annule. À lancer après le push sur `main` d'une version, une fois `npm test` (et son garde-fou `tools/garde_fou.js`) passé.
