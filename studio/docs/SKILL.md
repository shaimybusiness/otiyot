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

## Master skill (fait foi) et mémoire du studio
Le texte complet de Shai est dans `references/master-skill.md` (dépôt : `studio/docs/master-skill.md`). Le lire avant toute production. Résumé : coût externe 0 ₪, palette noir #080A09 / blanc / vert forêt #102D24 / or #C6A15B–#E0BF77 / parchemin #E8D5B0 (pas de rouge, bleu, violet, rose), structure hook → question → tension → révélation → CTA, 12 à 50 s, Halakha sourcée et relue par le rav, lettres posées par le code.
Mémoire visible dans le dashboard (Studio › Réglages › Mémoire du studio) : `data/otiyot/studio_memoire/*` (skill, rotation, composants, références, apprentissages). **Chaque matin, ajouter 1 apprentissage** : `data/otiyot/studio_memoire/app_<AAAAMMJJ>` {type:'apprentissage', date, texte} — une phrase tirée des vidéos de la veille (refus, « À refaire », Postées) ou d'un contrôle qualité. Ne jamais inventer de statistique.
Références motion design analysées : `references/references-motion.md` (29 vidéos, composants extraits).

## Les 3 styles du jour (rotation fixe)
| Moment | Heure | Format | Univers | Script |
|---|---|---|---|---|
| Matin | 10:00 | Moutar ou Assour ? (ancien nom : Permis ou interdit ?) | fond blanc | `scripts/formats/permis_interdit.py` |
| Après-midi | 15:30 | 3 secondes pour trouver | fond noir | `scripts/formats/trouve_lettre.py` |
| Soir | 20:30 | L'erreur du Sofer | parchemin | `scripts/formats/erreur_sofer.py` |
**Style validé par Shai (14 déc. soir) : « tableau vert »** — fond vert forêt propre (`fond_vert`), lumière dorée douce (`lumiere`), poussière d'or (`poussiere`), texte crème et or, lettres alignées bien lisibles ; PAS de grille ni de carreaux ; rythme posé (on doit pouvoir lire), motion design propre. Toujours : un vrai hook (0-3 s), une vraie morale (écran or, champ `morale`), un vrai CTA (partager / enregistrer + `cta2` « Prends ta lettre du Sefer Torah · otiyot613 »).
**Une seule vidéo par concept, bilingue** : chaque texte en français en grand, l'hébreu juste en dessous en plus petit ; dans les cases de réponse (OUI/NON, MOUTAR/ASSOUR), les deux langues dans le même carré. Le contenu JSON garde les clés `fr` et `he` ; le script produit une seule vidéo (`… <contenu.json> bi <sortie.mp4>`). Dans la base, la vidéo va dans la version `fr` (`langues:"FR + HE dessous"`), pas de version `he`.
Rythme : un changement toutes les 1 à 3 s — titres plein écran qui claquent entre les niveaux (`slam`), fond qui défile (`grille_anim`), ondes à chaque seconde du chrono (`onde`), zoom calé sur le tempo (`Camera.beat`), dérive continue (`Camera.derive`), textes en balayage (`bi`, `ElW`). Contenus d'exemple : `scripts/contenus/c014_permis.json`, `c012_trouve.json`, `c013_sofer.json` (copier la structure, changer tout le contenu). Composants : `scripts/composants.py` (TEXT_REVEAL, chronomètres A/D/E, contour or, caméra push/choc/glissé, flash, progression, fonds, parchemin). Sons : `scripts/sons.py` (`whoosh, impact, montee, reussite, pulsation, mixer2`).
Rendu : `OTIYOT_ROOT=<dépôt> python3 scripts/formats/<format>.py <contenu.json> bi <sortie.mp4>` (~1 min par vidéo, MP4 ~5 Mo). Le script écrit `<sortie>.json` (durée, et pour « 3 secondes » la position de chaque réponse). Contrôler 4-6 images (`ffmpeg -ss`) avant d'envoyer.
Varier chaque jour : thème, lettres, nombre de niveaux (1 à 3), difficulté, hook, CTA, durée (12-50 s). Ne jamais refaire un sujet des 30 derniers jours (lire les titres dans `data/otiyot/studio`).
Halakha (Moutar ou Assour ?) : à l'écran, toujours écrit « MOUTAR » / « ASSOUR » (hébreu dessous מותר / אסור), étiquette « Moutar ou Assour ? » ; une seule question claire, réponse tirée d'une source vérifiée (Choulhan Aroukh, Mishna Beroura…), `sources[]` + `validation:"À faire relire par le rav"` ; si la réponse dépend des cas, choix « ÇA DÉPEND » (styles [0,1,2]). Jamais de sujet douteux.
Sofer : uniquement des mots exacts de la Torah, sans Noms divins ; B = simulation pédagogique (le texte le dit à l'écran) ; paires de lettres proches (ד/ר, ה/ח, ו/ז, ב/כ, ג/נ, ם/ס, ט/ס…) ; l'explication de forme est relue par le rav.
Voix : aucune voix gratuite installée pour l'instant (Piper/Kokoro demandent un téléchargement ; pas de voix hébraïque libre de qualité) → vidéos sans voix, textes à l'écran. ElevenLabs seulement avec l'accord de Shai sur le coût.
Anciens formats (toujours utilisables) : `minute_halakha.py`, `trouve_erreur.py` ; pipeline cinématique `master.py`, `musique.py`, `langue.py`.

## Légende Instagram (champ `legende` du concept)
Écrite pour la portée : 1re ligne = hook + question, appel à commenter (« Réponds AVANT la fin 👇 »), 📌 enregistrer, ↗️ envoyer à quelqu'un, ligne en hébreu, source si Halakha (+ « demande à ton rav »), « Otiyot 613 : un Sefer Torah écrit pour nos soldats. Prends ta lettre → lien en bio », 6-8 hashtags FR + HE. 2200 caractères max.

## Publication Instagram automatique (@otiyot613)
Tâches programmées « Otiyot – Reel 10:00 / 15:30 / 20:30 » : à l'heure du créneau, publient la vidéo « Programmée » de ce créneau ; si Shai n'en a choisi aucune, une vidéo du jour au hasard (jamais une « Moutar ou Assour ? » / « Permis ou interdit ? » non validée par le rav). Fichier hébergé publiquement via la branche GitHub `posts` (jsDelivr), puis Windsor.ai `execute_action` instagram `create_video_post` avec la `legende`. Réussite = identifiant renvoyé par Instagram ; alors statut « Publiée », `publie_le`, `ig_media_id`.

## Ranger dans le tableau de bord
`upload_asset` des MP4 + miniatures, puis `data/otiyot/studio/<id>` : `titre, categorie (format), format, date, duree, ordre, production, sources[], phase, cta_type` et pour `fr` / `he` : `video, mini, statut, textes[], description, hashtags, cta`.
Statuts d'une version : En attente (à voir) → Approuvée (pour plus tard) / Programmée (`prog` {jour, heure, creneau Matin|Après-midi|Soir|Heure précise, reseaux[]}) → Publiée (`publie_le`) ; À refaire (régénération demandée) ; Refusée. Créneaux par défaut 10:00 / 15:30 / 20:30, réglables (`data/otiyot/reglages/studio.creneaux`).

## Production quotidienne
Tâche programmée « Otiyot – vidéos du matin » (chaque jour 05:35, heure d'Israël) : ménage, puis « À refaire », puis les 3 concepts du jour (un par style, champ `moment` Matin/Après-midi/Soir), puis les demandes ; 8 concepts maximum par matin. Réglages dans le dashboard (case Vidéos) : préparer chaque matin, combien par jour, langues, style des phrases, formats, phase, part éducative, horaires.
Ménage : les vidéos « Publiée » (dès le lendemain) et « Refusée » perdent leurs fichiers (delete_asset) ; seuls les textes restent. MP4 sous 5 Mo. Rien n'est stocké sur le téléphone ou l'ordinateur de Shai.


## Exigence de fond (Shai, 14 déc.) : apprendre de vraies choses
Chaque vidéo doit **apprendre une vraie chose** tirée de la Torah, de la Halakha, de la Mishna, du Talmud ou du Midrash — pas un simple divertissement. Des questions où l'on réfléchit et où l'on apprend, qui intéressent vraiment les gens.
- **Moutar ou Assour ?** : une vraie question de Halakha concrète (Chabbat, brakhot, respect des livres saints, cacherout, fêtes, tefilin, mezouza…), réponse et explication tirées de la source exacte (Choulhan Aroukh, Michna Beroura, Rambam…), vérifiée dans au moins deux sources fiables ; relecture du rav avant publication.
- **3 secondes pour trouver** : le jeu sert d'accroche, mais la vidéo se termine par un **vrai enseignement sourcé** sur la lettre ou le mot trouvé (ex. : pourquoi la Torah commence par un ב — Midrash Béréchit Rabba 1:10 ; ce que dit le Talmud sur les formes des lettres — Chabbat 104a), mis dans `morale` (fr/he) avec la source.
- **L'erreur du Sofer** : la vraie règle de Halakha derrière (une seule lettre fausse ou manquante rend le Sefer Torah passoul — Rambam, Hilkhot Sefer Torah 7:11 ; Choulhan Aroukh Yoré Déa 275:6 ; כתיבה תמה), avec la source dans `morale`.
- Jamais d'enseignement inventé ou approximatif : si la source n'est pas sûre, changer de sujet.

**Leçon à l'écran (15 déc.)** : les formats « 3 secondes » et « Sofer » acceptent `lecon` (1-2 écrans {fr, he, duree, lettre}), `duree_morale`, et `source` / `etiquette_lecon` dans fr et he ; « Moutar ou Assour ? » accepte `chrono` et `duree_morale`. Pas de lettre hébraïque dans un texte français en police serif (carré vide) : utiliser `lettre` ou le nom de la lettre. Exemples : c016, c017, c019, c020.

## Règles absolues

- **Confidentialité des chiffres (règle de Shai) : ne jamais mentionner le nombre total de lettres du Sefer Torah (304 805 ou tout autre total), ni le nombre de lettres prises ou restantes, ni un montant récolté, un objectif ou un palier en ₪** — ni dans la vidéo, ni dans la légende, la description, les hashtags, en français comme en hébreu. Seuls les prix (26 ₪ la lettre, 613 ₪ la ligne) peuvent apparaître. Une vidéo qui affiche un de ces chiffres n'est jamais publiée.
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
