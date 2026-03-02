# 🐍 Snake Xenzia - Jeu Classique en React

<div align="center">

![React](https://img.shields.io/badge/React-18.2-blue?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-7.3-646CFF?style=for-the-badge&logo=vite)
![Electron](https://img.shields.io/badge/Electron-40.2-478061?style=for-the-badge&logo=electron)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

Une réimplementation moderne du célèbre jeu Snake, développée avec React et disponible également en application de bureau avec Electron.

</div>

---

## 📋 Table des Matières

1. [Fonctionnalités](#-fonctionnalités)
2. [Aperçu](#-aperçu)
3. [Installation](#-installation)
4. [Utilisation](#-utilisation)
5. [Contrôles](#-contrôles)
6. [Architecture du Projet](#-architecture-du-projet)
7. [Technologies Utilisées](#-technologies-utilisées)
8. [Contribution](#-contribution)
9. [Licence](#-licence)

---

## ✨ Fonctionnalités

### 🎮 Gameplay
| Feature | Description |
|---------|-------------|
| **Mouvements fluides** | Contrôlez le serpent avec les touches fléchées |
| **Croissance dynamique** | Le serpent grandit à chaque repas |
| **Système de collision** | Détection des collisions avec les murs et le corps |
| **Nourriture aléatoire** | Apparition aléatoire de la nourriture sur la grille |
| **Vitesse progressive** | Le jeu accélère au fur et à mesure du score |

### 💾 Système de Score
- **Score actuel** : Points累计 avec chaque nourriture mangée (+10 points)
- **Meilleur score** : Sauvegardé automatiquement dans le localStorage
- **Restauration** : Le meilleur score est chargé au démarrage

### 🖥️ Platforms Supportées
- 🌐 **Web** : Navigateur moderne (Chrome, Firefox, Safari, Edge)
- 🖥️ **Desktop** : Application Windows, Mac, Linux via Electron
- 📱 **Mobile** : PWA installable sur mobile

### 🎨 Design
- Interface moderne avec dégradé violet attrayant
- Grille de jeu 20x20 cellules
- Animations fluides
- Design responsive adaptatif

---

## 🖼️ Aperçu

```
┌─────────────────────────────────────┐
│         🐍 SNAKE XENZIA             │
├─────────────────────────────────────┤
│  Score: 150    Meilleur: 320        │
├─────────────────────────────────────┤
│                                     │
│   ┌─────────────────────────────┐   │
│   │ ████                      │   │
│   │    ████  ← Serpent        │   │
│   │       ████                │   │
│   │          🍎 Nourriture     │   │
│   │                             │   │
│   └─────────────────────────────┘   │
│                                     │
│  [Rejouer]  [Instructions]          │
└─────────────────────────────────────┘
```

---

## 🚀 Installation

### Prérequis

| Logiciel | Version minimale |
|----------|------------------|
| Node.js  | v14+ |
| npm      | v6+ |

### Étapes d'Installation

```
bash
# 1. Cloner le projet
git clone https://github.com/VOTRE_NOM_UTILISATEUR/snake-game.git
cd snake-game

# 2. Installer les dépendances
npm install

# 3. Lancer en mode développement
npm run dev
```

### 🌐 Version Web

```
bash
# Développement
npm run dev

# Production
npm run build
npm run preview
```

### 🖥️ Version Electron (Desktop)

```
bash
# Mode développement (avec recompilation à chaud)
npm run electron-dev

# Build production
npm run electron-build
```

---

## 🎮 Utilisation

### Démarrage rapide

1. **Ouvrir le jeu** : Lancez `npm run dev` ou utilisez l'application Electron
2. **Commencer** : Appuyez sur une touche fléchée ou cliquez sur "Commencer"
3. **Jouer** : Utilisez les flèches pour diriger le serpent
4. **Manger** : Atteignez la pomme 🍎 pour grandir et gagner des points
5. **Survivre** : Évitez les murs et votre propre queue !

### Rejouer

Cliquez sur le bouton "Rejouer" ou appuyez sur Espace pour redémarrer après un Game Over.

---

## ⌨️ Contrôles

| Touche | Action |
|--------|--------|
| ⬆️ | Déplacer vers le haut |
| ⬇️ | Déplacer vers le bas |
| ⬅️ | Déplacer vers la gauche |
| ➡️ | Déplacer vers la droite |
| Espace | Rejouer / Démarrer |

---

## 📂 Architecture du Projet

```
snake-game/
├── public/                    # Fichiers publics statiques
│   ├── electron.js           # Point d'entrée Electron
│   ├── preload.js            # Preload script pour Electron
│   ├── manifest.json         # Manifest PWA
│   └── sw.js                 # Service Worker
│
├── src/                      # Code source React
│   ├── components/           # Composants React
│   │   ├── SnakeGame.jsx    # Composant principal
│   │   ├── GameBoard.jsx    # Plateau de jeu
│   │   ├── ScoreBoard.jsx   # Affichage des scores
│   │   ├── StartScreen.jsx  # Écran d'accueil
│   │   ├── GameOverScreen.jsx
│   │   └── GameInstructions.jsx
│   │
│   ├── hooks/                # Custom Hooks React
│   │   └── useGameInput.js  # Gestion des entrées
│   │
│   ├── utils/                # Utilitaires
│   │   └── gameLogic.js     # Logique du jeu
│   │
│   ├── constants/           # Constantes du jeu
│   │   └── gameConfig.js    # Configuration
│   │
│   ├── styles/              # Fichiers CSS
│   │   └── SnakeGame.css
│   │
│   ├── App.jsx              # Composant racine
│   ├── main.jsx             # Point d'entrée
│   └── index.css            # Styles globaux
│
├── index.html               # Template HTML
├── package.json             # Dépendances et scripts
├── vite.config.js          # Configuration Vite
├── tsconfig.json           # Configuration TypeScript
└── README.md               # Ce fichier
```

---

## 🛠️ Technologies Utilisées

### Frontend
- **React 18** - Framework JavaScript moderne
- **Vite** - Build tool ultra-rapide
- **CSS3** - Styles et animations modernes
- **JavaScript ES6+** - Syntaxe moderne

### Desktop
- **Electron** - Framework pour applications de bureau
- **electron-builder** - Packaging des applications

### Outils
- **TypeScript** - Typage statique optionnel
- **PWA** - Progressive Web App
- **Service Worker** - Fonctionnement hors ligne

---

## 🎯 Logique du Jeu

### Boucle de Jeu

```
1. Initialisation
   └── Serpent position (10, 10), direction DROITE

2. Tick (50-100ms selon vitesse)
   └── Déplacer le serpent
   └── Vérifier collision nourriture
       └── Si mangé → +10 points, grandir, nouvelle nourriture
   └── Vérifier collision (mur/corps)
       └── Si collision → GAME OVER

3. Fin de partie
   └── Sauvegarder le meilleur score
   └── Afficher écran Game Over
```

### Détection de Collision

- **Mur** : Coordonnée hors de [0, 19]
- **Corps** : Position tête égale à une position du corps

### Système de Direction

- Utilise un "buffer" pour éviter les retournements sur soi-même
- Traitement des entrées clavier de manière asynchrone

---

## 🤝 Contribution

Les contributions sont les bienvenues ! Pour contribuer :

1. **Fork** le projet
2. Créer une branche (`git checkout -b feature/amazing-feature`)
3. **Commit** vos changements (`git commit -m 'Add amazing feature'`)
4. **Push** sur la branche (`git push origin feature/amazing-feature`)
5. Ouvrir une **Pull Request**

---

## 📝 Licence

Ce projet est sous licence MIT - voir le fichier [LICENSE](LICENSE) pour plus de détails.

---

## 🙏 Remerciements

- Inspiration du jeu Snake original Nokia
- Créé avec React et Vite
- Packagé avec Electron

---

<div align="center">

**Amusez-vous bien ! 🐍🎮**

Fait avec ❤️ par [Hans-Kevin BEBADA](https://github.com)

</div>
