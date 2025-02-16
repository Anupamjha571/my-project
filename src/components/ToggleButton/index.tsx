import React, { useState } from 'react';

type ToggleBtnProps = {
  mainClass?: string;
  knobClass?: string;
  className?: string;
  toggleText1?: string;
  toggleText2?: string;
};

const ToggleBtn: React.FC<ToggleBtnProps> = ({
  mainClass,
  knobClass,
  className,
  toggleText1,
  toggleText2,
}) => {
  const [isRented, setIsRented] = useState(false);

  return (
    <div className={` flex flex-col gap-3 ${className}`}>
      <div
        className={`relative flex h-10 w-52 items-center justify-between rounded-lg bg-gray-200 p-1 px-2 text-sm font-semibold transition duration-300 ${mainClass}`}
      >
        <span
          onClick={() => setIsRented(false)}
          className={`absolute left-3 z-50 cursor-pointer px-2 py-3 text-xs font-medium transition-all duration-300 ${
            isRented ? 'text-gray-500' : 'text-blue-600'
          }`}
        >
          {toggleText1}
        </span>

        <span
          onClick={() => setIsRented(true)}
          className={`absolute right-3 z-50 cursor-pointer px-2 py-3 text-xs font-medium transition-all duration-300 ${
            isRented ? 'text-blue-600' : 'text-gray-500'
          }`}
        >
          {toggleText2}
        </span>

        {/* Toggle Knob */}
        <div
          className={`absolute top-1 h-8 w-24 rounded-md bg-white-0 shadow-md transition-all duration-300 ${
            isRented ? 'left-2/4' : 'left-1'
          } ${knobClass}`}
        ></div>
      </div>
    </div>
  );
};

export default ToggleBtn;
