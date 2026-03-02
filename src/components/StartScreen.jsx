import React from 'react';

/**
 * Composant StartScreen - Écran de démarrage du jeu
 * @param {Function} onStart - Fonction appelée au démarrage
 */
const StartScreen = ({ onStart }) => {
  return (
    <div className="start-overlay">
      <button onClick={onStart} className="start-btn">
        Démarrer le jeu
      </button>
    </div>
  );
};

export default StartScreen;
