import Image from 'next/image';
import type { FC } from 'react';
import React from 'react';

interface ButtonProps {
  btnName: string;
  btnImg?: string;
  btnClass?: string;
  className?: string;
  onClick?: () => void;
}

const Button: FC<ButtonProps> = ({
  btnName,
  btnImg,
  className,
  onClick,
  btnClass,
}) => {
  return (
    <button
      className={`flex items-center justify-between gap-2 rounded-[8px] bg-[#244CA1] p-2 text-center text-sm font-medium ${className} text-white-0`}
      onClick={onClick}
    >
      <span>{btnName}</span>
      {btnImg && (
        <Image
          src={btnImg}
          alt="Button Icon"
          width={15}
          height={15}
          btnClass={btnClass}
        />
      )}
    </button>
  );
};

export default Button;
