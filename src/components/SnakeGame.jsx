import React, { useState, useEffect } from 'react';
import { GAME_CONFIG, INITIAL_STATE, STORAGE_KEY } from '../constants/gameConfig';
import { generateFood, executeGameTick } from '../utils/gameLogic';
import { useKeyboardInput, useBestScore } from '../hooks/useGameInput';
import '../styles/SnakeGame.css';

/**
 * Composant principal du jeu Snake (style Xenzia)
 * 
 * Logique :
 * - Grille stricte 20x20 cases
 * - Coordonnées de grille (0-19) converties en pixels au rendu
 * - Tick du jeu à vitesse constante (150ms)
 * - Buffering des directions pour éviter les bugs
 * - Collisions vérifiées à chaque tick
 */
const SnakeGame = () => {
  // État du jeu
  const [snake, setSnake] = useState(INITIAL_STATE.snake);
  const [food, setFood] = useState(() => generateFood(INITIAL_STATE.snake));
  const [direction, setDirection] = useState(INITIAL_STATE.direction);
  const [score, setScore] = useState(INITIAL_STATE.score);
  const [gameOver, setGameOver] = useState(INITIAL_STATE.gameOver);
  const [gameStarted, setGameStarted] = useState(false);

  // Gestion du meilleur score
  const { bestScore, saveBestScore } = useBestScore(STORAGE_KEY);

  // Gestion des entrées clavier (retourne nextDirection)
  const nextDirection = useKeyboardInput(direction, gameStarted && !gameOver);

  /**
   * Initialise une nouvelle partie
   */
  const startNewGame = () => {
    const initialSnake = INITIAL_STATE.snake;
    setSnake(initialSnake);
    setFood(generateFood(initialSnake));
    setDirection(INITIAL_STATE.direction);
    setScore(INITIAL_STATE.score);
    setGameOver(false);
    setGameStarted(true);
  };

  /**
   * Boucle de jeu principale
   * Exécute un tick tous les GAME_SPEED ms
   */
  useEffect(() => {
    if (!gameStarted || gameOver) return;

    const gameLoop = setInterval(() => {
      // Exécuter un tick du jeu
      const result = executeGameTick(
        { snake, direction, food, score },
        nextDirection
      );

      if (result === null) {
        // Game Over
        setGameOver(true);
        saveBestScore(score);
      } else {
        // Continuer le jeu
        setSnake(result.snake);
        setDirection(result.direction);
        setFood(result.food);
        setScore(result.score);
      }
    }, GAME_CONFIG.GAME_SPEED);

    return () => clearInterval(gameLoop);
  }, [gameStarted, gameOver, snake, direction, food, score, nextDirection]);

  /**
   * Calcule la taille du canvas en pixels
   */
  const canvasWidth = GAME_CONFIG.GRID_WIDTH * GAME_CONFIG.CELL_SIZE;
  const canvasHeight = GAME_CONFIG.GRID_HEIGHT * GAME_CONFIG.CELL_SIZE;

  return (
    <div className="snake-container">
      <h1 className="game-title">🐍 SNAKE XENZIA</h1>

      {/* Affichage des scores */}
      <div className="score-display">
        <div className="score-item">
          <span className="score-label">SCORE</span>
          <span className="score-value">{score}</span>
        </div>
        <div className="score-item">
          <span className="score-label">BEST</span>
          <span className="score-value">{bestScore}</span>
        </div>
      </div>

      {/* Canvas du jeu */}
      <div
        className="game-canvas"
        style={{
          width: `${canvasWidth}px`,
          height: `${canvasHeight}px`,
        }}
      >
        {/* Dessiner tous les segments du serpent */}
        {snake.map((segment, index) => (
          <div
            key={`segment-${index}`}
            className={`snake-segment ${index === 0 ? 'head' : 'body'}`}
            style={{
              left: `${segment.x * GAME_CONFIG.CELL_SIZE}px`,
              top: `${segment.y * GAME_CONFIG.CELL_SIZE}px`,
              width: `${GAME_CONFIG.CELL_SIZE}px`,
              height: `${GAME_CONFIG.CELL_SIZE}px`,
            }}
          />
        ))}

        {/* Nourriture */}
        <div
          className="food-item"
          style={{
            left: `${food.x * GAME_CONFIG.CELL_SIZE}px`,
            top: `${food.y * GAME_CONFIG.CELL_SIZE}px`,
            width: `${GAME_CONFIG.CELL_SIZE}px`,
            height: `${GAME_CONFIG.CELL_SIZE}px`,
          }}
        />

        {/* Écran de démarrage */}
        {!gameStarted && (
          <div className="overlay overlay-start">
            <div className="overlay-content">
              <h2>PRÊT ?</h2>
              <button className="btn-start" onClick={startNewGame}>
                DÉMARRER
              </button>
            </div>
          </div>
        )}

        {/* Écran de Game Over */}
        {gameOver && (
          <div className="overlay overlay-gameover">
            <div className="overlay-content">
              <h2>GAME OVER</h2>
              <p className="final-score">Score: {score}</p>
              <button className="btn-start" onClick={startNewGame}>
                REJOUER
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Instructions */}
      <div className="instructions">
        <p>↑ ↓ ← → : Diriger le serpent</p>
        <p>Mange la nourriture • Évite les murs et ton corps</p>
      </div>
    </div>
  );
};

export default SnakeGame;
