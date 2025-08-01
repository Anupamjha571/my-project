import moment from 'moment';
import Image from 'next/image';
import { useRouter } from 'next/router';
import React, { useEffect, useRef, useState } from 'react';
import { useCookies } from 'react-cookie';
import { toast } from 'react-hot-toast';

import Loader from '@/components/loader';
import CustomerCard from '@/components/payment-success-components/customer-card';
import Label from '@/components/payment-success-components/label/label';
import Seperator from '@/components/payment-success-components/seperator';
import SuccessCard from '@/components/payment-success-components/success-card';
import PendingCard from '@/components/payment-success-components/success-card/pending-card';
import RefundedCard from '@/components/payment-success-components/success-card/refunded-card';
import RejectedCard from '@/components/payment-success-components/success-card/rejected-card';
import SplashScreen from '@/components/splash-screen';
import useNewHttp from '@/hooks/useNewHttp';
import BillFetchSvg from '@/public/bill-fetch.svg';
import CopyIcon from '@/public/copy-icon.svg';
import DetailsTemplate from '@/templates/DetailsTemplate';
import { BILL_CHECK_STATUS } from '@/utils/APIConstant';
import { formatText, getImageByKey, setLocalStorage } from '@/utils/helper';

const PaymentSuccess = () => {
  const isFirstCall = useRef(true); // Keep track of first API call
  const [data, setData] = useState({});
  const [cookies] = useCookies(['pgTxnId']);
  const [card, setCard] = useState('Pending');
  const [errrGetReq, loaderAnchorData, sendGetReq] = useNewHttp();
  const [loader, setLoader] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const router = useRouter();

  async function getRes(apiData) {
    if (apiData?.errorMessage) {
      toast.error(apiData?.errorMessage);
      setLoader(false);
      return;
    }

    setData(apiData);
    setLoader(false);
  }

  const fetchData = async () => {
    if (!router.isReady) return;
    if (isFirstCall.current && !Object.keys(data || {}).length) {
      setLoader(true); // Only set loader on the first call
    }
    try {
      sendGetReq?.(
        `${BILL_CHECK_STATUS}${cookies?.pgTxnId || router.query?.txnId}`,
        'GET',
        null,
        getRes,
        null,
        `Bearer ${router.query?.token || cookies?.token}`
      );
    } catch (error) {
      setLoader(false);
      console.error('Error fetching data:', error);
    }
    isFirstCall.current = false;
  };

  useEffect(() => {
    fetchData();

    const interval = setInterval(() => {
      fetchData();
    }, 5000); // Call API every 5 seconds

    const timeout = setTimeout(() => {
      clearInterval(interval); // Stop API calls after 2 minutes
    }, 120000); // 2 minutes = 120000ms

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [router.isReady]);

  const getCardName = (status: string) => {
    if (status.includes('INITIATED') || status.includes('PENDING')) {
      setCard('Pending');
    }

    if (status.includes('FAILED')) {
      setCard('Failed');
    }
    if (status.includes('REFUND')) {
      setCard('Refund');
    }
    if (status.includes('SUCCESS')) {
      setCard('Success');
      setIsVisible(true);
    }
  };

  useEffect(() => {
    if (data?.payload?.rechargeStatus) {
      getCardName(data?.payload?.rechargeStatus);
    }
  }, [data?.payload?.rechargeStatus]);

  return (
    <DetailsTemplate
      heading=''
      className='pb-24'
      img={BillFetchSvg}
      childrenClass={'!overflow-auto'}
    >
      <SplashScreen isVisible={isVisible} setIsVisible={setIsVisible} />
      <div className='relative'>
        {loader && (
          <div className='absolute left-2/4 top-2/4'>
            <Loader />
          </div>
        )}
        <div className={`${loader ? 'opacity-25' : ''}`}>
          {card === 'Success' ? <SuccessCard data={data} /> : null}
          {card === 'Pending' ? <PendingCard data={data} /> : null}
          {card === 'Refund' ? <RefundedCard data={data} /> : null}
          {card === 'Failed' ? <RejectedCard data={data} /> : null}
          {data?.payload?.billData?.paySuccessNote ? (
            <Label details={data?.payload?.billData?.paySuccessNote} />
          ) : null}

          <Seperator />

          {Object.keys(data?.payload?.billData || {})?.length ? (
            <CustomerCard
              data={data?.payload?.billData}
              amt={data?.payload?.amt}
            />
          ) : null}

          {/* Payment History Card */}
          <div className='border-gray-g12 mt-4 flex items-baseline justify-between rounded-t-lg border border-b-0 border-solid p-4'>
            <div className='relative mt-4 flex flex-col gap-6'>
              {data?.payload?.billStatuses?.map((ele: string, i: number) => (
                <div className='flex gap-3 text-xs text-black-c1' key={i}>
                  <Image src={getImageByKey(ele?.label)} alt={ele?.label} />
                  <div>
                    <p className='font-medium'>
                      {ele?.label ? formatText(ele?.label) : ''}
                    </p>
                    <p className='font-normal'>
                      {ele?.date
                        ? moment(ele?.date).format('DD MMM YYYY, h:mm a')
                        : ''}
                    </p>
                    {ele?.comment ? (
                      <p className='font-normal'>{ele?.comment}</p>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className='border-gray-g12 flex flex-col gap-5 rounded-b-lg border border-solid p-4 text-xs text-black-c1'>
            <div className='flex justify-between gap-3'>
              <p className='font-normal'>Transaction Ref Id</p>
              <div className='flex items-center gap-1'>
                <p className='font-medium'>{data?.payload?.mbTxnId}</p>{' '}
                <div
                  className='even:text-right'
                  onClick={() => {
                    navigator.clipboard.writeText(data?.payload?.mbTxnId);
                    toast.success('Transaction Ref ID copied to clipboard');
                  }}
                >
                  <Image src={CopyIcon} alt='copy' />
                </div>
              </div>
            </div>
            {data?.payload?.bcTxnId ? (
              <div className='flex justify-between gap-3'>
                <p className='font-normal'>Bharat Connect Id</p>
                <div className='flex items-center gap-1'>
                  <p className='font-medium'>{data?.payload?.bcTxnId}</p>
                  <div
                    className='even:text-right'
                    onClick={() => {
                      navigator.clipboard.writeText(data?.payload?.bcTxnId);
                      toast.success('Bharat Connect ID copied to clipboard');
                    }}
                  >
                    <Image src={CopyIcon} alt='copy' />
                  </div>
                </div>
              </div>
            ) : null}
            <button
              onClick={() => {
                setLocalStorage(
                  'paymentHistoryData',
                  JSON.stringify(data?.payload)
                );
                router.push('/help');
              }}
              className='w-28 rounded-lg bg-[#E8F0FF] p-2 text-xs font-normal text-blue-900'
            >
              Need Help?
            </button>
          </div>
        </div>
      </div>
    </DetailsTemplate>
  );
};

export default PaymentSuccess;
