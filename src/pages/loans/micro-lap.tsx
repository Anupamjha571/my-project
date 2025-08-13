import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';
import { useForm, useWatch } from 'react-hook-form';
import { toast } from 'react-hot-toast';

import Button from '@/components/dynamicLayout/button';
import Loader from '@/components/loader';
import MobileFormWrapper from '@/components/mobileFormWrapper';
import { useFetch } from '@/hooks/useFetch';
import useNewHttp from '@/hooks/useNewHttp';
import DetailsTemplate from '@/templates/DetailsTemplate';
// import DetailsTemplate from '@/templates/DetailsTemplate';
import {
  CREATE_LEAD,
  GET_EXISTING_LEAD,
  PIN_CODE,
  VALIDATE_PAN_MASTER,
} from '@/utils/APIConstant';
import { META_TITLE, microLapFormObject } from '@/utils/constants';
import FetchApi from '@/utils/FetchApi';
import { attachParams } from '@/utils/urlHelper';
import Head from 'next/head';

const MicroLap = () => {
  const [cookies] = useCookies(['token', 'id', 'onboarding', 'mobile']);
  const router = useRouter();
  const [loader, setLoader] = useState(false);
  const [formObj, setFormObj] = useState(microLapFormObject);
  const [errorGetPincode, loaderGetPincode, sendGetPincodeReq] = useNewHttp();
  const [errorGet, loaderGetReq, sendGetRequest] = useNewHttp();
  const {
    register,
    formState: { errors },
    handleSubmit,
    reset,
    control,
    setError,
    setValue,
    clearErrors,
  } = useForm({
    defaultValues: {
      employmentType: 'self-employed',
      pan: '',
    },
  });

  const pan = useWatch({ control, name: 'panNumber' });

  useEffect(() => {
    setValue('panNumber', pan?.toUpperCase());
    if (!pan?.length) {
      clearErrors('panNumber');
    } else if (pan?.length !== 10) {
      setError('panNumber', { type: 'custom', message: 'Enter a valid Pan' });
    } else {
      clearErrors('panNumber');
    }
    return () => setValue('panNumber', pan?.toUpperCase());
  }, [pan]);
  const currentAddress = useWatch({ control, name: 'currentAddress' });
  const currentPincode = useWatch({ control, name: 'currentPincode' });
  const currentCity = useWatch({ control, name: 'currentCity' });
  const currentState = useWatch({ control, name: 'currentState' });

  const permanentPincode = useWatch({ control, name: 'permanentPincode' });
  const isSame = useWatch({ control, name: 'isSame' });
  const employmentType = useWatch({ control, name: 'employmentType' });

  const validate = async (apiData: Promise<any>) => {
    const { payload } = await apiData;
    if (!payload?.valid) {
      setError('panNumber', { type: 'custom', message: 'Enter a valid Pan' });
    } else if (!payload?.nameMatched) {
      setError('name', {
        type: 'custom',
        message: 'Name not matched with PAN',
      });
    } else {
      clearErrors(['panNumber', 'name']);
    }
  };
  const nameAsPerPan = useWatch({ control, name: 'name' });

  useEffect(() => {
    if (pan?.length !== 10 || !nameAsPerPan) return;
    const timer = setTimeout(
      () =>
        sendGetRequest?.(
          `${VALIDATE_PAN_MASTER}?panNumber=${pan}&name=${nameAsPerPan}`,
          'GET',
          null,
          validate
        ),
      700
    );
    return () => clearTimeout(timer);
  }, [nameAsPerPan, pan]);

  useEffect(() => {
    const selfEmployeeForm = {
      label: 'Company Name',
      type: 'text',
      id: 'companyName',
      placeholder: 'Enter your Company Name',
      form: {
        required: 'Company name is required',
      },
    };
    const salariedForm = {
      label: 'Business Name & Type',
      type: 'text',
      id: 'companyName',
      placeholder: 'Enter your Business Name',
      form: {
        required: 'Business name is required',
      },
    };
    const formClone = JSON.parse(JSON.stringify(microLapFormObject));
    const indexOfCompanyName = formClone.findIndex(
      (ele) => ele?.id === 'companyName'
    );

    setValue('companyName', '');

    if (employmentType === 'self-employed') {
      formClone[indexOfCompanyName] = selfEmployeeForm;
    } else {
      formClone[indexOfCompanyName] = salariedForm;
    }
    setFormObj(formClone);
  }, [employmentType]);

  const getPincodeRes = async (data) => {
    const apiData = await data;
    setValue('currentCity', apiData?.payload?.division || '');
    setValue('currentState', apiData?.payload?.state || '');
    setLoader(false);
  };
  useEffect(() => {
    if (currentPincode?.length === 6) {
      setLoader(true);
      sendGetPincodeReq?.(
        `${PIN_CODE}${currentPincode}`,
        'GET',
        null,
        getPincodeRes
      );
    } else {
      setValue('currentCity', '');
      setValue('currentState', '');
    }
  }, [currentPincode]);

  const getPincodeResForPermanent = async (data) => {
    const apiData = await data;
    setValue('permanentCity', apiData?.payload?.division || '');
    setValue('permanentState', apiData?.payload?.state || '');
    setLoader(false);
  };
  useEffect(() => {
    if (permanentPincode?.length === 6) {
      setLoader(true);
      sendGetPincodeReq?.(
        `${PIN_CODE}${permanentPincode}`,
        'GET',
        null,
        getPincodeResForPermanent
      );
    } else {
      setValue('permanentCity', '');
      setValue('permanentState', '');
    }
  }, [permanentPincode]);

  useEffect(() => {
    if (isSame) {
      setValue('permanentAddress', currentAddress || '');
      setValue('permanentCity', currentCity || '');
      setValue('permanentPincode', currentPincode || '');
      setValue('permanentState', currentState || '');
      clearErrors(['permanentAddress', 'permanentPincode']);
    }
  }, [isSame, currentAddress, currentPincode, currentCity, currentState]);

  const submitForm = async (data: any) => {
    const {
      isSame,
      permanentAddress,
      permanentPincode,
      permanentCity,
      permanentState,
      currentAddress,
      currentPincode,
      currentCity,
      currentState,
      ...restData
    } = data;
    setLoader(true);
    const permanentAddressObj = {
      addressLine1: permanentAddress || '',
      pincode: permanentPincode || '',
      city: permanentCity || '',
      state: permanentState || '',
    };
    const currentAddressObj = {
      addressLine1: currentAddress || '',
      pincode: currentPincode || '',
      city: currentCity || '',
      state: currentState || '',
    };
    try {
      const body = {
        ...restData,
        permanentAddress: permanentAddressObj,
        currentAddress: currentAddressObj,
        mobile: cookies?.mobile || '',
        productType: 'MICRO_LAP',
      };
      const res = await FetchApi(
        CREATE_LEAD,
        'POST',
        {
          Authorization: `Bearer ${cookies?.token}`,
        },
        body
      );
      if (res?.errorMessage) {
        toast.error(res?.errorMessage);
        reset();
      } else if (res?.payload) {
        // toast.success('Lead created successfully!');
        router.push({
          pathname: `/loans/success/`,
          query: { type: 'micro-lap' },
        });
      }
    } catch (error) {
    } finally {
      setLoader(false);
    }
  };

  const getExistingLead = async () => {
    const { href } = attachParams(GET_EXISTING_LEAD, {
      product: 'MICRO_LAP',
      mobile: cookies?.mobile || '',
    });

    const resData = await FetchApi(href, 'GET', {
      Authorization: `Bearer ${cookies?.token}`,
    });
    return resData;
  };
  const {
    data: existingLeadData,
    isLoading: isLeadDataLoading,
    isFetching: isLeadDataFetching,
  } = useFetch({
    name: ['getExistingLead'],
    fn: () => getExistingLead(),
  });

  useEffect(() => {
    if (existingLeadData?.payload === null) {
      setLoader(false);
      return;
    }
    if (existingLeadData?.payload) {
      router.replace({
        pathname: '/loans/success',
        query: { data: JSON.stringify(existingLeadData?.payload) },
      });
    }
  }, [existingLeadData?.payload]);
  return (
    <div>
      <Head>
        <title>{META_TITLE.LAP}</title>
      </Head>

      <DetailsTemplate
        heading={'Micro Lap'}
        // className='pb-24'
        className={'flex flex-col'}
        childrenClass={'!overflow-auto'}
        onClick={() => router.push('/')}
      >
        {loader || isLeadDataLoading || isLeadDataFetching || loaderGetReq ? (
          <div className="flex h-full items-center justify-center">
            <Loader />
          </div>
        ) : (
          <form
            className="flex h-full flex-col"
            onSubmit={(e: React.SyntheticEvent) => {
              e.preventDefault();
              if (Object.keys(errors).length === 0) {
                handleSubmit(submitForm)(e);
              }
            }}
          >
            <div className="flex h-full flex-col gap-4 overflow-auto">
              <MobileFormWrapper
                errors={errors}
                register={register}
                formObject={formObj}
              />
            </div>
            <Button
              type="submit"
              btnName="Submit"
              btnType="primary"
              className="mt-3 !w-full !text-base"
            />
          </form>
        )}
      </DetailsTemplate>
    </div>
  );
};

export default MicroLap;
