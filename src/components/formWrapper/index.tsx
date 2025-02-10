import { usePathname } from 'next/navigation';
import React from 'react';

import { LoginScreenText } from '@/utils/constants';

import Button from '../Button';
import { Checkbox, Input, LoginInput } from '../Input';

const FormWrapper = (props) => {
  const pathname = usePathname();
  const {
    form,
    register,
    errors,
    disable,
    onPaste,
    watch,
    handleSubmit,
    submitHandler,
    forgotPass,
    btnText,
    onCheckboxChange,
  } = props;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (Object.keys(errors).length === 0) {
          handleSubmit(submitHandler)(e);
        }
      }}
    >
      <div className="grid w-full grid-cols-1 gap-x-4">
        {form?.map((item, index: number) => {
          const errorById = !!errors[item.id];

          if (item.inputType === 'login') {
            return (
              <LoginInput
                key={index}
                register={register}
                {...item}
                errors={errors}
                errorFields={errorById}
                disable={disable}
                onPaste={onPaste}
                watch={watch}
              />
            );
          }
          if (item?.inputType === 'checkbox') {
            return (
              <Checkbox
                key={index}
                register={register}
                {...item}
                errors={errors}
                errorFields={errorById}
                disable={disable}
                onPaste={onPaste}
                watch={watch}
                onCheckboxChange={onCheckboxChange}
              />
            );
          }

          return (
            <Input
              key={index}
              register={register}
              {...item}
              errors={errors}
              errorFields={errorById}
              disable={disable}
              onPaste={onPaste}
              watch={watch}
            />
          );
        })}
      </div>
      {forgotPass && <p className="text-blue-100">Forgot Password?</p>}
      <div className="flex h-[18vh] flex-col justify-end">
        {pathname === '/login/' ? (
          <p className="mt-16 text-xs font-normal text-gray-0">
            {`${LoginScreenText.byContinuing}`}
            <span className="cursor-pointer text-blue-100">{`${LoginScreenText.termsAndCond}`}</span>
            and
            <span className="cursor-pointer text-blue-100">
              {`${LoginScreenText.privacy}`}
            </span>
          </p>
        ) : null}
        <div className="mt-5"></div>
        <Button btnName={btnText} btnType={'primary'} />
      </div>
    </form>
  );
};

export default FormWrapper;
