import Image from 'next/image';
import type { FC } from 'react';
import React from 'react';

import Loader from '../loader';

interface ButtonProps {
  btnImg?: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  btnName: string;
  btnType: string;
  className?: string;
  onClick?: () => void;
  loader: boolean;
}

const Button: FC<ButtonProps> = ({
  btnName,
  btnImg,
  btnType,
  className,
  onClick,
  loader,
}) => {
  const btnStyle = `w-full rounded-[100px] p-3 text-center text-sm font-medium ${
    btnType === 'primary'
      ? 'bg-blue-100 text-white-300'
      : 'border border-solid border-gray-100'
  } ${className}`;

  return (
    <button className={btnStyle} onClick={onClick}>
      {!loader ? (
        <>
          {btnImg ? <Image src={btnImg} alt="InfoImg" /> : null}
          <span className={`${btnImg ? 'pl-2' : 'pl-0'}`}>{btnName}</span>
        </>
      ) : (
        <Loader />
      )}
    </button>
  );
};

export default Button;
