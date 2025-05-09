import Image from 'next/image';
import React from 'react';
import CardSvg from '@/public/basic-requirement-card.svg';

interface CardProps {
  ele: {
    heading: string;
    desc: string;
  };
}

const Card: React.FC<CardProps> = ({ ele }) => {
  return (
    <div className="bg-white-0 rounded-2xl py-6 px-5 flex gap-2 flex-col w-60 xl:w-80">
      <Image src={CardSvg} alt="CardSvg" />
      <h4 className="text-sm font-medium text-black-1000">{ele?.heading}</h4>
      <p className="text-xs font-normal text-gray-c14">{ele?.desc}</p>
    </div>
  );
};

export default Card;
