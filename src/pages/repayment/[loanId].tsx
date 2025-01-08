import moment from 'moment';
import type { GetServerSideProps } from 'next';
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

import Loader from '@/components/loader';
import redirectIfNoToken from '@/components/redirectIfNoToken';
import RepaymentSchedule from '@/components/repaymentSchedule';
import useEasebuzzLoadScript from '@/hooks/useLoadScript';
import useNewHttp from '@/hooks/useNewHttp';
import DetailsTemplate from '@/templates/DetailsTemplate';
import {
  APICONSTANT,
  LOAN_DETAIL_URL,
  UPDATE_INVOICE_PAYMENT,
} from '@/utils/APIConstant';
import {
  formatCurrency,
  getStatusColor,
  getStatusWords,
  getWindowDimensions,
} from '@/utils/helper';
import { attachParams } from '@/utils/urlHelper';

interface ApiDataType {
  id: string;
  amount: number;
  totalDueAmount: number;
  paidAmount: number;
  interestAmount: number;
  penalAmount: number;
  supplierName: string;
  status: string;
  invoiceNumber: number;
  penalInterestRate: number;
  interestRate: number;
  digioNachDebitSchedules: string[];
  totalPaidAmount: number;
  penalAmountPaid: number;
  invoiceId: string;
  interestPaid: number;
  nachScheduledAmount: number;
}

let cashfree;

export default function InvoiceDetailsId() {
  const router = useRouter();
  useEasebuzzLoadScript(process.env.NEXT_PUBLIC_EASEBUZZ_PG_SCRIPT);
  const [errorGet, sendGetRequest] = useNewHttp();
  const [apiData, setApiData] = useState<ApiDataType | undefined>();
  const [loader, setLoader] = useState(true);
  const [isDesktopView, setIsDesktopView] = useState(false);
  const [windowDimensions, setWindowDimensions] = useState(
    getWindowDimensions()
  );
  const [desktopViewData, setDesktopViewData] = useState({});
  const [errorCouponPatch, sendCopuponPatch] = useNewHttp();

  useEffect(() => {
    function handleResize() {
      setWindowDimensions(getWindowDimensions());
    }

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (windowDimensions?.width > 768) setIsDesktopView(true);
    else setIsDesktopView(false);
  }, [windowDimensions]);

  const {
    id,
    status,
    paidAmount,
    totalDueAmount,
    invoiceId,
    interestPaid,
    digioNachDebitSchedules,
    amount,
    interestRate,
    interestAmount,
    penalAmount,
    penalInterestRate,
    enachScheduledAt,
    nachScheduledAmount,
    penalAmountPaid,
    totalPaidAmount,
    totalPayableAmount,
    invoiceNumber,
  } = apiData || {};

  useEffect(() => {
    if (router.asPath !== router.route) {
      setLoader(true);
      const getLoanDetailurl = attachParams(LOAN_DETAIL_URL, {
        loanId: router.query.loanId,
      });
      sendGetRequest?.(getLoanDetailurl.href, 'GET', null, getData);
    }
  }, [router]);

  useEffect(() => {
    if (errorGet) {
      setLoader(false);
    }
  }, [errorGet]);

  async function getData(apiRes: any) {
    const { payload } = await apiRes;
    setApiData(payload);
    setLoader(false);
  }

  const sortTable = (data) => {
    return data.sort((a, b) => {
      const c = new Date(a.nachScheduledAt);
      const d = new Date(b.nachScheduledAt);
      return c - d;
    });
  };

  useEffect(() => {
    if (apiData) {
      const renderData = {
        Name: apiData?.supplierName ? apiData?.supplierName : '---',
        Id: apiData?.id || '---',
        'Invoice Id': apiData?.invoiceId || '---',
        'Invoice No': apiData?.invoiceNumber || '---',
        'Repayment amount': apiData?.amount
          ? `RS ${formatCurrency(
              apiData?.amount + apiData?.interestAmount + apiData?.penalAmount
            )}`
          : '---',
        'Collection Date': apiData?.creationDate
          ? moment(apiData?.creationDate).format('MM/DD/YYYY')
          : '---',
        'Principle Amount': apiData?.amount
          ? formatCurrency(apiData?.amount)
          : '---',
        'Interest Amount': apiData?.penalInterestRate
          ? `@ ${apiData?.penalInterestRate}% pm`
          : '---',
        'Total Payable': `RS ${formatCurrency(
          apiData?.amount + apiData?.interestAmount + apiData?.penalAmount
        )}`,
        Status: apiData?.status || '---',
      };
      setDesktopViewData(renderData);
    }
  }, [apiData]);

  React.useEffect(() => {
    const initializeCashfree = () => {
      cashfree = Cashfree({
        mode: 'production', // or production
      });
    };
    setTimeout(() => {
      initializeCashfree();
    }, 0);
  }, []);

  function loadScript(src) {
    return new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = src;
      script.onload = () => {
        resolve(true);
      };
      script.onerror = () => {
        resolve(false);
      };
      document.body.appendChild(script);
    });
  }

  async function getPayRes(data) {
    if (data?.errorMessage) {
      toast.error(data?.errorMessage);
    }
  }

  const payNowHandler = async (pgOrder) => {
    const paymentInitRes = await sendGetRequest?.(
      `${APICONSTANT.PAYMENTSAPI}`,
      'POST',
      pgOrder,
      getPayRes,
      null,
      `Bearer ${localStorage.getItem('token')}`,
      null,
      false,
      false
    );

    if (paymentInitRes?.payload?.pgName === 'CASH_FREE') {
      // console.log("paymentInitRes", paymentInitRes, cashfree);
      if (paymentInitRes?.payload?.pgSessionId) {
        const checkoutOptions = {
          paymentSessionId: paymentInitRes?.payload?.pgSessionId,
          returnUrl: `${window.location.origin}/repayment-payment-details?pgName=CASH_FREE&pgSessionId=${paymentInitRes?.payload?.pgSessionId}&orderId={order_id}`,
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
      const data = paymentInitRes?.payload;
      const res = await loadScript(
        'https://checkout.razorpay.com/v1/checkout.js'
      );
      const options = {
        key: data.meta.key, // Enter the Key ID generated from the Dashboard
        amount: data.orderAmount, // Amount is in currency subunits. Default currency is INR. Hence, 50000 refers to 50000 paise
        currency: 'INR',
        name: data?.meta?.name || 'Kredmint',
        description: data?.meta?.description || 'Payment',
        image:
          'https://kredmint-public.s3.ap-south-1.amazonaws.com/kredmint-logo.png',
        order_id: data.pgSessionId, // This is a sample Order ID. Pass the `id` obtained in the response of Step 1
        handler(response) {
          window.location.href = `${window.location.origin}/repayment-payment-details?pgName=ORA&pgOrderId=${response.razorpay_order_id}&paymentSignature=${response.razorpay_signature}&pgSessionId=${response.razorpay_payment_id}&orderId=${data.orderId}`;

          // router.push({
          //   pathname: `/repayment-payment-details`,
          //   query: {
          //     // razorpay_payment_id: response.razorpay_payment_id,
          //     pgOrderId: response.razorpay_order_id,
          //     paymentSignature: response.razorpay_signature,
          //     pgSessionId: response.razorpay_payment_id,
          //     pgName: "ORA",
          //     orderId: data.orderId,
          //   },
          // });
        },
        prefill: {
          name: data.name,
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

      // const newBody = {
      //   transactionId: paymentInitRes?.payload?.transactionRefId,
      //   userId: router?.query?.userId || localStorage.getItem('id'),
      //   sdl: `${process.env.NEXT_PUBLIC_MERCHANT}/repayment`,
      //   fdl: 'https://www.google.com/',
      //   // invoiceIds: idArray,
      //   isCardModule: true,
      // };

      const options = {
        access_key: paymentInitRes?.payload?.pgSessionId,
        onResponse: (response) => {
          console.log(response);
          if (response?.payload === null) return;
          const newBody = {
            pgName: 'ZEAL',
            pgOrderId: paymentInitRes?.payload?.pgOrderId,
            pgSessionId: paymentInitRes?.payload?.pgSessionId,
          };
          async function getPatchRes(data) {
            if (data?.payload === null) {
              toast.success('Payment done successfully.');
            } else toast.error('Payment failed. Please try again.');
          }
          if (response?.status === 'success') {
            sendCopuponPatch?.(
              UPDATE_INVOICE_PAYMENT,
              'PATCH',
              newBody,
              getPatchRes
            );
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
    <>
      {/* DESKTOP VIEW */}
      <div className="relative hidden sm:block">
        {loader ? (
          <div className="flex items-center justify-center pt-60">
            <Loader />
          </div>
        ) : (
          <div className="border border-gray-g7 px-8 py-6">
            <div className="mb-5 flex items-start gap-5">
              <div className="w-6">
                <img
                  onClick={() => router.back()}
                  className="cursor-pointer"
                  src="/arrowLeft.svg"
                  alt="go back"
                />
              </div>
              <h3 className="text-base font-semibold">Repayment details</h3>
            </div>
            <div className="mt-8 text-black-10">
              {Object.keys(desktopViewData || {}).map((el, index) => {
                return (
                  <div
                    key={index}
                    className="mb-4 flex w-2/3 justify-between pb-4 text-sm"
                  >
                    <div className="text-base font-normal"> {el}</div>
                    <div className="text-right text-base font-semibold">
                      {desktopViewData[el] || '-'}
                    </div>
                  </div>
                );
              })}

              {apiData?.status === 'PAID' && (
                <button
                  className="btn mt-7 bg-blue-800 py-4 text-center text-base font-semibold normal-case"
                  // onClick={}
                >
                  Download Receipt
                </button>
              )}
              {(apiData?.status === 'PENDING' ||
                apiData?.status === 'PARTIAL_PAID') && (
                <button
                  className="btn my-7 bg-blue-800 py-4 text-center text-base font-semibold normal-case"
                  onClick={() => payNowHandler(apiData?.pgOrder)}
                >
                  Make Payment
                </button>
              )}
            </div>
          </div>
        )}
      </div>
      {/* MOBILE VIEW */}
      <div className="block sm:hidden">
        <DetailsTemplate heading="Repayment details">
          {loader ? (
            <div className="flex h-100 items-center justify-center">
              <Loader />
            </div>
          ) : (
            <>
              {Object?.keys(apiData || {})?.length > 0 &&
              apiData !== undefined ? (
                <div className="mb-6 flex flex-col justify-between border-[1px]">
                  <div>
                    <div className=" bg-gray-g1 p-4">
                      <div className="text-black flex items-center justify-between gap-2">
                        <p className="text-base font-semibold ">
                          {apiData?.supplierName}
                        </p>
                        <p className=" whitespace-nowrap text-xl font-semibold text-blue-800">
                          <span className="text-base">&#8377; </span>
                          {formatCurrency(amount)}
                        </p>
                      </div>
                      <div className="flex items-center justify-between">
                        <p className="text-sm">{apiData?.id}</p>
                        <p className="text-xs text-gray-0">Invoice Amount</p>
                      </div>
                    </div>

                    <div className="mb-6 flex flex-col gap-[14px] p-4">
                      <div className="flex justify-between">
                        <p className="text-xs text-gray-0">Invoice Id</p>
                        <p className="text-sm text-black-10">
                          {invoiceId || '-'}
                        </p>
                      </div>
                      <div className="flex justify-between">
                        <p className="text-xs text-gray-0">Invoice No</p>
                        <p className="text-sm text-black-10">
                          {invoiceNumber || '-'}
                        </p>
                      </div>
                      <div className="flex justify-between">
                        <p className="text-xs text-gray-0">Status</p>
                        <p
                          className={`text-sm font-semibold ${getStatusColor(
                            status
                          )}`}
                        >
                          {getStatusWords(status) || '-'}
                        </p>
                      </div>

                      {status !== 'CANCELLED' && (
                        <>
                          <div className="flex justify-between">
                            <p className="text-xs text-gray-0">
                              E-Nach Scheduled Date
                            </p>
                            <p className="text-black text-sm">
                              {enachScheduledAt
                                ? moment(enachScheduledAt).format('DD-MM-YYYY')
                                : '-'}
                            </p>
                          </div>
                          <div className="flex justify-between">
                            <p className="text-xs text-gray-0">
                              E-Nach Scheduled Amt
                            </p>
                            <p className="text-black text-sm">
                              Rs. {formatCurrency(nachScheduledAmount) || '-'}
                            </p>
                          </div>
                          <hr />
                          {digioNachDebitSchedules?.length > 1 && (
                            <RepaymentSchedule
                              tableData={sortTable(digioNachDebitSchedules)}
                            />
                          )}
                          <div className="flex justify-between">
                            <p className="text-xs text-gray-0">
                              Principal Amount
                            </p>
                            <p className="text-black text-sm">
                              Rs. {formatCurrency(amount) || '-'}
                            </p>
                          </div>
                          <div className="flex justify-between">
                            <p className="text-xs text-gray-0">
                              {`Interest Amount (@ ${interestRate}% pa)`}
                            </p>
                            <p className="text-black text-sm">
                              Rs. {formatCurrency(interestAmount) || '-'}
                            </p>
                          </div>
                          <div className="flex justify-between">
                            <p className="text-xs text-gray-0">
                              Penal Amount{' '}
                              {penalInterestRate
                                ? `(@ ${penalInterestRate}% pm)`
                                : null}
                            </p>
                            <p className="text-black text-sm">
                              Rs. {formatCurrency(penalAmount) || '-'}
                            </p>
                          </div>

                          <div className="flex justify-between">
                            <p className="text-xs text-gray-0">Interest Paid</p>
                            <p className="text-black text-sm">
                              Rs. {formatCurrency(interestPaid) || '0'}
                            </p>
                          </div>
                          <div className="flex justify-between">
                            <p className="text-xs text-gray-0">Penal Paid</p>
                            <p className="text-black text-sm">
                              Rs. {formatCurrency(penalAmountPaid) || '0'}
                            </p>
                          </div>
                          <div className="flex justify-between">
                            <p className="text-xs text-gray-0">
                              Principal Paid
                            </p>
                            <p className="text-black text-sm">
                              Rs. {formatCurrency(paidAmount) || '0'}
                            </p>
                          </div>

                          <hr />
                          <div className="flex justify-between">
                            <p className="text-black text-xs">
                              Total Due Amount
                            </p>
                            <p className="text-black text-sm font-medium">
                              Rs. {formatCurrency(totalDueAmount) || '0'}
                            </p>
                          </div>
                          <div className="flex items-center justify-between">
                            <p className="text-black text-xs">
                              Total Paid Till Now
                            </p>
                            <p className="text-black text-sm font-medium">
                              Rs. {formatCurrency(totalPaidAmount) || '0'}
                            </p>
                          </div>

                          <div className="flex items-center justify-between">
                            <p className="text-black text-xs">Total Payable</p>
                            <p className="whitespace-nowrap text-xl font-semibold text-blue-800">
                              <span className="text-base">&#8377; </span>
                              {formatCurrency(totalPayableAmount) || '0'}
                            </p>
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                  {apiData?.status === 'PAID' && (
                    <button
                      className="btn mx-4 mb-7 bg-blue-800 py-4 text-center text-base font-semibold normal-case"
                      // onClick={}
                    >
                      Download Receipt
                    </button>
                  )}
                  {apiData?.pgEnable && (
                    <button
                      className="btn mx-4 mb-7 bg-blue-800 py-4 text-center text-base font-semibold normal-case"
                      onClick={() => payNowHandler(apiData?.pgOrder)}
                    >
                      Make Payment
                    </button>
                  )}
                </div>
              ) : (
                <div className="flex h-[80vh] flex-col items-center justify-center">
                  <img
                    className="w-14"
                    src="/repayment-icon.svg"
                    alt="repayment"
                  />
                  <div className="p-2 text-sm font-semibold tracking-wider text-gray-g3">
                    No Repayment Found
                  </div>
                </div>
              )}
            </>
          )}
        </DetailsTemplate>
      </div>
    </>
  );
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  return redirectIfNoToken(context);
};
