import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';
import { useForm } from 'react-hook-form';
import { toast } from 'react-hot-toast';

import Button from '@/components/dynamicLayout/button';
import Loader from '@/components/loader';
import useEasebuzzLoadScript from '@/hooks/useLoadScript';
import useNewHttp from '@/hooks/useNewHttp';
import BillFetchSvg from '@/public/bill-fetch.svg';
import DetailsTemplate from '@/templates/DetailsTemplate';
import { BILL_SESSION, BILL_SESSION_PATCH } from '@/utils/APIConstant';
import { CookieNames } from '@/utils/constants';
import FetchApi from '@/utils/FetchApi';
import { callFlutterHandlers } from '@/utils/helper';

const defaultRecharges = [100, 500, 1000, 2000, 5000];
const BillDetails = ({
  label,
  value,
}: {
  label: string;
  value: string | undefined;
}) => (
  <div className='text-gray-g5 flex justify-between text-xs font-medium'>
    <header className='flex-1'>{label}</header>
    <span>:</span>
    <header className='flex flex-1 justify-end'>{value}</header>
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
  const [errorPatchreq, loadPatch, sendPatchReq] = useNewHttp();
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
      router.push('/bbps-payment-suceess');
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
        userId: cookies?.accountId || cookies?.userId,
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
              userId: cookies?.accountId || cookies?.userId,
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
      heading={'FASTag Recharge'}
      headingClass='!text-xs'
      childrenClass='overflow-hidden !h-screen !max-h-screen'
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
            <div className='mb-3 flex items-center gap-4'>
              <div className='aspect-square h-12 rounded-full border border-gray-400'>
                <img
                  src={`https://static.mobikwik.com/appdata/operator_icons/op${data?.opId}.png`}
                  alt='icon'
                  className='flex size-full items-center justify-center overflow-hidden rounded-full bg-white-0 object-cover p-2'
                />
              </div>
              <div className='flex flex-col'>
                <header className='w-full text-sm font-medium'>
                  {data?.opName || ''}
                </header>
                <header className='text-xs text-black-c1 opacity-60'>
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
                  className={`mx-0 flex h-14 items-center gap-2 truncate rounded-lg border border-solid p-2 px-3 ${
                    errors?.amount ? 'border-red-100' : 'border-gray-400'
                  } w-full bg-white-0 text-sm font-normal text-custom-blue1 outline-none`}
                >
                  <span className='text-2xl font-medium text-black-10'>₹</span>
                  <input
                    className='text-2xl font-medium outline-none placeholder:text-2xl placeholder:font-medium'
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
                <div className='mt-3 flex flex-wrap gap-3'>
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
