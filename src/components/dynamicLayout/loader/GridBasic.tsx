import React from 'react';

const GridBasic = () => {
  return (
    <div className="flex flex-col gap-3 bg-white-0">
      <div className="skeleton h-2 w-32" />
      <div className="skeleton h-2 w-64" />

      <div className="grid grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="flex flex-col items-center justify-center gap-2"
          >
            <div className="skeleton flex aspect-square size-14 items-center justify-between"></div>
            <div className="skeleton h-2 w-16" />
            <div className="skeleton h-2 w-12" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default GridBasic;
