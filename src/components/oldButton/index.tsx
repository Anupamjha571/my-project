import React from 'react';

const Button = ({
  buttonType = 'primary',
  onClick,
  type,
  ctaText,
  disabled,
  className = '',
  buttonError,
  position,
  isDesktopView,
  id,
}: any) => {
  const buttonClass =
    'btn rounded h-[52px] w-full text-white-0 hover:text-white-0 hover:bg-blue-1000 focus:ring-4 bg-blue-800 focus:ring-blue-700 font-medium text-base focus:outline-none';
  const secondaryStyle =
    'btn bg-transparent text-blue-800 font-semibold border border-blue-800';
  return (
    <>
      {position ? (
        // <div className="fixed bottom-0 left-0 w-full border-t border-gray-g3 bg-white-0 p-2 pt-0">
        <>
          {buttonError && (
            <div className='py-2 text-xs text-red-100'>{buttonError}</div>
          )}
          <button
            onClick={onClick}
            disabled={disabled}
            type={type || 'button'}
            className={
              buttonType === 'primary'
                ? `${buttonClass} ${className}`
                : `${buttonClass} ${secondaryStyle} ${className}`
            }
          >
            {ctaText}
          </button>
        </>
      ) : (
        // </div>
        <div
          className={`fixed bottom-0 ${
            !isDesktopView && 'left-0 w-full p-2'
          } border-t border-gray-g3 bg-white-0  pt-0 ${
            isDesktopView && 'flex w-80 flex-col justify-center p-0'
          }`}
        >
          {buttonError && (
            <div className='py-2 text-xs text-red-100'>{buttonError}</div>
          )}
          <button
            onClick={onClick}
            disabled={disabled}
            type={type || 'button'}
            id={id}
            className={
              buttonType === 'primary'
                ? `${buttonClass} ${className}`
                : `${buttonClass} ${secondaryStyle} ${className}`
            }
          >
            {ctaText}
          </button>
        </div>
      )}
    </>
  );
};

export default Button;

type PropsForDesktopButton = {
  onClick?: () => void;
  ctaText: string;
  error?: string;
  isDesktopView?: boolean;
  className?: string;
};

export const ButtonForDesktop = ({
  onClick,
  ctaText,
  error,
  isDesktopView,
  className,
}: PropsForDesktopButton) => {
  return (
    <>
      {error && <div className='py-2 text-xs text-red-100'>{error}</div>}
      <button
        onClick={onClick}
        className={`mb-6 rounded bg-blue-800 text-white-0 ${
          isDesktopView ? 'float-right p-4' : 'w-full py-4'
        } ${className}`}
      >
        {ctaText}
      </button>
    </>
  );
};
