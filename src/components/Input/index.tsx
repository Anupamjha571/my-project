import Image from 'next/image';
import { useState } from 'react';
import toast from 'react-hot-toast';

import useWindowDimesions from '@/hooks/useWindowDimensions';
import DeleteIconSvg from '@/public/delete-icon.svg';
import EyeIcon from '@/public/eye.svg';
import FileIconSvg from '@/public/file-icon.svg';
import RightSvg from '@/public/right.svg';
import FileUploadSvg from '@/public/upload-icon.svg';
import { getColSpanValue, getMinDate } from '@/utils/helper';
import type { FormFieldProps } from '@/utils/interfaceConstants';

export const LoginInput = ({
  id,
  type,
  placeholder,
  errors,
  register,
  form,
  errorFields,
  span,
  disable,
  watch,
}: FormFieldProps) => {
  const value = watch(id);
  return (
    <div className={`mb-5 self-start ${getColSpanValue(span)}`}>
      <div
        className={`relative flex w-full rounded-lg border border-solid bg-white-0 text-base leading-5 text-black-1000 outline-none ${
          errorFields ? 'border-[#FF0000]' : 'border-gray-100'
        }`}
      >
        <div className={`flex h-12 w-full flex-row items-center`}>
          <h6 className="h-full rounded-[6px] bg-blue-c2 px-3 py-4 text-center text-xs font-medium text-blue-100">
            +91
          </h6>
          <div className="w-full p-3">
            <span
              className={`text-xxs text-gray-c7 ${value ? 'block' : 'hidden'}`}
            >
              {placeholder}
            </span>
            <input
              autoComplete="off"
              className={`w-full text-xs outline-none placeholder:text-xs placeholder:text-gray-1000`}
              type={type}
              disabled={disable}
              placeholder={`${placeholder}`}
              id={id}
              // max={max}
              autoFocus
              onPaste={(e: React.ChangeEvent<HTMLInputElement>) =>
                e.preventDefault()
              }
              onWheel={(e: React.ChangeEvent<HTMLInputElement>) =>
                e.target.blur()
              }
              onInput={(e) => {
                e.currentTarget.value = e.currentTarget.value.slice(0, 10); // Prevents extra input
              }}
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
        {value?.length === 10 ? (
          <Image
            src={RightSvg}
            alt="RightSvg"
            className="absolute right-4 top-4"
          />
        ) : null}
      </div>
      <div className="mt-1 text-xxs text-red-100">{errors?.[id]?.message}</div>
    </div>
  );
};

export const Input = ({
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
  watch,
  disabled,
  regex,
  regexMessage,
  verified,
  isFieldOptional,
  getValues,
  clearErrors,
}: FormFieldProps) => {
  const value = watch(id);
  const [showVal, setShowVal] = useState('password');
  const { isDesktopView } = useWindowDimesions();

  const checkboxChecked = getValues(`${id}_checkbox`);

  const condition =
    id?.toLowerCase()?.includes('pass') ||
    id?.toLowerCase()?.includes('aadhar');

  return (
    <div
      className={`relative mb-5 self-start ${
        isDesktopView ? getColSpanValue(span) : 'col-span-6'
      }`}
    >
      <div
        className={`relative flex w-full rounded-lg border border-solid bg-white-0 text-base leading-5 text-black-1000 outline-none ${
          errorFields ? 'border-[#FF0000]' : 'border-gray-100'
        } ${
          disabled || (isFieldOptional && checkboxChecked) ? 'opacity-80' : ''
        }`}
      >
        <div
          className={`flex h-10 w-full flex-col justify-center p-3 ${
            value ? 'py-1' : ''
          }`}
        >
          <span
            className={`text-xxs text-gray-c7 ${
              value || type === 'date' ? 'block' : 'hidden'
            }`}
          >
            {placeholder}
            {condition && (
              <Image
                src={EyeIcon}
                alt="EyeIcon"
                className="absolute right-2 cursor-pointer"
                onClick={() => {
                  if (showVal === 'password') {
                    setShowVal(type);
                  } else setShowVal('password');
                }}
              />
            )}
            {form?.required ? <span className="text-red-100">{` *`}</span> : ''}
          </span>
          <input
            autoComplete="off"
            className={`w-full text-xs outline-none placeholder:text-xs placeholder:text-gray-1000 ${
              (id?.toLowerCase()?.includes('pan') &&
                !id?.toLowerCase()?.includes('company')) ||
              id?.toLowerCase()?.includes('gst')
                ? 'uppercase'
                : 'normal-case'
            } placeholder:normal-case`}
            type={condition ? showVal : type}
            disabled={disabled || (isFieldOptional && checkboxChecked)}
            placeholder={`${placeholder} ${form?.required ? `*` : ''}`}
            id={id}
            maxLength={max}
            max={id?.toLowerCase()?.includes('dob') && getMinDate()}
            autoFocus
            onPaste={onPaste}
            onWheel={(e: React.ChangeEvent<HTMLInputElement>) =>
              e.target.blur()
            }
            onInput={(e) => {
              const { id, value } = e.currentTarget;
              let maxLength;

              if (
                id?.toLowerCase()?.includes('pan_') ||
                id?.toLowerCase()?.includes('mobile') ||
                id?.toLowerCase()?.includes('phone')
              ) {
                maxLength = 10;
              } else if (id?.toLowerCase()?.includes('aadhar')) {
                maxLength = 12;
              } else if (id?.toLowerCase()?.includes('gst')) {
                maxLength = 15;
              }

              if (maxLength) {
                e.currentTarget.value = value.slice(0, maxLength);
              }
            }}
            {...register(id, {
              ...form,
              validate: (fieldValue: string) => {
                if (id === 'denomination') {
                  return (
                    Number(fieldValue) % 50 === 0 ||
                    'Should be in the multiple of 50'
                  );
                }
                if (!isFieldOptional) return true;
                if (!fieldValue && !checkboxChecked) {
                  return 'Please either fill the field or check the box.';
                }
                if (fieldValue && checkboxChecked) {
                  return 'Either fill the field OR check the box, not both.';
                }

                return true;
              },
              pattern: {
                value: regex,
                message: regexMessage,
              },
            })}
          />
        </div>
      </div>
      {verified ? (
        <Image
          src={RightSvg}
          alt="RightSvg"
          className="absolute right-4 top-4"
        />
      ) : null}
      {isFieldOptional ? (
        <div className="mt-2 flex items-center gap-4">
          <input
            type="checkbox"
            id={`${id}_checkbox`}
            {...register(`${id}_checkbox`, {
              onChange: (e) => {
                clearErrors(id);
              },
            })}
            disabled={!!value}
          />
          <label
            className={`text-xs ${value ? 'text-gray-400' : 'text-black-1000'}`}
          >
            {isFieldOptional}
          </label>
        </div>
      ) : (
        ''
      )}
      <div className="mt-1 text-xxs text-red-100">{errors?.[id]?.message}</div>
    </div>
  );
};

export const Checkbox = ({
  id,
  label,
  errors,
  register,
  form,
  errorFields,
  disable,
  onCheckboxChange,
  span,
  margins,
}: {
  id: string;
  label: string;
  errors: any;
  register: any;
  form: any;
  errorFields?: boolean;
  disable?: boolean;
  onCheckboxChange?: any;
  span: string;
  margins: string;
}) => {
  return (
    <div className={`mb-5 ${getColSpanValue(span)}`}>
      <div className={`flex ${margins}`}>
        <input
          type="checkbox"
          id={id}
          disabled={disable}
          className={`size-5 cursor-pointer rounded border border-gray-100 text-blue-600 outline-none ${
            errorFields ? 'border-[#FF0000]' : ''
          }`}
          {...register(id, { ...form })}
        />

        <label
          htmlFor={id}
          className={`ml-2 text-xxs text-black-1000  ${
            disable ? 'text-gray-400' : ''
          }`}
        >
          {label}
        </label>
      </div>
      <div className="mt-1 text-xxs text-red-100">{errors?.[id]?.message}</div>
    </div>
  );
};

export const FileInput = ({
  accept,
  id,
  placeholder,
  docType,
  errors,
  onFileChange,
  key,
  name,
  isUploaded,
  span,
  fileDeleteHandeler,
  loader,
  fileId,
  files,
  docCount,
  register,
  form,
  style,
  passwordOption,
  password,
  setFilePassword,
  fileUploadHandeler,
  minCount,
}: any) => {
  const fileNameClass = `text-base truncate ${name && 'px-1'}`;
  return (
    <div className={`col-span-6 mb-5 self-start ${style}`}>
      {files?.map((ele, i) => (
        <div
          key={i}
          className={`mb-3 flex items-center justify-between gap-3 rounded-lg border border-solid border-gray-c10 px-3 py-4 sm:w-72`}
        >
          <div className="flex gap-3">
            <Image src={FileIconSvg} alt="FileIconSvg" />
            <span className="w-52 truncate text-xxs font-normal text-black-1000">
              {ele?.name}
            </span>
          </div>
          <Image
            src={DeleteIconSvg}
            alt="DeleteIconSvg"
            className="cursor-pointer"
            onClick={() => fileDeleteHandeler(ele?.id, id)}
          />
        </div>
      ))}
      <div className="flex gap-2">
        <div
          key={key}
          className={`mb-5 self-start ${getColSpanValue(span)} w-48`}
        >
          <label
            htmlFor={id}
            className={`${
              files?.length === Number(docCount)
                ? 'cursor-not-allowed'
                : 'cursor-pointer'
            }`}
          >
            <div
              className={`flex items-center gap-2 rounded-lg border border-solid p-2 text-xxs font-medium ${
                files?.length === Number(docCount)
                  ? 'border-gray-0 text-gray-0'
                  : 'border-blue-100 text-blue-100'
              } ${errors?.[id]?.message && 'border-red-100 text-red-100'}`}
            >
              <Image
                src={FileUploadSvg}
                alt="FileUploadSvg"
                className="size-3"
              />
              <div className={fileNameClass}>{name || placeholder}</div>
              <span>*</span>
            </div>
          </label>

          {/* Hidden File Input */}
          <input
            type="file"
            id={id}
            min={minCount}
            name="file"
            accept={accept || 'application/pdf'}
            placeholder={placeholder}
            hidden
            disabled={files?.length === Number(docCount)}
            {...register(id, {
              ...form,
              onChange: (e) => onFileChange(e, docType, id),
            })}
          />
        </div>
        {passwordOption && (
          <div
            className={`mb-5 flex gap-2 self-start  ${getColSpanValue(
              span
            )} w-56`}
          >
            <div
              className={`relative flex w-full rounded-lg border border-solid border-gray-100 bg-white-0 text-base leading-5 text-black-1000 outline-none`}
            >
              <div
                className={`flex h-10 w-full flex-col justify-center p-3 ${
                  password ? 'py-1' : ''
                }`}
              >
                <span className={`text-xxs text-gray-c7 ${password}`}>
                  File Password<span className="text-red-100">*</span>
                </span>
                <input
                  autoComplete="off"
                  className={`w-full text-xs normal-case outline-none placeholder:text-xs placeholder:normal-case placeholder:text-gray-1000`}
                  type={'text'}
                  disabled={false}
                  placeholder={`Enter your password`}
                  id="password"
                  max={id?.toLowerCase()?.includes('dob') && getMinDate()}
                  autoFocus
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setFilePassword(e.target.value)
                  }
                />
              </div>
            </div>
            <a
              className="flex w-24 items-center justify-center rounded-3xl bg-blue-100 p-1 text-white-0"
              onClick={() => {
                if (password.trim() === '') toast.error('Enter password');
                else fileUploadHandeler();
              }}
            >
              Save{' '}
            </a>
          </div>
        )}
      </div>
    </div>
  );
};
