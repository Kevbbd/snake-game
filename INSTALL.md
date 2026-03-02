# 🐍 SNAKE XENZIA - Multi-Plateforme

**Jeu Snake classique (style Nokia) jouable partout : Desktop, Web, Mobile !**

---

## 🚀 Démarrage Rapide

### 1️⃣ Web (Navigateur)
```bash
npm install
npm run dev
```
→ Ouvrez **http://localhost:5173**

### 2️⃣ Desktop (Electron)
```bash
npm install
npm run electron-dev
```
→ Electron se lance automatiquement

### 3️⃣ Mobile (PWA)
Sur votre téléphone, accédez à l'URL web puis :
- **Android** : Menu ⋮ → "Installer l'app"
- **iPhone** : Partage ↗️ → "Ajouter à l'écran d'accueil"

---

## 📦 Fichiers Importants

| Fichier | Rôle |
|---------|------|
| `src/components/SnakeGame.jsx` | Logique du jeu |
| `public/electron.js` | App Electron |
| `public/sw.js` | Service Worker (PWA offline) |
| `public/manifest.json` | Paramètres PWA |
| `index.html` | Page d'entrée |

---

## 🎮 Comment Jouer

- **↑ ↓ ← →** : Diriger le serpent
- **Mange la nourriture** : +10 points
- **Évite** : Les murs et ton corps

---

## 📱 Installer sur Mobile

**Android Chrome :**
1. Menu ⋮ en haut à droite
2. "Installer l'app"

**iPhone Safari :**
1. Bouton Partage ↗️
2. "Ajouter à l'écran d'accueil"

---

## 🏗️ Build & Distribution

### Créer l'exe Windows (Electron)
```bash
npm run electron-build
# Génère: dist/Snake-Xenzia-1.0.0.exe
```

### Créer la version Web
```bash
npm run build
# Génère: dist/ (prête pour serveur HTTPS)
```

---

## 📚 Documentation Complète

👉 Voir **[ELECTRON_PWA.md](ELECTRON_PWA.md)** pour tous les détails techniques

👉 Voir **[STRUCTURE.md](STRUCTURE.md)** pour l'architecture du code

👉 Voir **[README.md](README.md)** pour les règles du jeu

---

## ✨ Features

✅ **100% Xenzia** - Fidèle au jeu Nokia original  
✅ **Offline** - Fonctionne sans internet  
✅ **3 Plateformes** - Desktop, Web, Mobile  
✅ **Installable** - Comme une vraie app native  
✅ **Performant** - Logique optimisée  
✅ **Sauvegardes** - Meilleur score persisterait  

---

**Amusez-vous bien ! 🐍🎮**

Pour toute question : consultez **ELECTRON_PWA.md**
