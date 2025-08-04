import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

import Button from '@/components/dynamic-layout/button';
import Loader from '@/components/loader';
import { details } from '@/context/DetailsContext';
import useEasebuzzLoadScript from '@/hooks/useLoadScript';
import useNewHttp from '@/hooks/useNewHttp';
import BillFetchSvg from '@/public/bill-fetch.svg';
import DetailsTemplate from '@/templates/DetailsTemplate';
import { BILL_SESSION, BILL_SESSION_PATCH } from '@/utils/APIConstant';
import FetchApi from '@/utils/FetchApi';
import { callFlutterHandlers } from '@/utils/helper';

const Payment = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  }: any = useForm();
  const { data, setData } = details();
  useEasebuzzLoadScript(process.env.NEXT_PUBLIC_EASEBUZZ_PG_SCRIPT);

  const [loader, setLoader] = useState(true);
  const [errorPatchreq, loadPatch, sendPatchReq] = useNewHttp();
  const [cookies, setCookie] = useCookies(['pgTxnId', 'userId', 'accountId']);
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

  const [redirectSuccess, setRedirectSuccess] = useState(false);
  useEffect(() => {
    if (redirectSuccess) {
      router.push('/bbps-payment-suceess');
    }
  }, [redirectSuccess]);

  const submitHandler = async (formData: any) => {
    try {
      setLoader(true);
      const cn = data?.fields?.find((field: any) => field?.id === 'cn');
      const body = {
        cn: cn?.value,
        op: data?.opId,
        cir: '',
        amt: formData?.amount,
        pvalue: data?.planCode || null,
        ad1: '',
        ad2: '',
        userId: cookies?.userId || cookies?.accountId,
        userBillId: data?.billerId,
        ty: 'BBPS_DEFAULT',
        subTy: data?.category,
      };
      const res = await FetchApi(
        BILL_SESSION,
        'POST',
        {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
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
            setLoader(false);
            if (response?.payload === null) return;
            const newBody = {
              transactionId: response?.txnid,
              userId: localStorage.getItem('id'),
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
              }
              // else
              //   toast.error('Payment process incomplete. Please try again.');
            }
          },
          theme: '#24091',
        };

        easebuzzCheckout.initiatePayment(options);
      }
      // console.log(res);
    } catch (error) {
    } finally {
      setLoader(false);
    }
  };
  return (
    <DetailsTemplate
      img={BillFetchSvg}
      heading={data?.name}
      headingClass='!text-xs'
      childrenClass='overflow-hidden'
      className='flex h-screen max-h-screen flex-col'
      onClick={() => {
        router.push(`/pre-bill/${router?.query?.type}`);
      }}
    >
      {loader ? (
        <div className='flex h-full items-center justify-center'>
          <Loader />
        </div>
      ) : (
        <div className='flex h-full flex-col gap-8'>
          <div className='divide-gray-g3 flex flex-col divide-y'>
            <div className='mb-3 flex items-center gap-2'>
              <div className='aspect-square h-12'>
                <img
                  src={`https://static.mobikwik.com/appdata/operator_icons/op${data?.opId}.png`}
                  alt='icon'
                  className='flex size-full items-center justify-center overflow-hidden rounded-full bg-white-0 object-cover'
                />
              </div>
              <header className='w-full text-sm font-medium'>
                {data?.name || ''}
              </header>
            </div>
            <div className='flex flex-col gap-2 pt-3'>
              <header className='text-sm font-semibold'>Bill Details:</header>
              {data?.fields?.map((field: any) => (
                <div
                  key={field?.id}
                  className='text-gray-g5 flex justify-between text-xs font-medium'
                >
                  <header className='flex-1'>{field?.name}</header>
                  <span>:</span>
                  <header className='flex flex-1 justify-end'>
                    {field?.value}
                  </header>
                </div>
              ))}
            </div>
          </div>
          <div className='h-full'>
            <form
              className='flex h-full flex-col justify-between'
              onSubmit={(e) => {
                e.preventDefault();
                if (Object.keys(errors).length === 0) {
                  handleSubmit(submitHandler)(e);
                }
              }}
            >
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
                      min: {
                        value: router?.query?.type === 'DONATION' ? 11 : 1,
                        message: `Amount must be at least ${
                          router?.query?.type === 'DONATION' ? 11 : 1
                        } rupees`,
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
              <Button
                type='submit'
                btnType='primary'
                btnName='PROCEED TO PAY'
                className='!w-full !rounded-md !bg-custom-blue1 !px-4 !py-2.5 !text-sm !font-medium !text-white-0'
              />
            </form>
          </div>
        </div>
      )}
    </DetailsTemplate>
  );
};

export default Payment;
