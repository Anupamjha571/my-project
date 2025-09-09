import Link from 'next/link';
import { useRouter } from 'next/router';
import React, { useRef } from 'react';

import useWindowDimesions from '@/hooks/useWindowDimensions';
import { KycConstantTest, LoginScreenText } from '@/utils/constants';
import { getColSpanValue } from '@/utils/helper';

import ReactAsyncSelect from '../asyncSelect';
import Button from '../Button';
import FormMultiSelect from '../formMultiSelect';
import { Checkbox, FileInput, Input, LoginInput } from '../Input';
import KYCFileUploader from '../kyc-file-upload';
import MultiSelectWithSearch from '../multiSelectWithSearch';
import PreFilledCard from '../pre-filled-card';
import ToggleButton from '../ToggleBtn';

const FormWrapper = (props) => {
  const { isDesktopView } = useWindowDimesions();
  const router = useRouter();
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
    setFocus,
    onFileChange,
    successMsg,
    handleVerification,
    hidebtn,
    fileDeleteHandeler,
    formBtn,
    setAllFiles,
    allFiles,
    setKycErrors,
    kycErrors,
    setFilePassword,
    fileUploadHandeler,
    password,
    disableBtn,
    getValues,
    clearErrors,
    trigger,
    control,
    wrapperCols,
  } = props;
  const formRef = useRef();
  return (
    <form
      className="relative pb-10"
      ref={formRef}
      onSubmit={(e) => {
        e.preventDefault();
        if (Object.keys(errors).length === 0) {
          handleSubmit(submitHandler)(e);
        } else if (Object.keys(errors).length > 0) {
          formRef?.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
            inline: 'nearest',
          });
          setFocus(Object.keys(errors)?.[0]);
        }
      }}
    >
      <div
        className={`grid w-full grid-cols-1 gap-x-4  ${
          wrapperCols || 'sm:grid-cols-6'
        }`}
      >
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

          if (
            item?.inputType === 'file' &&
            (item?.id?.toLowerCase()?.includes('pan') ||
              item?.id?.toLowerCase()?.includes('aadhar'))
          ) {
            return (
              <div className={`col-span-6 mb-5`} key={index}>
                <h3 className="mb-2 mt-4 text-sm font-medium text-black-1000">
                  {`Co-applicant ${
                    item?.id?.toLowerCase()?.includes('pan')
                      ? 'PAN '
                      : 'AADHAR '
                  }`}
                  Upload
                </h3>
                <div className="flex justify-center gap-6">
                  <KYCFileUploader
                    setAllFiles={setAllFiles}
                    placeholderText2={
                      item?.id?.toLowerCase()?.includes('pan')
                        ? KycConstantTest.PAN.accepted
                        : KycConstantTest.AADHAR.accepted
                    }
                    docType={
                      item?.id?.toLowerCase()?.includes('pan')
                        ? KycConstantTest.PAN.docTypeFront
                        : KycConstantTest.AADHAR.docTypeFront
                    }
                    allFiles={allFiles}
                    errors={kycErrors}
                    placeholderText={
                      item?.id?.toLowerCase()?.includes('pan')
                        ? KycConstantTest.PAN.placeHolderFront
                        : KycConstantTest.AADHAR.placeHolderFront
                    }
                    setErrors={setKycErrors}
                  />
                  <KYCFileUploader
                    setAllFiles={setAllFiles}
                    placeholderText2={
                      item?.id?.toLowerCase()?.includes('pan')
                        ? KycConstantTest.PAN.accepted
                        : KycConstantTest.AADHAR.accepted
                    }
                    docType={
                      item?.id?.toLowerCase()?.includes('pan')
                        ? KycConstantTest.PAN.docTypeBack
                        : KycConstantTest.AADHAR.docTypeBack
                    }
                    allFiles={allFiles}
                    errors={kycErrors}
                    placeholderText={
                      item?.id?.toLowerCase()?.includes('pan')
                        ? KycConstantTest.PAN.placeHolderBack
                        : KycConstantTest.AADHAR.placeHolderBack
                    }
                    setErrors={setKycErrors}
                  />
                </div>
              </div>
            );
          }

          if (
            item?.inputType === 'file' &&
            item?.id?.toLowerCase()?.includes('selfie')
          ) {
            return (
              <div className={`col-span-6 mb-5`} key={index}>
                <h3 className="mb-2 mt-4 text-sm font-medium text-black-1000">
                  Co-applicant Selfie
                </h3>
                <div className="flex justify-center gap-6">
                  <KYCFileUploader
                    setAllFiles={setAllFiles}
                    selfieUpload={true}
                    placeholderText2={
                      item?.id?.toLowerCase()?.includes('pan')
                        ? KycConstantTest.PAN.accepted
                        : KycConstantTest.AADHAR.accepted
                    }
                    docType={'KYC_SELFIE_FRONT'}
                    allFiles={allFiles}
                    errors={kycErrors}
                    placeholderText={
                      item?.id?.toLowerCase()?.includes('pan')
                        ? KycConstantTest.PAN.placeHolderFront
                        : KycConstantTest.AADHAR.placeHolderFront
                    }
                    setErrors={setKycErrors}
                  />
                </div>
              </div>
            );
          }

          if (item?.inputType === 'file') {
            return (
              <FileInput
                key={index}
                register={register}
                {...item}
                errors={errors}
                errorFields={errorById}
                disable={disable}
                onPaste={onPaste}
                watch={watch}
                onFileChange={onFileChange}
                fileDeleteHandeler={fileDeleteHandeler}
                setFilePassword={setFilePassword}
                password={password}
                fileUploadHandeler={fileUploadHandeler}
              />
            );
          }

          if (item?.inputType === 'radio') {
            return (
              <div
                key={index}
                className={`mb-5 ${getColSpanValue(item?.span)}`}
              >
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
          if (item?.inputType === 'card') {
            return (
              <div
                key={index}
                className={`mb-5 ${getColSpanValue(item?.span)}`}
              >
                <PreFilledCard values={item?.values} />
              </div>
            );
          }

          if (item?.inputType === 'select') {
            const value = watch(item?.id);
            return (
              <div
                key={item?.id || index}
                className={`mb-5 ${
                  isDesktopView ? getColSpanValue(item?.span) : 'col-span-6'
                }`}
              >
                <div
                  className={`${
                    isDesktopView ? getColSpanValue(item?.span) : 'col-span-6'
                  }  h-10 w-full overflow-hidden rounded-lg border border-solid bg-white-0 ${
                    value ? '' : 'p-3'
                  } text-xs text-black-1000 outline-none ${
                    errorById ? 'border-[#FF0000]' : 'border-gray-100'
                  } ${item?.disabled ? 'opacity-80' : ''}`}
                >
                  {value && (
                    <span className={`pl-3 text-xxs text-gray-c7`}>
                      {item?.label}
                      {form?.required ? (
                        <span className="text-red-100">{` *`}</span>
                      ) : (
                        ''
                      )}
                    </span>
                  )}
                  <select
                    className={`w-full ${
                      value ? 'px-2' : ''
                    } border-none outline-none`}
                    id={item?.id}
                    disabled={item?.disabled}
                    {...register(item?.id, {
                      required: item?.form?.required || false,
                      validate: (value) => {
                        if (item?.form?.required && !value) {
                          return item?.form?.required;
                        }
                        return true;
                      },
                    })}
                  >
                    <option value="">
                      {`${item?.placeholder}${
                        item?.form?.required ? ' *' : ''
                      }`}
                    </option>
                    {item?.options?.map((option) => (
                      <option key={option?.value} value={option?.value}>
                        {option?.name}
                      </option>
                    ))}
                  </select>
                  <div className="mt-1 text-xxs text-red-100">
                    {errors?.[item?.id]?.message}
                  </div>
                </div>
              </div>
            );
          }
          if (item.inputType === 'asyncSelect' && setValue) {
            return (
              <div
                key={index}
                className={`${
                  item.span === 'one'
                    ? 'col-span-6'
                    : item.span === 'two'
                    ? 'col-span-3'
                    : 'col-span-2'
                }`}
              >
                <ReactAsyncSelect
                  key={index}
                  register={register}
                  setValue={setValue}
                  // url={url}
                  {...item}
                  errors={errors}
                  control={control}
                  trigger={trigger}
                />
              </div>
            );
          }
          if (item.inputType === 'multiSelect') {
            return (
              <div key={item.id} className={``}>
                <FormMultiSelect
                  key={index}
                  register={register}
                  setValue={setValue}
                  getValues={getValues}
                  disable={disable}
                  trigger={trigger}
                  item={item}
                  errors={errors}
                  formWrapperStyle={true}
                  watch={watch}
                  errorFields={errorById}
                />
              </div>
            );
          }
          if (
            item.inputType === 'multiSelectWithSearch' &&
            trigger &&
            setValue &&
            control
          ) {
            return (
              <div className={item?.span || 'col-span-2'} key={item.id}>
                <MultiSelectWithSearch
                  key={index}
                  url={item?.url}
                  {...item}
                  register={register}
                  setValue={setValue}
                  getValues={getValues}
                  errors={errors}
                  control={control}
                  trigger={trigger}
                />
              </div>
            );
          }
          if (item?.inputType === 'verify') {
            return (
              <div key={item?.id || index} className={`col-span-6 mb-5`}>
                <p
                  className="float-right inline-block cursor-pointer text-left text-xs text-blue-900 underline"
                  onClick={handleVerification}
                >
                  {item?.heading}
                </p>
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
              getValues={getValues}
              clearErrors={clearErrors}
            />
          );
        })}
      </div>

      {successMsg ? (
        <div
          className={`mt-1 text-xs ${
            successMsg?.includes('success') ? 'text-green-600' : 'text-red-100'
          }`}
        >
          {successMsg}
        </div>
      ) : (
        ''
      )}

      {forgotPass && <p className="text-blue-100">Forgot Password?</p>}
      <div
        className={`flex h-[18vh] flex-col justify-end ${btnDivClass}  ${
          formBtn && 'sticky bottom-0'
        }`}
      >
        {router.pathname === '/login' ? (
          <p className="mt-16 text-xs font-normal text-gray-0">
            {`${LoginScreenText.byContinuing}`}
            <Link
              href={'https://www.kredmint.com/terms-condition/'}
              className="cursor-pointer text-blue-100"
            >{`${LoginScreenText.termsAndCond}`}</Link>
            and
            <Link
              href={'https://www.kredmint.com/privacy-policy/'}
              className="cursor-pointer text-blue-100"
            >
              {`${LoginScreenText.privacy}`}
            </Link>
          </p>
        ) : null}
        <div className="mt-5"></div>
        {!hidebtn && (
          <Button
            btnName={btnText}
            btnType={btnType}
            className={btnClass}
            loader={loader}
            formBtn={formBtn}
            disabled={disableBtn}
          />
        )}
      </div>
    </form>
  );
};

export default FormWrapper;
