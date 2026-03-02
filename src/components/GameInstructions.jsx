import React from 'react';

/**
 * Composant GameInstructions - Affiche les instructions du jeu
 */
const GameInstructions = () => {
  return (
    <div className="instructions">
      <p>📌 Utilisez les flèches du clavier pour diriger le serpent</p>
      <p>🍎 Mangez la nourriture pour grandir et gagner des points</p>
      <p>⚠️ Évitez les murs et le corps du serpent</p>
    </div>
  );
};

export default GameInstructions;
