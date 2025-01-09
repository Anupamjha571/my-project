import Image from 'next/image';

import RightSvg from '@/public/right.svg';
import type { FormFieldProps } from '@/utils/interfaceConstants';

export const LoginInput = ({
  label,
  id,
  type,
  placeholder,
  max,
  errors,
  register,
  form,
  errorFields,
  span,
  disable,
  onPaste,
}: FormFieldProps) => {
  return (
    <div
      className={`self-start ${span === 'two' ? 'col-span-2' : 'col-span-1'}`}
    >
      <label htmlFor={id} className="mb-2 block text-sm text-black-1000">
        {label} {form?.required && <span className="text-red-100">*</span>}
      </label>
      <div
        className={`relative flex w-full rounded border border-solid bg-white-0 text-base leading-5 text-black-1000 outline-none ${
          errorFields ? 'border-[#FF0000]' : 'border-gray-100'
        }`}
      >
        <p className="mt-0.5 p-3 text-center text-xs">+91</p>
        <input
          className={`w-full text-xs outline-none placeholder:text-xs placeholder:text-gray-0`}
          type={type}
          disabled={disable}
          placeholder={placeholder}
          id={id}
          maxLength={max}
          onPaste={onPaste}
          onWheel={(e: React.ChangeEvent<HTMLInputElement>) => e.target.blur()}
          {...register(id, {
            ...form,
            validate: (value: string) => {
              return (
                value === '' || value?.trim() !== '' || 'This field is required'
              );
            },
          })}
        />
        <Image
          src={RightSvg}
          alt="RightSvg"
          className="absolute right-4 top-4"
        />
      </div>
      <div className="mt-1 text-xxs text-red-100">{errors?.[id]?.message}</div>
    </div>
  );
};

export const Input = ({
  label,
  id,
  type,
  placeholder,
  max,
  errors,
  register,
  form,
  errorFields,
  span,
  disable,
  onPaste,
}: FormFieldProps) => {
  return (
    <div
      className={`mb-6 self-start ${
        span === 'two' ? 'col-span-2' : 'col-span-1'
      }`}
    >
      <label htmlFor={id} className="mb-2 block text-base text-black-1000">
        {label} {form?.required && <span className="text-red-100">*</span>}
      </label>
      <input
        className={`w-full rounded border border-solid leading-5 placeholder:text-gray-0 ${
          errorFields ? 'border-[#FF0000]' : 'border-gray-100'
        } bg-white-0 p-3 text-base text-black-1000 outline-none`}
        type={type}
        disabled={disable}
        placeholder={placeholder}
        id={id}
        max={max}
        onPaste={onPaste}
        onWheel={(e: React.ChangeEvent<HTMLInputElement>) => e.target.blur()}
        {...register(id, {
          ...form,
          validate: (value: string) => {
            return (
              value === '' || value?.trim() !== '' || 'This field is required'
            );
          },
        })}
      />
      <div className="mt-1 text-xxs text-red-100">{errors?.[id]?.message}</div>
    </div>
  );
};
