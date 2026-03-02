import React from 'react';

/**
 * Composant GameOverScreen - Écran de fin de partie
 * @param {number} finalScore - Score final
 * @param {Function} onRestart - Fonction appelée au redémarrage
 */
const GameOverScreen = ({ finalScore, onRestart }) => {
  return (
    <div className="game-over-overlay">
      <div className="game-over-message">
        <h2>Game Over!</h2>
        <p>Score final: {finalScore}</p>
        <button onClick={onRestart} className="restart-btn">
          Rejouer
        </button>
      </div>
    </div>
  );
};

export default GameOverScreen;
