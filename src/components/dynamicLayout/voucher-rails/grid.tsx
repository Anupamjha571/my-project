import React from 'react';

import { useFetch } from '@/hooks/useFetch';
import { OUR_VOUCHER } from '@/utils/APIConstant';
import FetchApi from '@/utils/FetchApi';
import { attachParams } from '@/utils/urlHelper';

import DynamicHomePage from '..';

const Grid = () => {
  const getAllVoucher = async () => {
    const url = attachParams(OUR_VOUCHER, {
      id: 'PAGE-101',
      type: 'VOUCHER',
    });
    const token = document.cookie
      .split('; ')
      .find((row) => row.startsWith('token='))
      ?.split('=')[1];
    const data = await FetchApi(url.href, 'GET', {
      Authorization: `Bearer ${token}`,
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
