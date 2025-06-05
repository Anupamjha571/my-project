import Image from 'next/image';
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';

import Button from '@/components/Button';
import Header from '@/components/headerForDesktop';
import Loader from '@/components/loader';
import useNewHttp from '@/hooks/useNewHttp';
import useWindowDimensions from '@/hooks/useWindowDimensions';
import ErrorSvg from '@/public/error.svg';
import FailedCheckIcon from '@/public/payment-failed.svg';
import SuccessCheckIcon from '@/public/payment-succeess.svg';
import SuccessSvg from '@/public/success.svg';
import { PAYMENTS_API } from '@/utils/APIConstant';

const successData = {
  success: {
    bgColor: 'bg-green-600',
    icon: SuccessSvg,
    heading: 'Payment Successful',
    headingColor: 'text-white-0',
    description: `Your payment has been processed successfully. You'll receive a confirmation shortly. Thank you!`,
    descriptionColor: 'text-white-0',
    bodyIcon: SuccessCheckIcon,
  },
  failed: {
    bgColor: 'bg-yellow-1000',
    icon: ErrorSvg,
    heading: 'Payment Failed',
    headingColor: 'text-red-100',
    description:
      'Something went wrong while processing your request. Please check your internet connection or ensure your payment details are correct, and try again.',
    descriptionColor: 'text-gray-1000',
    bodyIcon: FailedCheckIcon,
  },
  inprocess: {
    bgColor: 'bg-yellow-50',
    icon: ErrorSvg,
    heading: 'Payment In Process',
    headingColor: 'text-red-100',
    description: `Your payment wasn’t completed because it was cancelled. Double-check your connection or payment information and try again if needed.`,
    descriptionColor: 'text-gray-1000',
    bodyIcon: FailedCheckIcon,
  },
};

const PaymentSuccessScreen = ({ status, data }) => {
  const [dataToShow, setDataToShow] = useState<{
    bgColor: string;
    icon: any;
    heading: string;
    headingColor: string;
    description: string;
    descriptionColor: string;
    bodyIcon: any;
  }>();
  const router = useRouter();
  useEffect(() => {
    if (status === 'SUCCESS') {
      setDataToShow(successData.success);
    } else if (status === 'FALIED') {
      setDataToShow(successData.failed);
    } else if (status === 'InProcessing') {
      setDataToShow(successData.inprocess);
    }
  }, [status]);
  return (
    <div className="mt-4 flex flex-col">
      <div
        className={`rounded-xl ${
          dataToShow?.bgColor || ''
        } flex flex-col gap-6 p-4`}
      >
        <div className="flex flex-col gap-2">
          <Image src={dataToShow?.icon} alt="success" />
          <header
            className={`${
              dataToShow?.headingColor || ''
            }  text-2xl font-medium`}
          >
            {data?.title ? data?.title : dataToShow?.heading}
          </header>
        </div>
        <header
          className={`${
            dataToShow?.descriptionColor || 'text-white-0'
          } text-sm font-light leading-5`}
        >
          {data?.subTitle ? data?.subTitle : dataToShow?.description}
        </header>
      </div>
      <div className="mt-10 flex animate-popBounce items-center justify-center">
        <Image src={dataToShow?.bodyIcon} alt="icon" className="size-28" />
      </div>

      <div className="mt-10 p-8">
        <Button
          btnName="Okay"
          btnType="primary"
          onClick={() => router.push('/on-boarding')}
          formBtn={true}
        />
      </div>
    </div>
  );
};
const PgSuccess = () => {
  const router = useRouter();
  const { isDesktopView } = useWindowDimensions();
  const [data, setData] = useState({});
  const [error, loadingPayment, sendPaymentReq] = useNewHttp();

  const paymentsUpdate = async () => {
    const body = {
      orderId: router?.query?.orderId,
      pgName: router?.query?.pgName,
    };
    const paymentInitRes = await sendPaymentReq?.(
      `${PAYMENTS_API}`,
      'PATCH',
      body,
      null,
      null,
      null,
      null,
      false,
      false
    );
    setData(paymentInitRes?.payload);
    return paymentInitRes?.payload;
  };

  useEffect(() => {
    if (!router.isReady) return;
    paymentsUpdate();
  }, [router.isReady]);

  return (
    <div className="relative">
      {loadingPayment && (
        <div className="absolute left-2/4 top-2/4">
          <Loader />
        </div>
      )}
      <div className={`${loadingPayment && 'opacity-35'}`}>
        {isDesktopView ? (
          <div className="h-screen bg-gray-c2">
            <Header />
            <div className="m-auto mt-[10%] w-2/4  rounded-t-lg bg-white-0">
              <PaymentSuccessScreen status={data?.status || ''} data={data} />
            </div>
          </div>
        ) : (
          <>
            <PaymentSuccessScreen status={data?.status || ''} data={data} />
          </>
        )}
      </div>
    </div>
  );
};

export default PgSuccess;
