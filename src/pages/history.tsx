import jsPDF from 'jspdf';
import moment from 'moment';
import Image from 'next/image';
import Head from 'next/head';
import router, { useRouter } from 'next/router';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useCookies } from 'react-cookie';
import { toast } from 'react-hot-toast';

import BottomSheet from '@/components/bottomSheet';
import BillView from '@/components/invoice/BillView';
import Loader from '@/components/loader';
import Button from '@/components/oldButton';
import CustomerCard from '@/components/payment-success-components/customer-card';
import SearchInput from '@/components/searchInput';
import { useFetch } from '@/hooks/useFetch';
import BillFetchSvg from '@/public/bill-fetch.svg';
import CopyIcon from '@/public/copy-icon.svg';
import LensIcon from '@/public/dynamic-icons/search-lens.svg';
import FilterSvg from '@/public/filter.svg';
import RejectLogo from '@/public/payment-rejected-tick.svg';
import SuccessCheckIcon from '@/public/payment-success-tick.svg';
import PendingLogo from '@/public/pending.svg';
import RefundLogo from '@/public/refunded.svg';
import ShareIcon from '@/public/share-icon.svg';
import TickLogo from '@/public/white-check.svg';
import GlobalTemplate from '@/templates/GlobalTemplate';
import { GET_HISTORY_DETAILS, GET_HISTORY_LIST } from '@/utils/APIConstant';
import { CookieNames, META_TITLE } from '@/utils/constants';
import FetchApi from '@/utils/FetchApi';
import {
  capitalize,
  formatCurrency,
  formatText,
  setLocalStorage,
} from '@/utils/helper';
import { attachParams } from '@/utils/urlHelper';

const getStatusAndIcon: any = {
  PAID: {
    label: 'Paid',
    icon: TickLogo,
    bgColor: 'border-green-c2 !bg-custom-green1',
    textColor: 'text-green-c2',
    iconBg: 'bg-green-10',
  },
  FAILED: {
    label: 'Failed',
    icon: RejectLogo,
    bgColor: 'border-red-100 bg-red-200',
    textColor: 'text-red-100',
  },
  PENDING: {
    label: 'Pending',
    icon: PendingLogo,
    bgColor: 'border-[#B4933C] bg-[#FBF0D9]',
    textColor: 'text-[#976F03]',
  },
  REFUND: {
    label: 'Failed',
    icon: RefundLogo,
    bgColor: 'border-[#7900B2] bg-[#FFEAF9]',
    textColor: 'text-[#7900B2]',
  },
};

const StepColor: any = {
  INITIATED: { bgColor: 'before:bg-blue-900', icon: TickLogo },
  SUCCESS: { bgColor: 'before:bg-green-10', icon: SuccessCheckIcon },
  PENDING: { bgColor: 'before:bg-orange-100', icon: PendingLogo },
  FAILED: { bgColor: 'before:bg-red-100', icon: RejectLogo },
};

function getStatusColor(status: string) {
  let statusColor = '';
  if (status === 'PAID') {
    statusColor = 'text-[#58BF68]';
  } else if (status === 'FAILED') {
    statusColor = 'text-red-100';
  } else if (status === 'PENDING') {
    statusColor = 'text-[#FF9A6C]';
  }
  return statusColor;
}

const SuccessCard = ({
  data,
  sessionHistoryDetails,
}: {
  data: any;
  sessionHistoryDetails: any;
}) => {
  const statusBasedDetails = useMemo(() => {
    return getStatusAndIcon[sessionHistoryDetails?.status] || {};
  }, [sessionHistoryDetails?.status]);

  return (
    <div
      className={`flex  flex-col items-center justify-between gap-3 rounded-[9px] border-b-2 border-solid ${
        statusBasedDetails?.bgColor || 'border-custom-g3 bg-custom-g2'
      }  py-4`}
    >
      <div className="flex flex-col items-center gap-1">
        {data?.opName && (
          <header className="text-xs text-black-10">{data?.opName}</header>
        )}
        <div className="flex size-12 items-center justify-center rounded-full bg-white-0">
          {data?.op && (
            <img
              src={`https://static.mobikwik.com/appdata/operator_icons/op${data?.op}.png`}
              alt="icon"
              className="size-9 rounded-[50px] object-cover"
            />
          )}
        </div>
        {data?.payload?.opName && (
          <header className="text-center text-sm font-medium text-black-c1">
            {data?.payload?.opName}
          </header>
        )}
      </div>
      <h1 className="text-xl font-medium text-black-c1">
        ₹{formatCurrency(data?.amt)}
      </h1>
      <div className="flex items-center gap-3">
        {statusBasedDetails?.icon && (
          <Image
            src={statusBasedDetails?.icon}
            alt="TickLogo"
            height={22}
            width={22}
            className={`rounded-full ${statusBasedDetails?.iconBg || ''}`}
          />
        )}
        {statusBasedDetails?.label && (
          <label
            className={`text-xs font-medium ${statusBasedDetails?.textColor}`}
          >
            {statusBasedDetails?.label}
          </label>
        )}
      </div>
      <header className="text-xs font-normal text-black-c1">
        Paid on - {moment(data?.creationDate).format('DD MMM YYYY, h:mm a')}
      </header>
    </div>
  );
};

const HistoryDetails = ({
  historyDetails,
  sessionHistoryDetails,
  setSessionHistoryDetails,
  setSearchValue,
}: {
  historyDetails: any;
  sessionHistoryDetails: any;
  setSessionHistoryDetails: React.Dispatch<React.SetStateAction<any>>;
  setSearchValue: React.Dispatch<React.SetStateAction<string>>;
}) => {
  const reportTemplateRef = useRef(null);

  const handleGeneratePdf = async () => {
    const doc = new jsPDF({
      format: 'a4',
      unit: 'px',
    });

    // Adding the fonts.
    doc.setFont('sans-serif', 'normal');
    if (!reportTemplateRef?.current) return;
    const invoiceIdDiv = document.querySelector('#invoiceId');

    doc.html(reportTemplateRef.current, {
      async callback(doc) {
        await doc.save(
          `${
            invoiceIdDiv?.innerHTML === '---' ? '' : invoiceIdDiv?.innerHTML
          }invoice.pdf`
        );
      },
      x: 10,
      y: 10,
      width: 470,
      windowWidth: 1200,
    });
  };

  return (
    <>
      <div className="h-fit">
        <div
          className={`flex h-fit items-center justify-between gap-5 px-4 py-3 shadow-md`}
        >
          <div className="flex gap-3">
            <div className="w-6">
              <img
                onClick={() => {
                  setSessionHistoryDetails(null);
                  setSearchValue('');
                }}
                className="cursor-pointer"
                src="/arrowLeft.svg"
                alt="go back"
              />
            </div>
          </div>
          <Image
            src={BillFetchSvg}
            alt="bharat-connect"
            className="h-[25.8px] w-16 object-cover"
          />
        </div>
      </div>
      <div className="flex h-full flex-col gap-2 overflow-auto bg-custom-g2">
        <div className="bg-white-0 p-4">
          <SuccessCard
            data={historyDetails || null}
            sessionHistoryDetails={sessionHistoryDetails}
          />
          {historyDetails?.billData?.paySuccessNote && (
            <div className="mt-4 flex items-center gap-3 rounded-lg bg-orange-100 p-3">
              <div className="flex size-4 items-center justify-center rounded-full bg-orange-400 p-3 text-sm font-medium text-white-0">
                !
              </div>
              <div className="text-xs">
                <span className="font-semibold text-orange-400">Note:</span>
                <span className="ml-2 text-custom-b2">
                  {historyDetails?.billData?.paySuccessNote || '---'}
                </span>
              </div>
            </div>
          )}
        </div>
        {historyDetails?.ty === 'POST_BILL' ? (
          <div className="bg-white-0 p-4 text-xs">
            {Object.keys(historyDetails?.billData || {})?.length ? (
              <CustomerCard
                data={historyDetails?.billData}
                amt={historyDetails?.amt}
              />
            ) : null}
          </div>
        ) : null}
        <div className="flex h-full flex-col justify-between bg-white-0 p-4 text-xs">
          {/* {historyDetails?.ty !== 'POST_BILL' && (
            <header className='mb-3 text-sm font-semibold'>More Details</header>
          )} */}
          <div className="flex flex-col gap-4">
            {historyDetails?.ty !== 'POST_BILL' ? (
              <>
                <header className="mb-2 text-sm font-semibold">
                  More Details
                </header>
                <div className="relative grid grid-cols-2 gap-2 rounded-lg border border-custom-g4 p-3">
                  <div className="even:text-right">
                    <header className="text-custom-g3">Service Id</header>
                    <header className="font-medium text-custom-b2">
                      {historyDetails?.cn || '---'}
                    </header>
                  </div>
                  {historyDetails?.ty && (
                    <div className="even:text-right">
                      <header className="text-custom-g3">Payment Type</header>
                      <header className="font-medium text-custom-b2">
                        {historyDetails?.ty === 'PRE_BILL'
                          ? 'Prepaid'
                          : historyDetails?.ty === 'POST_BILL'
                          ? 'Postpaid'
                          : historyDetails?.ty}
                      </header>
                    </div>
                  )}
                  <div
                    className="even:text-right"
                    onClick={() => {
                      navigator.clipboard.writeText(historyDetails?.pgTxnId);
                      toast.success('Transaction id copied successfully');
                    }}
                  >
                    <div className="flex gap-2">
                      <header className="text-custom-g3">Transaction Id</header>
                      <Image src={CopyIcon} alt="copy" />
                    </div>
                    <header className="font-medium text-custom-blue1">
                      {historyDetails?.pgTxnId || '---'}
                    </header>
                  </div>

                  <div className="even:text-right">
                    <header className="text-custom-g3">Payment Method</header>
                    <header className="font-medium text-custom-b2">
                      {historyDetails?.cardType || '---'}
                    </header>
                  </div>
                  <div className="even:text-right">
                    <header className="text-custom-g3">Type</header>
                    <header className="font-medium capitalize text-custom-b2">
                      {historyDetails?.subTy || '---'}
                    </header>
                  </div>
                  {historyDetails?.bcTxnId && (
                    <div
                      className="even:text-right"
                      onClick={() => {
                        navigator.clipboard.writeText(historyDetails?.pgTxnId);
                        toast.success('BBPS ref id copied successfully');
                      }}
                    >
                      <div className="flex justify-end gap-2">
                        <header className="text-custom-g3">BBPS Ref ID</header>
                        <Image src={CopyIcon} alt="copy" />
                      </div>
                      <header className="font-medium text-custom-blue1">
                        {historyDetails?.bcTxnId || '---'}
                      </header>
                    </div>
                  )}

                  {/* <Image
                  src={AssuredIcon}
                  alt=''
                  className='absolute -bottom-[5%] right-1/2 translate-x-1/2 translate-y-1/2'
                /> */}
                </div>
              </>
            ) : null}
            {historyDetails?.billStatuses && (
              <div className="rounded-lg border border-custom-g4  p-3 ">
                <div className="flex flex-col gap-3">
                  {historyDetails?.billStatuses?.map(
                    (ele: string, i: number, arr) => {
                      return (
                        <div
                          className={`before:contents-[""] relative z-10 flex gap-3 text-xs text-black-c1 before:absolute before:-z-10 before:last:hidden ${
                            StepColor[ele?.status]?.bgColor || ''
                          } before:left-2.5 before:top-2/3 before:h-full before:w-[1.5px]`}
                          key={i}
                        >
                          <div className="flex items-center justify-between">
                            <Image
                              src={StepColor[ele?.status]?.icon}
                              alt={ele?.label}
                              height={22}
                              className={
                                ele?.status === 'INITIATED'
                                  ? 'rounded-full bg-custom-blue1'
                                  : 'bg-white-0'
                              }
                            />
                          </div>
                          <div>
                            <p className="!m-0 font-medium">
                              {ele?.label ? formatText(ele?.label) : ''}
                            </p>
                            <p className="!m-0 font-normal">
                              {ele?.date
                                ? moment(ele?.date).format(
                                    'DD MMM YYYY, h:mm a'
                                  )
                                : ''}
                            </p>
                            {ele?.comment ? (
                              <p className="!m-0 font-normal">{ele?.comment}</p>
                            ) : null}
                          </div>
                        </div>
                      );
                    }
                  )}
                </div>
                {historyDetails?.ty === 'POST_BILL' ? (
                  <div className="flex flex-col gap-5 rounded-b-lg p-4 text-xs text-black-c1">
                    <div className="flex justify-between gap-3">
                      <p className="!m-0 font-normal">Transaction Ref Id</p>
                      <div className="flex items-center gap-1">
                        <p className="!m-0 font-medium">
                          {historyDetails?.mbTxnId}
                        </p>{' '}
                        <div
                          className="even:text-right"
                          onClick={() => {
                            navigator.clipboard.writeText(
                              historyDetails?.mbTxnId
                            );
                            toast.success(
                              'Transaction Ref ID copied to clipboard'
                            );
                          }}
                        >
                          <Image src={CopyIcon} alt="copy" />
                        </div>
                      </div>
                    </div>
                    {historyDetails?.bcTxnId ? (
                      <div className="flex justify-between gap-3">
                        <p className="!m-0 font-normal">Bharat Connect Id</p>
                        <div className="flex items-center gap-1">
                          <p className="!m-0 font-medium">
                            {historyDetails?.bcTxnId}
                          </p>
                          <div
                            className="even:text-right"
                            onClick={() => {
                              navigator.clipboard.writeText(
                                historyDetails?.bcTxnId
                              );
                              toast.success(
                                'Bharat Connect ID copied to clipboard'
                              );
                            }}
                          >
                            <Image src={CopyIcon} alt="copy" />
                          </div>
                        </div>
                      </div>
                    ) : null}
                  </div>
                ) : null}
              </div>
            )}
          </div>
          <div className="mt-4 flex items-center justify-between">
            <button
              onClick={() => {
                setLocalStorage(
                  'paymentHistoryData',
                  JSON.stringify(historyDetails)
                );

                router.push('/help');
              }}
              className="w-28 rounded-lg bg-[#E8F0FF] p-2 text-xs font-normal text-blue-900"
            >
              Need Help?
            </button>
            <button
              onClick={() => {
                handleGeneratePdf();
                // setLocalStorage(
                //   'paymentHistoryData',
                //   JSON.stringify(historyDetails)
                // );
                // console.log(historyDetails);

                // router.push('/help');
              }}
              className="flex w-28 justify-center gap-3 rounded-lg bg-[#E8F0FF] p-2 text-xs font-normal text-blue-900"
            >
              Share
              <Image src={ShareIcon} alt="share" />
              {/* receipt url form api to be use to download pdf  */}
            </button>
          </div>
        </div>
      </div>
      <div className="hidden">
        <div ref={reportTemplateRef}>
          <BillView data={historyDetails} />
        </div>
      </div>
    </>
  );
};
const History = () => {
  const router = useRouter();
  const [searchValue, setSearchValue] = useState('');
  const [sessionHistoryDetails, setSessionHistoryDetails] = useState<any>(null);
  const [bottomSheet, setBottomSheet] = useState(false);
  const [selectedOption, setSelectedOption] = useState('Mobile No./CN');
  const [textValue, setTextValue] = useState('');
  const [startDate, setStartDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [cookies] = useCookies(CookieNames);

  const fetchHistoryList = async () => {
    if (!router?.isReady) return;
    const url = attachParams(GET_HISTORY_LIST, {
      userId: cookies?.accountId || cookies?.userId,
      startDate: startDate ? moment(startDate)?.valueOf() : '',
      endDate: toDate ? moment(toDate)?.valueOf() : '',
      mobileNumber:
        selectedOption === 'Mobile No./CN' && textValue !== '' ? textValue : '',
      txnId:
        selectedOption !== 'Mobile No./CN' && textValue !== '' ? textValue : '',
    });
    const res = await FetchApi(url?.href, 'GET', {
      // Authorization: `Bearer ${localStorage.getItem('token')}`,
      Authorization: `Basic b2F1dGhfY2xpZW50X2lkOnNlY3JldC1hcHA=`,
    });
    return res;
  };

  const {
    data: scrollData,
    isLoading: isScrollDataLoading,
    isFetching: isScrollDataFetching,
    refetch,
  } = useFetch({
    name: ['pageLayoutData', router?.isReady],
    fn: () => fetchHistoryList(),
  });
  const fetchHistoryDetails = async (sessionId: string) => {
    if (!sessionId) return;
    const res = await FetchApi(GET_HISTORY_DETAILS + sessionId, 'GET', {
      // Authorization: `Bearer ${localStorage.getItem('token')}`,
      Authorization: `Basic b2F1dGhfY2xpZW50X2lkOnNlY3JldC1hcHA=`,
    });
    return res;
  };

  const {
    data: historyDetails,
    isLoading: isHistoryDetailsLoading,
    isFetching: isHistoryDetailsFetching,
  } = useFetch({
    name: ['historyDetails', sessionHistoryDetails],
    fn: () => fetchHistoryDetails(sessionHistoryDetails?.sessionId),
  });

  useEffect(() => {
    if (!historyDetails?.payload) {
      setSessionHistoryDetails(null);
    }
  }, [historyDetails]);
  const searchHandle = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e!.target!.value?.toLocaleLowerCase());
  };

  if (
    isScrollDataLoading ||
    isScrollDataFetching ||
    isHistoryDetailsLoading ||
    isHistoryDetailsFetching
  ) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <Loader />
      </div>
    );
  }
  return (
    <>
      <Head>
        <title>{META_TITLE.HISTORY}</title>
      </Head>
      <GlobalTemplate
        meta={null}
        showHeader={!sessionHistoryDetails}
        pageTitle={''}
        className={'!m-0 !p-0'}
        headerBgColor={'bg-blue-900'}
        hideNavBar={!!sessionHistoryDetails}
        tColor="text-white-0"
        isShowTabHidden={true}
        img={BillFetchSvg}
        limit={false}
      >
        <div className="flex h-full flex-col bg-white-300">
          {historyDetails?.payload ? (
            <HistoryDetails
              historyDetails={historyDetails?.payload}
              sessionHistoryDetails={sessionHistoryDetails}
              setSessionHistoryDetails={setSessionHistoryDetails}
              setSearchValue={setSearchValue}
            />
          ) : (
            <div className={`${bottomSheet ? 'opacity-25' : ''} bg-white-0`}>
              <div className="sticky top-0 flex gap-2 bg-white-0 p-4">
                <div className="w-full">
                  <SearchInput
                    SearchIcon={LensIcon}
                    placeholder={'Search....'}
                    handleOnChange={searchHandle}
                    className="rounded-full border border-custom-g4 !bg-white-0"
                    inputClass="!bg-white-0"
                  />
                </div>
                <Image
                  src={FilterSvg}
                  alt="FilterSvg"
                  className="h-10 w-8"
                  onClick={() => setBottomSheet(!bottomSheet)}
                />
              </div>
              <div className="flex flex-col gap-2 px-4 text-sm">
                {scrollData?.payload?.length
                  ? scrollData?.payload
                      ?.filter((data: any) =>
                        data?.cn?.toLocaleLowerCase()?.includes(searchValue)
                      )
                      ?.map((data: any) => (
                        <div
                          onClick={() => setSessionHistoryDetails(data)}
                          key={data?.id}
                          className="flex items-center justify-between gap-2 rounded-lg bg-white-0 p-2"
                        >
                          <img
                            src={`https://static.mobikwik.com/appdata/operator_icons/op${data?.op}.png`}
                            alt="JvnlLogo"
                            className="size-10 rounded-full border border-custom-g2 object-cover p-1"
                          />
                          <div className="w-full">
                            <div className="flex w-full justify-between">
                              <div className="flex flex-col justify-between font-medium text-gray-0">
                                <header className="text-xxs capitalize">
                                  {data?.subTy}
                                </header>
                                <header className="font-semibold text-custom-b2">
                                  {data?.cn || '9580107870'}
                                </header>
                              </div>
                              <header className="text-sm font-normal text-custom-b2">
                                ₹{data?.amount}
                              </header>
                            </div>
                            <div className="flex items-center justify-between">
                              <header className="mt-2 text-xxs">
                                {moment(data?.creationDate).format(
                                  'DD-MM-YYYY, hh:mm A'
                                )}
                              </header>
                              {/* <div className="flex items-center gap-2">
                            <header className="text-xs text-gray-0">
                              {data?.cardType}
                            </header>
                            {Icons[data?.cardType] && (
                              <div className="h-6 w-6 rounded-full border border-custom-g2 bg-white-0">
                                <Image
                                  src={Icons[data?.cardType]}
                                  alt="icon"
                                  height={24}
                                  width={24}
                                  className="object-cover p-1"
                                />
                              </div>
                            )}
                          </div> */}

                              <p
                                className={`!m-0 text-xxs font-normal ${getStatusColor(
                                  data?.status
                                )}`}
                              >
                                {data?.status ? capitalize(data?.status) : ''}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))
                  : ''}
              </div>
            </div>
          )}
        </div>
      </GlobalTemplate>
      {bottomSheet && (
        <div className="absolute left-0 top-0 z-50 h-screen w-full bg-black-10 bg-opacity-50">
          <div className="fixed bottom-0 left-0 w-full">
            <BottomSheet
              heading="Filter"
              toggleSupplierModal={() => setBottomSheet(!bottomSheet)}
            >
              <div className="flex flex-col px-4 py-0 text-black-10">
                <div className="flex gap-5 px-5">
                  {['Mobile No./CN', 'Reference Id'].map((ele, i) => (
                    <label
                      key={i}
                      className="flex cursor-pointer items-center space-x-2 text-sm font-medium"
                    >
                      <input
                        type="radio"
                        name="complaintType"
                        value={ele}
                        checked={selectedOption === ele}
                        onChange={() => setSelectedOption(ele)}
                        className="size-4 border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span>{ele}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex gap-5 py-4">
                <div className="flex flex-col gap-2 p-4 px-5">
                  <label className="flex cursor-pointer items-center space-x-2 text-sm font-medium">
                    From Date
                  </label>
                  <input
                    type="date"
                    name="from_date"
                    value={startDate}
                    className="rounded border border-solid border-black-10 p-2 text-xs text-black-10 focus:ring-blue-500"
                    onChange={(e) => setStartDate(e.target.value)}
                  />
                </div>
                <div className="flex flex-col gap-2 p-4 px-5">
                  <label className="flex cursor-pointer items-center space-x-2 text-sm font-medium">
                    To Date
                  </label>
                  <input
                    type="date"
                    name="to_date"
                    value={toDate}
                    className="rounded border border-solid border-black-10 p-2 text-xs text-black-10 focus:ring-blue-500"
                    onChange={(e) => setToDate(e.target.value)}
                  />
                </div>
              </div>

              <div className="z-[799] mb-5 flex flex-col gap-3 px-4">
                <div
                  className={`mb-4 flex h-10 w-full flex-col justify-center rounded border border-solid border-black-10 p-3 ${
                    textValue ? 'py-1' : ''
                  }`}
                >
                  <input
                    className={`z-[799] w-full text-xs outline-none placeholder:text-xs placeholder:text-gray-1000`}
                    type="text"
                    placeholder={`${selectedOption}   *`}
                    id={'data'}
                    value={textValue}
                    autoFocus
                    onChange={(e) => setTextValue(e.target.value)}
                  />
                </div>

                <Button
                  ctaText={'Submit'}
                  position={'sticky'}
                  onClick={() => {
                    // if (!startDate || !toDate) return;
                    refetch();
                    setBottomSheet(false);
                    setSearchValue('');
                  }}
                />
              </div>
            </BottomSheet>
          </div>
        </div>
      )}
    </>
  );
};

export default History;
