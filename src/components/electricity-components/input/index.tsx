export const Input = ({
  id,
  type,
  placeholder,
  max,
  errors,
  register,
  form,
  errorFields,
  disable,
  onPaste,
  watch,
}: FormFieldProps) => {
  const value = watch(id);
  return (
    <div className={`mb-5`}>
      <div
        className={`relative flex w-full rounded-lg border border-solid bg-white-0 text-base leading-5 text-black-c1 outline-none ${
          errorFields ? 'border-[#FF0000]' : 'border-[#F0F0F0]'
        }`}
      >
        <div
          className={`flex h-10 w-full flex-col justify-center p-3 ${
            value ? 'py-1' : ''
          }`}
        >
          <span className={`text-xxs ${value ? 'block' : 'hidden'}`}>
            {placeholder}{' '}
            {form?.required ? <span className="text-red-100">*</span> : ''}
          </span>
          <input
            className={`w-full text-xs outline-none placeholder:text-xs placeholder:text-gray-1000`}
            type={type}
            disabled={disable}
            placeholder={`${placeholder}   ${form?.required ? '*' : ''}`}
            id={id}
            maxLength={max}
            autoFocus
            onPaste={onPaste}
            onWheel={(e: React.ChangeEvent<HTMLInputElement>) =>
              e.target.blur()
            }
            {...register(id, {
              ...form,
              validate: (value: string) => {
                return (
                  value === '' ||
                  value?.trim() !== '' ||
                  'This field is required'
                );
              },
            })}
          />
        </div>
      </div>
      <div className="mt-1 text-xxs text-red-100">{errors?.[id]?.message}</div>
    </div>
  );
};
