import React from 'react';
import ColorCard from './ColorCard';

interface ColorPaletteProps {
  colors: string[];
  copiedColor: string | null;
  onCopy: (color: string) => void;
}

const ColorPalette: React.FC<ColorPaletteProps> = ({
  colors,
  copiedColor,
  onCopy,
}) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
    {colors.map((color) => (
      <ColorCard
        key={color}
        color={color}
        isCopied={copiedColor === color}
        onCopy={onCopy}
      />
    ))}
  </div>
);

export default ColorPalette;
