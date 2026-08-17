# TaskFlow

TaskFlow est une application React de gestion de tâches, conçue pour illustrer les concepts du cours : state management, hooks personnalisés, contexte, formulaires, API, filtrage, pagination et optimisation React.

## Objectif du projet

L'application permet à un utilisateur de :
- consulter une liste de tâches
- ajouter une nouvelle tâche
- modifier une tâche existante
- supprimer une tâche
- marquer une tâche comme terminée ou non
- filtrer les tâches par statut
- rechercher dans les tâches en temps réel
- changer le thème clair/sombre
- recevoir des notifications de succès ou d'erreur

## Fonctionnalités principales

- CRUD complet sur les tâches
- Recherche instantanée avec debounce
- Filtres : toutes, à faire, terminées
- Statistiques dynamiques
- Pagination
- Persistance du thème dans le localStorage
- Gestion des états de chargement et d'erreur
- Toasts de notification
- Détection de la connexion internet
- Architecture en composants responsables

## Stack technique

- React 19
- Vite
- JavaScript
- CSS personnalisé
- Context API
- Hooks personnalisés
- JSONPlaceholder comme API de démonstration
- Vitest + Testing Library pour les tests

## Structure du projet

```text
src/
├── App.jsx
├── App.css
├── main.jsx
├── components/
│   ├── FilterBar/
│   ├── Pagination/
│   ├── SearchBar/
│   ├── Stats/
│   ├── TaskForm/
│   ├── TaskItem/
│   ├── TaskList/
│   └── ThemeToggle/
├── contexts/
│   ├── NotificationContext.jsx
│   └── ThemeContext.jsx
├── hooks/
│   ├── useDebounce.js
│   ├── useFetch.js
│   ├── useLocalStorage.js
│   └── useTaskOperations.js
├── test/
│   └── setup.js
└── utils/
    ├── api.js
    └── helpers.js
```

## Architecture choisie

Le projet suit une séparation claire des responsabilités :

- composants : affichage et interactions UI
- hooks : logique réutilisable (fetch, debounce, localStorage)
- contexts : données globales comme le thème et les notifications
- utils/api.js : centralisation des appels HTTP
- App.jsx : orchestration globale de l’application

Cette organisation permet de garder le code plus lisible, plus testable et plus facile à maintenir.

## Hooks personnalisés

### useFetch
Gère :
- chargement
- données retournées
- erreurs
- nettoyage avec AbortController

### useDebounce
Retarde la recherche pour éviter les recalculs trop fréquents pendant la saisie.

### useLocalStorage
Persiste les préférences utilisateur comme le thème dans le navigateur.

## API utilisée

Le projet s’appuie sur JSONPlaceholder pour simuler un backend REST.

Les opérations supportées sont :
- GET /todos
- GET /todos/{id}
- POST /todos
- PUT /todos/{id}
- DELETE /todos/{id}

> JSONPlaceholder simule les réponses mais ne stocke pas réellement les données persistantes.

## Installation

```bash
cd taskflow_Rodrigues_Lucas
npm install
npm run dev
```

Puis ouvrez l’URL affichée par Vite dans le navigateur.

## Tests

```bash
cd taskflow
npm test
```



## Captures d’écran

Le projet a été conçu en mode clair et en mode sombre et en mode hors ligne.

<img width="1915" height="1077" alt="Capture d’écran 2026-08-17 124353" src="https://github.com/user-attachments/assets/f3697789-ad44-40bf-a025-c10605a43b81" />


<img width="1917" height="1077" alt="Capture d’écran 2026-08-17 124239" src="https://github.com/user-attachments/assets/48e8c1ee-7e76-4a12-86aa-9f63ed7ec3f2" />

### Mode clair
À compléter avec une capture d’écran du rendu final.

<img width="1917" height="1077" alt="Capture d’écran 2026-08-17 124215" src="https://github.com/user-attachments/assets/d1ef3e36-54d8-4fe7-a9da-694a10e571b1" />

<img width="1917" height="1077" alt="Capture d’écran 2026-08-17 124258" src="https://github.com/user-attachments/assets/5ef45ce6-7e96-435f-b1df-087574761764" />



### Mode sombre
À compléter avec une capture d’écran du rendu final.

<img width="1885" height="921" alt="Capture d’écran 2026-08-17 124320" src="https://github.com/user-attachments/assets/9800d1bc-7e5a-41c1-ba21-38c05fc89566" />


## Points d’amélioration

Voici quelques pistes pour aller plus loin :

- ajouter une vraie base de données backend (Supabase, Firebase, MongoDB)
- gérer les tâches avec un state centralisé plus robuste (Redux, Zustand)
- ajouter une authentification utilisateur
- gérer les pendants d’édition avec validation plus avancée
- ajouter une vraie synchronisation avec le mode hors ligne
- créer une version mobile native ou PWA
- ajouter des tests plus complets sur les composants principaux
- utiliser des composants réutilisables pour les boutons et les cartes


