import React from 'react';

const GridCard = () => {
  return (
    <div className="flex flex-col gap-3 bg-white-0">
      <div className="skeleton h-2 w-32" />
      <div className="skeleton h-2 w-64" />

      <div className="grid grid-cols-2 gap-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="skeleton flex aspect-square w-full items-center justify-between"
          ></div>
        ))}
      </div>
    </div>
  );
};

export default GridCard;
