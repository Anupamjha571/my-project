import Image from 'next/image';
import React from 'react';

interface CardProps {
  ele: {
    t: string;
    st: string;
    icon: string;
  };
}

const Card: React.FC<CardProps> = ({ ele }) => {
  return (
    <div
      className="flex w-60 flex-col gap-2 rounded-2xl bg-white-0 px-5 py-6 xl:w-80"
      style={{
        filter: 'drop-shadow(0px 0px 31.7px rgba(218, 218, 218, 0.25))',
      }}
    >
      <Image
        src={ele?.icon}
        alt="CardSvg"
        className="size-11"
        width={44}
        height={44}
      />
      <h4 className="text-sm font-medium text-black-1000">{ele?.t}</h4>
      <p className="text-xs font-normal text-gray-c14">{ele?.st}</p>
    </div>
  );
};

export default Card;
