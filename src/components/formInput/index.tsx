import { useEffect, useState } from 'react';

/* eslint-disable no-nested-ternary */
export const FormInput = ({
  label,
  id,
  type,
  placeholder,
  errors,
  register,
  form,
  addPaymentID,
  errorFields,
  onChange,
  decimal,
  stateData,
  span,
  validateValue,
  validateValueFeild,
  min,
  max,
  maxDate,
  disable = false,
  getValues,
  inputType,
  disabled,
  className,
  disabelFields,
  validateDisabelValue,
  hidden,
  validateHiddenValue,
  hiddenFields,
  objCompareValues,
  allowedKeys,
}) => {
  const [hiddenView, setHiddenView] = useState(hidden);
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const { key } = e;
    if (key === 'ArrowDown' || key === 'ArrowUp') {
      e.preventDefault();
    }
    if (key === '.' && decimal) {
      e.preventDefault();
    } else if (key === '0' && min && !stateData[id]) {
      e.preventDefault();
    }
  };
  const hiddenFunc = () => {
    if (validateHiddenValue && hiddenFields) {
      if (validateHiddenValue?.some((ele) => stateData[hiddenFields] === ele)) {
        return setHiddenView(false);
      }
      return setHiddenView(true);
    }
    if (!validateHiddenValue && hiddenFields) {
      if (hiddenFields?.some((ele) => stateData[ele])) {
        return setHiddenView(false);
      }
      return setHiddenView(true);
    }
  };
  useEffect(() => {
    hiddenFunc();
  }, [stateData]);
  function compareValues(obj, value) {
    if (Array.isArray(obj)) {
      const arr = obj?.map((ele) => {
        if (!stateData[ele?.fromCompare]) {
          return false;
        }
        if (
          !eval(
            `${Number(stateData[ele?.fromCompare])} ${ele?.operator} ${Number(
              value
            )}`
          )
        ) {
          return { message: ele?.message };
        }
        return false;
      });
      return arr?.find((ele) => ele?.message);
    }
    const { fromCompare, operator, dependentValue } = obj;
    if (fromCompare && operator && !dependentValue) {
      return eval(
        `${Number(stateData[fromCompare])} ${operator} ${Number(value)}`
      );
    }
    if (fromCompare && operator && Array.isArray(dependentValue)) {
      if (dependentValue.some((ele) => stateData[ele.fieldId] === 'PERCENT')) {
        const dependentField = dependentValue.find(
          (ele) => stateData[ele.fieldId] === 'PERCENT'
        );
        if (Number(value) > 100) {
          return { message: 'Percent cant exceed 100%' };
        }
        if (dependentField.dependentFieldIdFrom && value) {
          const calcVal = eval(
            `(${Number(
              stateData[dependentField.dependentFieldIdFrom]
            )} ${operator} ${Number(
              stateData[dependentField.dependentFieldIdTo]
            )})*100 /${Number(stateData[dependentField.dependentFieldIdFrom])}`
          );
          const checkCalcVal = eval(`${calcVal}===${value}`);

          return (
            checkCalcVal || {
              message: `Distributor Discount must be ${calcVal}%`,
            }
          );
        }
      } else if (
        dependentValue.some((ele) => stateData[ele.fieldId] !== 'PERCENT') &&
        value
      ) {
        const dependentField = dependentValue.find(
          (ele) => stateData[ele.fieldId] !== 'PERCENT'
        );
        const calcVal = eval(
          `${Number(
            stateData[dependentField.dependentFieldIdFrom]
          )} ${operator} ${Number(
            stateData[dependentField.dependentFieldIdTo]
          )}`
        );
        const checkCalcVal = eval(`${calcVal}===${value}`);
        return (
          checkCalcVal || {
            message: `Distributor Discount must be ${calcVal}`,
          }
        );
      }
    }
    if (
      fromCompare &&
      operator &&
      !Array.isArray(dependentValue) &&
      stateData[dependentValue?.fieldId] === dependentValue?.value
    ) {
      return eval(
        `${Number(stateData[fromCompare])} ${operator} ${Number(value)}`
      );
    }
    return true;
  }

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
  if (hiddenView) {
    return <></>;
  }

  // block future dates function

  const getMaxDate = (value) => {
    const today = new Date();
    today.setDate(today.getDate() + value);
    return today.toISOString().split('T')[0];
  };

  // block future dates function end

  return (
    <>
      {addPaymentID ? (
        <div
          className={`relative mb-5 self-start ${
            span === 'one'
              ? 'col-span-2'
              : span === 'two'
              ? 'col-span-3'
              : 'col-span-1'
          } ${className}`}
        >
          <label htmlFor={id} className="text-black mb-1.5 block text-base">
            {`${label}`}
          </label>
          <input
            className={`w-full rounded border border-solid placeholder:text-gray-0 ${
              errorFields ? 'border-[#FF0000]' : 'border-gray-0'
            }  p-4 outline-none`}
            type={inputType || type}
            disabled={
              (addPaymentID && Object.keys(addPaymentID).length <= 0) ||
              disabled
            }
            placeholder={placeholder}
            id={id}
            onWheel={(e: React.ChangeEvent<HTMLInputElement>) =>
              e.target.blur()
            }
            {...register(id, {
              ...form,
              onChange: () => {},
              validate: (value: string) => {
                return !!value?.trim();
              },
            })}
          />
          <div className="text-xs text-red-100">{errors?.[id]?.message}</div>
        </div>
      ) : (
        <div
          className={`relative self-start  ${
            span === 'one'
              ? 'col-span-2'
              : span === 'two'
              ? 'col-span-3'
              : 'col-span-1'
          } ${className}`}
          style={{ marginBottom: '10px' }}
        >
          <label
            htmlFor={id}
            className="mb-1 block text-xs font-semibold text-black-10"
          >
            {label} {form?.required && <span className="text-rose-800">*</span>}
          </label>
          <div
            className={`flex h-9 items-center rounded border border-solid p-2 ${
              errorFields ? 'border-[#FF0000]' : 'border-gray-0'
            }  ${
              disable || disabled || (disabelFields && disbaleFunc())
                ? 'bg-white-200'
                : 'bg-white-0'
            }`}
          >
            <input
              className={`w-full  text-sm leading-5 text-black-10 outline-none placeholder:text-gray-0  
            ${
              disable || disabled || (disabelFields && disbaleFunc())
                ? 'bg-white-200'
                : 'bg-white-0'
            }
            `}
              type={inputType || type}
              placeholder={placeholder}
              id={id}
              name={id}
              autoComplete={`${
                type === 'password' && id !== 'login_Password'
                  ? 'new-password'
                  : 'off'
              }`}
              min={min && new Date().toISOString().split('T')[0]}
              max={
                max
                  ? new Date().toISOString().split('T')[0]
                  : maxDate
                  ? getMaxDate(maxDate)
                  : ''
              }
              value={stateData ? stateData[id] : ''}
              disabled={disable || disabled || (disabelFields && disbaleFunc())}
              onKeyDown={(e) => {
                if (e.key === '-') {
                  if (allowedKeys?.includes('-')) return;
                  e.preventDefault();
                }
                handleKeyDown(e);
              }}
              onWheel={(e: React.ChangeEvent<HTMLInputElement>) =>
                e.target.blur()
              }
              {...register(id, {
                ...form,
                onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
                  onChange(e);
                },
                validate: (value: any) => {
                  const val = getValues();

                  if (value?.length > 1 && min && value[0] === '0') {
                    return `Can't be 0 for this field`;
                  }
                  if (id === 'validTill' && val.validFrom !== '') {
                    return new Date(val[id]).getTime() >=
                      new Date(val.validFrom).getTime()
                      ? true
                      : 'Must be later than the valid from date.';
                  }
                  if (id === 'validFrom' && val.validTill !== '') {
                    return new Date(val[id]).getTime() <=
                      new Date(val.validTill).getTime()
                      ? true
                      : 'Must be earlier than the valid till date.';
                  }
                  if (id === 'validTillCopy' && val.validFromCopy !== '') {
                    return new Date(val[id]).getTime() >=
                      new Date(val.validFromCopy).getTime()
                      ? true
                      : 'Must be later than the valid from date.';
                  }
                  if (id === 'validFromCopy' && val.validTillCopy !== '') {
                    return new Date(val[id]).getTime() <=
                      new Date(val.validTillCopy).getTime()
                      ? true
                      : 'Must be earlier than the valid till date.';
                  }
                  if (id === 'constraintsTill' && val.constraintsForm !== '') {
                    return new Date(val[id]).getTime() >=
                      new Date(val.constraintsForm).getTime()
                      ? true
                      : 'Must be later than from date';
                  }
                  if (id === 'constraintsForm' && val.constraintsTill !== '') {
                    return new Date(val[id]).getTime() <=
                      new Date(val.constraintsTill).getTime()
                      ? true
                      : 'Must be earlier than till date.';
                  }
                  if (val.discountType === 'PERCENT' && id === 'discount') {
                    return val.discount <= 100
                      ? true
                      : "Value can't exceed 100%";
                  }

                  if (getValues && id === 'confirmPassword') {
                    const { password } = getValues();
                    return password === value || 'Passwords should match!';
                  }
                  if (
                    validateValueFeild &&
                    validateValue &&
                    validateValue?.some(
                      (ele) => ele === val[validateValueFeild]
                    )
                  ) {
                    return value ? true : `Field is required`;
                  }
                  if (
                    Array.isArray(validateValueFeild) &&
                    validateValueFeild?.some((ele) => stateData[ele])
                  ) {
                    return value ? true : 'This field is required';
                  }
                  if (objCompareValues) {
                    return compareValues(objCompareValues, value)?.message
                      ? compareValues(objCompareValues, value)?.message
                      : compareValues(objCompareValues, value)
                      ? compareValues(objCompareValues, value)
                      : objCompareValues?.message;
                  }

                  return true;
                },
              })}
            />
          </div>

          <div className="mb-1 text-xs text-red-100">
            {errors?.[id]?.message}
          </div>
        </div>
      )}
    </>
  );
};
