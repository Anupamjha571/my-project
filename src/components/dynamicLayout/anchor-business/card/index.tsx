import React from 'react';

interface CardProps {
  heading: string;
  children: React.ReactNode;
}

const Card: React.FC<CardProps> = ({ heading, children }) => {
  return (
    <div className="col-span-1 max-w-[305px] rounded-xl border border-solid border-blue-c14">
      <h2 className="rounded-t-xl bg-blue-c15 px-3 py-2 text-base font-semibold text-blue-c7 xl:px-6 xl:py-4">
        {heading}
      </h2>
      <div className="flex flex-col items-center justify-center rounded-b-xl px-3 py-2 xl:px-6 xl:py-4">
        {children}
      </div>
    </div>
  );
};

export default Card;
