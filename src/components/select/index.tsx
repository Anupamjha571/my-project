/* eslint-disable no-nested-ternary */

import React, { useEffect, useState } from 'react';

const Select = ({
  placeholder,
  label,
  errors,
  id,
  register,
  form,
  options,
  handleSelectChange,
  value,
  span,
  disable,
  selectProps,
  companyType,
  selectTagOptions,
  stateData,
  onChange,
  validateFeild,
  validateValue,
  disabled,
  validateDisabelValue,
  disabelFields,
  validateHiddenValue,
  hiddenFields,
  hidden,

  onClick,

  className,
}) => {
  const [mapForSelectOptions, setMapForSelectOptions] = useState();
  const [hiddenView, setHiddenView] = useState(hidden);

  useEffect(() => {
    if (id === 'deliveryPartner' || id === 'partner') {
      setMapForSelectOptions(selectTagOptions);
    } else {
      setMapForSelectOptions(selectProps);
    }
  }, [stateData]);
  useEffect(() => {
    setMapForSelectOptions(selectProps);
  }, [selectProps]);
  const disbaleFunc = () => {
    if (
      validateDisabelValue &&
      disabelFields &&
      validateDisabelValue?.some((ele) => stateData[disabelFields] === ele)
    ) {
      return false;
    }
    if (
      Array.isArray(disabelFields) &&
      disabelFields?.some((ele) => stateData[ele])
    ) {
      return false;
    }
    return true;
  };

  const hiddenFunc = () => {
    if (validateHiddenValue) {
      if (validateHiddenValue?.some((ele) => stateData[hiddenFields] === ele)) {
        return setHiddenView(false);
      }
      return setHiddenView(true);
    }
  };
  useEffect(() => {
    hiddenFunc();
  }, [stateData]);
  // console.log(disabled);

  if (hiddenView) {
    return <></>;
  }
  return (
    <div
      className={`self-end ${
        span === 'one'
          ? 'col-span-3'
          : span === 'two'
          ? 'col-span-2'
          : 'col-span-1'
      }`}
    >
      {label ? (
        <>
          <label
            htmlFor={id}
            className="mb-1 block text-xs font-semibold text-black-10"
          >
            {label} {form?.required && <span className="text-rose-800">*</span>}
          </label>
          <div
            className={`mx-0 flex h-9 truncate rounded border border-solid p-2 pr-4 ${
              errors?.[id]?.message ? 'border-red-100' : 'border-gray-0'
            } bg-white-0  ${label && 'w-full'} ${
              id === 'Supplier_Name' && 'w-80'
            }
              ${
                disable || disabled || (disabelFields && disbaleFunc())
                  ? 'bg-white-200'
                  : 'bg-white-0'
              }
              `}
          >
            <select
              onClick={onClick}
              disabled={
                form?.disable ||
                disable ||
                (disabelFields && disbaleFunc()) ||
                disabled
              }
              id={id}
              // getOptionLabel
              value={stateData && stateData?.[id]}
              className={`mx-0 truncate  bg-white-0 text-sm font-medium text-black-10 outline-none ${
                label && 'w-full'
              } ${id === 'Supplier_Name' && 'w-80'}
              ${
                disable || disabled || (disabelFields && disbaleFunc())
                  ? 'bg-white-200'
                  : 'bg-white-0'
              }
              `}
              {...register(id, {
                ...form,
                onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
                  onChange(e);
                },
                validate: (val: string) => {
                  if (!Array.isArray(validateFeild)) {
                    if (
                      validateValue?.some(
                        (ele) => ele === stateData[validateFeild]
                      )
                    ) {
                      return val ? true : `Field is required`;
                    }
                  }
                  if (Array.isArray(validateFeild)) {
                    if (validateFeild?.some((ele) => stateData[ele])) {
                      return val ? true : 'This field is required';
                    }
                  }
                },
              })}
            >
              {/* <option selected value="">{placeholder}</option> */}
              {placeholder && (
                <option value="" disabled>
                  {placeholder}
                </option>
              )}
              {companyType?.map((option: any, index: number) => {
                return (
                  <option
                    className="truncate"
                    key={index}
                    value={`${option.id}`}
                  >
                    {option.companyName}
                  </option>
                );
              })}

              {id === 'companyType' && companyType.value && (
                <option selected>{companyType?.value}</option>
              )}
              {mapForSelectOptions?.map((option: any, index: number) => {
                return (
                  <option
                    className="truncate"
                    key={index}
                    value={
                      id === 'supplier' || id === 'partner'
                        ? option.id
                        : option.value
                    }
                    disabled={option.value === ''}
                  >
                    {id === 'supplier' || id === 'partner'
                      ? option.supplierName
                      : option.label}
                  </option>
                );
              })}
            </select>
          </div>
          <div className="mb-1 pt-1 text-xs text-red-100">
            {errors?.[id]?.message}
          </div>
        </>
      ) : (
        <select
          id={id}
          className={`h-12 w-full ${className} text-black rounded border border-solid  border-white-200 bg-white-0 p-[14px] text-sm font-medium outline-none ${
            label && 'w-full'
          }`}
          onChange={handleSelectChange}
          value={value}
          disabled={disable}
        >
          {options?.map((ele, index: number) => {
            return (
              <option
                key={index}
                value={ele?.value}
                disabled={ele?.value === ''}
                className="text-black"
              >
                {ele?.label}
              </option>
            );
          })}
        </select>
      )}
    </div>
  );
};

export default Select;

export const SelectUncontrolled = (props) => {
  const {
    placeholder,
    label,
    errors,
    id,
    register,
    form,
    options,
    disable,
    selectProps,
  } = props;

  return (
    <>
      <label htmlFor={id} className="text-black mb-2 block text-base">
        {label}
      </label>
      <select
        disabled={disable}
        id={id}
        className={`rounded border border-solid ${
          errors?.[id]?.message ? 'border-red-100' : 'border-gray-0'
        } text-black bg-white-0 p-3 text-sm font-medium outline-none ${
          label && 'w-full'
        }`}
        defaultValue=""
        {...register(id, {
          ...form,
          onChange: () => {},
          validate: (val: string) => {
            return val.trim() !== '' || 'This field is required';
          },
        })}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}

        {selectProps?.map((option: any, index: number) => {
          return (
            <option
              className="truncate"
              key={index}
              value={option.id}
              disabled={option.value === ''}
            >
              {option.companyName}
            </option>
          );
        })}
      </select>
      <div className="mb-1 pt-1 text-xs text-red-100">
        {errors?.[id]?.message}
      </div>
    </>
  );
};
