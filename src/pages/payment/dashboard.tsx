import type { GetServerSideProps } from 'next';
import Image from 'next/image';
import { useRouter } from 'next/router';
import React, { useEffect, useMemo, useState } from 'react';

import { ColumnChart } from '@/components/Charts';
import Loader from '@/components/loader';
import redirectIfNoToken from '@/components/redirectIfNoToken';
import Table from '@/components/table';
import { useFetch } from '@/hooks/useFetch';
import InvoiceCompletedIcon from '@/public/invoiceCompleted.svg';
import InvoiceRemainingIcon from '@/public/invoiceRemaing.svg';
import InvoiceSentIcon from '@/public/invoiceSent.svg';
import PaidInvoiceIcon from '@/public/paidInvoice.svg';
import TotalInvoiceIcon from '@/public/totalInvoice.svg';
import TotalTransactionIcon from '@/public/totalTransaction.svg';
import UnpaidInvoiceIcon from '@/public/unpaidInvoice.svg';
import { VenderApis } from '@/utils/APIConstant';
import FetchApi from '@/utils/FetchApi';
import { formatCurrency } from '@/utils/helper';
import { attachParams } from '@/utils/urlHelper';

const countCards = [
  {
    Icons: TotalInvoiceIcon,
    heading: 'Total Invoice',
    className: 'from-[#8CABFF] to-[#5883F8]',
  },
  {
    Icons: PaidInvoiceIcon,
    heading: 'Paid Invoice',
    className: 'from-[#48F063] to-[#35C64C]',
  },
  {
    Icons: UnpaidInvoiceIcon,
    heading: 'Unpaid Invoice',
    className: 'from-[#F1CC86] to-[#DEAE52]',
  },
];
const transactionsCards = [
  {
    icon: TotalTransactionIcon,
    heading: 'Total Transactions',
  },
  { icon: InvoiceSentIcon, heading: 'Invoice Initiated' },
  { icon: InvoiceCompletedIcon, heading: 'Invoice Paid' },
  { icon: InvoiceRemainingIcon, heading: 'Invoice Remaining' },
];

const Dashboard = () => {
  const router = useRouter();
  const [pageIndex, setPageIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [entries, setEntries] = useState(10);

  const [loader, setLoader] = useState(true);
  const [expenseData, setExpenseData] = useState([]);
  const [invoiceAmtData, setInvoiceAmtData] = useState([]);
  const [invoiceCountData, setInvoiceCountData] = useState([]);

  const columnData = useMemo(
    () => [
      {
        Header: 'Id',
        accessor: 'id',
        Cell: ({ value }: any) => (
          <div className="cursor-pointer whitespace-nowrap hover:underline">
            {value}
          </div>
        ),
      },
      {
        Header: 'Transaction Id',
        accessor: 'transactionId',
        Cell: ({ value }: any) => (
          <div className="cursor-pointer whitespace-nowrap hover:underline">
            {value}
          </div>
        ),
      },
      {
        Header: 'Invoice Id',
        accessor: 'invoiceIds',
        Cell: ({ value }: any) => (
          <div className="cursor-pointer whitespace-nowrap hover:underline">
            {value ? value?.join(', ') : '---'}
          </div>
        ),
      },
      {
        Header: 'Amount',
        accessor: 'amount',
        Cell: ({ value }: any) => (
          <div className="cursor-pointer whitespace-nowrap hover:underline">
            {value}
          </div>
        ),
      },
      // {
      //   Header: 'Card',
      //   accessor: 'card',
      //   Cell: ({ value }: any) => (
      //     <div className='cursor-pointer whitespace-nowrap hover:underline'>
      //       {value}
      //     </div>
      //   ),
      // },
      {
        Header: 'Status',
        accessor: 'status',
        Cell: ({ value }: any) => (
          <div className="cursor-pointer whitespace-nowrap hover:underline">
            {value}
          </div>
        ),
      },
    ],
    []
  );

  const fetchApiData = async (apiUrl: string) => {
    const userId = localStorage.getItem('id') || router.query?.userId;
    const token = localStorage.getItem('token');

    return FetchApi(`${apiUrl}?userId=${userId}`, 'GET', {
      Authorization: `Bearer ${token}`,
    });
  };

  const fetchMonthlyExpenses = () =>
    fetchApiData(VenderApis?.DASHBOARD_MONTHLY_EXPENSE);
  const fetchInvoiceAmount = () =>
    fetchApiData(VenderApis?.DASHBOARD_INVOICE_AMOUNT);
  const fetchInvoiceCount = () =>
    fetchApiData(VenderApis?.DASHBOARD_INVOICE_COUNT);

  const checkStatus = (response: { status: string }) =>
    response.status === 'fulfilled';

  const getDashboardData = async () => {
    if (!router.isReady) return;

    try {
      const [expenseRes, invoiceAmtRes, invoiceCountRes] =
        await Promise.allSettled([
          fetchMonthlyExpenses(),
          fetchInvoiceAmount(),
          fetchInvoiceCount(),
        ]);

      setExpenseData(checkStatus(expenseRes) ? expenseRes?.value?.payload : []);
      setInvoiceAmtData(
        checkStatus(invoiceAmtRes) ? invoiceAmtRes?.value?.payload : []
      );
      setInvoiceCountData(
        checkStatus(invoiceCountRes) ? invoiceCountRes?.value?.payload : []
      );
    } finally {
      setLoader(false);
    }
  };

  useEffect(() => {
    if (!router.isReady) return;
    getDashboardData();
  }, [router.isReady]);

  const fetchData = async (
    pageSize: number,
    page: number,
    query: string,
    userId: string
  ) => {
    if (!router?.isReady) return;
    const invoiceUrl = attachParams(
      VenderApis?.DASHBOARD_SEARCH_PREVIOUS_TRANSACTION,
      {
        size: pageSize,
        page,
        query,
        userId,
        sort: 'creationDate,DESC',
      }
    );
    const resData = await FetchApi(invoiceUrl.href, 'GET', {
      Authorization: `Bearer ${localStorage.getItem('token')}`,
    });
    if (resData?.message) {
      throw Error(resData?.message);
    }

    return resData;
  };

  const {
    data: transactionData,
    isLoading: transactionDataLoading,
    isFetching: isTransactionDataFetching,
    isError: isErrorTransactionData,
    refetch: refetchTransactionData,
  } = useFetch({
    name: ['transactionData', pageIndex, searchQuery, entries, router?.isReady],
    fn: () =>
      fetchData(
        entries,
        pageIndex,
        searchQuery,
        (router?.query?.userId || localStorage.getItem('id')) as string
      ),
  });

  const searchHandle = (e) => {
    setSearchQuery(e.target.value?.trim());
  };

  if (loader) {
    return (
      <div className="flex h-[700px] items-center justify-center">
        <Loader />
      </div>
    );
  }
  return (
    <>
      <div className="flex flex-wrap justify-between">
        {countCards?.map((card, ind) => (
          <div
            key={card?.heading}
            className={`flex items-center gap-4 rounded bg-gradient-to-r p-6 ${
              card?.className || ''
            }`}
          >
            <Image src={card?.Icons} alt="" />
            <div className="text-white-0">
              <header className="text-xl font-semibold">
                {formatCurrency(invoiceCountData[ind]?.data || 0)}
              </header>
              <header>{card?.heading}</header>
            </div>
          </div>
        ))}
      </div>

      {/* card view  */}
      <div className="mt-6 flex gap-6">
        <div className="flex flex-1 flex-col justify-between rounded-xl border bg-blue-900 p-8 text-white-0">
          <div className="flex justify-between gap-3">
            <div>
              <header className="text-xl font-semibold">Rs. xxxxxxxx</header>
              <header className="text-sm">Available Card Balance</header>
            </div>
            <header className="text-3xl font-bold">VISA</header>
          </div>
          <div>
            <header className="text-lg font-semibold">
              XXXX XXXX XXXX XXXX
            </header>
            <header>Card Number</header>
          </div>
        </div>
        <div className="grid flex-1 grid-cols-2 gap-8">
          {transactionsCards?.map((transaction) => (
            <div
              key={transaction?.heading}
              className="col-span-1 flex items-center gap-6 rounded border border-gray-g3 p-6"
            >
              <Image src={transaction?.icon} alt="" />
              <div className="flex flex-col gap-2">
                <header className="text-xl font-semibold text-black-100">
                  {formatCurrency(
                    invoiceAmtData?.find(
                      (invoice) => invoice?.key === transaction?.heading
                    )?.data || 0
                  )}
                </header>
                <header className="text-sm font-light text-gray-0">
                  {transaction?.heading}
                </header>
              </div>
            </div>
          ))}
        </div>
      </div>
      <ColumnChart
        title={'Monthy spend graph'}
        data={expenseData?.map((ele) => ele?.data) || []}
        categories={expenseData?.map((ele) => ele?.key) || []}
        className="my-6 rounded-lg border border-gray-g6 p-4"
      />
      <div className="rounded-lg border border-gray-g6 p-4">
        <div>
          <header className="text-lg font-semibold text-black-100">
            Previous Transactons
          </header>
        </div>
        <Table
          columns={columnData}
          setPageIndex={setPageIndex}
          loading={transactionDataLoading || isTransactionDataFetching}
          data={transactionData?.payload?.content || []}
          pageCount={transactionData?.payload?.totalPages}
          totalElements={transactionData?.payload?.numberOfElements}
          isError={isErrorTransactionData}
          totalData={transactionData?.payload?.totalElements}
          manualPage={pageIndex}
          searchHandle={searchHandle}
          selectedEntery={entries}
          setSelectedEntry={setEntries}
        />
      </div>
    </>
  );
};

export default Dashboard;

export const getServerSideProps: GetServerSideProps = async (context) => {
  return redirectIfNoToken(context);
};
