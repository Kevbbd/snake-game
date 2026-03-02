/**
 * Configuration du jeu Snake (style Xenzia)
 * Logique basée sur une grille stricte
 */

export const GAME_CONFIG = {
  // Dimensions de la grille (en cases, pas en pixels)
  GRID_WIDTH: 20,
  GRID_HEIGHT: 20,
  
  // Taille d'une case en pixels (pour le rendu)
  CELL_SIZE: 20,
  
  // Vitesse constante du jeu (en ms par tick)
  GAME_SPEED: 150,
};

// État initial du jeu
export const INITIAL_STATE = {
  snake: [{ x: 10, y: 10 }], // Position initiale: au centre
  direction: { x: 1, y: 0 }, // Direction initiale: vers la droite
  nextDirection: { x: 1, y: 0 }, // Buffering direction
  score: 0,
  gameOver: false,
  gamePaused: false,
};

// Clés localStorage
export const STORAGE_KEY = 'snakeBestScore';
