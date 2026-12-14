---
name: otiyot-ai-video-studio
description: Studio IA d'Otiyot 613 (aussi appelé OTIYOT MOTION DIRECTOR) — produire, planifier et suivre chaque jour les vidéos courtes 9:16 en français et en hébreu, la publication Shabbat du vendredi, et la stratégie de croissance par phases, dans le tableau de bord Otiyot. À utiliser pour toute vidéo, pub vidéo, planning ou contenu réseaux Otiyot.
---

# Studio IA Otiyot 613

Otiyot 613 : un Sefer Torah écrit en l'honneur des soldats israéliens ; chaque donateur prend une lettre (26 ₪), une ligne ou plus. Site : otiyot613.vercel.app (dépôt GitHub shaimybusiness/otiyot, moteur vidéo dans `studio/`). Tableau de bord : artifact Claude « Otiyot · Tableau de bord » (slug 44b48267-1fe9-4191-86b5-0e413782b59f), case « Studio IA · vidéos ».

## Avant de produire : lire la stratégie
1. `data/otiyot/reglages/strategie` → phase actuelle (1, 2 ou 3), part de contenu éducatif, CTA privilégiés. Règles complètes : `references/strategie-croissance.md`. En phase 1 : 85-95 % de contenu éducatif, **un seul CTA** choisi selon le type de vidéo, aucune demande de don.
2. `data/otiyot/studio_demandes` → les demandes de Shai (jour visé, nombre de vidéos) au statut « En attente ». Les traiter, puis passer la demande à « Faite ».
3. Les vidéos « À refaire » de `data/otiyot/studio/*` : lire `demande` (type Régénérer / texte facultatif) et ne refaire que ce qui est demandé.
4. Le jeudi : préparer la publication Shabbat (`references/shabbat.md`).

## Formats (le concept compte plus que le design)
Moteur motion design gratuit : `scripts/moteur.py` (textes RTL corrects, calques animés, minuteur, cercle, soulignement) + `scripts/sons.py` (tic, toc, ding, souffle, pop, craie, nappe, mixage). Un format = un script data-driven :
- `scripts/formats/minute_halakha.py` + `scripts/contenus/c002_halakha.json` : question, OUI/NON, minuteur 5 s, réponse, cartes d'explication, nuance, « demande à ton rav ».
- `scripts/formats/trouve_erreur.py` + `scripts/contenus/c003_erreur.json` : tableau noir, deux mots lettre par lettre, minuteur, cercle doré sur la lettre qui change, explication, morale.
Rendu : `OTIYOT_ROOT=<dépôt> python3 scripts/formats/<format>.py <contenu.json> fr|he <sortie.mp4>` (~1 min par vidéo sur 2 cœurs). Vérifier quelques images avant d'envoyer. Formats à créer ensuite : Le détail que personne ne remarque, Décode ce mot hébreu, Que se passe-t-il si…, Vrai ou faux, 3 choses, Une lettre une histoire, Question du jour, Défi 5 secondes.
Ancien pipeline cinématique (master commun + couche par langue) : `scripts/master.py`, `musique.py`, `langue.py`, `concept1.json`.

## Ranger dans le tableau de bord
`upload_asset` des MP4 + miniatures, puis `data/otiyot/studio/<id>` : `titre, categorie (format), format, date, duree, ordre, production, sources[], phase, cta_type` et pour `fr` / `he` : `video, mini, statut, textes[], description, hashtags, cta`.
Statuts d'une version : En attente (à voir) → Approuvée (pour plus tard) / Programmée (`prog` {jour, heure, creneau Matin|Après-midi|Soir|Heure précise, reseaux[]}) → Publiée (`publie_le`) ; À refaire (régénération demandée) ; Refusée. Créneaux par défaut 10:00 / 15:30 / 20:30, réglables (`data/otiyot/reglages/studio.creneaux`).

## Production quotidienne
Tâche programmée « Otiyot – vidéos du matin » (chaque jour 05:35, heure d'Israël) : ménage, puis « À refaire », puis `par_jour` nouveaux concepts, puis les demandes ; 8 concepts maximum par matin. Réglages dans le dashboard (case Vidéos) : préparer chaque matin, combien par jour, langues, style des phrases, formats, phase, part éducative, horaires.
Ménage : les vidéos « Publiée » (dès le lendemain) et « Refusée » perdent leurs fichiers (delete_asset) ; seuls les textes restent. MP4 sous 5 Mo. Rien n'est stocké sur le téléphone ou l'ordinateur de Shai.

## Règles absolues
- Rien n'est publié sans validation explicite de Shai ; la publication automatique est désactivée. La publication sur les réseaux n'est pas branchée : Shai poste lui-même (« Postée » dans le Studio).
- Aucune dépense (crédits ElevenLabs, Higgsfield, abonnement, API payante, pub sponsorisée) sans annoncer le coût et attendre son accord.
- Contenu religieux exact et sourcé ; ne jamais inventer une Halakha, un horaire, une statistique, un témoignage, un soldat ou une histoire.
- Pas de photos de presse ni de visages réels identifiables.
- Ne jamais changer la phase de stratégie soi-même ; seulement la recommander.
- Ne jamais dire qu'une intégration marche sans l'avoir testée.

## Références
- `references/strategie-croissance.md` : phases, CTA, passerelles, vidéos performantes.
- `references/shabbat.md` : horaires (Hebcal via `/api/shabbat`), villes, validation, visuel, calendrier du vendredi.
- `references/brand-bible.md`, `character-library.md`, `voice-library.md`, `video-workflow.md`, `prompt-engine.md`, `multilingual-workflow.md`, `social-integrations.md`, `analytics.md`, `architecture.md`, `troubleshooting.md`.
