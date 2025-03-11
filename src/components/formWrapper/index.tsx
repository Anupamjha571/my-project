import { usePathname } from 'next/navigation';
import React from 'react';

import { LoginScreenText } from '@/utils/constants';
import { getColSpanValue } from '@/utils/helper';

import Button from '../Button';
import { Checkbox, Input, LoginInput } from '../Input';
import ToggleButton from '../ToggleBtn';

const FormWrapper = (props) => {
  const pathname = usePathname();
  const {
    form,
    register,
    errors,
    disable,
    btnType,
    onPaste,
    watch,
    handleSubmit,
    submitHandler,
    forgotPass,
    btnText,
    setValue,
    btnClass,
    btnDivClass,
    loader,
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
      <div className="grid w-full grid-cols-1 gap-x-4 sm:grid-cols-6">
        {form?.map((item, index: number) => {
          const errorById = !!errors[item.id];

          if (item.inputType === 'heading') {
            return (
              <div key={index} className={`mb-3 ${getColSpanValue(item.span)}`}>
                <h3 className="mt-4 text-sm font-medium text-black-1000">
                  {item.label}
                </h3>
              </div>
            );
          }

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
              />
            );
          }

          if (item?.inputType === 'radio') {
            return (
              <div key={index} className={`mb-5 ${getColSpanValue(item.span)}`}>
                <ToggleButton
                  {...item}
                  errors={errors}
                  register={register}
                  handleSubmit={handleSubmit}
                  watch={watch}
                  setValue={setValue}
                />
              </div>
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
      <div className={`flex h-[18vh] flex-col justify-end ${btnDivClass}`}>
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
        <Button
          btnName={btnText}
          btnType={btnType}
          className={btnClass}
          loader={loader}
        />
      </div>
    </form>
  );
};

export default FormWrapper;
