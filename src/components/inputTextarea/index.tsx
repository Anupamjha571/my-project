import { useEffect, useState } from 'react';

export const FormTextArea = ({
  label,
  id,
  validateField,
  placeholder,
  errors,
  register,
  form,

  errorFields,
  onChange,
  decimal,
  stateData,
  span,
  min,
  textareaClass,
  disable = false,

  disabled,
  className,
  validateHiddenValue,
  hiddenFields,
  hidden,
}) => {
  const [hiddenView, setHiddenView] = useState(hidden);
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const { key } = e;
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

  const jsonValidator = (jsonValue) => {
    try {
      const json = JSON.parse(jsonValue);
      return json;
    } catch (error) {
      return false;
    }
  };
  if (hiddenView) {
    return <></>;
  }
  return (
    <>
      <div
        className={`relative mb-5 self-start ${
          span === 'one'
            ? 'col-span-2'
            : span === 'two'
            ? 'col-span-3'
            : 'col-span-1'
        } ${className}`}
      >
        <label
          htmlFor={id}
          className="text-black mb-1 block text-xs font-semibold"
        >
          {label} {form?.required && <span className="text-rose-800">*</span>}
        </label>
        <textarea
          className={`${
            textareaClass && textareaClass
          } max-h-40 ${className} text-black min-h-40 min-w-full max-w-full rounded border border-solid bg-white-0 p-2  text-base leading-5 outline-none placeholder:text-gray-0 ${
            errorFields ? 'border-[#FF0000]' : 'border-gray-0'
          }
          ${disable || disabled ? 'bg-white-200' : 'bg-white-0'}
          `}
          placeholder={placeholder}
          id={id}
          value={stateData ? stateData[id] : ''}
          disabled={disable || disabled}
          onKeyDown={(e) => {
            handleKeyDown(e);
          }}
          onWheel={(e: React.ChangeEvent<HTMLInputElement>) => e.target.blur()}
          {...register(id, {
            ...form,
            onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
              onChange(e);
            },
            validate: (value: string) => {
              if (validateField === 'json') {
                return (
                  Object.keys(jsonValidator(value)).length > 0 ||
                  'Input must be valid JSON data'
                );
              }
              return true;
            },
          })}
        />
        <div className="mb-1 text-xs text-red-100">{errors?.[id]?.message}</div>
      </div>
    </>
  );
};
