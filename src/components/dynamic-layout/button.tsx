import React, { useMemo } from 'react';

interface ButtonInterface {
  id?: string;
  type?: 'button' | 'submit';
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  btnName: string;
  btnType: 'primary' | 'secondary' | 'default';
  className?: string;
  disabled?: boolean;
}
const Button = ({
  id,
  type,
  onClick,
  disabled = false,
  btnName,
  btnType = 'default',
  className,
}: ButtonInterface) => {
  const btnClass = useMemo(() => {
    if (btnType === 'primary') {
      return 'bg-blue-900 text-white-0 text-xs p-2 w-fit rounded-md';
    }
    if (btnType === 'secondary') {
      return 'bg-white-0 text-blue-900 text-xs p-2 w-fit rounded-md';
    }
    return 'text-custom-g3 text-xs border-b border-dotted border-gray-0 h-fit';
  }, [btnType, className]);

  return (
    <button
      id={id || ''}
      disabled={disabled}
      type={type || 'button'}
      onClick={onClick}
      className={`${btnClass || ''} ${className || ''} ${
        disabled ? '!bg-custom-g2 !text-custom-g3' : ''
      }`}
    >
      {btnName}
    </button>
  );
};

export default Button;
