import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';
import { toast } from 'react-hot-toast';

import Button from '@/components/oldButton';
import Loader from '@/components/loader';
import CustomerCard from '@/components/payment-success-components/customer-card';
import Seperator from '@/components/payment-success-components/seperator';
import useEasebuzzLoadScript from '@/hooks/useLoadScript';
import useNewHttp from '@/hooks/useNewHttp';
import BillFetchSvg from '@/public/bill-fetch.svg';
import DetailsTemplate from '@/templates/DetailsTemplate';
import { BILL_SESSION, BILL_SESSION_PATCH } from '@/utils/APIConstant';
import { callFlutterHandlers, formatCurrency } from '@/utils/helper';
import { formatHeading } from './bill-screen';
import { Input } from './details-to-fetch-bills';
import { useForm } from 'react-hook-form';
import { CookieNames } from '@/utils/constants';

const billDetails = {
  heading: 'Total Due',
  price: '1510',
  subHeading: 'Bill due on 20 Feb 2025',
};
export function capitalizeFirstLetter(val: string) {
  return String(val).charAt(0).toUpperCase() + String(val).slice(1);
}

const BillFetch = () => {
  const router = useRouter();
  const [_, setCookie] = useCookies(['pgTxnId']);
  const [cookies] = useCookies(CookieNames);
  const [renderData, setRenderData] = useState({});
  useEasebuzzLoadScript(process.env.NEXT_PUBLIC_EASEBUZZ_PG_SCRIPT);
  const [errorPostReq, loadingPostReq, sendPostReq] = useNewHttp();
  const [loader, setLoader] = useState(false);
  const [errorPatchreq, loadingPatchReq, sendPatchReq] = useNewHttp();

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = useForm({ mode: 'onChange' });

  useEffect(() => {
    if (errorPostReq || errorPatchreq) setLoader(false);
  }, [errorPostReq, errorPatchreq]);

  const [redirectSuccess, setRedirectSuccess] = useState(false);
  useEffect(() => {
    if (redirectSuccess) {
      router.push('/payment-success');
    }
  }, [redirectSuccess]);

  useEffect(() => {
    if (!router.isReady) return;
    const queryData = router?.query?.data;
    const paresedData = JSON.parse(queryData);
    setRenderData(paresedData);
    setValue(
      'amount',
      paresedData?.lastAmount ? Number(paresedData?.lastAmount) : 0
    );
  }, [router.isReady]);

  useEffect(() => {
    if (!router.isReady) return;
    const sdkModal =
      document.querySelector('iframe[src*="easebuzz"]') ||
      document.querySelector('.easebuzz-checkout-modal');
    if (sdkModal) {
      sdkModal.parentElement?.remove();
    }

    if (window.easebuzzCheckout) {
      window.easebuzzCheckout = null;
    }
  }, [router.isReady]);

  async function getRes(data: any) {
    if (data?.errorMessage) {
      toast.error(data.errorMessage);
      setLoader(false);
      return;
    }
    setCookie('pgTxnId', data?.payload?.mbTxnId, { path: '/' });
    if (window.flutter_inappwebview) {
      callFlutterHandlers({
        link: `/initiate-payment?transactionId=${data?.payload?.pgResponse?.key}&pgOrderId=${data?.payload?.pgTxnId}&pgSessionId=${data?.payload?.pgResponse?.pgSessionId}&history=${router.pathname}`,
      });
      // setRedirectSuccess(true);
      return;
    }
    const key = data?.payload?.pgResponse?.key;

    const env = process.env.NEXT_PUBLIC_EASEBUZZ_ENV;
    if (typeof EasebuzzCheckout === 'undefined') {
      toast.error('OOPS! something went wrong');
      console.error('EasebuzzCheckout is not defined');
      setLoader(false);
      return;
    }
    const easebuzzCheckout = new EasebuzzCheckout(key, env);

    const options = {
      access_key: data?.payload?.pgResponse?.pgSessionId,
      onResponse: (response) => {
        setLoader(false);
        if (response?.payload === null) return;
        const newBody = {
          transactionId: data?.payload?.pgTxnId,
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
          // else toast.error('Payment process incomplete. Please try again.');
        }
      },
      theme: '#24091',
    };
    easebuzzCheckout.initiatePayment(options);
    setLoader(false);
  }

  const createBillSession = async (data: any) => {
    if (loader) return;
    setLoader(true);
    const body = {
      adParams: renderData?.adParams,
      cn: renderData?.number,
      op: renderData?.opId,
      pvalue: '',
      ad1: '',
      ad2: '',
      userId: localStorage.getItem('id') || cookies?.userId,
      userBillId: renderData?.id,
      cir: renderData?.cirId,
      amt: data?.amount || renderData?.billData?.billnetamount,
      billData: renderData?.billData,
      ty: 'POST_BILL',
      subTy: router?.query?.subTy,

      // amt: 10,
      // billData: renderData?.billData,
    };
    await sendPostReq?.(BILL_SESSION, 'POST', body, getRes);
  };

  return (
    <DetailsTemplate
      heading={
        formatHeading(renderData?.subType)
          ? capitalizeFirstLetter(formatHeading(renderData?.subType))
          : ''
      }
      className='pb-24'
      img={BillFetchSvg}
      onClick={() => router.push('/')}
    >
      <div className='relative'>
        {loader && (
          <div className='absolute top-2/4 left-2/4'>
            <Loader />
          </div>
        )}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (Object.keys(errors).length === 0) {
              handleSubmit(createBillSession)(e);
            }
          }}
          className={`${loader ? 'opacity-50' : ''}`}
        >
          <div className='mb-6'>
            {/* {(renderData?.opId || renderData?.opName) && (
              <div className='flex flex-col gap-1 items-center'>
                {renderData?.opId && (
                  <div className='h-9 w-9 rounded-full border border-gray-0 flex justify-center items-center'>
                    <img
                      src={`https://static.mobikwik.com/appdata/operator_icons/op${renderData?.opId}.png`}
                      alt='icon'
                      className='p-1 object-cover'
                    />
                  </div>
                )}
                {renderData?.opName && (
                  <header className='text-xs'>
                    {renderData?.opName || ''}
                  </header>
                )}
              </div>
            )} */}
            <div className='mt-4 flex flex-col items-center justify-center gap-2 rounded-t-lg border border-b-0 border-solid border-purple-c1 bg-purple-c1 p-3'>
              <p className='text-xs font-normal text-black-c1'>
                {billDetails.heading}
              </p>
              <h1 className='text-2xl font-medium text-black-c1'>
                ₹
                {renderData?.billData?.billAmount
                  ? formatCurrency(renderData?.billData?.billAmount)
                  : 0}
              </h1>
            </div>
            <div className='flex flex-col items-center justify-center gap-2 rounded-b-lg border  border-solid border-purple-c2 bg-purple-c2 py-[6px]'>
              <label className='text-xs font-medium text-black-c1'>
                Bill due on {renderData?.billData?.dueDate}
              </label>
            </div>
          </div>
          <Seperator />
          {renderData?.subType === 'FAST_TAG' && (
            <>
              <div className='flex flex-col gap-1 my-2'>
                <header className='text-xs'>Enter Amount</header>
                <Input
                  register={register}
                  label={'Enter Amount'}
                  type={'number'}
                  inputType='number'
                  id='amount'
                  placeholder='Enter Amount'
                  form={{
                    required: 'Enter Amount',
                    min: {
                      value: Number(renderData?.lastAmount),
                      message: `Amount must be at least ${Number(
                        renderData?.lastAmount
                      )}`,
                    },
                  }}
                  errors={errors}
                  errorFields={!!errors['amount']}
                  watch={watch}
                />
              </div>
              <Seperator />
            </>
          )}
          <CustomerCard data={renderData?.billData} />
          <Button
            ctaText={'Proceed'}
            btnType={''}
            disabled={
              renderData?.subType !== 'FAST_TAG' &&
              !renderData?.billData?.billAmount
            }
            type={renderData?.subType === 'FAST_TAG' ? 'submit' : 'button'}
            onClick={() => {
              renderData?.subType === 'FAST_TAG' ? null : createBillSession();
            }}
          />
        </form>
      </div>
    </DetailsTemplate>
  );
};

export default BillFetch;
