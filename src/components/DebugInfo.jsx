import React from 'react';

/**
 * Composant de débogage - Affiche les informations du jeu
 */
const DebugInfo = ({ snake, gameStarted, isGameOver }) => {
  return (
    <div style={{ 
      color: '#00ff00', 
      fontSize: '12px', 
      marginTop: '10px',
      fontFamily: 'monospace',
      background: '#0f0f1e',
      padding: '10px',
      border: '1px solid #00ff00'
    }}>
      <div>Serpent: {snake.length} segments</div>
      <div>État: {gameStarted ? (isGameOver ? 'GAME OVER' : 'EN COURS') : 'EN ATTENTE'}</div>
      <div>Position tête: ({snake[0]?.x}, {snake[0]?.y})</div>
    </div>
  );
};

export default DebugInfo;
