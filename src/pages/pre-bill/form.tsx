import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';

import Button from '@/components/dynamic-layout/button';
import { Input } from '@/components/electricity-components/input';
import Loader from '@/components/loader';
import { details } from '@/context/DetailsContext';
import BillFetchSvg from '@/public/bill-fetch.svg';
import DetailsTemplate from '@/templates/DetailsTemplate';

const Form = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm();
  const { data, setData } = details();

  const [loader, setLoader] = useState(true);
  const router = useRouter();

  useEffect(() => {
    if (!router.isReady) return;
    if (!router?.query?.type) {
      router.push(`/page/?id=${localStorage.getItem('page-id')}`);
    } else if (!data) {
      router.push(`/pre-bill/${router?.query?.type}`);
    } else {
      setLoader(false);
    }
  }, [router?.isReady]);

  const submitHandler = async (formnData: any) => {
    setLoader(true);
    const newArray = data?.fields?.map((field: any) => ({
      dataTy: !field?.inputType ? 'input' : field?.inputType,
      id: field?.id,
      name: field?.label || field?.name,
      options: field?.options,
      regex: field?.regex || '',
      value: formnData[field?.id] || '',
    }));

    setData({ ...data, fields: newArray });
    await router.push(`/pre-bill/${router?.query?.type}/payment`);
  };

  function isValidRegex(pattern: string) {
    try {
      new RegExp(pattern);
      return true; // Valid regex
    } catch (e) {
      return false; // Invalid regex
    }
  }

  return (
    <DetailsTemplate
      img={BillFetchSvg}
      heading={data?.name}
      headingClass='!text-xs'
      childrenClass='overflow-hidden'
      className='flex h-screen max-h-screen flex-col'
      onClick={() => {
        router.back();
      }}
    >
      {loader ? (
        <div className='flex h-full items-center justify-center'>
          <Loader />
        </div>
      ) : (
        <div className='flex h-full flex-col gap-4'>
          <header className='mb-3 font-medium'>Enter Account Details</header>
          <form
            className='flex h-full flex-col justify-between'
            onSubmit={(e) => {
              e.preventDefault();
              if (Object.keys(errors).length === 0) {
                handleSubmit(submitHandler)(e);
              }
            }}
          >
            <div className='grid w-full grid-cols-1 gap-x-4'>
              {data &&
                data?.fields &&
                data?.fields?.map((item: any, index: number) => {
                  const errorById = !!errors[item.id];
                  const isPatternValid = isValidRegex(item?.regex);

                  const pattern = isPatternValid
                    ? {
                        pattern: {
                          value: new RegExp(item?.regex),
                          message: `Please enter valid ${item?.name}`,
                        },
                      }
                    : {};
                  const required = item?.regex
                    ? `${
                        item?.name
                          ? `${item?.name} is required`
                          : 'This field is required'
                      }`
                    : false;
                  const form = { ...pattern, required };
                  if (item?.inputType !== 'option') {
                    return (
                      <Input
                        key={index}
                        register={register}
                        errors={errors}
                        errorFields={errorById}
                        watch={watch}
                        id={item?.id}
                        placeholder={item?.name}
                        form={form}
                      />
                    );
                  }

                  return (
                    <div key={index} className='mb-5'>
                      <select
                        className={`w-full rounded-lg border  border-solid bg-white-0 p-3 text-xs leading-5 text-black-c1 outline-none ${
                          errorById ? 'border-[#FF0000]' : 'border-[#F0F0F0]'
                        }`}
                        id={item?.id}
                        {...register(item?.id)}
                      >
                        <option key={index} value=''>
                          Select Value
                        </option>
                        {item?.options?.map((option: any, index: number) => (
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
              <div className='mt-5'></div>
              <Button
                btnType='primary'
                type='submit'
                btnName='CONFIRM'
                className='!w-full !rounded-md !bg-custom-blue1 !px-4 !py-2.5 !text-sm !font-medium !text-white-0'
              />
            </div>
          </form>
        </div>
      )}
    </DetailsTemplate>
  );
};

export default Form;
