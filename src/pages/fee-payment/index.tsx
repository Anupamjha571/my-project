import DetailsTemplate from '@/templates/DetailsTemplate';
import React, { useEffect, useState } from 'react';
import BillFetchSvg from '@/public/bill-fetch.svg';
import { useForm, useWatch } from 'react-hook-form';
import Button from '@/components/dynamicLayout/button';
import { useFetch } from '@/hooks/useFetch';
import FetchApi from '@/utils/FetchApi';
import { attachParams } from '@/utils/urlHelper';
import {
  BILL_FETCH_API,
  COMMON_API,
  GET_EDUCATION_INSTITUTE,
} from '@/utils/APIConstant';
import { updateSelectProps } from '@/utils/helper';
import { useRouter } from 'next/router';
import SearchInput from '@/components/searchInput';
import Loader from '@/components/loader';
import Image from 'next/image';
import HatIcon from '@/public/hat-svg.svg';
import { details } from '@/context/DetailsContext';
import { Input } from '@/components/electricity-components/input';
import { toast } from 'react-hot-toast';
import { useCookies } from 'react-cookie';
import { CookieNames } from '@/utils/constants';

const InstituteForm = ({ data, setData, router, setLoader, loader }: any) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm();
  // console.log('data', data);
  const [cookies] = useCookies(CookieNames);

  function isValidRegex(pattern: string) {
    try {
      new RegExp(pattern);
      return true; // Valid regex
    } catch (e) {
      return false; // Invalid regex
    }
  }

  const submitHandler = async (formData: any) => {
    try {
      setLoader(true);
      const fields = data?.institute?.fields?.map((ele) => {
        if (formData[ele?.id]) {
          return { ...ele, value: formData[ele?.id] };
        }
        return ele;
      });

      // setData((prev: any) => ({ ...prev, institute }));
      const body = {
        opId: data?.opId,
        fields,
        subType: 'FEE_PAYMENT',
      };
      // console.log('body', body);

      const res = await FetchApi(
        `${BILL_FETCH_API}/${cookies?.id}/bill/fetch`,
        'POST',
        {
          Authorization: `Bearer ${cookies?.token}`,
        },
        body
      );
      if (res?.errorMessage) {
        toast.error(res.errorMessage);
        return;
      }
      console.log('res', res);
    } catch (error) {
    } finally {
      setLoader(false);
    }

    // `${BILL_FETCH_API}/${localStorage.getItem('id')}/bill/fetch`,
    // router.push('/fee-payment/payment');
  };
  return (
    <div className='h-full flex flex-col gap-4 '>
      {loader ? (
        <div className='h-full flex justify-center items-center'>
          <Loader />
        </div>
      ) : (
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
            {data?.institute &&
              data?.institute?.fields &&
              data?.institute?.fields?.map((item: any, index: number) => {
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
                if (item?.dataTy === 'static') {
                  return null;
                }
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
                      // form={form}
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
      )}
    </div>
  );
};
const Index = () => {
  const [loader, setLoader] = useState(true);
  const [formObj, setFormObj] = useState<
    {
      label: string;
      type: 'select';
      disable: boolean;
      selectProps: { label?: string; value?: string }[];
      id: string;
      placeholder: string;
    }[]
  >([
    {
      label: 'State',
      type: 'select',
      disable: false,
      selectProps: [],
      id: 'state',
      placeholder: 'Please select state...',
    },
    {
      label: 'City',
      type: 'select',
      disable: true,
      selectProps: [],
      id: 'city',
      placeholder: 'Please select city...',
    },
  ]);

  const { data, setData } = details();

  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
    setValue,
  } = useForm();
  const [cookies] = useCookies(CookieNames);
  useEffect(() => {
    if (!data) {
      router.push(`/bill-screen/?subType=FEE_PAYMENT`);
    } else {
      setLoader(false);
    }
  }, []);

  const stateValue = useWatch({ control, name: 'state' });
  const cityValue = useWatch({ control, name: 'city' });
  const [formValue, setFormValue] = useState(null);

  const router = useRouter();

  const fetchCommonData = async (subType: string | undefined) => {
    const invoiceUrl = attachParams(COMMON_API, {
      type: subType ? 'CITY' : 'STATE',
      subType: subType || '',
    });
    const resData = await FetchApi(invoiceUrl.href, 'GET', {
      Authorization: `Bearer ${cookies?.token}`,
    });
    return resData;
  };

  const {
    data: commonData,
    isLoading: commonDataLoading,
    isFetching: isCommonDataFetching,
    isError: isErrorCommonData,
  } = useFetch({
    name: ['getStateData', stateValue],
    fn: () => fetchCommonData(stateValue),
  });

  const getInstituteList = async (
    formValue: {
      city: string;
      state: string;
    } | null
  ) => {
    if (!formValue) return;
    const invoiceUrl = attachParams(GET_EDUCATION_INSTITUTE, formValue);
    const resData = await FetchApi(invoiceUrl.href, 'GET', {
      Authorization: `Bearer ${cookies?.token}`,
    });
    return resData;
  };

  const {
    data: instituteDta,
    isLoading: instituteDtaLoading,
    isFetching: isInstituteDtaFetching,
    isError: isErrorInstituteDta,
  } = useFetch({
    name: ['getStateData', formValue],
    fn: () => getInstituteList(formValue),
  });

  useEffect(() => {
    if (stateValue) {
      setValue('city', '');
    }
  }, [stateValue]);

  useEffect(() => {
    if (!commonData?.payload) return;
    if (!stateValue) {
      const stateData = commonData?.payload?.map((ele: any) => ({
        label: ele?.value,
        value: ele?.value,
      }));
      const updatedForm = updateSelectProps(formObj, 'state', stateData);
      setFormObj(updatedForm);
    } else {
      const cityData = commonData?.payload?.map((ele: any) => ({
        label: ele?.value,
        value: ele?.value,
      }));
      const updatedForm = updateSelectProps(formObj, 'city', cityData);
      setFormObj(updatedForm);
    }
  }, [commonData?.payload, stateValue]);

  const [searchQuery, setSearchQuery] = useState('');
  const searchHandle = (e: { target: { value: string } }) => {
    setSearchQuery(e.target.value.toLocaleLowerCase().trim());
  };

  const submitForm = (data: any) => {
    setFormValue(data);
  };
  return (
    <DetailsTemplate
      heading={`Education Fees`}
      className={'flex flex-col'}
      img={BillFetchSvg}
      childrenClass={'!overflow-auto !flex !flex-col'}
      onClick={() => {
        data?.institute
          ? setData((prev: any) => ({ ...prev, institute: null }))
          : formValue
          ? setFormValue(null)
          : router.push('/');
      }}
    >
      {data?.institute ? (
        <>
          <InstituteForm
            data={data}
            setData={setData}
            router={router}
            setLoader={setLoader}
            loader={loader}
          />
        </>
      ) : formValue ? (
        <>
          <div className='h-full flex flex-col gap-4'>
            <div className=''>
              <SearchInput
                placeholder={'Search by institution'}
                handleOnChange={searchHandle}
              />
            </div>
            <div className='h-full overflow-auto'>
              {instituteDtaLoading || isInstituteDtaFetching || loader ? (
                <div className='h-full flex justify-center items-center'>
                  <Loader />
                </div>
              ) : (
                <div className='flex flex-col gap-4 max-h-full overflow-auto'>
                  {instituteDta?.payload
                    ?.filter((ele: { schoolName: string }) =>
                      ele?.schoolName
                        ?.toLocaleLowerCase()
                        ?.includes(searchQuery)
                    )
                    ?.map((ele: any, i: number) => (
                      <div key={i}>
                        <div
                          className='flex items-center gap-4'
                          onClick={() => {
                            setData((prev: any) => ({
                              ...prev,
                              institute: ele,
                            }));
                          }}
                        >
                          <div className='w-[34px] rounded-[50px] border border-solid border-[#DDD]'>
                            <img
                              src={`https://static.mobikwik.com/appdata/operator_icons/op${data?.opId}.png`}
                              alt='JvnlLogo'
                              className='h-9 w-9 rounded-[50px] object-cover'
                            />
                          </div>
                          <p className='text-xs font-normal text-black-c1'>
                            {ele?.schoolName}
                          </p>
                        </div>
                        <div className='my-4 h-[1px] bg-[#EDEDED]'></div>
                      </div>
                    ))}
                </div>
              )}
            </div>
          </div>
        </>
      ) : (
        <>
          <header className='text-black-10 mb-3 font-semibold text-base'>
            Select State and City of Institute
          </header>
          <div className='h-full '>
            {commonDataLoading || isCommonDataFetching || loader ? (
              <div className='h-full flex justify-center items-center'>
                <Loader />
              </div>
            ) : (
              <form
                className='flex h-full flex-col justify-between'
                onSubmit={(e) => {
                  e.preventDefault();
                  if (Object.keys(errors).length === 0) {
                    handleSubmit(submitForm)(e);
                  }
                }}
              >
                <div className='flex flex-col gap-3'>
                  {formObj?.map((form) => (
                    <div key={form?.id} className='flex flex-col gap-1'>
                      <label
                        htmlFor={form?.id}
                        className='text-sm font-semibold'
                      >
                        {form?.label}
                      </label>
                      <select
                        className={`border text-sm border-gray-0 font-light outline-none rounded p-2`}
                        id={form?.id}
                        {...register(form?.id)}
                        disabled={
                          (form?.disable && !stateValue) ||
                          commonDataLoading ||
                          isCommonDataFetching
                        }
                      >
                        <option selected disabled value=''>
                          {form?.placeholder}
                        </option>
                        {form?.selectProps?.map((props) => (
                          <option
                            className='text-sm font-medium'
                            value={props?.value}
                            key={props?.value}
                          >
                            {props?.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  ))}
                </div>
                <Button
                  disabled={!cityValue}
                  btnName='Continue'
                  btnType='primary'
                  type='submit'
                  className='!w-full !py-3 text-sm'
                />
              </form>
            )}
          </div>
        </>
      )}
    </DetailsTemplate>
  );
};

export default Index;
