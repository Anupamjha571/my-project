import Image from 'next/image';
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';

import Button from '@/components/Button';
import Loader from '@/components/loader';
import useNewHttp from '@/hooks/useNewHttp';
import useWindowDimensions from '@/hooks/useWindowDimensions';
import ErrorSvg from '@/public/error.svg';
import FailedCheckIcon from '@/public/payment-failed.svg';
import SuccessCheckIcon from '@/public/payment-succeess.svg';
import SuccessSvg from '@/public/success.svg';
import { AuthMain } from '@/templates/AuthMain';
import MainForDesktop from '@/templates/MainForDesktop';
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
    heading: 'Payment Failed',
    headingColor: 'text-red-100',
    description:
      'Something went wrong while processing your request. Please check your internet connection or ensure your payment details are correct, and try again.',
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
    if (status === 'Completed') {
      setDataToShow(successData.success);
    } else if (status === 'Failed') {
      setDataToShow(successData.failed);
    } else {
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
            {data?.title}
          </header>
        </div>
        <header
          className={`${
            dataToShow?.descriptionColor || 'text-white-0'
          } text-sm font-light leading-5`}
        >
          {data?.subTitle}
        </header>
      </div>
      <div className="mt-10 flex animate-popBounce items-center justify-center">
        <Image src={dataToShow?.bodyIcon} alt="icon" className="size-36" />
      </div>

      <div className="mt-5">
        <Button
          btnName="Okay"
          btnType="primary"
          onClick={() => router.back()}
        />
      </div>
    </div>
  );
};
const PgSuccess = () => {
  const router = useRouter();
  const { isDesktopView } = useWindowDimensions();
  const [data, setData] = useState({});
  const [loader, setLoader] = useState(false);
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
    return paymentInitRes?.payload;
  };

  useEffect(() => {
    if (!router.isReady || !router.query?.data) return;

    setData(paymentsUpdate());
    setLoader(false);
  }, [router.isReady]);

  if (loader) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader />
      </div>
    );
  }
  return (
    <>
      {isDesktopView ? (
        <MainForDesktop hideData={true}>
          <PaymentSuccessScreen status={data?.status || ''} data={data} />
        </MainForDesktop>
      ) : (
        <>
          <AuthMain>
            <PaymentSuccessScreen status={data?.status || ''} data={data} />
          </AuthMain>
        </>
      )}
    </>
  );
};

export default PgSuccess;
