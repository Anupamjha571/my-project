import React from 'react';

import { useFetch } from '@/hooks/useFetch';
import { OUR_VOUCHER } from '@/utils/APIConstant';
import FetchApi from '@/utils/FetchApi';
import { attachParams } from '@/utils/urlHelper';

import DynamicHomePage from '..';

const Grid = () => {
  const getAllVoucher = async () => {
    console.log('Fetching all vouchers...');

    const url = attachParams(OUR_VOUCHER, {
      id: 'PAGE-101',
      type: 'VOUCHER',
    });
    const data = await FetchApi(url.href, 'GET', {
      // Authorization: `Bearer ${cookies?.token}`,
      Authorization: `Basic b2F1dGhfY2xpZW50X2lkOnNlY3JldC1hcHA=`,
      bn: '1',
      os: 'WEB',
      dt: 'BROWSER',
    });
    return data;
  };

  const {
    data: voucherData,
    isLoading: voucherDataLoading,
    isFetching: voucherDataFetching,
  } = useFetch({
    name: ['getNotification'],
    fn: () => getAllVoucher(),
  });
  return (
    <div>
      <DynamicHomePage
        isLoading={voucherDataLoading}
        pageData={voucherData}
        className="h-full overflow-auto"
      />
    </div>
  );
};

export default Grid;
