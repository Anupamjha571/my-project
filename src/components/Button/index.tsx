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
  loader?: boolean;
  formBtn?: boolean;
  disabled?: boolean;
  borderColor?: string;
  type?: "submit" | "button" | "reset" | undefined ;
}

const Button: FC<ButtonProps> = ({
  btnName,
  btnImg,
  btnType,
  className,
  onClick,
  loader,
  formBtn,
  disabled,
  borderColor,
  type = 'submit',
}) => {
  const btnStyle = `w-full rounded-[100px] p-3 text-center text-sm font-medium ${
    btnType === 'primary'
      ? 'bg-blue-100 text-white-300'
      : `${`border border-solid ${borderColor || 'border-gray-100'}`}`
  } ${className}`;

  const disabledStyle = '!bg-[#DDD] !text-[#606060] cursor-not-allowed';

  return (
    <>
      {formBtn ? (
        <div className="!sm:pr-0 fixed inset-x-0 bottom-0 bg-white-0 p-1 sm:sticky sm:p-4">
          <button
            className={`float-right w-full rounded-[100px] p-3 text-center text-sm font-medium sm:w-80 ${
              btnType === 'primary'
                ? 'bg-blue-100 text-white-300'
                : 'border border-solid border-gray-100'
            } ${disabled ? disabledStyle : ''}`}
            onClick={onClick}
            disabled={!!disabled}
            type={type}
          >
            {!loader ? (
              <>
                {btnImg ? <Image src={btnImg} alt="InfoImg" /> : null}
                <span className={`${btnImg ? 'pl-2' : 'pl-0'}`}>{btnName}</span>
              </>
            ) : (
              <Loader />
            )}
          </button>
        </div>
      ) : (
        <button
          className={`${btnStyle} ${disabled && disabledStyle}`}
          onClick={onClick}
          disabled={!!disabled}
        >
          {!loader ? (
            <>
              {btnImg ? <Image src={btnImg} alt="InfoImg" /> : null}
              <span className={`${btnImg ? 'pl-2' : 'pl-0'}`}>{btnName}</span>
            </>
          ) : (
            <Loader />
          )}
        </button>
      )}
    </>
  );
};

export default Button;
