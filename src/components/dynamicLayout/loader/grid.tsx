/* eslint-disable no-nested-ternary */
import React from 'react';

const Grid: React.FC<{ numberOfElement?: number; cols?: number }> = ({
  numberOfElement = 4,
  cols = 2,
}) => {
  return (
    <div className="flex flex-col gap-3 bg-white-0">
      <div className="skeleton h-2 w-32" />
      <div className="skeleton h-2 w-64" />

      <div
        className={`grid gap-4 ${
          cols === 1
            ? 'grid-cols-1'
            : cols === 2
            ? 'grid-cols-2'
            : cols === 3
            ? 'grid-cols-3'
            : cols === 4
            ? 'grid-cols-4'
            : 'grid-cols-2'
        }`}
      >
        {Array.from({ length: numberOfElement }).map((_, index) => (
          <div
            key={index}
            className="skeleton flex aspect-square w-full items-center justify-between"
          ></div>
        ))}
      </div>
    </div>
  );
};

export default Grid;
