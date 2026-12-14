# Module « OTIYOT — Shabbat de la semaine »

Rendez-vous hebdomadaire : un carrousel (ou une image) élégant avec les horaires de Shabbat, publié le vendredi à 08:00 heure d'Israël par défaut (au plus tard 10:00 dans le fuseau visé). Jamais publié sans la validation de Shai. Aucune demande de don sur ces publications.

## Données (source unique : Hebcal.com, CC BY 4.0, gratuit)
- Route du site : `GET /api/shabbat` (prochain Shabbat) ou `/api/shabbat?date=AAAA-MM-JJ`. Fichier `api/shabbat.js` du dépôt. Branche `ventes` = aperçu `https://otiyot-git-ventes-shayo2.vercel.app/api/shabbat` ; lire avec l'outil Vercel `web_fetch_vercel_url` (le terminal ne joint pas vercel.app).
- Réponse : `shabbat` (date du samedi), `paracha_israel(_he)`, `paracha_diaspora(_he)` (elles peuvent différer !), `date_he`, `methode`, `source`, `villes[]` {id, nom, he, pays IL/FR/GB, lieu (titre Hebcal à vérifier), tzid, entree, sortie, fetes[]}.
- Méthode affichée : allumage = défauts Hebcal (Israël 20 min, Jérusalem 40, Haïfa 30, diaspora 18) ; sortie = tsét 8,5°. Toujours l'écrire en petit sur le visuel. Ne jamais mélanger deux conventions sans le dire.
- Ne jamais écrire un horaire de mémoire ni appliquer un décalage commun : chaque ville a son horaire Hebcal. Si une ville renvoie une erreur, ne pas l'afficher et le signaler.
- Vérifications avant validation : le `lieu` renvoyé correspond bien à la ville ; le fuseau (`tzid`) est le bon ; Israël et diaspora ont chacun leur paracha ; fêtes, Roch Hodech, paracha double, changement d'heure.

## Villes (réglables dans le tableau de bord : `data/otiyot/reglages/shabbat.villes`)
Israël : Jérusalem, Tel-Aviv, Netanya, Ashdod, Ashkelon, Haïfa, Bnei Brak, Raanana. France : Paris, Marseille, Lyon, Nice, Strasbourg, Toulouse, Bordeaux. Royaume-Uni : Londres, Manchester. Pour ajouter une ville : l'ajouter dans `VILLES` de `api/shabbat.js` avec son identifiant GeoNames, puis vérifier le `lieu` renvoyé.

## Déroulé
Jeudi : lire `/api/shabbat`, vérifier, générer les visuels avec le modèle validé, ranger le tout dans `data/otiyot/shabbat/<date du samedi>` (statut « À valider ») avec les horaires exacts, la méthode et la source. Shai valide dans le Studio (case Shabbat) → statut « Validé » → programmé vendredi 08:00. Historique conservé (une fiche par semaine).

## Visuel (modèle à valider avec Shai — il envoie des photos de référence)
Vert forêt, crème, or discret, blanc ; lisible en quelques secondes. Carrousel recommandé : 1 couverture (OTIYOT 613 · SHABBAT SHALOM · paracha · dates civile et hébraïque), 2 Israël, 3 France, 4 Royaume-Uni. CTA : « Enregistre les horaires de cette semaine. » / « Partage avec ta famille avant Shabbat. » / « Shabbat Shalom de la part d'OTIYOT 613. » Une fois le modèle validé, ne plus le changer sans raison.

## Calendrier
Le vendredi, Shabbat est prioritaire (08:00). Proposition par défaut, en attendant les règles que Shai définira : pas de publication programmée pendant Shabbat pour les audiences concernées : Israël (comptes HE) entre l'allumage et la sortie de Jérusalem ; France / Royaume-Uni (comptes FR) selon Paris / Londres. Paramètres distincts par pays ; ne jamais appliquer les horaires israéliens aux comptes français.
