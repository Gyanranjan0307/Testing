import React from 'react';

const LabelField = ({ text, size, color, weight, align }) => {
  const getSizeClass = () => {
    switch (size) {
      case 'xs':
        return 'text-xs';
      case 'sm':
        return 'text-sm';
      case 'base':
        return 'text-base';
      case 'lg':
        return 'text-lg';
      case 'xl':
        return 'text-xl';
      case '2xl':
        return 'text-2xl';
      default:
        return 'text-base';
    }
  };

  const getColorClass = () => {
    switch (color) {
      case 'gray-900':
        return 'text-gray-900';
      case 'gray-700':
        return 'text-gray-700';
      case 'blue-600':
        return 'text-blue-600';
      case 'green-600':
        return 'text-green-600';
      case 'red-600':
        return 'text-red-600';
      default:
        return 'text-gray-900';
    }
  };

  const getWeightClass = () => {
    switch (weight) {
      case 'normal':
        return 'font-normal';
      case 'medium':
        return 'font-medium';
      case 'semibold':
        return 'font-semibold';
      case 'bold':
        return 'font-bold';
      default:
        return 'font-normal';
    }
  };

  const getAlignClass = () => {
    switch (align) {
      case 'left':
        return 'text-left';
      case 'center':
        return 'text-center';
      case 'right':
        return 'text-right';
      default:
        return 'text-left';
    }
  };

  return (
    <div className={`${getSizeClass()} ${getColorClass()} ${getWeightClass()} ${getAlignClass()}`}>
      {text}
    </div>
  );
};

export default LabelField; 