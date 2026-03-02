# 📁 Structure du Projet - Jeu Snake Multi-fichiers

## Arborescence

```
snake-game/
├── src/
│   ├── components/              # Composants React
│   │   ├── index.js            # Barrel export (exporte tous les composants)
│   │   ├── SnakeGame.jsx       # Composant principal du jeu
│   │   ├── GameBoard.jsx       # Affichage du terrain et des éléments
│   │   ├── ScoreBoard.jsx      # Affichage des scores
│   │   ├── GameOverScreen.jsx  # Écran de fin de partie
│   │   ├── StartScreen.jsx     # Écran de démarrage
│   │   └── GameInstructions.jsx # Instructions du jeu
│   │
│   ├── constants/               # Constantes du jeu
│   │   ├── index.js            # Barrel export
│   │   └── gameConfig.js       # Configuration du jeu
│   │
│   ├── hooks/                   # Hooks personnalisés
│   │   ├── index.js            # Barrel export
│   │   └── useGameInput.js     # Gestion des entrées et localStorage
│   │
│   ├── utils/                   # Fonctions utilitaires
│   │   ├── index.js            # Barrel export
│   │   └── gameLogic.js        # Logique du jeu (collisions, nourriture, etc.)
│   │
│   ├── styles/                  # Styles CSS
│   │   └── SnakeGame.css       # Styles principaux
│   │
│   ├── App.jsx                 # Composant racine
│   ├── index.css               # Styles globaux
│   └── main.jsx                # Point d'entrée React
│
├── index.html                  # Page HTML
├── package.json                # Dépendances et scripts
├── vite.config.js             # Configuration Vite
└── README.md                   # Documentation
```

## 📋 Description des Fichiers

### Components (src/components/)

| Fichier | Responsabilité |
|---------|-----------------|
| **SnakeGame.jsx** | Logique principale du jeu, gestion des states et effects |
| **GameBoard.jsx** | Rendu du terrain, serpent et nourriture |
| **ScoreBoard.jsx** | Affichage des scores actuels et meilleurs |
| **GameOverScreen.jsx** | Overlay et bouton de redémarrage |
| **StartScreen.jsx** | Overlay et bouton de démarrage |
| **GameInstructions.jsx** | Instructions et contrôles du jeu |

### Constants (src/constants/)

| Fichier | Responsabilité |
|---------|-----------------|
| **gameConfig.js** | Configuration du jeu (dimensions, vitesse, touches) |

### Hooks (src/hooks/)

| Fichier | Responsabilité |
|---------|-----------------|
| **useGameInput.js** | Gestion clavier + localStorage pour le meilleur score |

### Utils (src/utils/)

| Fichier | Responsabilité |
|---------|-----------------|
| **gameLogic.js** | Fonctions pures : collisions, génération, calculs |

## 🔄 Flux de Données

```
SnakeGame (composant parent)
├── État: snake, food, direction, score, etc.
├── Utilise: useGameInput, useBestScore (hooks)
├── Utilise: gameLogic (utils)
└── Rend: GameBoard, ScoreBoard, GameOverScreen, StartScreen, GameInstructions
```

## ✨ Avantages de cette Structure

### 1. **Séparation des Responsabilités**
- Chaque fichier a une responsabilité unique et claire
- Logique métier séparée de la présentation

### 2. **Maintenabilité**
- Code modulaire et facile à modifier
- Changements limités à un seul fichier
- Prédictible et testable

### 3. **Réutilisabilité**
- Les hooks peuvent être utilisés dans d'autres composants
- Les fonctions utilitaires sont importables partout
- Les constantes centralisées

### 4. **Scalabilité**
- Facile d'ajouter de nouvelles fonctionnalités
- Structure extensible pour futures améliorations
- Organisation claire pour les collaborateurs

### 5. **Lisibilité**
- Imports simplifiés avec les index.js
- Chaque composant est petit et focalisé
- Navigation facile entre les fichiers

## 📦 Imports Simplifiés

Grâce aux fichiers index.js, les imports sont propres :

```javascript
// Au lieu de:
import { generateFood } from '../utils/gameLogic';
import { useKeyboardInput } from '../hooks/useGameInput';

// On peut utiliser:
import { generateFood } from '../utils';
import { useKeyboardInput } from '../hooks';
```

## 🎯 Hiérarchie des Composants

```
App
└── SnakeGame
    ├── ScoreBoard
    ├── GameBoard
    │   ├── (segments du serpent)
    │   ├── (nourriture)
    │   ├── GameOverScreen (conditionnel)
    │   └── StartScreen (conditionnel)
    └── GameInstructions
```

## 🔗 Dépendances Entre Fichiers

### SnakeGame.jsx dépend de :
- Components: GameBoard, ScoreBoard, GameOverScreen, StartScreen, GameInstructions
- Constants: GAME_CONFIG, LOCAL_STORAGE_KEYS, INITIAL_STATE
- Utils: generateFood, checkWallCollision, checkSelfCollision, checkFoodCollision, calculateGameSpeed
- Hooks: useKeyboardInput, useBestScore

### GameBoard.jsx dépend de :
- Aucune autre dépendance (composant pur)

### useGameInput.js (Hook) dépend de :
- Constants: KEYS, LOCAL_STORAGE_KEYS

### gameLogic.js (Utils) dépend de :
- Constants: GAME_CONFIG

## 🚀 Extension Future

Cette structure permet facilement d'ajouter :
- **Nouveaux modes** : Ajouter des fichiers de logique spécifiques
- **Système de niveaux** : Créer un hook useLevels
- **Paramètres** : Ajouter des fichiers de configuration
- **Tests** : Tests unitaires simples pour chaque module
- **Animations** : Fichier animations.css ou animations.js

---

**Cette organisation multi-fichiers rend le code plus professionnel et maintenable ! 🎮**
