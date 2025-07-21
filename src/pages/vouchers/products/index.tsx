import type { FC } from 'react';
import React, { useCallback, useMemo, useState } from 'react';
import { useCookies } from 'react-cookie';
import { toast } from 'react-hot-toast';

import Button from '@/components/Button';
import CreateProduct from '@/components/create-product';
import Table from '@/components/Table';
import { useFetch } from '@/hooks/useFetch';
import DashboardLayout from '@/layouts/DashboardLayout';
import { TOGGLE_VOUCHER_PROD } from '@/utils/APIConstant';
import { CookieNames } from '@/utils/constants';
// import { SKU_SEARCH, TOGGLE_VOUCHER_PROD } from '@/utils/APICONSTANTS';
import fetchApi from '@/utils/FetchApi';
import type { RequestTable } from '@/utils/interfaceConstants';

const Products: FC<RequestTable> = () => {
  const [cookies] = useCookies(CookieNames);
  const [enteries, setEnteries] = useState(10);
  const [pageIndex, setPageIndex] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [createModal, setCreateModal] = useState(false);
  const fetchData = useCallback(
    async (pageSize: number, page: number, query: string) => {
      // const anchorUrl = attachParams(SKU_SEARCH, {
      //   size: pageSize,
      //   page,
      //   query,
      // });

      // const resData = await fetchApi(anchorUrl, 'GET', {
      //   Authorization: `Bearer ${cookies?.token}`,
      // });
      const resData = {
        payload: {
          content: [
            {
              id: 'fdfdfd',
              sku: 'fdfdfd',

              name: 'dfdfdfdfdf',
              brandName: 'dfdfdf',
              status: 'Active',
            },
            {
              id: 'dfdfee',
              sku: 'fdfdfd',
              name: 'dfdfdfdfdf',
              brandName: 'dfdfdf',
              status: 'Active',
            },
            {
              id: 'dfdfee',
              sku: 'fdfdfd',
              name: 'dfdfdfdfdf',
              brandName: 'dfdfdf',
              status: 'Active',
            },
          ],
        },
      };
      return resData;
    },
    [cookies]
  );

  const {
    data: productData,
    isLoading: productDataLoading,
    isFetching: isProductDataLoading,
    isError: isErrorProductData,
    refetch: refetchProductData,
  } = useFetch({
    name: ['getAnchorTableData', pageIndex, searchQuery, enteries],
    fn: () => fetchData(enteries, pageIndex, searchQuery),
  });
  const toggleActiveInActive = async (id) => {
    try {
      const res = await fetchApi(`${TOGGLE_VOUCHER_PROD}/${id}`, 'PATCH', {
        Authorization: `Bearer ${cookies?.token}`,
      });
      if (res?.payload) {
        await refetchProductData();
        toast.success(
          `Product  ${res?.payload?.name} is ${res?.payload?.status} now!`
        );
      }
    } catch (error) {}
  };
  const columnData = useMemo(
    () => [
      {
        Header: 'Id',
        accessor: 'id',
        Cell: ({ value }: any) => <div>{value}</div>,
      },
      {
        Header: 'SKU',
        accessor: 'sku',
        Cell: ({ value }: any) => (
          <div className="w-44 truncate whitespace-nowrap">{value}</div>
        ),
      },
      {
        Header: 'Name',
        accessor: 'name',
        Cell: ({ value }: any) => (
          <div className="w-44 truncate whitespace-nowrap">{value}</div>
        ),
      },
      {
        Header: 'Brand',
        accessor: 'brandName',
        Cell: ({ value }: any) => (
          <div className="w-44 truncate whitespace-nowrap">{value}</div>
        ),
      },
      {
        Header: 'Toggle',
        accessor: 'toggle',
        Cell: ({ row }: any) => (
          <div
            title={`${
              row?.original?.status === 'Active'
                ? 'Toggle Inactive'
                : 'Toggle Active'
            }`}
          >
            <input
              type="checkbox"
              defaultChecked={row?.original?.status === 'Active'}
              className="toggle toggle-success"
              data-theme="light"
              onClick={() => toggleActiveInActive(row?.original?.id)}
            />
          </div>
        ),
      },
    ],
    []
  );

  const searchHandle = (e: { target: { value: any } }) => {
    setPageIndex(0);
    setSearchQuery(e.target.value.trim());
  };
  const toggleModal = () => {
    setCreateModal((preVal) => !preVal);
  };
  return (
    <DashboardLayout>
      <div className="h-full border border-solid px-6 py-8">
        <div className="mb-4 flex w-full justify-end">
          <Button
            btnName={'Create'}
            btnType={'primary'}
            onClick={() => setCreateModal(true)}
            className="!w-fit !px-8"
          />
        </div>
        {createModal && (
          <div className="fixed inset-0 bg-black-10/50" style={{ zIndex: 999 }}>
            <CreateProduct
              setModal={toggleModal}
              refetchProductData={refetchProductData}
            />
          </div>
        )}
        <Table
          columns={columnData}
          data={productData?.payload?.content || []}
          setPageIndex={setPageIndex}
          loading={isProductDataLoading || productDataLoading}
          pageCount={productData?.payload?.totalPages}
          totalElements={productData?.payload?.totalElements}
          isError={isErrorProductData}
          searchHandle={searchHandle}
          selectedData={enteries}
          setSelectedData={setEnteries}
          totalData={productData?.payload?.content}
        />
      </div>
    </DashboardLayout>
  );
};

export default Products;
