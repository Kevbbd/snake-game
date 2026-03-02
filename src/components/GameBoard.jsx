import React from 'react';

/**
 * Composant GameBoard - Affiche le terrain de jeu avec le serpent et la nourriture
 * @param {Array} snake - Segments du serpent
 * @param {Object} food - Position de la nourriture
 * @param {number} cellSize - Taille de chaque cellule
 * @param {number} gridWidth - Largeur du terrain
 * @param {number} gridHeight - Hauteur du terrain
 * @param {React.ReactNode} children - Contenu supplémentaire (overlays)
 */
const GameBoard = ({ snake, food, cellSize, gridWidth, gridHeight, children }) => {
  const boardWidth = gridWidth * cellSize;
  const boardHeight = gridHeight * cellSize;

  return (
    <div
      className="game-board"
      style={{
        width: boardWidth,
        height: boardHeight,
      }}
    >
      {/* Dessiner le serpent */}
      {snake && snake.length > 0 && snake.map((segment, index) => (
        <div
          key={`snake-${index}`}
          className={`segment ${index === 0 ? 'head' : 'body'}`}
          style={{
            left: segment.x * cellSize,
            top: segment.y * cellSize,
            width: cellSize,
            height: cellSize,
          }}
          aria-label={index === 0 ? 'Tête du serpent' : 'Corps du serpent'}
        />
      ))}

      {/* Dessiner la nourriture */}
      {food && (
        <div
          className="food"
          style={{
            left: food.x * cellSize,
            top: food.y * cellSize,
            width: cellSize,
            height: cellSize,
          }}
          aria-label="Nourriture"
        />
      )}

      {/* Overlays (game over, etc.) */}
      {children}
    </div>
  );
};

export default GameBoard;
