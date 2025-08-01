import router from 'next/router';
import React, { useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';
import { toast } from 'react-hot-toast';

import Button from '@/components/dynamicLayout/button';
import Loader from '@/components/loader';
import { details } from '@/context/DetailsContext';
import useEasebuzzLoadScript from '@/hooks/useLoadScript';
import useNewHttp from '@/hooks/useNewHttp';
import BillFetchSvg from '@/public/bill-fetch.svg';
import DetailsTemplate from '@/templates/DetailsTemplate';
import { BILL_SESSION, BILL_SESSION_PATCH } from '@/utils/APIConstant';
import { CookieNames } from '@/utils/constants';
import FetchApi from '@/utils/FetchApi';
import { callFlutterHandlers } from '@/utils/helper';

const MobileRechargePayments = () => {
  const [cookie] = useCookies(CookieNames);
  const { data, setData } = details();
  const [loader, setLoader] = useState<boolean>(false);
  useEasebuzzLoadScript(process.env.NEXT_PUBLIC_EASEBUZZ_PG_SCRIPT);
  const [errorPatchreq, loadPatch, sendPatchReq] = useNewHttp();
  const [cookies, setCookie] = useCookies(CookieNames);

  const [redirectSuccess, setRedirectSuccess] = useState(false);
  useEffect(() => {
    if (redirectSuccess) {
      router.push('/bbps-payment-suceess');
    }
  }, [redirectSuccess]);

  const fetchSessionId = async (data: any) => {
    try {
      setLoader(true);
      const body = {
        adParams: data?.adParams,
        cn: data?.number,
        op: data?.operatorId || data?.opId,
        opName: data?.name || '',
        cir: data?.circleId || data?.cirId,
        amt: data?.amount,
        pvalue: data?.planCode,
        ad1: '',
        ad2: '',
        userId: cookies?.accountId || cookie.userId,
        userBillId: '',
        ty: 'PRE_BILL',
        subTy: 'MOBILE',
      };

      const res = await FetchApi(
        BILL_SESSION,
        'POST',
        {
          Authorization: `Bearer ${cookie?.token}`,
        },
        body
      );

      if (res?.payload?.pgResponse) {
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
              }
              //  else
              //   toast.error('Payment process incomplete. Please try again.');
            }
          },
          theme: '#24091',
        };
        easebuzzCheckout.initiatePayment(options);
      }
    } catch (error) {
    } finally {
      setLoader(false);
    }
  };

  useEffect(() => {
    if (!data) {
      router.push('/pre-bill/?subType=mobile&st=mobile');
    }
  }, []);
  if (!data) {
    return (
      <div className='flex h-[60vh] items-center justify-center'>
        <Loader />
      </div>
    );
  }
  return (
    <DetailsTemplate
      heading='Mobile Recharge'
      childrenClass='overflow-hidden !h-full'
      className='flex h-screen max-h-screen flex-col'
      onClick={() => {
        router.push('/pre-bill/mobile');
        setData(data);
      }}
      img={BillFetchSvg}
    >
      <div className='flex h-full flex-col justify-between'>
        {loader ? (
          <div className='flex h-full items-center justify-center'>
            <Loader />
          </div>
        ) : (
          <>
            <div className='h-full overflow-auto'>
              <div className='!mb-2 flex flex-col gap-5 rounded-[10px] bg-[#F0F4FF] p-4'>
                <div className='flex items-center justify-between'>
                  <h1 className='text-xl font-medium text-black-c1'>
                    ₹{data?.amount}
                  </h1>
                  <div>
                    <span className='text-xs font-medium text-black-c1'>
                      {data?.validity}
                    </span>
                    <br />
                    <span className='text-xs font-normal text-gray-0'>
                      Validity
                    </span>
                  </div>
                  <div>
                    <span className='text-xs font-medium text-black-c1'>
                      {data?.dataBenefit || 0}
                    </span>
                    <br />
                    <span className='text-xs font-normal text-gray-0'>
                      Data
                    </span>
                  </div>
                </div>
                <div className='flex items-center justify-between'>
                  <div className='flex items-center gap-3'>
                    <img
                      src={`https://static.mobikwik.com/appdata/operator_icons/op${data?.opId}.png`}
                      alt='icon'
                      className='size-9 rounded-[50px] object-cover'
                    />
                    <div className='text-black-c1'>
                      <p className='text-xs font-medium'>{data?.name}</p>
                      <p className='mt-1 text-xs font-normal'>{data?.number}</p>
                    </div>
                  </div>
                  <Button
                    className='!rounded-md !bg-custom-blue2 !font-medium !text-blue-800'
                    btnName='Change Plan'
                    btnType='secondary'
                    onClick={() => {
                      router.push('/pre-bill/mobile');
                      setData(data);
                    }}
                  />
                </div>
              </div>
              {data?.planDescription && (
                <div className='my-4  flex flex-col gap-1'>
                  <header className='text-sm font-semibold text-black-c1'>
                    Description
                  </header>
                  <div className='rounded-[10px] border border-solid border-custom-g4 p-4'>
                    <ul className='list-disc px-4 text-xs font-normal text-black-c1'>
                      {data?.planDescription
                        ?.split('\n')
                        ?.map((ele: string) => (
                          <li key={ele}>{ele}</li>
                        ))}
                    </ul>
                  </div>
                </div>
              )}
              {/* <h1 className="my-2 text-sm font-semibold text-black-c1">
                Plan details
              </h1>
              <div className="rounded-[10px] border border-solid border-custom-g4 p-4">
                <ul className="list-disc px-4 text-xs font-normal text-black-c1">
                  {data?.planName && <li>Plan - {data?.planName}</li>}
                  <li>{data?.planName}</li>
                  {data?.dataBenefit && (
                    <li>Data Benefit - {data?.dataBenefit}</li>
                  )}
                </ul>
              </div> */}
              {Array.isArray(data?.planDetailItemList) &&
                data?.planDetailItemList?.length > 0 && (
                  <div className='my-4 flex flex-col gap-2'>
                    <h1 className='text-sm font-semibold text-black-c1'>
                      Plan details
                    </h1>
                    <div className='rounded-[10px] border border-solid border-custom-g4 p-4'>
                      <ul className='list-disc px-4 text-xs font-normal text-black-c1'>
                        {data?.planDetailItemList?.map(
                          (ele: {
                            key: string;
                            displayName: string;
                            displayValue: string;
                          }) => {
                            if (
                              ele?.displayValue &&
                              ele?.displayValue !== '-'
                            ) {
                              return (
                                <li key={ele?.key}>
                                  {ele?.displayName} - {ele?.displayValue}
                                </li>
                              );
                            }
                            return null;
                          }
                        )}
                      </ul>
                    </div>
                  </div>
                )}
              <h1 className='my-2 text-sm font-semibold text-black-c1'>
                Payment Summary
              </h1>
              <div className='rounded-[10px] border border-solid border-custom-g4'>
                <div className='flex flex-col gap-3 p-4'>
                  <div className='flex justify-between text-xs font-normal text-gray-0'>
                    Total amount{' '}
                    <span className='font-medium text-black-c1'>
                      ₹{data?.amount}
                    </span>
                  </div>
                  {/* <div className='flex justify-between text-xs font-normal text-gray-0 '>
                Platform Fee{' '}
                <span className='font-medium text-black-c1'>₹2</span>
              </div> */}
                </div>
                <div className='flex justify-between rounded bg-custom-blue3 px-4 py-2 text-xs font-normal text-gray-0'>
                  Total payable{' '}
                  <span className='font-medium text-black-c1'>
                    ₹{data?.amount}
                  </span>
                </div>
              </div>
            </div>
            <Button
              btnType='primary'
              btnName={`PROCEED TO PAY`}
              className='!w-full !rounded-md !bg-custom-blue1 !px-4 !py-2.5 !text-sm !font-medium !text-white-0'
              onClick={() => fetchSessionId(data)}
            />
          </>
        )}
      </div>
    </DetailsTemplate>
  );
};

export default MobileRechargePayments;
