// components/TruncatedCell.tsx
import React, { useState } from 'react';

interface TruncatedCellProps {
  text: string;
  maxLength?: number;
}

export const TruncatedCell: React.FC<TruncatedCellProps> = ({ text, maxLength = 20 }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  if (!text || text.length <= maxLength) {
    return <span>{text}</span>;
  }

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // prevent row click events if any
    setIsExpanded(!isExpanded);
  };

  return (
    <span
      className="cursor-pointer hover:text-ocean-blue dark:hover:text-ocean-light"
      onClick={handleClick}
      title={isExpanded ? "Click para contraer" : "Click para expandir"}
    >
      {isExpanded ? text : `${text.substring(0, maxLength)}...`}
    </span>
  );
};