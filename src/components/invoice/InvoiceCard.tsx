import moment from 'moment';
import { useRouter } from 'next/router';
import type { FC } from 'react';
import React from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';

import { formatCurrency } from '@/utils/helper';

const InvoiceItem = ({
  index,
  item,
  router,
  payNowHandler,
  checked,
  onCheckHandeler,
}) => {
  const ele = { ...item };
  const headingStyle = 'text-xs font-normal leading-4 text-gray-0';
  const valueStyle = 'text-xs font-normal leading-4 text-black mt-2';

  return (
    <>
      <div
        className="my-5 rounded border border-solid border-white-200 p-4 shadow-[0px_0px_7px_#0000000d]"
        key={index}
      >
        <div className="flex justify-between">
          <div className="flex gap-3">
            <input
              type="checkbox"
              value={checked}
              onChange={(e) => onCheckHandeler(e, ele)}
              id={ele?.id}
              disabled={ele?.status !== 'Approved' || !ele?.pgOrder}
            />
            <h2 className="text-base font-semibold leading-5 text-black-10">
              {ele.receiverName}
            </h2>
          </div>
          <p
            className="whitespace-nowrap text-base	font-semibold leading-5 text-blue-800"
            style={{ margin: '0' }}
          >
            <span className="text-sm">&#8377; </span>
            {formatCurrency(ele?.amount)}
          </p>
        </div>
        <hr className="my-4" />
        <div className="flex justify-between" style={{ padding: '0' }}>
          <div>
            <ul style={{ margin: '0' }}>
              <li className={headingStyle}>Invoice No.</li>
              <li className={valueStyle}>{ele?.invoiceNumber}</li>
            </ul>
          </div>
          <div>
            <ul style={{ margin: '0' }}>
              <li className={headingStyle}>Invoice ID</li>
              <li className={valueStyle}>{ele.id}</li>
            </ul>
          </div>
          <div>
            <ul style={{ margin: '0' }}>
              <li className={headingStyle}>Created</li>
              <li className={valueStyle}>
                {ele.creationDate
                  ? moment(ele.creationDate).format('DD-MM-YYYY')
                  : '-'}
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-3 flex items-end justify-between">
          <ul style={{ margin: '0' }}>
            <li className={headingStyle}>Status</li>
            <li className={valueStyle}>{ele.status}</li>
          </ul>
          {ele?.status === 'Approved' && ele?.pgOrder ? (
            <button
              onClick={() => payNowHandler(ele?.pgOrder, ele?.pgOrder?.amount)}
              className="btn-primary !btn-xs btn mt-1 h-2 text-sm"
            >
              Pay now
            </button>
          ) : null}
          <ul style={{ margin: '0' }}>
            <li
              className="cursor-pointer text-right text-xs text-blue-900 underline"
              onClick={() => router.push(`/invoice-details/${ele.id}`)}
            >
              Details &gt;
            </li>
          </ul>
        </div>
      </div>
    </>
  );
};

const InvoiceCard: FC<{
  invoiceList: Array<{}>;
  isLoading?: boolean;
  loadNextPage: () => void;
  hasNextPage: boolean;
  payNowHandler: any;
  onCheckHandeler: any;
  checked: any;
}> = ({
  invoiceList,
  hasNextPage,
  loadNextPage,
  payNowHandler,
  onCheckHandeler,
  checked,
}) => {
  const router = useRouter();
  return (
    <>
      <div className="mb-28">
        <InfiniteScroll
          dataLength={invoiceList?.length || 0} // This is important field to render the next data
          next={loadNextPage}
          hasMore={hasNextPage}
          loader={<h4 style={{ textAlign: 'center' }}>Loading...</h4>}
          endMessage={
            <p style={{ textAlign: 'center' }}>
              <b>Yay! You have seen it all</b>
            </p>
          }
          // below props only if you need pull down functionality
        >
          {invoiceList?.map((invoiceItem, index) => {
            return (
              <InvoiceItem
                key={index}
                item={invoiceItem}
                index={index}
                router={router}
                payNowHandler={payNowHandler}
                onCheckHandeler={onCheckHandeler}
                checked={checked}
              />
            );
          })}
        </InfiniteScroll>
      </div>
    </>
  );
};

export default InvoiceCard;
