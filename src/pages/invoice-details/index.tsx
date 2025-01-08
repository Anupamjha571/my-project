import type { GetServerSideProps } from 'next';
import { useRouter } from 'next/router';
import type { FC } from 'react';
import React from 'react';

import InvoiceCard from '@/components/invoice/InvoiceCard';
import redirectIfNoToken from '@/components/redirectIfNoToken';

const InvoiceDetail: FC<{
  invoiceList: Array<{}>;
  isLoading: boolean;
  loadNextPage: any;
  hasNextPage: boolean;
  Options: any;
  payNowHandler: any;
}> = ({
  invoiceList,
  isLoading,
  hasNextPage,
  loadNextPage,
  Options,
  payNowHandler,
}) => {
  const router = useRouter();
  return (
    <>
      <button
        className="fixed bottom-0 right-0"
        onClick={() => router.push('/create-new-invoice')}
      >
        <div className="absolute bottom-[100px] right-10 flex h-10 w-10 items-center justify-center rounded bg-blue-800 shadow-shadow-0">
          <span className="text-white-0">+</span>
        </div>
      </button>
      <InvoiceCard
        invoiceList={invoiceList}
        isLoading={isLoading}
        loadNextPage={loadNextPage}
        hasNextPage={hasNextPage}
        payNowHandler={payNowHandler}
      />
    </>
  );
};

export default InvoiceDetail;

export const getServerSideProps: GetServerSideProps = async (context) => {
  return redirectIfNoToken(context);
};
