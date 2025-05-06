import type { GetServerSideProps } from 'next';
import Image from 'next/image';
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';

import Button from '@/components/dynamicLayout/button';
import { Input } from '@/components/electricity-components/input';
import Loader from '@/components/loader';
import { details } from '@/context/DetailsContext';
import { useFetch } from '@/hooks/useFetch';
import WhiteCheckIcon from '@/public/white-check.svg';
import DetailsTemplate from '@/templates/DetailsTemplate';
import { GET_ALL_OPERATORS } from '@/utils/APIConstant';
import FetchApi from '@/utils/FetchApi';
import BillFetchSvg from '@/public/bill-fetch.svg';
import { useCookies } from 'react-cookie';
import { CookieNames } from '@/utils/constants';

const DthProvide = ({ subType }: { subType: string }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm();
  const { setData } = details();
  const [cookies] = useCookies(CookieNames);
  const router = useRouter();
  const [isAddingAccount, setIsAddingAccount] = useState(false);
  const [fields, setFields] = useState([]);
  const [loader, setLoader] = useState(false);

  const fetchOperator = async (subType: string) => {
    if (!subType) return;
    const url = `${GET_ALL_OPERATORS}/${subType}/operators`;

    const resData = await FetchApi(url, 'GET', {
      Authorization: `Bearer ${cookies.token}`,
      os: 'WEB',
      dt: 'BROWSER',
      bn: 1,
    });

    return resData;
  };

  const {
    data: operatorData,
    isLoading: isOperatorDataLoading,
    isFetching: isOperatorDataFetching,
  } = useFetch({
    name: ['operatorData', subType],
    fn: () => fetchOperator(subType),
  });
  const [selectedOperator, setSelectedOperator] = useState<any>(null);

  useEffect(() => {
    if (selectedOperator?.fields?.length) {
      const updatedForm = selectedOperator?.fields?.map((ele) => ({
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
      setFields([...updatedForm]);
    }
  }, [selectedOperator?.fields]);

  const submitHandler = async (data: any) => {
    if (loader) return;
    setLoader(true);
    const newArray = [...fields].map((field: any) => ({
      dataTy: field?.inputType === 'text' ? 'input' : field?.inputType,
      id: field?.id,
      name: field?.label,
      options: field?.options,
      regex: field?.form?.pattern?.value || '',
      value: data[field?.id] || '',
    }));

    setData({ ...selectedOperator, fields: newArray });
    router.push('/pre-bill/DTH/payment');
  };

  if (isOperatorDataLoading || isOperatorDataFetching) {
    return (
      <div className='flex h-[60vh] items-center justify-center'>
        <Loader />
      </div>
    );
  }
  return (
    <DetailsTemplate
      heading={
        selectedOperator?.name && isAddingAccount
          ? selectedOperator?.name
          : 'DTH Recharge'
      }
      childrenClass='overflow-hidden'
      className='flex h-screen max-h-screen flex-col'
      onClick={() =>
        selectedOperator?.name && isAddingAccount
          ? setIsAddingAccount(false)
          : router.push('/pre-bill/?subType=DTH')
      }
      img={BillFetchSvg}
    >
      {isAddingAccount ? (
        <div className='flex h-full max-h-full flex-col justify-between'>
          <div className='mb-4 flex items-center gap-4'>
            <img
              src={`https://static.mobikwik.com/appdata/operator_icons/op${selectedOperator?.opId}.png`}
              alt='icon'
              className='flex h-12 w-12 items-center justify-center overflow-hidden rounded-lg bg-white-0'
            />
            <header className='text-sm text-custom-b1'>
              {selectedOperator?.name}({selectedOperator?.category})
            </header>
          </div>

          <form
            className='flex flex-col justify-between h-full'
            onSubmit={(e) => {
              e.preventDefault();
              if (Object.keys(errors).length === 0) {
                handleSubmit(submitHandler)(e);
              }
            }}
          >
            <div className='grid w-full grid-cols-1 gap-x-4'>
              {fields?.map((item, index: number) => {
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
              <div className='mt-5'></div>
              <Button
                btnType='primary'
                type='submit'
                btnName='CONFIRM'
                className='!w-full !rounded-md !bg-custom-blue1 !px-4 !py-2.5 !text-sm !font-medium !text-white-0'
              />
            </div>
            {/* <Button ctaText={'Proceed'} btnType={'primary'} type="submit" /> */}
          </form>
        </div>
      ) : (
        <div className='flex h-full flex-col justify-between gap-6'>
          <div className='flex flex-col divide-y rounded border-b'>
            {operatorData?.payload &&
              operatorData?.payload?.map((operator: any, i: number) => (
                <div
                  className='flex items-center justify-between p-4'
                  onClick={() => setSelectedOperator(operator)}
                  key={i}
                >
                  <div className='flex items-center gap-4'>
                    <img
                      src={`https://static.mobikwik.com/appdata/operator_icons/op${operator?.opId}.png`}
                      alt='icon'
                      className='flex h-8 w-8 items-center justify-center overflow-hidden rounded-lg bg-white-0'
                    />
                    <header className='text-sm font-semibold'>
                      {operator?.name}
                    </header>
                  </div>
                  <div
                    className={`h-6 w-6  rounded-full ${
                      selectedOperator?.opId === operator?.opId
                        ? 'bg-custom-blue1'
                        : 'border-2 border-custom-g3'
                    }`}
                  >
                    <Image src={WhiteCheckIcon} alt='check' />
                  </div>
                </div>
              ))}
          </div>
          <Button
            btnType='primary'
            btnName='Continue'
            disabled={!selectedOperator}
            className='!w-full !rounded-md !bg-custom-blue1 !px-4 !py-2.5 !text-sm !font-medium !text-white-0'
            onClick={() => setIsAddingAccount(true)}
          />
        </div>
      )}
    </DetailsTemplate>
  );
};

export default DthProvide;

export const getServerSideProps: GetServerSideProps = async (context) => {
  const { resolvedUrl } = context;
  const subType = resolvedUrl?.split('/')[2];
  if (!subType) {
    return {
      redirect: {
        destination: '/',
        permanent: false,
      },
    };
  }
  return {
    props: {
      subType: subType || '',
    },
  };
};
