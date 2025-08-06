import React from 'react';

const DividerField = ({ type, color, thickness, spacing }) => {
  const getBorderStyle = () => {
    switch (type) {
      case 'solid':
        return 'border-solid';
      case 'dashed':
        return 'border-dashed';
      case 'dotted':
        return 'border-dotted';
      case 'double':
        return 'border-double';
      default:
        return 'border-solid';
    }
  };

  const getColor = () => {
    switch (color) {
      case 'gray':
        return 'border-gray-300';
      case 'blue':
        return 'border-blue-300';
      case 'green':
        return 'border-green-300';
      case 'red':
        return 'border-red-300';
      case 'yellow':
        return 'border-yellow-300';
      default:
        return 'border-gray-300';
    }
  };

  const getThickness = () => {
    switch (thickness) {
      case '1':
        return 'border-t';
      case '2':
        return 'border-t-2';
      case '4':
        return 'border-t-4';
      case '8':
        return 'border-t-8';
      default:
        return 'border-t';
    }
  };

  const getSpacing = () => {
    switch (spacing) {
      case '2':
        return 'my-2';
      case '4':
        return 'my-4';
      case '8':
        return 'my-8';
      case '12':
        return 'my-12';
      default:
        return 'my-4';
    }
  };

  return (
    <hr className={`${getBorderStyle()} ${getColor()} ${getThickness()} ${getSpacing()}`} />
  );
};

export default DividerField; 