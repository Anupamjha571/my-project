/* eslint-disable no-nested-ternary */
import moment from 'moment';
import Image from 'next/image';
import type { FC } from 'react';
import React, { useCallback, useMemo, useState } from 'react';
import { useCookies } from 'react-cookie';
import { toast } from 'react-hot-toast';

import Button from '@/components/Button';
import Table from '@/components/Table';
import NewRequest from '@/components/voucher-new-req';
import { useFetch } from '@/hooks/useFetch';
import DownloadIcon from '@/public/download.svg';
import { OrderStatus } from '@/types/enums';
import {
  DOWNLOAD_VOUCHER_BY_ID,
  SEARCH_VOUCHER_ORDER,
  // SYNC_ORDER,
  // SYNC_VOUCHER,
} from '@/utils/APIConstant';
import { CookieNames } from '@/utils/constants';
import FetchApi from '@/utils/FetchApi';
import type { RequestTable } from '@/utils/interfaceConstants';
import { attachParams } from '@/utils/urlHelper';

const Orders: FC<RequestTable> = () => {
  const [cookies] = useCookies(CookieNames);
  const [loader, setLoader] = useState(false);
  const [enteries, setEnteries] = useState(10);
  const [pageIndex, setPageIndex] = useState<number>(0);

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showModal, setShowModal] = useState(false);
  const fetchData = useCallback(
    async (pageSize: number, page: number, query: string) => {
      const anchorUrl = attachParams(SEARCH_VOUCHER_ORDER, {
        size: pageSize,
        page,
        query,
      });
      const resData = await FetchApi(anchorUrl?.href, 'GET', {
        Authorization: `Bearer ${cookies?.token}`,
        orgId: cookies?.orgId || '',
      });
      return resData;
    },
    [cookies]
  );

  const {
    data: orderData,
    isLoading: orderDataLoading,
    isFetching: isOrderDataFetching,
    isError: isErrorOrderData,
    refetch: refetchOrderData,
  } = useFetch({
    name: ['getOrderTableData', pageIndex, searchQuery, enteries],
    fn: () => fetchData(enteries, pageIndex, searchQuery),
  });

  const downloadData = async (txnId: string) => {
    setLoader(true);
    const apiUrl = attachParams(DOWNLOAD_VOUCHER_BY_ID, {
      txnId,
      format: 'csv',
    });

    try {
      const response = await FetchApi(
        apiUrl?.href,
        'GET',
        {
          Authorization: `Bearer ${cookies?.token}`,
          orgId: cookies?.orgId || '',
        },
        '',
        'csvFile'
      );
      const blob = new Blob([response], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `voucher${txnId}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (error: any) {
      toast.error(error.message || 'Download failed');
    } finally {
      setLoader(false);
    }
  };
  // const syncOrder = async (id: any) => {
  //   setLoader(true);
  //   try {
  //     const res = await FetchApi(`${SYNC_ORDER}/${id}`, 'PATCH', {
  //       Authorization: `Bearer ${cookies?.token}`,
  //        orgId: cookies?.orgId || ""
  //     });
  //     if (res?.payload) {
  //       toast.success('Synced!');
  //       refetchOrderData();
  //       setLoader(false);
  //     } else if (res?.errorMessage) {
  //       toast.error(res?.errorMessage);
  //     }
  //   } catch (error: any) {
  //     setLoader(false);
  //     toast.error(error.errorMessage || 'Sync failed');
  //   }
  // };
  const columnData = useMemo(
    () => [
      {
        Header: 'Id',
        accessor: 'id',
        Cell: ({ value }: any) => (
          <div className="w-16 truncate whitespace-nowrap">{value || '-'}</div>
        ),
      },
      // {
      //   Header: 'Order Id',
      //   accessor: 'orderId',
      //   Cell: ({ value }: any) => (
      //     <div className="w-44 truncate whitespace-nowrap">{value || '-'}</div>
      //   ),
      // },
      {
        Header: 'Total Vouchers',
        accessor: 'totalQty',
        Cell: ({ value }: any) => (
          <div className="w-44 truncate whitespace-nowrap">{value ?? '-'}</div>
        ),
      },
      // {
      //   Header: 'Grand Total',
      //   accessor: 'grandTotal',
      //   Cell: ({ value }: any) => (
      //     <div className="w-44 truncate whitespace-nowrap">{value ?? '-'}</div>
      //   ),
      // },
      {
        Header: 'Creation Date',
        accessor: 'creationDate',
        Cell: ({ value }: any) => (
          <div className="w-44 truncate whitespace-nowrap">
            {value ? moment(value)?.format('LL') : '-'}
          </div>
        ),
      },
      {
        Header: 'Status',
        accessor: 'status',
        Cell: ({ value }: any) => (
          <div
            className={`whitespace-nowrap rounded-md p-1 text-center text-xs text-white-0 ${
              value === 'COMPLETE'
                ? 'bg-green-500'
                : value === 'FAILED'
                ? 'bg-red-500'
                : 'bg-blue-500'
            }`}
          >
            {value || '-'}
          </div>
        ),
      },
      {
        Header: '',
        accessor: 'download',
        Cell: ({ row }: any) => (
          <Image
            src={
              row?.original?.status === OrderStatus.complete ? DownloadIcon : ''
              // : SyncSvg
            }
            title={
              row?.original?.status === OrderStatus.complete ? 'Download' : ''
              // : 'sync'
            }
            alt="DownloadIcon"
            className={`size-10 cursor-pointer rounded-md border border-gray-300 p-2 hover:border-gray-0 ${
              row?.original?.status !== OrderStatus.complete && 'hidden'
            }`}
            onClick={() => {
              if (row.original.status === OrderStatus.complete) {
                downloadData(row?.original?.txnId);
              }
              // else {
              //   syncOrder(row?.original?.id);
              // }
            }}
          />
        ),
      },
    ],
    []
  );

  const searchHandle = (e: { target: { value: any } }) => {
    setPageIndex(0);
    setSearchQuery(e.target.value.trim());
  };

  const toggleModal = () => setShowModal((preVal) => !preVal);
  // const onSync = async () => {
  //   setLoader(true);
  //   try {
  //     const res = await FetchApi(SYNC_VOUCHER, 'POST', {
  //       Authorization: `Bearer ${cookies?.token}`,
  //       orgId: cookies?.orgId || ""
  //     });
  //     if (res?.payload) {
  //       toast.success('Synced!');
  //       refetchOrderData();
  //       setLoader(false);
  //     } else if (res?.errorMessage) {
  //       toast.error(res?.errorMessage);
  //     }
  //   } catch (error: any) {
  //     setLoader(false);
  //     toast.error(error || 'Failed to sync');
  //   }
  // };

  return (
    <>
      <div className="border border-solid px-6 py-8">
        <div className="flex justify-end gap-4">
          {/* <Button
            btnName="Sync"
            btnType="primary"
            onClick={onSync}
            className="!w-fit !rounded-lg !px-6"
          /> */}
          <Button
            btnName="New Order"
            btnType="primary"
            onClick={toggleModal}
            className="!w-fit !rounded-lg !px-6"
          />
        </div>
        {showModal && (
          <div className="fixed inset-0 bg-black-10/50" style={{ zIndex: 999 }}>
            <NewRequest
              setModal={toggleModal}
              refetchOrderData={refetchOrderData}
            />
          </div>
        )}

        <Table
          columns={columnData}
          data={orderData?.payload?.content || []}
          setPageIndex={setPageIndex}
          loading={isOrderDataFetching || orderDataLoading || loader}
          pageCount={orderData?.payload?.totalPages}
          totalElements={orderData?.payload?.totalElements}
          isError={isErrorOrderData}
          searchHandle={searchHandle}
          selectedData={enteries}
          setSelectedData={setEnteries}
          totalData={orderData?.payload?.content}
          searchPlaceholder={'Search by Code,	Description....'}
          manualPage={pageIndex}
          numberOfElements={orderData?.payload?.numberOfElements}
        />
      </div>
    </>
  );
};

export default Orders;
