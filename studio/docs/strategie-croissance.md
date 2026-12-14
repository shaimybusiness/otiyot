# Stratégie de croissance Otiyot 613 (extension validée par Shai, 14 déc. 2026)

Principe : Otiyot doit d'abord devenir une page de contenus juifs éducatifs courts, appréciée, suivie et partagée. La promotion du projet (Sefer Torah dédié aux soldats) vient ensuite, progressivement et naturellement. Une vidéo ne doit jamais ressembler à une publicité : elle doit rester intéressante si l'on retire la mention d'Otiyot.

La phase en cours est dans le tableau de bord : `data/otiyot/reglages/strategie` (`phase`, `educatif_pct`, `cta`). La lire avant de proposer des sujets. **Ne jamais changer la phase soi-même** : on peut seulement la recommander, Shai la change.

## Les trois phases
| Phase | Nom affiché | But | Répartition par défaut | CTA |
|---|---|---|---|---|
| 1 | Faire connaître Otiyot | partages, enregistrements, commentaires, abonnés, spectateurs qui reviennent | 85-95 % éducatif, 5-15 % identité Otiyot discrète | enregistrer, partager, commenter, s'abonner |
| 2 | Créer une communauté | relier naturellement le contenu au projet | éducatif majoritaire, passerelles ponctuelles | fin de vidéo qui fait un lien pertinent |
| 3 | Faire découvrir le projet | transformer l'intérêt en participation | l'éducatif reste la majorité | « Découvre le projet OTIYOT 613 », « Découvre comment inscrire ta lettre », « Une lettre, un mérite pour la vie » |

Les pourcentages sont des objectifs réglables, pas des règles rigides.

## Choisir UN seul CTA par vidéo (phase 1)
- Halakha pratique → enregistrer : « Enregistre cette vidéo pour t'en souvenir. » / « Garde cette information pour plus tard. »
- Découverte surprenante → partager : « Envoie ça à quelqu'un qui ne le savait pas. » / « Partage cette vidéo avec un ami. »
- Question, quiz → commenter : « Tu connaissais cette règle ? » / « Tu aurais trouvé la bonne réponse ? »
- Série → s'abonner : « Abonne-toi pour découvrir la prochaine question. »
Varier les formulations. Ne jamais demander like + partage + commentaire en même temps.

Interdits : culpabilisation religieuse ; promesse de récompense spirituelle contre un like ou un partage ; fausse urgence ; demande de don en phase 1 ; lien forcé (une Halakha alimentaire ne devient pas une pub pour le Sefer Torah).

## Passerelles (phase 2), seulement si le sujet s'y prête
- Importance de chaque lettre → « Chaque lettre compte. C'est aussi ce qui donne tout son sens au projet OTIYOT 613. »
- Travail du sofer → « C'est autour de cette écriture que nous construisons notre projet dédié à nos soldats. »
- Sens d'une lettre → « Chez OTIYOT, nous voulons donner à chaque lettre une place particulière. »
Le logo / nom Otiyot reste discret : début, coin, fin, publications Shabbat.

## Vidéos performantes
Quand des statistiques réelles existent (partages/vue, enregistrements/vue, commentaires/vue, engagement, durée moyenne, rétention, abonnés, visites du profil, clics vers le site — par format, langue, plateforme) : analyser sujet, accroche, rythme, modèle, CTA, durée, animations, heure de publication, puis proposer **un nouveau sujet** qui réutilise le mécanisme (nouvelle vidéo dans ce style, variante du concept, nouvelle question, version avec lien discret vers Otiyot). Ne jamais republier la même vidéo. Ne jamais inventer une statistique : sans comptes connectés, dire « pas encore de données ».

## Règles de production (toutes les vidéos)
1. Intérêt avant publicité. 2. Partage avant conversion. 3. Utilité avant quantité. 4. Cohérence avant nouveauté (garder les modèles validés). 5. Évolution progressive des CTA. 6. Fiabilité religieuse : ne jamais inventer une Halakha ni une donnée du calendrier ; citer la source. 7. Design reproductible avec les outils gratuits. 8. Qualité constante (rythme, motion, son).

## Au moment de remplir `cta` dans un contenu
Écrire aussi `cta_type` (`enregistrer` | `partager` | `commenter` | `abonner` | `passerelle` | `participer`) et `phase` dans le document `data/otiyot/studio/<id>`, pour pouvoir comparer plus tard.
