import moment from 'moment';
import type { GetServerSideProps } from 'next';
import { useRouter } from 'next/router';
import React, { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';

import Button from '@/components/button';
import Calendar from '@/components/calendar';
import CommonModal from '@/components/commonModal';
import IndeterminateCheckbox from '@/components/indeterminateCheckbox';
import Loader from '@/components/loader';
import MultiSelect from '@/components/multiSelect';
import redirectIfNoToken from '@/components/redirectIfNoToken';
import RepaymentDetail from '@/components/repaymentDetail';
import SimpleSelect from '@/components/simpleSelect';
import Table from '@/components/table';
import useEasebuzzLoadScript from '@/hooks/useLoadScript';
import useNewHttp from '@/hooks/useNewHttp';
import useWindowDimensions from '@/hooks/useWindowDimensions';
import GlobalTemplate from '@/templates/GlobalTemplate';
import {
  APICONSTANT,
  GET_MULTI_PAYMENT_PG,
  UPDATE_INVOICE_PAYMENT,
} from '@/utils/APIConstant';
import { pendingLoansOptions } from '@/utils/constants';
import { formatCurrency, getStatusColor, getStatusWords } from '@/utils/helper';

interface CashfreeInstance {
  checkout: (options: {
    paymentSessionId: string;
    returnUrl: string;
  }) => Promise<{ error?: any; redirect?: any }>;
}

let cashfree: CashfreeInstance;

const Repayment = () => {
  const router = useRouter();
  const { windowDimensions } = useWindowDimensions();

  useEasebuzzLoadScript(process.env.NEXT_PUBLIC_EASEBUZZ_PG_SCRIPT);
  const [checked, setChecked] = useState(false);
  const [selectedInvoices, setSelectedInvoices] = useState<string[] | []>([]);
  const [errorGet, sendGetRequest] = useNewHttp();
  const [loader, setLoader] = useState(false);
  const [apiData, setApiData] = useState([]);
  const [loadData, setLoadData] = useState([]);
  const [showMultiSelect, setShowMultiSelect] = useState(false);
  const [pageIndex, setPageIndex] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [pendingStartDate, setPendingStartDate] = useState(0);
  const [pendingEndDate, setPendingEndDate] = useState(0);
  const [submmitedInvoiceStatus, setSubmmitedInvoiceStatus] = useState('');

  const [hasNextPage, setNextPageState] = useState(true);
  const [currentPage, setCurrentPage] = useState(0);
  const [tablePage, setTablePage] = useState(0);
  const [tableData, setTableData] = useState([]);
  const [tableTotalPage, setTableTotalPage] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const firstUpdate = useRef(true);
  const [selectedColumns, setSelectedColumns] = useState([]);
  const [enachStartDate, setEnachStartDate] = useState(0);
  const [enachEndDate, setEnachEndDate] = useState(0);
  const [totalData, setTotalData] = useState([]);
  // const [amountForMultiInvoices, setAmountForMultiInvoices] = useState(0);
  const [errorGetToPg, sendGetRequestToPg] = useNewHttp();
  const [bottomSheet, setBottomSheet] = useState(false);
  const [errorGetMultiPg, sendGetMultiPg] = useNewHttp();
  const [multiPgOrder, setMultiPgOrder] = useState();
  const [errorCouponPatch, sendCopuponPatch] = useNewHttp();

  const {
    register,
    reset,
    formState: { errors },
    handleSubmit,
  } = useForm({ mode: 'all' });

  const [columnData, setColumnData] = useState([
    {
      id: 'selection',

      Header: '',
      Cell: ({ row }: any) => (
        <IndeterminateCheckbox
          {...row.getToggleRowSelectedProps()}
          disabled={!row.original.pgEnable}
        />
      ),
    },
    {
      Header: 'Loan Id',
      accessor: 'loan_id',
      Cell: ({ value }: any) => (
        <div
          className="cursor-pointer whitespace-nowrap underline-offset-8 hover:underline"
          onClick={() => {
            router.push(`repayment/${value}`);
          }}
        >
          {value}
        </div>
      ),
    },
    // {
    //   Header: 'Name',
    //   accessor: 'name',
    //   Cell: ({ value }: any) => (
    //     <div className='group relative whitespace-nowrap'>
    //       <div className='pointer-events-none w-44 overflow-hidden truncate'>
    //         {value}
    //       </div>
    //       <div className='absolute top-[-10px] left-0 z-50 -ml-2 hidden rounded border border-gray-300 bg-white-0 p-2  group-hover:block'>
    //         {value}
    //       </div>
    //     </div>
    //   ),
    // },
    {
      Header: 'Invoice Id',
      accessor: 'invoiceId',
      Cell: ({ value }: any) => (
        <div className="whitespace-nowrap">{value}</div>
      ),
    },
    {
      Header: 'Invoice No.',
      accessor: 'invoiceNumber',
      Cell: ({ value }: any) => (
        <div className="whitespace-nowrap">{value}</div>
      ),
    },
    {
      Header: 'Invoice Date',
      accessor: 'invoiceDate',
      Cell: ({ value }: any) => (
        <div className="whitespace-nowrap">{value}</div>
      ),
    },
    {
      Header: 'Invoice Payment date',
      accessor: 'inPaymentDate',
      Cell: ({ value }: any) => (
        <div className="whitespace-nowrap">{value}</div>
      ),
    },
    {
      Header: 'Invoice Amount',
      accessor: 'price',
      Cell: ({ value }: any) => (
        <div className="whitespace-nowrap">{value}</div>
      ),
    },
    {
      Header: 'Due Amt.',
      accessor: 'dueAmt',
      Cell: ({ value }: any) => (
        <div className="whitespace-nowrap">{value}</div>
      ),
    },
    {
      Header: 'Enach Scheduled',
      accessor: 'due_at',
      Cell: ({ value }: any) => (
        <div className="whitespace-nowrap">{value}</div>
      ),
    },
    // {
    //   Header: 'Created',
    //   accessor: 'created',
    //   Cell: ({ value }: any) => (
    //     <div className='whitespace-nowrap'>{value}</div>
    //   ),
    // },
    {
      Header: 'Payment Status',
      accessor: 'paymentStatus',
      Cell: ({ row, value }: any) => (
        <div
          className={`whitespace-nowrap ${getStatusColor(
            row?.original?.status
          )}`}
        >
          {value}
        </div>
      ),
    },
    {
      Header: 'Action',
      accessor: 'action',
      Cell: ({ row }: any) => (
        <div
          className={`tooltip cursor-pointer whitespace-nowrap`}
          data-tip={`Make Payment`}
        >
          {row?.original?.pgEnable && (
            <div
              onClick={() =>
                payNowHandler(
                  row?.original?.pgOrder,
                  row?.original?.pgOrder?.amount
                )
              }
              className="cursor-pointer rounded bg-green-0 p-2 text-sm font-medium text-white-0"
            >
              Pay
            </div>
          )}
        </div>
      ),
    },
    {
      Header: 'Status',
      accessor: 'status',
      show: false,
      Cell: ({ value }: any) => (
        <div className="whitespace-nowrap">{value}</div>
      ),
    },
    {
      Header: ' Enach Amount',
      accessor: 'enachAmt',
      show: false,
      Cell: ({ value }: any) => (
        <div className="whitespace-nowrap">{value}</div>
      ),
    },
    {
      Header: 'Repayment Duration',
      accessor: 'repaymentDuration',
      show: false,
      Cell: ({ value }: any) => (
        <div className="whitespace-nowrap">{value}</div>
      ),
    },
  ]);
  const getHiddenColumnId = () => {
    return columnData
      .filter((column) => ('show' in column ? !column.show : null))
      .map((column) => column.accessor);
  };

  useEffect(() => {
    if (errorGet) setLoader(false);
  }, [errorGet]);

  async function getPatchRes(data) {
    setLoader(false);
    if (data?.payload === null) {
      toast.success('Payment done successfully.');
    } else toast.error('Payment failed. Please try again.');
  }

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
    if (router.query?.status === 'success') {
      const newBody = {
        pgName: 'ZEAL',
        pgOrderId: router.query?.pgOrderId,
        pgSessionId: router.query?.pgSessionId,
      };
      setLoader(true);
      sendCopuponPatch?.(UPDATE_INVOICE_PAYMENT, 'PATCH', newBody, getPatchRes);
    }
  }, [router.isReady]);

  useEffect(() => {
    if (apiData) {
      const newData = apiData?.map((obj) => {
        return {
          loan_id: obj?.id || '----',
          price: `Rs ${formatCurrency(obj?.amount)}` || '---',
          name: obj?.supplierName || '---',
          due_at: moment(obj?.enachScheduledAt).format('DD-MM-YYYY') || '---',
          created: moment(obj.creationDate).format('DD-MM-YYYY') || '---',
          status: obj.status || '---',
        };
      });
      setLoadData([...newData]);
      return;
    }
    setLoadData(apiData);
  }, [apiData]);

  const loadPageData = async (pageNumber: number, setNextPageState: any) => {
    const data = await sendGetRequest?.(
      `${APICONSTANT.LOAN_DETAILS}${localStorage.getItem(
        'id'
      )}&size=20&page=${pageNumber}`,
      'GET',
      null,
      null,
      null,
      null,
      null,
      true,
      false
    );
    if (currentPage >= data?.payload?.totalPages) {
      setNextPageState(false);
    }
    return Promise.resolve(data?.payload?.content || []);
  };

  const _loadNextPage = async (...args) => {
    try {
      setLoader(true);
      const data = await loadPageData(currentPage, setNextPageState);

      setLoader(false);
      setCurrentPage(currentPage + 1);
      if (data?.length) {
        // @ts-ignore
        setApiData((prevList) => [...prevList, ...data]);
      }
    } catch (err) {}
  };

  const getTableData = async (apiRes) => {
    const res = await apiRes;

    if (res?.payload) {
      const content = res?.payload?.content;
      const newData = content?.map((obj) => {
        return {
          loan_id: obj?.id || '----',
          price: `Rs ${formatCurrency(obj?.amount)}` || '---',
          name: obj?.supplierName || '---',
          due_at: moment(obj?.enachScheduledAt).format('DD-MM-YYYY') || '---',
          created: moment(obj.creationDate).format('DD-MM-YYYY') || '---',
          status: obj.status || '---',
          invoiceId: obj?.invoiceId || '---',
          dueAmt: `Rs ${formatCurrency(obj?.totalPayableAmount)}` || '---',
          inPaymentDate:
            moment(obj?.invoicePaymentDate).format('DD-MM-YYYY') || '---',
          repaymentDuration: obj?.recursivePaymentDuration || '---',
          enachAmt: `Rs ${formatCurrency(obj?.amount)}` || '---',
          paymentStatus: obj?.status ? getStatusWords(obj?.status) : '---',
          pgEnable: obj?.pgEnable,
          pgOrder: obj?.pgOrder,
          invoiceDate: obj?.invoiceDate
            ? moment(obj?.invoiceDate).format('DD-MM-YYYY')
            : '----',
          invoiceNumber: obj?.invoiceNumber || '--',
        };
      });

      setTableData(newData);
      setTableTotalPage(res?.payload?.totalPages);
      setTotalElements(res?.payload?.totalElements);
      setTotalData(res?.payload?.content);
    }
    setLoader(false);
  };

  useEffect(() => {
    setLoader(true);
    const repaymentTableUrl = `${
      APICONSTANT.LOAN_DETAILS +
      (router?.query?.userId || localStorage.getItem('id'))
    }&page=${tablePage}&query=${searchQuery}&status=${submmitedInvoiceStatus}`;
    sendGetRequest?.(repaymentTableUrl, 'GET', null, getTableData);
  }, [
    tablePage,
    pendingStartDate,
    pendingEndDate,
    enachStartDate,
    enachEndDate,
    searchQuery,
    submmitedInvoiceStatus,
  ]);

  useEffect(() => {
    if (firstUpdate.current) {
      _loadNextPage();
      firstUpdate.current = false;
    }
  }, []);

  const searchHandle = (e: { target: { value: any } }) => {
    setPageIndex(0);
    setSearchQuery(e.target.value.toUpperCase().trim());
  };
  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setPageIndex(0);
    if (e.target.value === 'all') {
      setSubmmitedInvoiceStatus('');
      return;
    }
    setSubmmitedInvoiceStatus(e.target.value);
  };

  const onCheckHandeler = (
    e: React.ChangeEvent<HTMLInputElement>,
    id: string
  ) => {
    setChecked(e.target.checked);
    switch (e.target.checked) {
      case true:
        setSelectedInvoices([...selectedInvoices, id]);
        break;
      case false:
        const newSelectedItems = selectedInvoices.filter((ele) => {
          return ele !== id;
        });
        setSelectedInvoices(newSelectedItems);
        break;
      default:
        break;
    }
  };

  const compareDates = (date: number) => {
    const dueDate = new Date(date);
    const today = new Date();

    if (dueDate >= today) {
      return true;
    }
    return false;
  };

  const dateDifference = (date: number) => {
    const dueDate = new Date(date);
    const today = new Date();
    let diffTime;

    if (dueDate >= today) {
      diffTime = dueDate.valueOf() - today.valueOf();
    } else diffTime = today.valueOf() - dueDate.valueOf();

    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  React.useEffect(() => {
    setTimeout(() => {
      cashfree = Cashfree({
        mode: 'production', // or production
      });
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

  const payNowHandler = async (pgOrderOld, newamount) => {
    const pgOrder = { ...pgOrderOld };
    pgOrder.amount = newamount;

    setLoader(true);
    const paymentInitRes = await sendGetRequestToPg?.(
      `${APICONSTANT.PAYMENTSAPI}`,
      'POST',
      pgOrder,
      null,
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
          // orderId: paymentInitRes?.payload?.orderId,
          paymentSessionId: paymentInitRes?.payload?.pgSessionId,
          returnUrl: `${window.location.origin}/repayment-payment-details?pgName=CASH_FREE&pgSessionId=${paymentInitRes?.payload?.pgSessionId}&orderId={order_id}`,
        };
        setLoader(false);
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
      setLoader(false);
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
      // if (window.flutter_inappwebview) {
      //   console.info('This is running inside flutter view');
      //   callFlutterHandlers({
      //     link: `/initiate-payment?transactionId=${paymentInitRes?.payload?.key}&pgOrderId=${paymentInitRes?.payload?.orderId}&pgSessionId=${paymentInitRes?.payload?.pgSessionId}&history=${router.pathname}`,
      //   });
      //   return;
      // }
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
          setLoader(false);
          if (response?.payload === null) return;
          const newBody = {
            pgName: 'ZEAL',
            pgOrderId: paymentInitRes?.payload?.orderId,
            pgSessionId: paymentInitRes?.payload?.pgSessionId,
          };
          if (response?.status === 'success') {
            setLoader(true);
            sendCopuponPatch?.(
              UPDATE_INVOICE_PAYMENT,
              'PATCH',
              newBody,
              getPatchRes
            );
          } else {
            setLoader(false);
            toast.error(
              response?.message ||
                'Payment process incomplete. Please try again.'
            );
          }
        },
        theme: '#24091',
      };
      easebuzzCheckout.initiatePayment(options);
    }
  };

  const onBottomSheetHandeler = async () => {
    if (!selectedInvoices.length) return;
    setLoader(true);
    async function getRes(apiData) {
      if (apiData?.payload) {
        setBottomSheet(true);
        reset({ totalamountvalue: apiData?.payload?.amount });
        setMultiPgOrder(apiData?.payload);
      }
      setLoader(false);
    }
    const currentDate = new Date();
    const paymentDate = currentDate.getTime();
    await sendGetMultiPg?.(
      GET_MULTI_PAYMENT_PG,
      'POST',
      {
        invoiceId: selectedInvoices,
        paymentDate,
      },
      getRes
    );
  };

  // useEffect(() => {
  //   if (!apiData?.length || !selectedInvoices?.length) return;

  //   const filteredObjects = apiData.filter((obj) =>
  //     selectedInvoices.includes(obj?.invoiceId)
  //   );
  //   const totalPayableAmount = filteredObjects.reduce(
  //     (total, obj) => total + obj?.totalDueAmount,
  //     0
  //   );
  //   setAmountForMultiInvoices(totalPayableAmount);
  // }, [apiData, selectedInvoices]);

  return (
    <>
      {/* FOR DESKTOP VIEW */}
      {windowDimensions?.width >= 768 ? (
        <div className="relative hidden sm:block">
          {loader && (
            <div className="flex h-screen content-center items-center justify-center">
              <Loader />
            </div>
          )}

          <div
            className={`border border-gray-g7 px-8 py-6 ${
              loader && 'opacity-30'
            }`}
          >
            {apiData?.length === 0 && !loader ? (
              <div className="flex h-[55vh] items-center justify-center px-12">
                <div className=" flex flex-col items-center space-y-11">
                  <div className="flex flex-col items-center">
                    <img
                      className="h-32 w-32"
                      src="/repayment-icon.svg"
                      alt="repayment"
                    />
                    <div className="p-2 text-center text-3xl  tracking-wider text-gray-g3">
                      No Repayment Found
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <>
                <div className="flex justify-between gap-10">
                  <div className="grow">
                    <Calendar
                      startDate={pendingStartDate}
                      endDate={pendingEndDate}
                      setStartDate={setPendingStartDate}
                      setEndDate={setPendingEndDate}
                      placeholder="Payment Date"
                      left={'!left-96 !top-52'}
                    />
                  </div>
                  <div className="grow">
                    <Calendar
                      startDate={enachStartDate}
                      endDate={enachEndDate}
                      setStartDate={setEnachStartDate}
                      setEndDate={setEnachEndDate}
                      placeholder="Enach Date"
                      left={'!left-96 !top-52'}
                    />
                  </div>
                  <div className="w-48 grow">
                    <SimpleSelect
                      placeholder="Status"
                      options={pendingLoansOptions}
                      handleSelectChange={handleSelectChange}
                      value={submmitedInvoiceStatus}
                    />
                  </div>
                  <div className="w-48 grow">
                    <Button
                      type="Primary"
                      ctaText="Pay"
                      className={`${
                        !selectedInvoices.length
                          ? 'border-gray-0 bg-gray-0 hover:bg-gray-0'
                          : 'border-green-0 bg-green-0 hover:bg-green-0'
                      }`}
                      position="relative"
                      onClick={onBottomSheetHandeler}
                    />
                  </div>
                </div>
                {showMultiSelect && (
                  <div className="mt-4 flex justify-end">
                    <MultiSelect
                      selectedColumns={selectedColumns}
                      setSelectedColumns={setSelectedColumns}
                      columnData={columnData}
                      setColumnData={setColumnData}
                    />
                  </div>
                )}
                <Table
                  columns={columnData}
                  data={tableData || ['']}
                  setPageIndex={setTablePage}
                  pageCount={tableTotalPage}
                  totalElements={totalElements}
                  hiddenColumns={getHiddenColumnId()}
                  searchHandle={searchHandle}
                  hideEnteryChange={true}
                  totalData={totalData}
                  showToggleColumn={true}
                  toggleColumn={() => setShowMultiSelect(!showMultiSelect)}
                  setSelectedData={setSelectedInvoices}
                />
                {bottomSheet && (
                  <CommonModal
                    setModal={() => setBottomSheet()}
                    heading="Payment Details"
                    width="500px"
                  >
                    <div className="my-4 flex flex-col gap-2">
                      <div className="flex justify-between text-sm font-bold">
                        Payment Type:
                        <span className="font-normal">
                          {multiPgOrder?.paymentType || '---'}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm font-bold">
                        Total Amount:
                        <span className="font-normal">
                          {multiPgOrder?.amount
                            ? `Rs. ${formatCurrency(multiPgOrder?.amount)}`
                            : '---'}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm font-bold">
                        Lender Id:
                        <span className="font-normal">
                          {multiPgOrder?.lenderId || '---'}
                        </span>
                      </div>
                      <h1 className="text-black text-base font-extrabold">
                        Invoices Data
                      </h1>
                      {multiPgOrder?.invoiceDetails.map((ele, i) => {
                        return (
                          <div
                            key={i}
                            className="rounded border border-dashed border-gray-g8 p-3"
                          >
                            <div className="flex justify-between text-sm font-bold">
                              Invoice id:
                              <span className="font-normal">
                                {ele.invoiceId || '---'}
                              </span>
                            </div>
                            <div className="flex justify-between text-sm font-bold">
                              Total Amount Payable:
                              <span className="font-normal">
                                {ele.totalAmtPayable
                                  ? `Rs. ${formatCurrency(ele.totalAmtPayable)}`
                                  : '---'}
                              </span>
                            </div>
                            <div className="flex justify-between text-sm font-bold">
                              Principal Amount:
                              <span className="font-normal">
                                {ele.principal
                                  ? `Rs. ${formatCurrency(ele.principal)}`
                                  : '---'}
                              </span>
                            </div>
                            <div className="flex justify-between text-sm font-bold">
                              Interest:
                              <span className="font-normal">
                                {ele.interest || '---'}
                              </span>
                            </div>
                            <div className="flex justify-between text-sm font-bold">
                              Penal Amount:
                              <span className="font-normal">
                                {ele.penal
                                  ? `Rs. ${formatCurrency(ele.penal)}`
                                  : '---'}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <form
                      onSubmit={(e) => {
                        handleSubmit((data) =>
                          payNowHandler(multiPgOrder, data.totalamountvalue)
                        )(e);
                      }}
                    >
                      <input
                        type="number"
                        className={`w-full rounded border border-solid leading-5 placeholder:text-gray-0 ${
                          errors.totalamountvalue
                            ? 'border-[#FF0000]'
                            : 'border-gray-0'
                        } text-black p-3 text-base outline-none`}
                        placeholder={'Enter Total Amount'}
                        id={'totalamountvalue'}
                        onWheel={(e: React.ChangeEvent<HTMLInputElement>) =>
                          e.target.blur()
                        }
                        {...register('totalamountvalue', {
                          required: 'Total amount is required',
                          max: {
                            value: multiPgOrder.amount,
                            message: `Amount can't exceed ${multiPgOrder.amount}`,
                          },
                          min: {
                            value: Math.round(multiPgOrder.amount / 2),
                            message: `Amount can't less than ${Math.round(
                              multiPgOrder.amount / 2
                            )}`,
                          },
                        })}
                        disabled // Have to remove this to enable part payment
                      />
                      {errors.totalamountvalue && (
                        <p className="mt-1 text-sm text-red-500">
                          {errors?.totalamountvalue?.message}
                        </p>
                      )}

                      <Button
                        type={'submit'}
                        ctaText={'Pay'}
                        position={true}
                        className={'mt-4'}
                      />
                    </form>
                  </CommonModal>
                )}
              </>
            )}
          </div>
        </div>
      ) : (
        <div className="block sm:hidden">
          <GlobalTemplate
            meta={null}
            tColor={'#000000'}
            pageTitle={'Repayment'}
            showHeader={true}
            apiData={apiData?.length}
          >
            {loader && !apiData?.length ? (
              <div className="flex items-center justify-center pt-60">
                <Loader />
              </div>
            ) : (
              <>
                {apiData?.length === 0 ? (
                  <div className="flex h-[55vh] items-center justify-center px-12">
                    <div className="mt-[40%] flex flex-col items-center space-y-11">
                      <div className="flex flex-col items-center">
                        <img
                          className="h-14 w-14"
                          src="/repayment-icon.svg"
                          alt="repayment"
                        />
                        <div className="p-2 text-center text-sm font-semibold tracking-wider text-gray-g3">
                          No Repayment Found
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <RepaymentDetail
                    apiData={apiData}
                    hasNextPage={hasNextPage}
                    loadNextPage={_loadNextPage}
                    checked={checked}
                    onCheckHandeler={onCheckHandeler}
                    selectedInvoices={selectedInvoices}
                    compareDates={compareDates}
                    dateDifference={dateDifference}
                    payNowHandler={payNowHandler}
                    onBottomSheetHandeler={onBottomSheetHandeler}
                    multiPgOrder={multiPgOrder}
                    bottomSheet={bottomSheet}
                    setBottomSheet={setBottomSheet}
                    setMultiPgOrder={setMultiPgOrder}
                    register={register}
                    errors={errors}
                    handleSubmit={handleSubmit}
                  />
                )}
              </>
            )}
          </GlobalTemplate>
        </div>
      )}
    </>
  );
};

export default Repayment;

export const getServerSideProps: GetServerSideProps = async (context) => {
  return redirectIfNoToken(context);
};
