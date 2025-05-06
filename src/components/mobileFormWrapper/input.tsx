import React from 'react';

import type { FormFieldInterface } from './index';
import moment from 'moment';

const Input = ({
  span,
  label,
  form,
  errorFields,
  className,
  type,
  disabled,
  id,
  register,
  placeholder,
  errors,
  min,
  max,
  formDisabled,
  onChange,
  minAge,
}: FormFieldInterface) => {
  return (
    <div className={`relative mb-2 self-start w-full ${span || 'col-span-1'}`}>
      <label
        htmlFor={id}
        className='mb-2 block whitespace-nowrap text-xs font-medium text-black'
      >
        {label} {form?.required && <span className='text-rose-800'>*</span>}
      </label>
      <input
        className={`mx-0 bg-white-0 w-full h-10 truncate rounded border border-solid p-2 px-3 ${
          errorFields ? 'border-red-700' : 'border-gray-400'
        } bg-white-0 text-xs font-normal text-black outline-none ${
          label && 'w-full'
        } ${className || ''}
    ${formDisabled || disabled ? 'bg-white-200' : 'bg-white-0'}
   placeholder:text-black `}
        type={type}
        disabled={formDisabled || disabled}
        placeholder={placeholder}
        id={id}
        step='any'
        min={min && new Date().toISOString().split('T')[0]}
        max={
          minAge
            ? moment().subtract(minAge, 'years').format('YYYY-MM-DD')
            : max
            ? new Date().toISOString().split('T')[0]
            : null
        }
        onWheel={(e: any) => e.target.blur()}
        {...register(id, {
          ...form,
          onChange: (e: React.FormEvent<HTMLSelectElement>) => {
            onChange ? onChange(e) : void 0;
          },
        })}
      />
      {errors[id]?.message && (
        <div className='mt-2 text-xs text-red-700'>{errors[id]?.message}</div>
      )}
    </div>
  );
};

export default Input;
