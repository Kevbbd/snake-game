# 🐍 Snake Xenzia - Edition Multi-Plateforme

Jeu Snake classique (style Nokia) jouable sur **Desktop (Electron)** et **Mobile (PWA)**.

## 🚀 Installation et Lancement

### Mode Développement Web (Navigateur)
```bash
npm run dev
# Accédez à http://localhost:5173
```

### Mode Développement Electron (Desktop)
```bash
npm run electron-dev
# Lance simultanément Vite et Electron
```

### Build Electron (Créer exe/msi pour Windows)
```bash
npm run electron-build
# Génère l'installateur dans le dossier dist/
```

### Build Web (Production)
```bash
npm run build
npm run web
# Lance la version compilée sur http://localhost:4173
```

---

## 📱 Version Mobile (PWA)

L'app est déjà une **Progressive Web App** ! 

### Sur Android Chrome :
1. Ouvrez `http://localhost:5173` (ou votre URL)
2. Tapez sur le menu (⋮)
3. **« Installer l'app »** ou **« Ajouter à l'écran d'accueil »**
4. L'app s'installe comme une app native !

### Sur iOS Safari :
1. Ouvrez `http://localhost:5173`
2. Tapez le bouton **Partage** (↗️)
3. **« Ajouter à l'écran d'accueil »**
4. L'app s'ajoute à votre home screen !

### Features PWA :
- ✅ **Offline ready** - Jouez sans internet grâce au Service Worker
- ✅ **Full screen** - Mode plein écran sur mobile
- ✅ **Raccourcis** - Lancer rapidement depuis le home screen
- ✅ **Cache** - Chargement ultra rapide

---

## 🎮 Contrôles

### Desktop (Electron) / Web
- **↑ ↓ ← →** : Diriger le serpent
- **ESC** : Quitter (Electron)

### Mobile (PWA)
- **Flèches tactiles** : Diriger le serpent (boutons virtuels optionnels)
- **Gestures** : Swipe pour changer direction

---

## 📊 Architecture

```
snake-game/
├── src/
│   ├── components/         # Composants React
│   ├── utils/             # Logique du jeu
│   ├── hooks/             # Hooks personnalisés
│   ├── constants/         # Configuration
│   └── styles/            # Styles CSS
├── public/
│   ├── electron.js        # Main process Electron
│   ├── preload.js         # Preload script sécurisé
│   ├── manifest.json      # PWA Manifest
│   └── sw.js              # Service Worker
├── index.html             # Point d'entrée (Vite + PWA)
├── vite.config.js         # Config Vite
└── package.json           # Scripts et dépendances
```

---

## 🔧 Détails Techniques

### Electron
- **Framework** : Electron 40.x
- **Process** : Main (electron.js) + Renderer (React)
- **Build** : electron-builder (NSIS sur Windows)

### PWA
- **Manifest** : manifest.json (WebApp capable)
- **Service Worker** : sw.js (Network First cache strategy)
- **Icons** : 192px + 512px (regular + maskable)
- **Offline** : Mode hors-ligne complètement fonctionnel

### Web
- **Framework** : React 18 + Vite
- **Build** : Production optimisée
- **Serveur** : Vite preview ou serveur statique

---

## 📦 Distribution

### Windows (Electron)
```bash
npm run electron-build
# Crée: dist/Snake-Xenzia-1.0.0.exe
```

### macOS (Electron)
```bash
npm run electron-build
# Crée: dist/Snake-Xenzia-1.0.0.dmg
```

### Linux (Electron)
```bash
npm run electron-build
# Crée: dist/Snake-Xenzia-1.0.0.AppImage
```

### Web (PWA)
- Hébergez le dossier `dist/` sur un serveur HTTPS
- Les utilisateurs peuvent installer via le navigateur

---

## 🎯 Exemple Complet

```bash
# 1. Installation des dépendances
npm install

# 2. Développement Web (affichage en temps réel)
npm run dev
# → Ouvrir http://localhost:5173

# 3. Ou développement Electron
npm run electron-dev
# → Electron se lance automatiquement

# 4. Installer comme PWA sur mobile
# Sur Android/iOS, utilisez le menu du navigateur

# 5. Build final (pour distribution)
npm run electron-build        # Créer exe/dmg/deb
npm run build                 # Créer dist/ pour web

# 6. Publier
# - Electron: Distribuez les .exe/.dmg/.deb
# - PWA: Hébergez dist/ sur HTTPS
```

---

## ✨ Features

✅ **Jeu complet** - 100% fidèle à Snake Xenzia (Nokia)  
✅ **Multi-plateforme** - Windows, macOS, Linux, Android, iOS  
✅ **Offline** - Fonctionne sans internet  
✅ **Progressive** - Installez comme app native  
✅ **Responsive** - Adapté desktop, tablette, mobile  
✅ **Performant** - Logique de grille optimisée  
✅ **Sauvegarde** - Meilleur score stocké localement  

---

## 🐛 Troubleshooting

### Electron ne démarre pas
```bash
# Vérifiez que Vite tourne sur :5173
npm run dev
# Dans un autre terminal:
npm run electron
```

### Service Worker ne s'enregistre pas
- Utilisez HTTPS (ou localhost en dev)
- Vérifiez la console du navigateur

### PWA ne s'installe pas
- Doit être sur HTTPS (ou localhost:3000+)
- Android Chrome 39+ requis
- iOS 11.3+ (Safari)

---

**Amusez-vous bien ! 🐍🎮**
