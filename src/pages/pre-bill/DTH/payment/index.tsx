import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';
import { useForm } from 'react-hook-form';
import { toast } from 'react-hot-toast';

import BottomSheet from '@/components/bottomSheet';
import Button from '@/components/dynamicLayout/button';
import Loader from '@/components/loader';
import { details } from '@/context/DetailsContext';
import { useFetch } from '@/hooks/useFetch';
import useEasebuzzLoadScript from '@/hooks/useLoadScript';
import useNewHttp from '@/hooks/useNewHttp';
import BillFetchSvg from '@/public/bill-fetch.svg';
import DetailsTemplate from '@/templates/DetailsTemplate';
import {
  BILL_SESSION,
  BILL_SESSION_PATCH,
  GET_RECHARGE_PLAN,
  GET_SUBTYPE_USER,
} from '@/utils/APIConstant';
import { CookieNames } from '@/utils/constants';
import FetchApi from '@/utils/FetchApi';
import { callFlutterHandlers } from '@/utils/helper';
import { attachParams } from '@/utils/urlHelper';

const DthProvide = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  }: any = useForm({ mode: 'onChange' });
  const [cookie] = useCookies(CookieNames);

  const { data } = details();
  // console.log(data);

  const validatePlan = async (details: any) => {
    const cn = data?.fields?.find((field: any) => field?.id === 'cn');

    // setIsLoading(true);
    try {
      const url = `${GET_SUBTYPE_USER}${cookie?.userId}/plan/validate`;
      const body = {
        adParams: data?.adParams,
        billerId: data?.billerId,
        range: data?.range,
        opId: data?.opId,
        cirId: data?.cirId || data?.circleId || '',
        number: cn?.value || data?.number,
        amt: details?.amount,
        planId: '',
        subType: 'DTH',
      };

      const res = await FetchApi(
        url,
        'POST',
        {
          Authorization: `Bearer ${cookie?.token}`,
        },
        body
      );
      if (!res?.payload?.success) {
        toast.error(res?.payload?.message?.text);
        return false;
      }
      return true;
    } catch (error) {
    } finally {
      setIsLoading(false);
    }
  };

  const [viewPlans, setViewPlans] = useState<boolean>(false);

  const fetchRechargePlan = async (type: boolean, opId: string) => {
    if (!type || !opId) return;
    const url = attachParams(GET_RECHARGE_PLAN, {
      opId,
      cirId: '',
      type: '',
    });

    const resData = await FetchApi(url.href, 'GET', {
      Authorization: `Bearer ${cookie?.token}`,
      os: 'WEB',
      dt: 'BROWSER',
      bn: 1,
    });

    return resData;
  };

  const {
    data: rechargePlans,
    isLoading: isRechargePlansLoading,
    isFetching: isRechargePlansFetching,
  } = useFetch({
    name: ['getRechargePlans', viewPlans],
    fn: () => fetchRechargePlan(viewPlans, data?.opId),
  });

  const [isLoading, setIsLoading] = useState(true);
  const [errorPatchreq, loadPatch, sendPatchReq] = useNewHttp();
  const [cookies, setCookie] = useCookies(['pgTxnId', 'accountId']);

  useEasebuzzLoadScript(process.env.NEXT_PUBLIC_EASEBUZZ_PG_SCRIPT);
  const router = useRouter();

  useEffect(() => {
    if (!data) {
      router.push('/pre-bill/DTH');
    } else {
      setIsLoading(false);
    }
  }, [data]);

  const [redirectSuccess, setRedirectSuccess] = useState(false);
  useEffect(() => {
    if (redirectSuccess) {
      router.push('/bbps-payment-suceess');
    }
  }, [redirectSuccess]);

  const submitForm = async (formData: any) => {
    try {
      const isValid = await validatePlan(formData);
      if (!isValid) return;

      setIsLoading(true);
      const cn = data?.fields?.find((field: any) => field?.id === 'cn');
      const body = {
        adParams: data?.adParams,
        cn: cn?.value || data?.number,
        op: data?.opId,
        cir: '',
        amt: formData?.amount,
        pvalue: data?.planCode || null,
        ad1: '',
        ad2: '',
        userId: cookies?.accountId || cookie.userId,
        userBillId: data?.billerId,
        ty: 'PRE_BILL',
        subTy: 'DTH',
      };
      const res = await FetchApi(
        BILL_SESSION,
        'POST',
        {
          Authorization: `Bearer ${cookie?.token}`,
        },
        body
      );

      if (res?.payload?.pgResponse && res?.payload?.pgSessionId) {
        setCookie('pgTxnId', res?.payload?.mbTxnId, { path: '/' });
        if (window.flutter_inappwebview) {
          callFlutterHandlers({
            link: `/initiate-payment?transactionId=${res?.payload?.pgResponse?.key}&pgOrderId=${res?.payload?.pgTxnId}&pgSessionId=${res?.payload?.pgResponse?.pgSessionId}&history=${router.pathname}`,
          });
          // setRedirectSuccess(true);
          return;
        }
        const { key, pgSessionId } = res?.payload?.pgResponse;
        if (!key) return;
        const env = process.env.NEXT_PUBLIC_EASEBUZZ_ENV;
        const easebuzzCheckout = new EasebuzzCheckout(key, env);

        const options = {
          access_key: pgSessionId,
          onResponse: (response: any) => {
            setIsLoading(false);
            if (response?.payload === null) return;
            const newBody = {
              transactionId: response?.txnid,
              userId: cookies?.accountId || cookie.userId,
              sdl: `${process.env.NEXT_PUBLIC_MERCHANT}/bbps-payment-suceess`,
              fdl: 'https://www.google.com/',
            };
            async function getPatchRes(patchData: any) {
              setRedirectSuccess(true);
              await window.close();
              // setLoader(false);
            }
            if (response?.status === 'success') {
              // setLoader(true);

              sendPatchReq?.(BILL_SESSION_PATCH, 'PATCH', newBody, getPatchRes);
            } else {
              // setLoader(false);
              window.close();
              if (response?.message) {
                toast.error(response?.message);
              } else
                toast.error('Payment process incomplete. Please try again.');
            }
          },
          theme: '#24091',
        };
        easebuzzCheckout.initiatePayment(options);
      }
      // console.log(res);
    } catch (error) {
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <DetailsTemplate
        heading={'DTH Recharge'}
        childrenClass='overflow-hidden'
        className='flex max-h-dvh flex-col'
        onClick={() => router.push('/pre-bill/?subType=DTH&st=dth')}
        img={BillFetchSvg}
      >
        {isLoading ? (
          <div className='flex h-full items-center justify-center'>
            <Loader />
          </div>
        ) : (
          <form
            onSubmit={handleSubmit(submitForm)}
            className='flex h-full flex-col justify-between gap-6'
          >
            <div className='flex flex-col gap-4'>
              <div className='mb-4 flex w-full items-center gap-4'>
                <img
                  src={`https://static.mobikwik.com/appdata/operator_icons/op${data?.opId}.png`}
                  alt='icon'
                  className='flex size-12 items-center justify-center overflow-hidden rounded-lg bg-white-0'
                />
                <div className='flex flex-col'>
                  <header className='text-sm font-medium text-custom-b1'>
                    {data?.name || data?.opName}(
                    {data?.category || data?.subType})
                  </header>
                  <header className='text-xs text-custom-b1'>
                    {data?.fields?.find((field) => field?.id === 'cn')?.value ||
                      data?.number}
                  </header>
                </div>
              </div>
              <div className='flex flex-col'>
                <div
                  className={`mx-0 flex h-10 items-center gap-2 truncate rounded border border-solid p-2 px-3 ${
                    errors?.amount ? 'border-red-100' : 'border-gray-400'
                  } w-full bg-white-0 text-sm font-normal text-custom-blue1 outline-none`}
                >
                  <span className='text-lg font-semibold text-black-10'>₹</span>
                  <input
                    className='text-base outline-none'
                    type='number'
                    placeholder={'Enter Amount'}
                    onWheel={(e: any) => e.target.blur()}
                    {...register('amount', {
                      required: 'Amount is required',
                      max: {
                        value: data?.range?.max,
                        message: `Amount can't be exceed ${data?.range?.max}`,
                      },
                      min: {
                        value: data?.range?.min,
                        message: `Amount must be greater than ${data?.range?.min}`,
                      },
                    })}
                  />
                </div>

                {errors?.amount?.message && (
                  <span className='text-xxs text-red-100'>
                    {errors?.amount?.message}
                  </span>
                )}
              </div>
              {data?.viewBill && (
                <div className='flex justify-end'>
                  <Button
                    btnType='default'
                    btnName='View Plans'
                    className='w-fit'
                    onClick={() => setViewPlans(true)}
                  />
                </div>
              )}
            </div>

            <Button
              type='submit'
              btnType='primary'
              btnName='PROCEED TO PAY'
              className='!w-full !rounded-md !bg-custom-blue1 !px-4 !py-2.5 !text-sm !font-medium !text-white-0'
            />
          </form>
        )}
      </DetailsTemplate>
      {viewPlans && (
        <div className='absolute left-0 top-0 h-screen w-full bg-black-10 bg-opacity-50'>
          <div className='fixed bottom-0 left-0 w-full'>
            <BottomSheet
              heading={'All Plans'}
              toggleSupplierModal={() => setViewPlans(false)}
            >
              <div className='h-[70vh] bg-custom-g1'>
                {isRechargePlansLoading || isRechargePlansFetching ? (
                  <div className='flex h-full items-center justify-center'>
                    <Loader />
                  </div>
                ) : (
                  <div className='flex h-full flex-col gap-2 overflow-auto p-4'>
                    {rechargePlans?.payload?.plans?.map((plans: any) => (
                      <div
                        key={plans?.id}
                        className='flex flex-col divide-y divide-custom-g4 rounded-lg border border-custom-g1 bg-white-0 p-2 text-xs'
                      >
                        <div className='flex items-center justify-between py-2'>
                          <div className='flex items-center gap-3'>
                            <header>Validity:</header>
                            <header className='font-medium text-custom-blue1'>
                              {plans?.validity}
                            </header>
                          </div>
                          <Button
                            btnName={`₹${plans?.amount}`}
                            btnType='secondary'
                            onClick={() => {
                              setValue('amount', plans?.amount);
                              setViewPlans(false);
                            }}
                            className='!border border-custom-b1'
                          />
                        </div>
                        <header className='pt-1 text-xxs text-custom-g1'>
                          {plans?.planDescription}
                        </header>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </BottomSheet>
          </div>
        </div>
      )}
    </>
  );
};

export default DthProvide;
