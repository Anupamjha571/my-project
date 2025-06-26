import { useEffect } from 'react';

import type { ToggleButtonProps } from '@/utils/interfaceConstants';

const ToggleButton: React.FC<ToggleButtonProps> = ({
  mainClass = '',
  errors,
  register,
  watch,
  id,
  setValue,
}) => {
  const value = watch(id);
  const options = ['Owned', 'Rented'];

  useEffect(() => {
    setValue(id, value || 'Owned');
  }, [value]);

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-xs font-normal text-gray-c6">
        Your residence is - <span className="text-red-100">*</span>
      </label>

      <div className={`mb-1 mt-2 flex items-center gap-5 ${mainClass}`}>
        {options.map((option) => (
          <span key={option} className="flex items-center gap-2">
            <input
              type="radio"
              id={`${id}-${option}`}
              name={id}
              value={option}
              checked={value === option}
              onChange={() => setValue(id, option)}
              className="cursor-pointer accent-blue-700"
            />
            <label
              htmlFor={`${id}-${option}`}
              className={`cursor-pointer text-xs ${
                value === option ? 'text-blue-800' : 'text-gray-c7'
              }`}
            >
              {option}
            </label>
          </span>
        ))}
      </div>

      {errors?.[id]?.message && (
        <p className="mt-1 text-xxs text-red-100">{errors[id].message}</p>
      )}
    </div>
  );
};

export default ToggleButton;
