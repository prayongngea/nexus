NEXUS — Portail du Savoir

NEXUS est une application web développée avec React qui permet d’explorer simplement le contenu de Wikipédia à travers une interface plus fluide, moderne et centrée sur l’utilisateur.

L’objectif du projet est double :

proposer une expérience de navigation plus agréable
démontrer une architecture front-end propre et structurée
Présentation du projet

Plutôt que de recréer une encyclopédie, NEXUS agit comme une interface alternative.

On s’appuie sur les données existantes de Wikipédia, mais en les présentant différemment :

navigation rapide (sans rechargement)
affichage simplifié des informations
possibilité de sauvegarder du contenu

L’univers visuel s’inspire d’une bibliothèque nocturne, avec une interface volontairement sobre pour favoriser la lecture.

Fonctionnalités principales

L’application repose sur plusieurs éléments essentiels attendus dans un projet React moderne :

Navigation multi-pages : Accueil, recherche, page article, favoris
Routing dynamique avec react-router-dom
Connexion à une API externe (Wikipedia REST + MediaWiki)
Gestion des états : chargement, erreurs, données
Recherche en temps réel
Système de favoris persistant via le localStorage
Composants réutilisables pour garder un code maintenable

L’ensemble vise à simuler un comportement proche d’une application réelle.

Structure du projet

Le projet est organisé de manière classique pour une application React :

src/
├── components/   # Composants réutilisables (UI)
├── hooks/        # Logique métier (API, favoris)
└── pages/        # Pages principales de l’application

Cette séparation permet de :

clarifier les responsabilités
faciliter la maintenance
rendre le projet évolutif
Choix techniques

Quelques choix importants ont été faits :

React (composants fonctionnels) : pour une approche moderne
Vite : pour des performances rapides en développement
CSS Modules : pour éviter les conflits de styles
Hooks personnalisés : pour isoler la logique (API, favoris)

Ce ne sont pas des choix “complexes”, mais des choix propres et cohérents.

Installation
npm install
npm run dev

Puis ouvrir le navigateur à l’adresse indiquée.

Déploiement

Le projet peut être facilement déployé sur des plateformes comme Vercel ou Netlify après un build :

npm run build
API utilisée

Deux endpoints principaux sont exploités :

Résumé d’article (affichage rapide)
Recherche (exploration dynamique)
Articles aléatoires (découverte)

Aucune authentification n’est nécessaire.

Ce que montre ce projet

Au-delà du rendu visuel, NEXUS permet surtout de démontrer :

une bonne compréhension de React
une structuration propre d’un projet
la gestion d’une API externe
la capacité à penser “produit” (UX + fonctionnalités)
Remarque finale

NEXUS n’a pas vocation à remplacer Wikipédia, mais à proposer une autre manière d’y accéder.

C’est un projet d’apprentissage, mais conçu avec une logique professionnelle.