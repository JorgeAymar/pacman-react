import React from 'react';

const Pacman = ({ position }) => {
  const style = {
    top: `${position.y * 20}px`,
    left: `${position.x * 20}px`,
    position: 'absolute'
  };

  return <div className="pacman" style={style}></div>;
};

export default Pacman;