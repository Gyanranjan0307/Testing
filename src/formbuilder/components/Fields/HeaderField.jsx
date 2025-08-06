import React from 'react';

const HeaderField = ({ text, type, color, align }) => {
  const getColorClass = () => {
    switch (color) {
      case 'black':
        return 'text-black';
      case 'blue':
        return 'text-blue-600';
      case 'green':
        return 'text-green-600';
      case 'red':
        return 'text-red-600';
      case 'gray':
        return 'text-gray-600';
      default:
        return 'text-black';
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

  const Tag = type || 'h1';

  return (
    <Tag className={`${getColorClass()} ${getAlignClass()} font-bold`}>
      {text}
    </Tag>
  );
};

export default HeaderField; 