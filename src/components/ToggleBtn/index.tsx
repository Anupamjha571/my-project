import { useState } from 'react';

import type { ToggleButtonProps } from '@/utils/interfaceConstants';

const ToggleButton: React.FC<ToggleButtonProps> = ({
  mainClass,
  knobClass,
}) => {
  const [checked, setChecked] = useState(false);

  return (
    <div className="flex flex-col gap-3">
      <label className="text-xs font-normal text-gray-c6">
        Your residence is -{' '}
      </label>
      <div
        className={`relative flex h-10 w-52 items-center justify-between rounded-lg bg-gray-200 p-1 px-2 text-sm font-semibold transition duration-300 ${mainClass}`}
      >
        <span
          onClick={() => setChecked(false)}
          className={`absolute left-3 z-50 cursor-pointer px-2 py-3 text-xs font-medium transition-all duration-300 ${
            checked ? 'text-gray-500' : 'text-blue-600'
          }`}
        >
          Owned
        </span>

        <span
          onClick={() => setChecked(true)}
          className={`absolute right-3 z-50 cursor-pointer px-2 py-3 text-xs font-medium transition-all duration-300 ${
            checked ? 'text-blue-600' : 'text-gray-500'
          }`}
        >
          Rented
        </span>

        {/* Toggle Knob */}
        <div
          className={`absolute top-1 h-8 w-24 rounded-md bg-white-0 shadow-md transition-all duration-300 ${
            checked ? 'left-2/4' : 'left-1'
          } ${knobClass}`}
        ></div>
      </div>
    </div>
  );
};

export default ToggleButton;
