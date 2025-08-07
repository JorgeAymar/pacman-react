import React, { useState, useEffect } from 'react';
import './index.css';
import Board from './components/Board';
import './components/Game.css';

const initialLayout = [
  1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,
  1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1,
  1,0,1,1,1,1,0,1,1,1,1,1,0,1,1,0,1,1,1,1,1,0,1,1,1,1,0,1,
  1,3,1,1,1,1,0,1,1,1,1,1,0,1,1,0,1,1,1,1,1,0,1,1,1,1,3,1,
  1,0,1,1,1,1,0,1,1,1,1,1,0,1,1,0,1,1,1,1,1,0,1,1,1,1,0,1,
  1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,
  1,0,1,1,1,1,0,1,1,0,1,1,1,1,1,1,1,1,0,1,1,0,1,1,1,1,0,1,
  1,0,1,1,1,1,0,1,1,0,1,1,1,1,1,1,1,1,0,1,1,0,1,1,1,1,0,1,
  1,0,0,0,0,0,0,1,1,4,0,0,0,1,1,0,0,0,0,1,1,0,0,0,0,0,0,1,
  1,1,1,1,1,1,0,1,1,1,1,1,0,1,1,0,1,1,1,1,1,0,1,1,1,1,1,1,
  1,1,1,1,1,1,0,1,1,0,0,0,0,0,0,0,0,0,0,0,1,1,0,1,1,1,1,1,1,
  1,1,1,1,1,1,0,1,1,0,1,1,1,2,2,1,1,1,0,1,1,0,1,1,1,1,1,1,
  1,1,1,1,1,1,0,1,1,0,1,2,2,2,2,2,2,1,0,1,1,0,1,1,1,1,1,1,
  0,0,0,0,0,0,0,0,0,0,1,2,2,2,2,2,2,1,0,0,0,0,0,0,0,0,0,0,
  1,1,1,1,1,1,0,1,1,0,1,2,2,2,2,2,2,1,0,1,1,0,1,1,1,1,1,1,
  1,1,1,1,1,1,0,1,1,0,1,1,1,1,1,1,1,1,0,1,1,0,1,1,1,1,1,1,
  1,1,1,1,1,1,0,1,1,0,1,1,1,1,1,1,1,1,0,1,1,0,1,1,1,1,1,1,
  1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1,
  1,0,1,1,1,1,0,1,1,1,1,1,0,1,1,0,1,1,1,1,1,0,1,1,1,1,0,1,
  1,0,1,1,1,1,0,1,1,1,1,1,0,1,1,0,1,1,1,1,1,0,1,1,1,1,0,1,
  1,3,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,3,1,
  1,1,1,0,1,1,0,1,1,0,1,1,1,1,1,1,1,1,0,1,1,0,1,1,0,1,1,1,
  1,1,1,0,1,1,0,1,1,0,1,1,1,1,1,1,1,1,0,1,1,0,1,1,0,1,1,1,
  1,0,0,0,0,0,0,1,1,0,0,0,0,1,1,0,0,0,0,1,1,0,0,0,0,0,0,1,
  1,0,1,1,1,1,1,1,1,1,1,1,0,1,1,0,1,1,1,1,1,1,1,1,1,1,0,1,
  1,0,1,1,1,1,1,1,1,1,1,1,0,1,1,0,1,1,1,1,1,1,1,1,1,1,0,1,
  1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,
  1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1
];

const initialGhosts = [
  { x: 13, y: 11, className: 'blinky' },
  { x: 14, y: 11, className: 'pinky' },
  { x: 13, y: 13, className: 'inky' },
  { x: 14, y: 13, className: 'clyde' },
];

function App() {
  const [layout, setLayout] = useState(initialLayout);
  const [pacmanPosition, setPacmanPosition] = useState({ x: 1, y: 1 });
  const [ghosts, setGhosts] = useState(initialGhosts);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [scared, setScared] = useState(false);
  const [win, setWin] = useState(false);

  const resetGame = () => {
    setLayout(initialLayout);
    setPacmanPosition({ x: 1, y: 1 });
    setGhosts(initialGhosts);
    setScore(0);
    setGameOver(false);
    setScared(false);
    setWin(false);
  };

  useEffect(() => {
    if (gameOver || win) return;

    const handleKeyDown = (e) => {
      let newX = pacmanPosition.x;
      let newY = pacmanPosition.y;

      switch (e.key) {
        case 'ArrowUp':
          newY--;
          break;
        case 'ArrowDown':
          newY++;
          break;
        case 'ArrowLeft':
          newX--;
          break;
        case 'ArrowRight':
          newX++;
          break;
        default:
          return;
      }

      const newPositionIndex = newY * 28 + newX;

      if (layout[newPositionIndex] !== 1) {
        setPacmanPosition({ x: newX, y: newY });

        if (layout[newPositionIndex] === 0) {
          const newLayout = [...layout];
          newLayout[newPositionIndex] = 4; // empty space
          setLayout(newLayout);
          setScore((prevScore) => prevScore + 10);
        } else if (layout[newPositionIndex] === 3) {
          const newLayout = [...layout];
          newLayout[newPositionIndex] = 4; // empty space
          setLayout(newLayout);
          setScared(true);
          setTimeout(() => setScared(false), 10000);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [pacmanPosition, layout, gameOver, win]);

  useEffect(() => {
    if (gameOver || win) return;

    const interval = setInterval(() => {
      setGhosts((prevGhosts) =>
        prevGhosts.map((ghost) => {
          if (scared) {
            const directions = [-1, 1, -28, 28];
            let direction = directions[Math.floor(Math.random() * directions.length)];
            let newX = ghost.x;
            let newY = ghost.y;

            switch (direction) {
              case -1:
                newX--;
                break;
              case 1:
                newX++;
                break;
              case -28:
                newY--;
                break;
              case 28:
                newY++;
                break;
              default:
                break;
            }

            if (layout[newY * 28 + newX] !== 1) {
              return { ...ghost, x: newX, y: newY };
            } else {
              return ghost;
            }
          } else {
            const { x: pacmanX, y: pacmanY } = pacmanPosition;
            const { x: ghostX, y: ghostY } = ghost;
            const xDistance = pacmanX - ghostX;
            const yDistance = pacmanY - ghostY;
            let newX = ghostX;
            let newY = ghostY;

            if (Math.abs(xDistance) > Math.abs(yDistance)) {
              newX += Math.sign(xDistance);
            } else {
              newY += Math.sign(yDistance);
            }

            if (layout[newY * 28 + newX] !== 1) {
              return { ...ghost, x: newX, y: newY };
            } else {
              return ghost;
            }
          }
        })
      );
    }, 500);

    return () => clearInterval(interval);
  }, [pacmanPosition, layout, gameOver, scared, win]);

  useEffect(() => {
    ghosts.forEach((ghost, index) => {
      if (pacmanPosition.x === ghost.x && pacmanPosition.y === ghost.y) {
        if (scared) {
          setGhosts((prevGhosts) => prevGhosts.filter((_, i) => i !== index));
          setScore((prevScore) => prevScore + 200);
        } else {
          setGameOver(true);
        }
      }
    });
  }, [pacmanPosition, ghosts, scared]);

  useEffect(() => {
    if (!layout.includes(0)) {
      setWin(true);
    }
  }, [layout]);

  return (
    <div className="App">
      <h1>Pac-Man</h1>
      {win ? (
        <div>
          <h2>You Win!</h2>
          <button onClick={resetGame}>Play Again</button>
        </div>
      ) : gameOver ? (
        <div>
          <h2>Game Over</h2>
          <button onClick={resetGame}>Play Again</button>
        </div>
      ) : (
        <>
          <h2>Score: {score}</h2>
          <Board layout={layout} pacmanPosition={pacmanPosition} ghosts={ghosts} scared={scared} />
        </>
      )}
    </div>
  );
}

export default App;