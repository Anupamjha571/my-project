import React from 'react';

type ToggleBtnProps = {
  value: boolean;
  onChange: (value: boolean) => void;
  mainClass?: string;
  knobClass?: string;
  className?: string;
  toggleText?: [string, string];
};

const ToggleBtn: React.FC<ToggleBtnProps> = ({
  value,
  onChange,
  mainClass,
  knobClass,
  className,
  toggleText = ['Option 1', 'Option 2'], // Default values
}) => {
  return (
    <div className={`flex flex-col gap-3 ${className}`}>
      <div
        className={`relative flex h-10 w-52 items-center justify-between rounded-lg bg-gray-200 p-1 px-2 text-sm font-semibold transition duration-300 ${mainClass}`}
      >
        <span
          onClick={() => onChange(false)}
          className={`absolute left-3 z-50 cursor-pointer px-2 py-3 text-xs font-medium transition-all duration-300 ${
            !value ? 'text-blue-600' : 'text-gray-500'
          }`}
        >
          {toggleText[0]}
        </span>

        <span
          onClick={() => onChange(true)}
          className={`absolute right-3 z-50 cursor-pointer px-2 py-3 text-xs font-medium transition-all duration-300 ${
            value ? 'text-blue-600' : 'text-gray-500'
          }`}
        >
          {toggleText[1]}
        </span>

        {/* Toggle Knob */}
        <div
          className={`absolute top-1 h-8 rounded-md bg-white-0 shadow-md transition-all duration-300 ${
            value ? 'left-[40%] w-36' : 'left-1 w-24'
          } ${knobClass}`}
        ></div>
      </div>
    </div>
  );
};

export default ToggleBtn;
