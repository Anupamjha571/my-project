import React, { useState } from 'react';

import DashboardLayout from '@/layouts/DashboardLayout';
import Button from '@/components/Button';
import CreateProduct from '@/components/create-product';
import { PROMOCODE } from '@/utils/APIConstant';
import { attachParams } from '@/utils/urlHelper';
import FetchApi from '@/utils/FetchApi';
import { useFetch } from '@/hooks/useFetch';
import Table from '@/components/Table';
import moment from 'moment';
import { formatCurrency } from '@/utils/helper';

const Vouchers = () => {
// const [pageIndex, setPageIndex] = useState(0);
// 
// const [voucherModal, setVoucherModal] = useState(false);
// const toggleVoucherModal=()=>{
//   setVoucherModal((preVal) => !preVal);
// }
// const [detailsModal, setDetailsModal] = useState(false);
// const fetchData = async (pageSize: number, page: number, query: string) => {
//   const leadUrl = attachParams(PROMOCODE, {
//     size: pageSize,
//     page,
//     query,
//     paged: true,
//   });
//   const resData = await FetchApi(leadUrl?.href, 'GET', {
//     Authorization: `Bearer ${cookies?.token}`,
//   });
//   return resData;
// };

// const {
//   data: promoData,
//   isLoading: promoDataLoading,
//   isFetching: ispromoDataFetching,
//   isError: isErrorpromoData,
//   refetch: refetchPromocodes
// } = useFetch({
//   name: [
//     'getLeadTableData',
//     pageIndex,
//     searchQuery,
//     enteries,
//     selectedFilter,
//   ],
//   fn: () => fetchData(enteries, pageIndex, searchQuery),
// });
// const columnData = [
//   {
//     Header: 'Code',
//     accessor: 'code',
//     Cell: ({ value, row }: any) => (
//       <div
//         className={`cursor-pointer whitespace-nowrap hover:underline`}
//         onClick={() => {
//           setDetailsModal(true);
//           setCouponDetails(row?.original);
//         }}
//       >
//         {value}
//       </div>
//     ),
//   },
//   {
//     Header: 'Description',
//     accessor: 'description',
//     Cell: ({ value }: any) => (
//       <div className="group relative whitespace-nowrap">
//         <div className="pointer-events-none w-44 overflow-hidden truncate">
//           {value || '---'}
//         </div>
//         <div className="absolute left-0 top-[-10px] z-50 -ml-2 hidden rounded border border-gray-300 bg-white-0 p-2  group-hover:block">
//           {value || '---'}
//         </div>
//       </div>
//     ),
//   },
//   {
//     Header: 'Discount',
//     accessor: 'discount',
//     Cell: ({ value }: any) => (
//       <div className={`whitespace-nowrap`}>{value}</div>
//     ),
//   },
//   {
//     Header: 'Max Uses',
//     accessor: 'maxUses',
//     Cell: ({ row }: any) => {
//       return (
//         <div className={`whitespace-nowrap`}>
//           {row?.original?.constraints?.maxUses || '---'}
//         </div>
//       );
//     },
//   },
//   {
//     Header: 'Min Value',
//     accessor: 'minValue',
//     Cell: ({ row }: any) => {
//       return (
//         <div className={`whitespace-nowrap`}>
//           {formatCurrency(row?.original?.constraints?.minValue) || '---'}
//         </div>
//       );
//     },
//   },
//   {
//     Header: 'Max Value',
//     accessor: 'maxValue',
//     Cell: ({ row }: any) => {
//       return (
//         <div className={`whitespace-nowrap`}>
//           {row?.original?.constraints?.maxValue || '---'}
//         </div>
//       );
//     },
//   },

//   {
//     Header: 'Valid From',
//     accessor: 'validFrom',
//     Cell: ({ row }: any) => {
//       return (
//         <div className={`whitespace-nowrap`}>
//           {row?.original?.constraints?.validFrom
//             ? moment(row?.original?.constraints?.validFrom).format(
//                 'DD-MM-YYYY'
//               )
//             : '---'}
//         </div>
//       );
//     },
//   },
//   {
//     Header: 'Valid Till',
//     accessor: 'validTill',
//     Cell: ({ row }: any) => {
//       return (
//         <div className={`whitespace-nowrap`}>
//           {row?.original?.constraints?.validTill
//             ? moment(row?.original?.constraints?.validTill).format(
//                 'DD-MM-YYYY'
//               )
//             : '---'}
//         </div>
//       );
//     },
//   },
//   {
//     Header: 'Promocode Type',
//     accessor: 'isScheme',
//     Cell: ({ value }: any) => (
//       <div className={`whitespace-nowrap`}>{value ? 'Scheme' : 'Coupon'}</div>
//     ),
//   },
//   {
//     Header: 'Enabled',
//     accessor: 'isEnabled',
//     Cell: ({ value }: any) => (
//       <div className={`whitespace-nowrap`}>{value ? 'True' : 'False'}</div>
//     ),
//   },
//   {
//     Header: 'Action',
//     accessor: 'action',
//     Cell: ({ row }) => {
//       return (
//         <div className={`flex justify-between gap-2`}>
//           <div
//             data-tip={`${row?.original?.isEnabled && 'Delete'}`}
//             className={`${row?.original?.isEnabled && 'tooltip'} `}
//           >
//             <Image
//               src={DeleteLogo}
//               alt="DeleteLogo"
//               className={
//                 row?.original?.isEnabled ? 'cursor-pointer' : ' opacity-50'
//               }
//               onClick={() => {
//                 if (!row?.original?.isEnabled) return;
//                 setDeleteModal(true);
//                 setFeidlId(row.original.id);
//               }}
//             />
//           </div>
//         </div>
//       );
//     },
//   },
//   {
//     Header: 'Copy Promocode',
//     accessor: 'copy',
//     Cell: ({ row }) => {
//       return (
//         <div className={`flex justify-between gap-2`}>
//           <Button
//             btnName="Copy"
//             btnType="primary"
//             type="button"
//             className="!rounded-md"
//             onClick={() => {
//               fetchCopyPromoDetails(row?.original?.id);
//               setEditModal(true);
//             }}
//           />
//         </div>
//       );
//     },
//   },
// ];
  return <DashboardLayout>{' '}
    {/* <Button
          btnName="Create Voucher"
          btnType="primary"
          onClick={toggleVoucherModal}
          className="!w-fit !rounded-md !px-6"
        />
        {voucherModal && (
        <CreateProduct
              setModal={toggleVoucherModal}
              refetchProductData={refetchVouchers}
            />
      )}
       <Table
        searchPlaceholder={'Search by Code,	Description....'}
        columns={columnData}
        data={promoData?.payload?.content || ['']}
        setPageIndex={setPageIndex}
        loading={ispromoDataFetching || promoDataLoading}
        isError={isErrorpromoData}
        manualPage={pageIndex}
        pageCount={promoData?.payload?.totalPages}
        totalElements={promoData?.payload?.totalElements}
        numberOfElements={promoData?.payload?.numberOfElements}
        searchHandle={searchHandle}
        selectedData={enteries}
        setSelectedData={setEnteries}
        totalData={promoData?.payload}
        filterOptions={filterOptions}
        isFilter={true}
        handleFilterChange={handleFilterChange}
        selectedFilter={selectedFilter}
      /> */}
  </DashboardLayout>;
};

export default Vouchers;
