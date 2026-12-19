<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/logo-sombre.png">
    <img src="docs/assets/logo.png" width="320" alt="e-Lisitra">
  </picture>
</p>

<p align="center"><strong>Planifiez, rédigez et suivez.</strong></p>

<p align="center">

![version](https://img.shields.io/badge/version-1.2.22-0d0d0d) ![PWA](https://img.shields.io/badge/PWA-hors_ligne-0d0d0d) ![dépendances](https://img.shields.io/badge/dépendances-aucune-0d0d0d) ![langues](https://img.shields.io/badge/langues-FR_%7C_EN_%7C_MG-0d0d0d)

</p>

<p align="center"><a href="docs/e-Lisitra-Documentation.pdf">Documentation PDF</a></p>

## Sommaire

- [Présentation](#présentation)
- [Objectifs](#objectifs)
- [Fonctionnalités](#fonctionnalités)
- [Captures d’écran](#captures-décran)
- [Technologies](#technologies)
- [Architecture](#architecture)
- [Prérequis](#prérequis)
- [Installation](#installation)
- [Configuration](#configuration)
- [Lancement](#lancement)
- [Guide d’utilisation](#guide-dutilisation)
- [Structure des données](#structure-des-données)
- [Sécurité et données](#sécurité-et-données)
- [Mises à jour](#mises-à-jour)
- [Contribution](#contribution)
- [Licence et crédits](#licence-et-crédits)

## Présentation

**e-Lisitra** est une application web progressive (PWA) de productivité personnelle. Elle réunit tâches, projets, notes Markdown, calendrier et suivi des progrès dans une interface sobre, pensée d’abord pour le mobile. Son slogan : *« Plan it. Write it. Track it »*.

Aucun compte ni serveur applicatif n’est nécessaire : les données restent dans le navigateur de l’appareil.

## Objectifs

- **Planifier** : classer les tâches par projet et repérer les échéances.
- **Rédiger** : prendre des notes structurées avec images, listes et tableaux.
- **Suivre** : visualiser les tâches terminées et la régularité.
- **Rester disponible** : fonctionner hors ligne après un premier chargement.

## Fonctionnalités

| Module | Ce qu’il permet |
|---|---|
| Aujourd’hui | Avancement du jour, échéances proches, retards, prochaines tâches et projets |
| Tâches et projets | Vues Liste, Tableau, Chronologie et Projets ; recherche et filtres ; heure et rappels |
| Notes | Éditeur Markdown, images, annuler et rétablir, export PDF ; classement par dossiers |
| Calendrier | Vue par semaine, événements et tâches à échéance |
| Progression | Semaine, Mois, Semestre ; série de jours et détail par projet |
| Réglages | Langue, thème, installation, notifications, mises à jour, sauvegarde et restauration |

Interface disponible en **français, anglais et malgache**. Thèmes **Auto, Clair et Sombre**.

## Captures d’écran

Captures réelles de la version globale, réalisées avec des données de démonstration. 

<table><tr><td align="center"><img src="docs/assets/accueil.png" width="240" alt="Accueil"><br><sub>Accueil</sub></td><td align="center"><img src="docs/assets/aujourdhui.png" width="240" alt="Aujourd’hui"><br><sub>Aujourd’hui</sub></td><td align="center"><img src="docs/assets/taches.png" width="240" alt="Tâches"><br><sub>Tâches</sub></td></tr></table>

<table><tr><td align="center"><img src="docs/assets/notes.png" width="240" alt="Notes"><br><sub>Notes</sub></td><td align="center"><img src="docs/assets/editeur.png" width="240" alt="Éditeur"><br><sub>Éditeur</sub></td><td align="center"><img src="docs/assets/calendrier.png" width="240" alt="Calendrier"><br><sub>Calendrier</sub></td></tr></table>

<table><tr><td align="center"><img src="docs/assets/progression.png" width="240" alt="Progression"><br><sub>Progression</sub></td><td align="center"><img src="docs/assets/reglages.png" width="240" alt="Réglages"><br><sub>Réglages</sub></td><td align="center"><img src="docs/assets/sombre.png" width="240" alt="Thème sombre"><br><sub>Thème sombre</sub></td></tr></table>

## Technologies

| Élément | Utilisation |
|---|---|
| HTML, CSS, JavaScript | Application complète dans `index.html`, sans framework |
| localStorage | Tâches, projets, notes, événements et préférences |
| IndexedDB | Fichiers des images insérées dans les notes ; calendrier des rappels partagé avec le Service Worker |
| Service Worker et Cache API | Fonctionnement hors ligne, rappels en arrière-plan, mise à jour à la demande de l’utilisateur |
| API Notifications | Rappels de tâches (avec Periodic Background Sync et Notification Triggers quand le navigateur les propose) |
| Manifest web | Installation sur l’écran d’accueil |
| SVG | Icônes et anneau d’avancement |
| Police Geist | Intégrée en base64, avec repli sur la police système |

L’application n’a **aucune dépendance externe** : pas de gestionnaire de paquets, d’étape de compilation ni de script de build.

## Architecture

```
.
├── index.html              interface, styles, logique, logo et police
├── sw.js                   cache, mode hors ligne et rappels en arrière-plan
├── version.json            dernière version publiée (lue par l’application)
├── manifest.webmanifest    paramètres d’installation
├── icon-180.png            icône Apple
├── icon-192.png            icône
├── icon-512.png            icône haute définition
├── icon-maskable-512.png   icône adaptable
├── README.md
└── docs/                   documentation PDF et illustrations
```

Le rendu est géré côté client : l’objet `DB` contient les données, `S` l’état de l’écran et `V` les fonctions qui produisent chaque vue. Les blocs de script suivants complètent ce noyau : images, éditeur, projets, filtres, sélecteur de projet, invitation à installer, dossiers de notes et rappels de tâches.

## Prérequis

- Un navigateur récent avec JavaScript et le stockage du site activés. Les notifications exigent un navigateur qui les prend en charge ; une visionneuse intégrée à une autre application (messagerie, assistant) ne les propose en général pas.
- Pour le développement : un serveur de fichiers statiques. L’exemple ci-dessous utilise Python 3.
- Pour la mise en ligne : un hébergement statique en HTTPS (par exemple GitHub Pages). Le HTTPS est indispensable aux notifications.

## Installation

**Pour développer**, téléchargez ou clonez le dépôt, puis placez-vous dans le dossier qui contient `index.html`. Il n’y a rien à installer.

**Sur un appareil**, ouvrez l’application publiée en HTTPS :

- Android et navigateurs compatibles : **Installer**, ou le menu du navigateur puis « Installer l’application ».
- iPhone et iPad : **Partager**, puis « Sur l’écran d’accueil ».

L’invitation reportée avec « Plus tard » est mise en pause 7 jours. Un bouton d’installation reste dans les Réglages tant que l’application n’est pas ouverte en mode installé.

## Configuration

Aucune variable d’environnement, clé d’API ni fichier de configuration à créer.

| Réglage | Emplacement |
|---|---|
| Version de l’application | `APP_VERSION` dans `index.html` |
| Comptage anonyme des installations | `STATS` dans `index.html` (adresse du Worker ; vide = désactivé) |
| Nom du cache et fichiers hors ligne | `V` et `F` dans `sw.js` ; la même liste de fichiers existe sous le nom `SHELL` dans `index.html` |
| Dernière version publiée et notes de version | `version.json` (`version`, `notes` en `fr`, `mg` et `en`) |
| Délais de rappel proposés | `O` dans `rmFields`, valeurs admises dans `RMS` (`index.html`) |
| Nom, icônes et affichage | `manifest.webmanifest` |
| Couleurs et dimensions | Variables CSS dans `index.html` |

## Lancement

```
python3 -m http.server 8000
```

Ouvrez ensuite `http://localhost:8000`. Évitez l’ouverture directe du fichier (`file://`) : le Service Worker n’y est pas enregistré.

## Guide d’utilisation

Au premier lancement, choisissez la langue puis parcourez les trois écrans d’accueil, ou touchez **Passer**.

### Aujourd’hui

L’anneau résume l’avancement du jour. Les cartes indiquent les échéances des sept prochains jours et les retards. Les Réglages s’ouvrent depuis cet écran.

### Tâches et projets

1. Touchez **+**, saisissez le titre, choisissez ou créez un projet et une échéance.
2. Cochez le cercle pour terminer la tâche ; touchez la ligne pour la modifier ou la supprimer.
3. Dans la vue **Projets**, créez un projet, renommez-le ou changez sa couleur.

#### Heure et rappels

Le formulaire de tâche propose une **heure** et un **rappel** : aucun, à l’heure, 5 min, 15 min, 1 h ou 1 jour avant. Choisir une heure sélectionne « À l’heure ». Une date est nécessaire ; sans heure, le rappel part à 09:00.

- Une notification est envoyée à l’heure prévue, avec le délai avant si vous en avez choisi un, puis un signalement une heure après si la tâche n’est pas terminée.
- Application ouverte, une bannière propose **Reporter** (10 min, 1 h, 3 h, demain) ou **Terminer**. Le report est aussi dans le formulaire de la tâche. Les notifications système offrent **Terminer** et **Reporter 1 h**.
- Au retour dans l’application, une bannière signale les tâches expirées (au plus une fois toutes les 6 h). Une tâche du jour dont l’heure est passée compte comme en retard.
- Terminer ou supprimer une tâche annule ses rappels et retire ses notifications.
- Les **Réglages** permettent d’activer les notifications ; l’autorisation est aussi demandée à l’enregistrement d’une tâche avec rappel.

Un nom de projet est unique et limité à 40 caractères. À la suppression, ses tâches peuvent être déplacées ou supprimées. Le dernier projet ne peut pas être supprimé.

### Notes

1. Touchez **+** et écrivez en mode **Source**, **Divisé** ou **Aperçu**.
2. La barre d’outils ajoute titres, styles, listes, cases à cocher, citations, liens, tableaux, code et séparateurs.
3. Insérez des images JPG, PNG ou WebP. Touchez une image dans l’aperçu pour régler sa largeur (25, 50, 75 ou 100 %) et son texte alternatif.
4. Le menu **⋯** permet de copier, dupliquer, partager, exporter en PDF (impression du navigateur), déplacer vers un dossier ou supprimer.

#### Dossiers

- La rangée de pastilles au-dessus des notes propose **Tous**, **Non classées** et vos dossiers, avec le nombre de notes de chacun. **+ Dossier** en crée un.
- Une note créée depuis un dossier y est rangée. Pour en changer : ouvrez la note, **⋯**, **Déplacer vers…**.
- Sélectionnez un dossier puis **Modifier ou supprimer le dossier** pour le renommer ou le supprimer. Un nom est unique (40 caractères au plus). Supprimer un dossier ne supprime aucune note : elles passent dans **Non classées**.
- Les notes existantes sont dans **Non classées** après la mise à jour.

L’enregistrement est automatique. La première ligne sert de titre. Une note laissée vide est retirée en quittant l’éditeur. Une formule écrite entre `$$`, sur une seule ligne, est mise en forme (fractions, racines, exposants, indices, sommes, lettres grecques). Il s’agit d’une partie de LaTeX : une formule non reconnue reste affichée en texte.

### Mettre à jour l’application

L’application ne se met jamais à jour sans l’accord de l’utilisateur. Quand une version plus récente est publiée, un bandeau propose trois choix :

- **Mettre à jour** : télécharge la nouvelle version (connexion internet requise). Si le téléchargement échoue ou si l’appareil est hors ligne, rien ne change. Une fois terminé, l’application demande de la **quitter complètement** puis de la rouvrir ; un bouton **Quitter l’application** essaie de la fermer, sinon il faut la fermer depuis la liste des applications récentes. **Continuer** permet de poursuivre avec l’ancienne version jusqu’au prochain lancement.
- **Plus tard** : le bandeau revient à la prochaine ouverture.
- **Ignorer cette version** : le bandeau ne revient qu’à la version suivante.

Dans les **Réglages**, **Vérifier les mises à jour** permet de relancer la vérification à tout moment, y compris après « Ignorer cette version ».

### Calendrier

Naviguez par semaine et touchez un jour. **+** crée un événement avec date et, au choix, heures de début et de fin. Une fin antérieure au début est refusée.

### Progression

Choisissez **Semaine** (7 jours), **Mois** (28 jours) ou **Semestre** (180 jours). La série compte les jours consécutifs avec au moins une tâche terminée.

## Structure des données

Il n’y a pas de base de données serveur. La clé `elisitra.v1` de localStorage contient un document JSON :

| Collection ou champ | Contenu |
|---|---|
| `projects` | `n` (nom), `c` (couleur) |
| `folders` | `id`, `n` (nom) |
| `tasks` | `id`, `t` (titre), `p` (nom du projet), `due`, `done`, `at` (date d’achèvement) ; facultatifs : `tm` (heure), `rm` (rappel en minutes avant, 0 = à l’heure), `sn` (reporté jusqu’à), `rt` (date de réglage du rappel) |
| `notes` | `id`, `body` (Markdown), `upd` (dernière modification) ; facultatif : `f` (identifiant du dossier, absent = non classée) |
| `events` | `id`, `t` (titre), `date`, `s` (début), `e` (fin) |
| `onb`, `lang`, `theme` | Accueil terminé, langue, thème |

Les images sont dans la base IndexedDB `elisitra-img` (magasin `i`). Une note les référence ainsi : `![texte](img:identifiant/50)`.

La base IndexedDB `elisitra-rem` sert aux rappels : `s` (calendrier calculé depuis les tâches), `f` (rappels déjà envoyés) et `c` (commandes « Terminer » ou « Reporter » reçues d’une notification, appliquées à la prochaine ouverture). Elle se reconstruit à partir des tâches.

## Sécurité et données

- **Local** : le code n’envoie vos données (tâches, notes, événements) à aucun serveur. Les rappels sont des notifications locales ; aucun service de notification à distance n’est utilisé. Le partage d’une note passe par la fonction du système, à votre demande.
- **Comptage anonyme** : à chaque ouverture avec connexion, l’application envoie à un Worker Cloudflare un identifiant aléatoire (généré sur l’appareil, sans lien avec une personne) et des informations techniques : version de l’application, langue, mode (installée ou navigateur), système, navigateur et modèle de l’appareil. Le pays est déduit par Cloudflare. L’adresse IP n’est pas enregistrée dans la base. Aucune donnée personnelle (tâches, notes, événements) n’est transmise. Pour désactiver le comptage, laissez vide la constante `STATS` dans `index.html`.
- **Vérification de version** : l’application lit `version.json` sur son propre site pour savoir si une mise à jour existe. Aucune donnée n’est envoyée dans cette requête.
- **Images distantes** : une note qui référence une image `https://` la charge depuis le site concerné.
- **Pas de chiffrement** : les données et les fichiers de sauvegarde sont lisibles par toute personne qui y a accès.
- **Validation** : les données chargées sont nettoyées. Si elles sont abîmées, l’application tente de conserver une copie `elisitra.v1.recovery-…`.
- **Import** : il demande confirmation, remplace les données et garde l’état précédent sous `elisitra.v1.before-import` (sans bouton de restauration).

### Sauvegarder et restaurer

Dans les Réglages, **Exporter une sauvegarde** crée `e-lisitra-backup-AAAA-MM-JJ.json`, images référencées comprises. **Importer une sauvegarde** la restaure.

> **Important :** effacer les données du site dans le navigateur supprime tout. Exportez régulièrement une sauvegarde et conservez-la ailleurs.

### Limites connues

- Les rappels application fermée ne sont pas garantis : sans serveur de notifications, ils dépendent du navigateur (vérification en arrière-plan de Chrome sur Android, application installée) et peuvent arriver en retard, voire pas du tout. Application ouverte ou en arrière-plan, ils sont envoyés à l’heure ; les rappels manqués sont signalés à la réouverture. Pour des rappels ponctuels application fermée, il faudrait un serveur de notifications push.
- Désactiver l’optimisation de batterie du navigateur améliore la fiabilité sur Android.
- Pas de compte ni de synchronisation entre appareils.
- Une application installée ne peut pas se fermer d’elle-même : après une mise à jour, l’utilisateur doit la quitter puis la rouvrir.
- Une image qui n’est plus utilisée est effacée lors d’un démarrage ultérieur, au moins 24 heures après son ajout. Les copies de secours conservent leurs images.
- L’historique Annuler et Rétablir ne survit pas au rechargement.

## Mises à jour

Version documentée : **1.2.22** (cache `elisitra-app-2`).

**Principe.** Le Service Worker sert l’application depuis le cache : le code ne change pas tant que l’utilisateur n’a pas accepté la mise à jour. L’application compare son `APP_VERSION` au numéro de `version.json` (au lancement, au retour sur l’application, au retour de la connexion, et à la demande dans les Réglages). Quand l’utilisateur accepte, la page télécharge tous les fichiers de la liste `SHELL`, et ne remplace le cache que si **tous** ont été reçus. Un échec ou l’absence de réseau laisse donc l’ancienne version intacte.

Pour publier une version :

1. Modifiez `APP_VERSION` dans `index.html`.
2. Mettez le même numéro dans `version.json`, avec les notes de version (`fr`, `mg`, `en`).
3. Ajoutez tout nouveau fichier nécessaire hors ligne à la liste `F` de `sw.js` **et** à la liste `SHELL` de `index.html`.
4. **Ne changez pas** le nom du cache `V` dans `sw.js` pour une version normale.
5. Publiez ensemble `index.html`, `sw.js` et `version.json`, puis vérifiez en ligne et hors ligne. Publier `version.json` avant `index.html` ferait proposer une mise à jour qui ne change rien.

**Mise à jour forcée.** Changer le nom du cache `V` oblige le navigateur à retélécharger tous les fichiers une fois, sans demander : tous les appareils passent à la version publiée à leur prochaine ouverture avec internet, et prennent effet au lancement suivant. À réserver aux cas exceptionnels (correctif urgent, changement de système de mise à jour). Si `V` change, mettez aussi à jour la constante `CACHE` du script de mise à jour dans `index.html`.

### Historique

**1.2.22** : mise à jour contrôlée par l’utilisateur (bandeau avec **Mettre à jour**, **Plus tard** et **Ignorer cette version**, bouton **Vérifier les mises à jour** dans les Réglages, téléchargement sans risque hors ligne, demande de quitter l’application une fois la mise à jour prête, fichier `version.json`). Cette version a été diffusée en mise à jour automatique unique, pour que tous les appareils reçoivent le nouveau système. Données existantes conservées.

**1.2.18 à 1.2.21** : non détaillées dans le dépôt.

**1.2.17** : dossiers de notes (créer, renommer, supprimer, déplacer, compteurs, « Tous » et « Non classées ») ; heure et rappels de tâches (notification à l’heure, rappel avant l’échéance, signalement des tâches expirées, report, annulation à la fin ou à la suppression, notifications en arrière-plan selon le navigateur). Données existantes conservées.

Les versions antérieures ne sont pas documentées dans le dépôt.

## Contribution

Le projet ne contient pas encore de guide de contribution. Avant de proposer une modification :

- préservez la compatibilité des données `elisitra.v1` et `elisitra-img` ;
- vérifiez les trois langues et les deux apparences, claire et sombre ;
- testez sur mobile, sur grand écran et hors ligne ;
- aucune suite de tests automatisés n’est fournie : décrivez vos vérifications.

## Licence et crédits

Aucun fichier de licence n’est présent : les conditions de réutilisation du projet ne sont pas définies.

Police **Geist** : Copyright 2024 The Geist Project Authors ([vercel/geist-font](https://github.com/vercel/geist-font)).
