import React from 'react';

/**
 * Composant ScoreBoard - Affiche le score actuel et le meilleur score
 * @param {number} score - Score actuel
 * @param {number} bestScore - Meilleur score
 */
const ScoreBoard = ({ score, bestScore }) => {
  return (
    <div className="score-board">
      <div className="score">
        <span className="score-label">Score:</span>
        <span className="score-value">{score}</span>
      </div>
      <div className="best-score">
        <span className="score-label">Meilleur Score:</span>
        <span className="score-value">{bestScore}</span>
      </div>
    </div>
  );
};

export default ScoreBoard;
