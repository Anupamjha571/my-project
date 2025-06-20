import React from 'react';
import Select from './select';
import Input from './input';

import type {
  FieldErrorsImpl,
  FieldValues,
  UseFormRegister,
} from 'react-hook-form';

export interface FormFieldInterface {
  span?: string;
  label: string;
  errorFields?: boolean;
  type: 'select' | 'text' | 'number' | 'radio' | 'checkbox' | 'heading';
  disabled?: boolean;
  id: string;
  placeholder?: string;
  min?: boolean;
  max?: boolean;
  form?: any;
  selectProps?: [{ label?: string; value: string }];
}

interface FormType extends FormFieldInterface {
  formObject: FormFieldInterface[];
  errors:
    | Partial<
        FieldErrorsImpl<{
          [x: string]: any;
        }>
      >
    | any;
  register: UseFormRegister<FieldValues>;
  onChange?: (e: any) => void;
  className?: string;
  formDisabled?: boolean;
}

const MobileFormWrapper = ({
  formObject,
  register,
  errors,
  onChange,
  className,
  formDisabled,
}: FormType) => {
  return (
    <>
      {formObject?.map((item: FormFieldInterface, ind: number) => {
        const errorById = !!errors[item?.id];
        if (item?.type === 'heading') {
          return (
            <header
              key={ind}
              className='text-black-10 underline text-sm font-semibold'
            >
              {item?.label}
            </header>
          );
        }
        if (item?.type === 'select') {
          return (
            <Select
              key={ind}
              register={register}
              {...item}
              errors={errors}
              errorFields={errorById}
              formDisabled={!!formDisabled}
              onChange={onChange}
              className={className}
            />
          );
        }
        if (item?.type === 'radio') {
          return (
            <div key={ind} className='mb-2'>
              <header className='block mb-2 text-xs font-medium text-black whitespace-nowrap'>
                {item?.label}{' '}
                {item?.form?.required && (
                  <span className='text-rose-800'>*</span>
                )}
              </header>
              <div className='flex items-center gap-4'>
                {item?.selectProps?.map((option, i) => (
                  <label
                    key={i}
                    htmlFor={option?.value}
                    className='flex items-center gap-2 text-xs'
                  >
                    <input
                      type='radio'
                      id={option?.value}
                      value={option?.value}
                      {...register(item?.id, {
                        ...item?.form,
                        onChange: (e: React.FormEvent<HTMLSelectElement>) => {
                          onChange ? onChange(e) : void 0;
                        },
                      })}
                      className={`h-3 ${errorById ? 'border-red-800' : ''}`}
                    />
                    <span>{option?.label}</span>
                  </label>
                ))}
              </div>
              {errors?.[item?.id]?.message && (
                <div className='text-red-800 text-xs mt-2'>
                  {errors?.[item?.id]?.message}
                </div>
              )}
            </div>
          );
        }
        if (item?.type === 'checkbox') {
          return (
            <label htmlFor={item?.id} key={ind} className='flex gap-3'>
              <input
                type='checkbox'
                id={item?.id}
                className='h-4 w-4'
                {...register(item?.id, {
                  ...item?.form,
                  onChange: (e: React.FormEvent<HTMLSelectElement>) => {
                    onChange ? onChange(e) : void 0;
                  },
                })}
              />
              <header className='text-sm text-black-10 font-light'>
                {item?.label}
              </header>
            </label>
          );
        }
        return (
          <Input
            key={ind}
            register={register}
            {...item}
            errors={errors}
            errorFields={errorById}
            formDisabled={!!formDisabled}
            onChange={onChange}
            className={className}
          />
        );
      })}
    </>
  );
};

export default MobileFormWrapper;
