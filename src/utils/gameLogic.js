import { GAME_CONFIG } from '../constants/gameConfig';

/**
 * Génère une position aléatoire VALIDE pour la nourriture
 * Assure que la nourriture n'apparaît jamais sur le serpent
 * @param {Array} snake - Segments du serpent
 * @returns {Object} Position {x, y} en coordonnées de grille
 */
export const generateFood = (snake) => {
  let food;
  let isOnSnake = true;

  while (isOnSnake) {
    food = {
      x: Math.floor(Math.random() * GAME_CONFIG.GRID_WIDTH),
      y: Math.floor(Math.random() * GAME_CONFIG.GRID_HEIGHT),
    };
    
    // Vérifier que la nourriture n'est pas sur le serpent
    isOnSnake = snake.some(segment => segment.x === food.x && segment.y === food.y);
  }

  return food;
};

/**
 * Vérifie si une position est dans les limites de la grille
 * @param {Object} position - {x, y} en coordonnées de grille
 * @returns {boolean}
 */
export const isInBounds = (position) => {
  return (
    position.x >= 0 &&
    position.x < GAME_CONFIG.GRID_WIDTH &&
    position.y >= 0 &&
    position.y < GAME_CONFIG.GRID_HEIGHT
  );
};

/**
 * Vérifie si le serpent heurte un mur (sort de la grille)
 * @param {Object} headPosition - Position de la tête
 * @returns {boolean} true si collision avec mur
 */
export const checkWallCollision = (headPosition) => {
  return !isInBounds(headPosition);
};

/**
 * Vérifie si le serpent se mord lui-même
 * @param {Object} headPosition - Position de la tête
 * @param {Array} bodySegments - Le corps (sans la tête)
 * @returns {boolean} true si collision avec le corps
 */
export const checkBodyCollision = (headPosition, bodySegments) => {
  return bodySegments.some(
    segment => segment.x === headPosition.x && segment.y === headPosition.y
  );
};

/**
 * Vérifie si le serpent a mangé la nourriture
 * @param {Object} headPosition - Position de la tête
 * @param {Object} foodPosition - Position de la nourriture
 * @returns {boolean}
 */
export const checkFoodCollision = (headPosition, foodPosition) => {
  return headPosition.x === foodPosition.x && headPosition.y === foodPosition.y;
};

/**
 * Exécute un tick du jeu (une étape logique)
 * Retourne le nouvel état ou null si game over
 * @param {Object} gameState - État actuel {snake, direction, food, score}
 * @param {Object} nextDirection - Direction suivante (du buffering)
 * @returns {Object|null} Nouvel état ou null si game over
 */
export const executeGameTick = (gameState, nextDirection) => {
  const { snake, food, score } = gameState;

  // Nouvelle position de la tête
  const newHead = {
    x: snake[0].x + nextDirection.x,
    y: snake[0].y + nextDirection.y,
  };

  // Vérifier collision avec mur
  if (checkWallCollision(newHead)) {
    return null; // Game Over
  }

  // Vérifier collision avec le corps
  if (checkBodyCollision(newHead, snake)) {
    return null; // Game Over
  }

  // Créer le nouveau serpent
  let newSnake = [newHead, ...snake];
  let newFood = food;
  let newScore = score;

  // Vérifier si le serpent a mangé
  if (checkFoodCollision(newHead, food)) {
    newScore += 10;
    newFood = generateFood(newSnake);
    // Le serpent grandit (on ne retire pas la queue)
  } else {
    // Le serpent se déplace (on retire la queue)
    newSnake = newSnake.slice(0, -1);
  }

  return {
    snake: newSnake,
    direction: nextDirection,
    food: newFood,
    score: newScore,
  };
};
