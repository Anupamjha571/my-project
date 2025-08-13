import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';
import { useForm, useWatch } from 'react-hook-form';
import toast from 'react-hot-toast';

import Button from '@/components/dynamicLayout/button';
import Loader from '@/components/loader';
import MobileFormWrapper from '@/components/mobileFormWrapper';
import { useFetch } from '@/hooks/useFetch';
import useNewHttp from '@/hooks/useNewHttp';
import useWindowDimensions from '@/hooks/useWindowDimensions';
import DetailsTemplate from '@/templates/DetailsTemplate';
import MainForDesktop from '@/templates/MainForDesktop';
// import DetailsTemplate from '@/templates/DetailsTemplate';
import {
  CREATE_LEAD,
  GET_EXISTING_LEAD,
  VALIDATE_PAN_MASTER,
} from '@/utils/APIConstant';
import { goldLoanFormObject, META_TITLE } from '@/utils/constants';
import FetchApi from '@/utils/FetchApi';
import { attachParams } from '@/utils/urlHelper';
import Head from 'next/head';

const GoldLoan = () => {
  const router = useRouter();
  const { isDesktopView } = useWindowDimensions();
  const [loader, setLoader] = useState(true);
  const [errorGet, loaderGetReq, sendGetRequest] = useNewHttp();
  const [cookies] = useCookies(['token', 'id', 'onboarding', 'mobile']);
  const {
    register,
    formState: { errors },
    handleSubmit,
    reset,
    setValue,
    control,
    setError,
    clearErrors,
  } = useForm();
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

  const submitForm = async (data) => {
    setLoader(true);
    try {
      const body = {
        ...data,
        existingLoan: data?.existingLoan === 'true',
        mobile: cookies.mobile || '',
        productType: 'GOLD_LOAN',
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
      } else if (res?.payload) {
        // toast.success('Lead created successfully!');
        router.push('/loans/success/');
      }
      reset();
    } catch (error) {
    } finally {
      setLoader(false);
    }
  };

  const getExistingLead = async () => {
    const { href } = attachParams(GET_EXISTING_LEAD, {
      product: 'GOLD_LOAN',
      mobile: cookies.mobile || '',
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
    setLoader(false);
    if (existingLeadData?.payload === null || existingLeadData?.errorMessage) {
      return;
    }
    if (existingLeadData?.payload) {
      router.replace({
        pathname: '/loans/success',
        query: { data: JSON.stringify(existingLeadData?.payload) },
      });
    }
  }, [existingLeadData]);
  return (
    <>
      <Head>
        <title>{META_TITLE.GOLD_LOAN}</title>
      </Head>
      {!isDesktopView ? (
        <DetailsTemplate
          heading={'Gold loan'}
          className={'flex flex-col'}
          childrenClass={'!overflow-auto'}
          onClick={() => router.push('/')}
        >
          {loader || isLeadDataLoading || isLeadDataFetching ? (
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
                  formObject={goldLoanFormObject}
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
      ) : (
        <MainForDesktop
          title={{
            headerText: 'Gold Loan',
            subTitle: 'Provide your details to get gold loan',
          }}
          loader={Boolean(loader || isLeadDataLoading || isLeadDataFetching)}
        >
          {loader || isLeadDataLoading || isLeadDataFetching ? (
            <div className="flex h-full items-center justify-center">
              <Loader />
            </div>
          ) : (
            <form
              className="grid h-[60vh]"
              onSubmit={(e: React.SyntheticEvent) => {
                e.preventDefault();
                if (Object.keys(errors).length === 0) {
                  handleSubmit(submitForm)(e);
                }
              }}
            >
              <div className="grid h-full grid-cols-2 flex-col gap-x-4 overflow-auto">
                <MobileFormWrapper
                  errors={errors}
                  register={register}
                  formObject={goldLoanFormObject}
                />
              </div>
              <Button
                type="submit"
                btnName="Submit"
                btnType="primary"
                className="float-right mt-3 !h-11 !w-full !text-base"
              />
            </form>
          )}
        </MainForDesktop>
      )}
    </>
  );
};

export default GoldLoan;
