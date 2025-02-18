import Image from 'next/image';
import type { FC } from 'react';
import React from 'react';

interface ButtonProps {
  btnName: string;
  btnType: string;
  btnImg?: string;
  btnClass?: string;
  className?: string;
  onClick?: () => void;
}

const ButtonForUpload: FC<ButtonProps> = ({
  btnName,
  btnImg,
  className,
  btnType,
  onClick,
  btnClass,
}) => {
  const btnStyle = `flex items-center justify-between gap-2 rounded-[8px] p-2 text-center text-sm font-medium ${
    btnType === 'primary'
      ? 'bg-[#244CA1] text-white-0'
      : 'bg-[#244CA1] text-[#244CA1] border border-[#244CA1]'
  } ${className}`;
  return (
    <button className={btnStyle} onClick={onClick}>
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

export default ButtonForUpload;
