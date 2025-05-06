import DetailsTemplate from '@/templates/DetailsTemplate';
import React, { useEffect, useState } from 'react';
import BillFetchSvg from '@/public/bill-fetch.svg';
import { useRouter } from 'next/router';

import { useForm } from 'react-hook-form';
import Loader from '@/components/loader';
import Button from '@/components/dynamicLayout/button';
import { BILL_SESSION, BILL_SESSION_PATCH } from '@/utils/APIConstant';
import FetchApi from '@/utils/FetchApi';
import { useCookies } from 'react-cookie';
import { toast } from 'react-hot-toast';
import useEasebuzzLoadScript from '@/hooks/useLoadScript';
import useNewHttp from '@/hooks/useNewHttp';
import { callFlutterHandlers } from '@/utils/helper';
import { CookieNames } from '@/utils/constants';

const defaultRecharges = [100, 500, 1000, 2000, 5000];
const BillDetails = ({
  label,
  value,
}: {
  label: string;
  value: string | undefined;
}) => (
  <div className='flex justify-between text-xs font-medium text-gray-g5'>
    <header className='flex-1'>{label}</header>
    <span>:</span>
    <header className='flex-1 flex justify-end'>{value}</header>
  </div>
);
const FastTagPayment = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  }: any = useForm();
  useEasebuzzLoadScript(process.env.NEXT_PUBLIC_EASEBUZZ_PG_SCRIPT);

  const [cookies] = useCookies(CookieNames);

  const [loader, setLoader] = useState(true);
  const [errorPatchreq, sendPatchReq] = useNewHttp();
  const [_, setCookie] = useCookies(['pgTxnId']);
  const router = useRouter();
  const [data, setData] = useState(null);
  const [defaultRechargeList, setDefaultRechargeList] =
    useState(defaultRecharges);

  useEffect(() => {
    if (!router.isReady) return;
    if (!router?.query?.data) return;
    const parsedData = JSON.parse(router?.query?.data);

    const filteredAmts = defaultRecharges
      ?.filter((ele) => ele >= Number(parsedData?.billData?.billAmount || 0))
      .slice(0, 4);
    setValue('amount', filteredAmts[0] || '');
    setDefaultRechargeList(filteredAmts);
    setData(parsedData);
    setLoader(false);
  }, [router?.isReady]);

  const [redirectSuccess, setRedirectSuccess] = useState(false);
  useEffect(() => {
    if (redirectSuccess) {
      router.push('/payment-success');
    }
  }, [redirectSuccess]);

  const submitHandler = async (formData: any) => {
    try {
      setLoader(true);
      const body = {
        adParams: data?.adParams,
        cn: data?.number,
        op: data?.opId,
        pvalue: '',
        ad1: '',
        ad2: '',
        userId: localStorage.getItem('id') || cookies?.userId,
        userBillId: data?.id,
        cir: data?.cirId,
        amt: formData?.amount,
        billData: data?.billData,
        ty: 'POST_BILL',
        subTy: router?.query?.subTy,
      };
      const res = await FetchApi(
        BILL_SESSION,
        'POST',
        {
          Authorization: `Bearer ${cookies?.token}`,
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
              userId: localStorage.getItem('id') || cookies?.userId,
              sdl: `${process.env.NEXT_PUBLIC_MERCHANT}/payment-success`,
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
      heading={'FASTag Recharge'}
      headingClass='!text-xs'
      childrenClass='overflow-hidden'
      className='flex h-screen max-h-screen flex-col'
      onClick={() => {
        router.push(`/pre-bill/${router?.query?.type}`);
      }}
    >
      {loader ? (
        <div className='flex justify-center items-center h-full'>
          <Loader />
        </div>
      ) : (
        <div className='flex flex-col gap-8 h-full'>
          <div className='flex flex-col divide-y divide-gray-g3'>
            <div className='flex items-center gap-4 mb-3'>
              <div className='aspect-square h-12 rounded-full border border-gray-400'>
                <img
                  src={`https://static.mobikwik.com/appdata/operator_icons/op${data?.opId}.png`}
                  alt='icon'
                  className='flex w-full h-full items-center justify-center p-2 object-cover overflow-hidden rounded-full bg-white-0'
                />
              </div>
              <div className='flex flex-col'>
                <header className='font-medium text-sm w-full'>
                  {data?.opName || ''}
                </header>
                <header className='text-black-c1 opacity-60 text-xs'>
                  {data?.number || ''}
                </header>
              </div>
            </div>
            <div className='flex flex-col gap-2 pt-3'>
              <header className='text-sm font-semibold'>Bill Details:</header>
              <BillDetails
                label='Customer Name'
                value={data?.billData?.userName || 'NA'}
              />
              <BillDetails
                label='FASTag Balance'
                value={data?.billData?.balance || 'NA'}
              />
              <BillDetails
                label='Vehicle Modal'
                value={data?.billData?.vehicleModal || 'NA'}
              />
            </div>
          </div>
          <div className='h-full'>
            <form
              className='flex flex-col justify-between h-full'
              onSubmit={(e) => {
                e.preventDefault();
                if (Object.keys(errors).length === 0) {
                  handleSubmit(submitHandler)(e);
                }
              }}
            >
              <div className='flex flex-col'>
                <div
                  className={`mx-0 h-14 flex items-center gap-2 truncate rounded-lg border border-solid p-2 px-3 ${
                    errors?.amount ? 'border-red-100' : 'border-gray-400'
                  } w-full bg-white-0 text-sm font-normal text-custom-blue1 outline-none`}
                >
                  <span className='text-black-10 font-medium text-2xl'>₹</span>
                  <input
                    className='outline-none font-medium text-2xl placeholder:font-medium placeholder:text-2xl'
                    type='number'
                    placeholder={'Enter Amount'}
                    onWheel={(e: any) => e.target.blur()}
                    {...register('amount', {
                      required: 'Amount is required',
                      min: {
                        value: data?.billData?.billAmount || 0,
                        message: `Recharge amount must be atleast ₹${
                          data?.billData?.billAmount || 0
                        }`,
                      },
                    })}
                  />
                </div>

                {errors?.amount?.message && (
                  <span className='text-xxs text-red-100'>
                    {errors?.amount?.message}
                  </span>
                )}
                <div className='flex flex-wrap gap-3 mt-3'>
                  {defaultRechargeList?.map((amt) => (
                    <Button
                      key={amt}
                      type='button'
                      btnName={`₹${amt}`}
                      btnType='secondary'
                      className='flex-1  border border-custom-blue1'
                      onClick={() => setValue('amount', amt)}
                    />
                  ))}
                </div>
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

export default FastTagPayment;
