import { useState, useEffect } from 'react';

/**
 * Hook personnalisé pour la gestion des entrées clavier
 * @param {Object} currentDirection - Direction actuelle du serpent
 * @param {boolean} isGameActive - Le jeu est-il actif
 * @returns {Object} {direction: nextDirection, handleKeyPress}
 */
export const useKeyboardInput = (currentDirection, isGameActive) => {
  const [nextDirection, setNextDirection] = useState(currentDirection);

  const handleKeyPress = (e) => {
    if (!isGameActive) return;

    let newDirection = null;

    switch (e.key) {
      case 'ArrowUp':
        // Ne pas autoriser le retour en arrière (y: 1 = bas)
        if (currentDirection.y === 0) {
          newDirection = { x: 0, y: -1 };
        }
        break;
      case 'ArrowDown':
        // Ne pas autoriser le retour en arrière (y: -1 = haut)
        if (currentDirection.y === 0) {
          newDirection = { x: 0, y: 1 };
        }
        break;
      case 'ArrowLeft':
        // Ne pas autoriser le retour en arrière (x: 1 = droite)
        if (currentDirection.x === 0) {
          newDirection = { x: -1, y: 0 };
        }
        break;
      case 'ArrowRight':
        // Ne pas autoriser le retour en arrière (x: -1 = gauche)
        if (currentDirection.x === 0) {
          newDirection = { x: 1, y: 0 };
        }
        break;
      default:
        return;
    }

    if (newDirection) {
      e.preventDefault();
      setNextDirection(newDirection);
    }
  };

  useEffect(() => {
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [currentDirection, isGameActive]);

  return nextDirection;
};

/**
 * Hook pour la gestion du meilleur score avec localStorage
 * @param {string} storageKey - Clé localStorage
 * @returns {Object} {bestScore, saveBestScore}
 */
export const useBestScore = (storageKey) => {
  const [bestScore, setBestScore] = useState(() => {
    const saved = localStorage.getItem(storageKey);
    return saved ? parseInt(saved, 10) : 0;
  });

  const saveBestScore = (score) => {
    if (score > bestScore) {
      setBestScore(score);
      localStorage.setItem(storageKey, score.toString());
    }
  };

  return { bestScore, saveBestScore };
};
