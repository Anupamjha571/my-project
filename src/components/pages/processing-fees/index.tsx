import React, { useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';
import toast from 'react-hot-toast';

import Button from '@/components/Button';
import useNewHttp from '@/hooks/useNewHttp';
import { PAYMENTS_API } from '@/utils/APIConstant';
import { CookieNames } from '@/utils/constants';
import { formatCurrency, LoadScript } from '@/utils/helper';
import type { OnBoardingProps } from '@/utils/interfaceConstants';

let cashfree;

const ProcessingFees: React.FC<OnBoardingProps> = ({ data }) => {
  const [cookies] = useCookies(CookieNames);
  const [processingData, setProcessingData] = useState({});
  const [pgData, setPgData] = useState({});
  const [loader, setLoader] = useState(false);
  const [error, loadingPayment, sendPaymentReq] = useNewHttp();

  useEffect(() => {
    cashfree = Cashfree({
      mode: 'production', // or production
    });

    const res = data?.payload?.processingFee;
    const renderData = {
      'Credit Limit':
        res?.creditLimit !== null
          ? `RS  ${formatCurrency(res.creditLimit)}`
          : '-',
      'Processing Fees (%)':
        res?.processingFee !== null ? `${res.processingFee} %` : '-',
      'Total Payable':
        res?.totalPayable !== null
          ? `Rs  ${formatCurrency(res.totalPayable)}`
          : '-',
    };
    setPgData(res?.pgOrderRequest);
    setProcessingData(renderData);
  }, []);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = process.env.NEXT_PUBLIC_EASEBUZZ_PG_SCRIPT;
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const payNowHandler = async () => {
    const paymentInitRes = await sendPaymentReq?.(
      `${PAYMENTS_API}`,
      'POST',
      pgData,
      null,
      null,
      null,
      null,
      false,
      false
    );

    if (paymentInitRes?.payload?.pgName === 'CASH_FREE') {
      // console.log("paymentInitRes", paymentInitRes, cashfree);
      if (paymentInitRes?.payload?.pgSessionId) {
        const checkoutOptions = {
          paymentSessionId: paymentInitRes?.payload?.pgSessionId,
          returnUrl: `${process.env.NEXT_PUBLIC_MERCHANT}/repayment-payment-details?pgName=CASH_FREE&pgSessionId=${paymentInitRes?.payload?.pgSessionId}&orderId={order_id}&token=${cookies?.token}&userId=${cookies?.userId}`,
        };
        cashfree.checkout(checkoutOptions).then(function (result) {
          if (result.error) {
            // console.log("payment error", result.error);
          }
          if (result.redirect) {
            // console.log("payment result success", result);
            // console.log("Redirection");
          }
        });
      }
    } else if (paymentInitRes?.payload?.pgName === 'ORA') {
      const oraPgData = paymentInitRes?.payload;
      await LoadScript('https://checkout.razorpay.com/v1/checkout.js');
      const options = {
        key: oraPgData.meta.key, // Enter the Key ID generated from the Dashboard
        amount: oraPgData.orderAmount, // Amount is in currency subunits. Default currency is INR. Hence, 50000 refers to 50000 paise
        currency: 'INR',
        name: oraPgData?.meta?.name || 'Kredmint',
        description: oraPgData?.meta?.description || 'Payment',
        image:
          'https://kredmint-public.s3.ap-south-1.amazonaws.com/kredmint-logo.png',
        order_id: oraPgData.pgSessionId, // This is a sample Order ID. Pass the `id` obtained in the response of Step 1
        handler(response) {
          window.location.href = `${window.location.origin}/?pgName=ORA&pgOrderId=${response.razorpay_order_id}&paymentSignature=${response.razorpay_signature}&pgSessionId=${response.razorpay_payment_id}&orderId=${oraPgData.orderId}`;
        },
        prefill: {
          name: oraPgData.name,
          email: '',
          contact: localStorage.getItem('phone'),
        },
        theme: {
          color: '#0A4492',
        },
      };
      const paymentObject = new Razorpay(options);
      paymentObject.open();
    } else if (paymentInitRes?.payload?.pgName === 'ZEAL') {
      const key = paymentInitRes?.payload?.key;
      const env = process.env.NEXT_PUBLIC_EASEBUZZ_ENV;
      if (typeof EasebuzzCheckout === 'undefined') {
        toast.error('OOPS! something went wrong');
        console.error('EasebuzzCheckout is not defined');
        setLoader(false);
        return;
      }
      const easebuzzCheckout = new EasebuzzCheckout(key, env);

      const options = {
        access_key: paymentInitRes?.payload?.pgSessionId,
        onResponse: (response) => {
          console.log(response);
          if (response?.payload === null) return;
          if (response?.status === 'success') {
          } else {
            setLoader(false);
            if (response?.message) {
              toast.error(response?.message);
            } else toast.error('Payment process incomplete. Please try again.');
          }
        },
        theme: '#24091',
      };
      easebuzzCheckout.initiatePayment(options);
    }
  };

  return (
    <div className="mt-5">
      <div className="text-black-10">
        {Object.keys(processingData || {}).map((el, index) => {
          return (
            <div
              key={index}
              className="mb-4 flex w-2/3 justify-between pb-4 text-sm"
            >
              <div className="text-xs font-normal">{el}</div>
              <div className="text-right text-xs font-semibold">
                {processingData[el] || '-'}
              </div>
            </div>
          );
        })}
      </div>
      <div className="float-right w-[30%] py-8">
        <Button
          btnName={'Pay Now'}
          btnType={'primary'}
          onClick={payNowHandler}
        />
      </div>
    </div>
  );
};

export default ProcessingFees;
