import React from 'react';

const Ghost = ({ position, className, scared }) => {
  const style = {
    top: `${position.y * 20}px`,
    left: `${position.x * 20}px`,
    position: 'absolute'
  };

  const ghostClassName = scared ? 'ghost scared' : `ghost ${className}`;

  return <div className={ghostClassName} style={style}></div>;
};

export default Ghost;
