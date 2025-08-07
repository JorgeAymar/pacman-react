import React from 'react';
import Pacman from './Pacman';
import Ghost from './Ghost';

const Board = ({ layout, pacmanPosition, ghosts, scared }) => {
  const squares = [];

  function createBoard() {
    for (let i = 0; i < layout.length; i++) {
      const square = <div key={i} />;
      squares.push(square);

      if (layout[i] === 0) {
        squares[i] = <div key={i} className="pellet"></div>;
      } else if (layout[i] === 1) {
        squares[i] = <div key={i} className="wall"></div>;
      } else if (layout[i] === 2) {
        squares[i] = <div key={i} className="ghost-lair"></div>;
      } else if (layout[i] === 3) {
        squares[i] = <div key={i} className="power-pellet"></div>;
      } else if (layout[i] === 4) {
        squares[i] = <div key={i} className="empty"></div>;
      }
    }
    return squares;
  }

  createBoard();

  return (
    <div className="board">
      {squares}
      <Pacman position={pacmanPosition} />
      {ghosts.map((ghost, index) => (
        <Ghost key={index} position={{ x: ghost.x, y: ghost.y }} className={ghost.className} scared={scared} />
      ))}
    </div>
  );
};

export default Board;
