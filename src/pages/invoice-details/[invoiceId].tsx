import moment from 'moment';
import type { GetServerSideProps } from 'next';
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';

import ApproveModal from '@/components/approveModal';
import Loader from '@/components/loader';
import redirectIfNoToken from '@/components/redirectIfNoToken';
import useNewHttp from '@/hooks/useNewHttp';
import { INVOICE_DETAIL_URL } from '@/utils/APIConstant';
import { formatCurrency, getWindowDimensions } from '@/utils/helper';
import { attachParams } from '@/utils/urlHelper';

export default function InvoiceDetailsId() {
  const router = useRouter();

  const [errorGet, sendGetRequest] = useNewHttp();
  const [apiData, setApiData] = useState([]);
  const [loader, setLoader] = useState(true);
  const [showApprovalModal, setShowApprovalModal] = useState(false);
  const [isDesktopView, setIsDesktopView] = useState(false);
  const [desktopViewData, setDesktopViewData] = useState({});
  const [windowDimensions, setWindowDimensions] = useState(
    getWindowDimensions()
  );
  const [settleInvoiceAmt, setHandleSettleInvoiceAmt] = useState(0);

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

  useEffect(() => {
    if (router.asPath !== router.route) {
      setLoader(true);
      const getInvoiceDetailurl = attachParams(INVOICE_DETAIL_URL, {
        userID: localStorage.getItem('id'),
        id: router.query.invoiceId,
      });
      sendGetRequest?.(getInvoiceDetailurl.href, 'GET', null, getData);
    }
  }, [router]);

  useEffect(() => {
    if (errorGet) {
      setLoader(false);
    }
  }, [errorGet]);

  useEffect(() => {
    if (apiData) {
      setHandleSettleInvoiceAmt(apiData?.invoiceAmount);
      const renderData = {
        Name: apiData?.receiverName ? apiData?.receiverName : '---',
        Id: apiData?.id ? apiData?.id : '---',
        'Invoice amount': apiData?.amount
          ? `RS ${formatCurrency(apiData?.amount)}`
          : '---',
        'Collection Date': apiData?.creationDate
          ? apiData?.creationDate
          : '---',
        'Payment Date': apiData?.paymentDate ? apiData?.paymentDate : '---',
        Status: apiData?.status ? apiData?.status : '---',
        UTR: apiData?.utrNumber ? apiData?.utrNumber : '---',
      };
      setDesktopViewData(renderData);
    }
  }, [apiData]);

  async function getData(apiRes: any) {
    const { payload } = await apiRes;
    setApiData(payload?.invoice);
    setLoader(false);
  }

  const handleInvoiceAmountChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setHandleSettleInvoiceAmt(e.target.value);
  };

  return (
    <>
      {isDesktopView ? (
        <>
          {' '}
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
                <h3 className="text-base font-semibold">Invoice details</h3>
              </div>
              <div className="text-black mt-8">
                {Object.keys(desktopViewData).map((el, index) => {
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
                <div className="mb-7 flex justify-center gap-10">
                  {apiData?.document?.url && (
                    <div className="text-center">
                      <a
                        href={apiData?.document?.url}
                        download={apiData?.document?.relativeUrl?.split('/')[1]}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <button
                          className="btn bg-blue-800 text-center"
                          // onClick={()=>Filesave(apiData?.document?.url)}
                        >
                          Download Invoice
                        </button>
                      </a>
                    </div>
                  )}

                  {apiData?.status === 'PreInitiated' && (
                    <button
                      className="btn border-none bg-blue-800 text-center"
                      onClick={() => setShowApprovalModal((preVal) => !preVal)}
                    >
                      Approve
                    </button>
                  )}
                </div>
                {showApprovalModal && (
                  <ApproveModal
                    showApprovalModal={showApprovalModal}
                    setShowApprovalModal={setShowApprovalModal}
                    invoiceId={apiData}
                    onChange={handleInvoiceAmountChange}
                    amount={settleInvoiceAmt}
                  />
                )}
              </div>
            </div>
          )}
        </>
      ) : (
        <div className=" px-4 pt-5">
          <div className="mb-5 flex items-start gap-5">
            <div className="w-6">
              <img
                onClick={() => router.back()}
                className="cursor-pointer"
                src="/arrowLeft.svg"
                alt="go back"
              />
            </div>
            <h3 className="text-base font-semibold">Invoice details</h3>
          </div>

          {loader ? (
            <div className="flex h-100 items-center justify-center">
              <Loader />
            </div>
          ) : (
            <>
              {Object?.keys(apiData || {})?.length > 0 &&
              apiData !== undefined ? (
                <div className="flex h-[87vh] flex-col justify-between border">
                  <div>
                    <div className=" bg-gray-g1 p-4">
                      <div className="text-black flex items-center justify-between gap-2">
                        <p className="text-base font-semibold ">
                          {apiData?.receiverName}
                        </p>
                        <p className="whitespace-nowrap text-xl font-semibold text-blue-800">
                          <span className="text-base">&#8377; </span>
                          {formatCurrency(apiData?.amount)}
                        </p>
                      </div>
                      <div className="flex items-center justify-between">
                        <p className="text-sm">{apiData?.id}</p>

                        <p className="text-xs text-gray-0">
                          Outstanding Amount
                        </p>
                      </div>
                    </div>

                    <div className="mb-6 flex flex-col gap-[14px] p-4">
                      <div className="flex justify-between">
                        <p className="text-xs text-gray-0">Invoice Date</p>
                        <p className="text-black text-sm">
                          {apiData?.date
                            ? moment(apiData?.date)?.format('DD-MM-YYYY')
                            : '-'}
                        </p>
                      </div>
                      <div className="flex justify-between">
                        <p className="text-xs text-gray-0">Payment Date</p>
                        <p className="text-black text-sm">
                          {apiData?.paymentDate
                            ? moment(apiData?.paymentDate)?.format('DD-MM-YYYY')
                            : '-'}
                        </p>
                      </div>
                      <div className="flex justify-between">
                        <p className="text-xs text-gray-0">Invoice Amount</p>
                        <p className="text-black text-sm">
                          Rs. {formatCurrency(apiData?.amount) || '-'}
                        </p>
                      </div>
                      <div className="flex justify-between">
                        <p className="text-xs text-gray-0">Status</p>
                        <p className="text-black text-sm">{apiData?.status}</p>
                      </div>
                      <div className="flex justify-between">
                        <p className="text-xs text-gray-0">UTR</p>
                        <p className="text-black text-sm">
                          {apiData?.utrNumber || '-'}
                        </p>
                      </div>
                    </div>
                    {apiData?.comment && (
                      <div className="mx-4 rounded bg-gray-g1 p-4">
                        <h3 className="text-xs text-gray-0">Comments</h3>
                        <div className="text-xs">{apiData?.comment}</div>
                      </div>
                    )}
                  </div>
                  <div className="mx-2 mb-7 flex justify-center gap-2">
                    {apiData?.document?.url && (
                      <div className="basis-[48%] text-center">
                        <a
                          href={apiData?.document?.url}
                          download={
                            apiData?.document?.relativeUrl?.split('/')[1]
                          }
                          target="_blank"
                          rel="noreferrer"
                        >
                          <button
                            className="btn bg-white-0 text-center text-blue-800"
                            // onClick={()=>Filesave(apiData?.document?.url)}
                          >
                            Download Invoice
                          </button>
                        </a>
                      </div>
                    )}
                    {apiData?.status === 'PreInitiated' && (
                      <button
                        className="btn basis-[48%] border-none bg-blue-800 text-center"
                        onClick={() =>
                          setShowApprovalModal((preVal) => !preVal)
                        }
                      >
                        Approve
                      </button>
                    )}
                  </div>
                  {showApprovalModal && (
                    <ApproveModal
                      showApprovalModal={showApprovalModal}
                      setShowApprovalModal={setShowApprovalModal}
                      invoiceId={apiData}
                      onChange={handleInvoiceAmountChange}
                      amount={settleInvoiceAmt}
                    />
                  )}
                </div>
              ) : (
                <div className="flex h-[80vh] flex-col items-center justify-center">
                  <img className="w-14 " src="/upload-icon.svg" alt="upload" />
                  <div className="p-2 text-sm font-semibold tracking-wider text-gray-g3">
                    No Invoice Found
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </>
  );
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  return redirectIfNoToken(context);
};
