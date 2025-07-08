import moment from 'moment';
import type { GetServerSidePropsContext } from 'next';
import Image from 'next/image';
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';
import { useForm, useWatch } from 'react-hook-form';
import { toast } from 'react-hot-toast';

import BottomSheet from '@/components/bottomSheet';
import Loader from '@/components/loader';
import Button from '@/components/oldButton';
import useNewHttp from '@/hooks/useNewHttp';
import BillFetchSvg from '@/public/bill-fetch.svg';
import NoBillSvg from '@/public/no-bill.svg';
import DetailsTemplate from '@/templates/DetailsTemplate';
import { BILL_FETCH_API, GET_ALL_OPERATORS } from '@/utils/APIConstant';
import { CookieNames } from '@/utils/constants';
import { capitalize, fetchWithAuth } from '@/utils/helper';
import type { FormFieldProps } from '@/utils/interfaceConstants';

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

export function formatHeading(text: string) {
  return text
    ?.replace(/_/g, ' ')
    .replace(/\b([A-Z]+)\b/g, (match) => match.toLowerCase())
    .replace(/\bto\b/, 'to');
}

const DetailsToFetchBills = ({ data }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    control,
    setValue,
  } = useForm();
  const router = useRouter();
  const [cookies] = useCookies(CookieNames);
  const [heading, setHeading] = useState('');
  const [form, setForm] = useState([]);
  const [errorPostReq, loadPost, sendPostReq] = useNewHttp();
  const [filteredData, setFilteredData] = useState([]);
  const [loader, setLoader] = useState(false);
  const [billerName, setBillerName] = useState('');
  const [noDataFound, setNoDataFound] = useState(false);
  const watchCnValue = useWatch({ control, name: 'cn' });

  useEffect(() => {
    const cnInUpperCase = watchCnValue?.toUpperCase();
    setValue('cn', cnInUpperCase);
    return () => cnInUpperCase;
  }, [watchCnValue]);

  useEffect(() => {
    if (errorPostReq) setLoader(false);
  }, [errorPostReq]);

  useEffect(() => {
    if (!router.isReady) return;
    if (router?.query?.subType === 'FAS_TAG') {
      setHeading('FASTag');
    } else {
      setHeading(capitalize(formatHeading(router?.query?.subType)));
    }

    const formData = data?.payload?.find(
      (ele) => ele?.id === router?.query?.id
    );

    setFilteredData(formData);

    setBillerName(formData?.name);
    if (formData?.fields) {
      const updatedForm = formData?.fields
        ?.filter((ele) => ele?.dataTy !== 'static')
        ?.map((ele) => ({
          label: ele?.name,
          type: ele?.dataTy === 'input' ? 'text' : ele?.dataTy,
          inputType: ele?.dataTy === 'input' ? 'text' : ele?.dataTy,
          id: ele?.id,
          placeholder: ele?.name,
          options: ele?.options,
          form: {
            pattern: { value: ele?.regex },
            required: true,
          },
        }));

      setForm([...updatedForm]);
    }
  }, [router.isReady, router.query.id, data]);

  async function getRes(data: any) {
    if (data?.errorMessage) {
      if (
        data?.errorMessage === 'No pending bill found for provided details!' ||
        data?.errorMessage?.includes('no bill due')
      ) {
        setNoDataFound(true);
        return;
      }
      toast.error(data.errorMessage);
      setLoader(false);
      setNoDataFound(false);
      return;
    }
    setNoDataFound(false);
    const pageData = JSON.stringify(data?.payload);
    if (router?.query?.subType === 'FAS_TAG') {
      router.push(
        `/bbps-payment/fast-tag?data=${pageData}&subTy=${router?.query?.subType}`
      );
      return;
    }
    await router.push(
      `/bill-fetch?data=${pageData}&subTy=${router?.query?.subType}`
    );
    setLoader(false);
  }

  const submitHandler = async (submitData: any) => {
    if (loader) return;
    setLoader(true);

    const formData = data?.payload?.find(
      (ele) => ele?.id === router?.query?.id
    );
    const newArray = formData?.fields.map((field) => {
      if (field?.dataTy === 'date') {
        return {
          dataTy: field?.dataTy === 'text' ? 'input' : field?.dataTy,
          id: field?.id,
          name: field?.name,
          options: field?.options,
          regex: field?.form?.pattern?.value || '',
          value: submitData[field?.id]
            ? moment(submitData[field?.id]).format(field?.regex)
            : field?.value
            ? moment(field?.value).format(field?.regex)
            : '',
        };
      }
      return {
        dataTy: field?.dataTy === 'text' ? 'input' : field?.dataTy,
        id: field?.id,
        name: field?.name,
        options: field?.options,
        regex: field?.form?.pattern?.value || '',
        value: submitData[field?.id]?.trim() || field?.value?.trim() || '',
      };
    });

    const body = {
      opId: filteredData?.opId,
      fields: newArray,
      subType: router?.query?.subType,
    };
    sendPostReq?.(
      `${BILL_FETCH_API}/${cookies?.accountId || cookies?.userId}/bill/fetch`,
      'POST',
      body,
      getRes
    );
  };

  return (
    <div className="relative h-screen">
      <div className={`${noDataFound && 'opacity-25'}`}>
        <DetailsTemplate
          heading={`${heading} bill`}
          className="pb-24"
          img={BillFetchSvg}
        >
          <div className="relative">
            {loader && (
              <div className="absolute left-2/4 top-2/4">
                <Loader />
              </div>
            )}
            <h1 className="rounded-lg bg-gray-100 p-3 text-center text-xs font-medium text-black-c1">
              {billerName}
            </h1>
            <div className={`mt-5 ${loader ? 'opacity-50' : ''}`}>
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
                    if (item?.inputType !== 'option') {
                      return (
                        <Input
                          key={index}
                          register={register}
                          {...item}
                          errors={errors}
                          errorFields={errorById}
                          watch={watch}
                        />
                      );
                    }

                    return (
                      <div key={index} className="mb-5">
                        <select
                          className={`w-full rounded-lg border  border-solid bg-white-0 p-3 text-xs leading-5 text-black-c1 outline-none ${
                            errorById ? 'border-[#FF0000]' : 'border-[#F0F0F0]'
                          }`}
                          id={item?.id}
                          {...register(item?.id)}
                        >
                          <option key={index} value="">
                            Select Value
                          </option>
                          {item?.options?.map((option, index) => (
                            <option key={index} value={option?.value}>
                              {option?.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    );
                  })}
                </div>
                <div className={`flex h-[18vh] flex-col justify-end `}>
                  <div className="mt-5"></div>
                  <Button
                    ctaText={'Proceed'}
                    btnType={'primary'}
                    type="submit"
                  />
                </div>
              </form>
            </div>
          </div>
        </DetailsTemplate>
      </div>
      {noDataFound ? (
        <div className="absolute left-0 top-0 h-screen w-full bg-black-10 bg-opacity-50">
          <div className="fixed bottom-0 left-0 w-full">
            <BottomSheet heading="" hideCloseButton={true}>
              <div className="flex flex-col items-center justify-center gap-1 p-4 pt-0 text-center text-black-10">
                <Image src={NoBillSvg} alt="NoBillSvg" className="mb-3" />
                <h3 className="text-base font-medium">
                  You`ve no outstanding {capitalize(heading)} bill
                </h3>
                <p className="text-xs font-normal">
                  Currently, there are no outstanding {capitalize(heading)}{' '}
                  bills. New bills will be displayed when available.
                </p>
                <button
                  className="mt-4 w-full rounded  bg-blue-900 p-3 text-base font-medium text-white-0"
                  onClick={() =>
                    router.push(
                      `/bill-screen?subType=${router?.query?.subType}`
                    )
                  }
                >
                  Pay other bills
                </button>
              </div>
            </BottomSheet>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default DetailsToFetchBills;

export async function getServerSideProps(context: GetServerSidePropsContext) {
  const subType = context.query.subType || '';
  const { token } = context.req.cookies;

  return fetchWithAuth(
    `${GET_ALL_OPERATORS}/${subType}/operators`,
    token,
    context
  );
}
