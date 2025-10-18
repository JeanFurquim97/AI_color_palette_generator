import React from 'react';

const getTextColorForBackground = (
  hexColor: string,
): 'text-white' | 'text-black' => {
  try {
    const hex = hexColor.replace('#', '');
    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance > 0.5 ? 'text-black' : 'text-white';
  } catch (e) {
    return 'text-white'; // Default for invalid hex
  }
};

interface ColorCardProps {
  color: string;
  isCopied: boolean;
  onCopy: (color: string) => void;
}

const ColorCard: React.FC<ColorCardProps> = ({ color, isCopied, onCopy }) => {
  const textColor = getTextColorForBackground(color);

  return (
    <div
      className="relative flex flex-col justify-end h-80 rounded-xl shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300"
      style={{ backgroundColor: color }}
    >
      <div
        className={`flex items-center justify-between p-4 bg-black bg-opacity-30 backdrop-blur-sm ${textColor}`}
      >
        <span className="font-mono text-lg font-semibold">
          {color.toUpperCase()}
        </span>
        <button
          onClick={() => onCopy(color)}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 ${
            isCopied
              ? 'bg-green-500 text-white cursor-default'
              : `${textColor === 'text-white' ? 'bg-white bg-opacity-20 hover:bg-opacity-30' : 'bg-black bg-opacity-20 hover:bg-opacity-30'} `
          }`}
        >
          {isCopied ? 'Copiado!' : 'Copiar'}
        </button>
      </div>
    </div>
  );
};

export default ColorCard;
