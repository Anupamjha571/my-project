import React, { useEffect, useState } from 'react';

import { formatCurrency } from '@/utils/helper';
import type { OnBoardingProps } from '@/utils/interfaceConstants';

const ProcessingFees: React.FC<OnBoardingProps> = ({ data }) => {
  const [processingData, setProcessingData] = useState({});
  const [pgData, setPgData] = useState({});

  useEffect(() => {
    const renderData = {
      'Credit Limit':
        data?.payload?.creditLimit !== null
          ? `RS  ${formatCurrency(data.payload.creditLimit)}`
          : '-',
      'Processing Fees (%)':
        data?.payload?.processingFee !== null
          ? `${data.payload.processingFee} %`
          : '-',
      'Total Payable':
        data?.payload?.totalPayable !== null
          ? `Rs  ${formatCurrency(data.payload.totalPayable)}`
          : '-',
    };
    setPgData(data?.payload?.pgOrderRequest);
    setProcessingData(renderData);
  }, []);

  return (
    <div className="mt-5">
      <div className="text-black-10">
        {Object.keys(processingData || {}).map((el, index) => {
          return (
            <div
              key={index}
              className="mb-4 flex w-2/3 justify-between pb-4 text-sm"
            >
              <div className="text-xs font-normal">{el}</div>
              <div className="text-right text-xs font-semibold">
                {processingData[el] || '-'}
              </div>
            </div>
          );
        })}
      </div>

      <button
        // onClick={payNowHandler}
        className="float-right mb-8 mt-10 w-[30%] rounded bg-blue-800 py-4 text-white-0"
      >
        Pay Now
      </button>
    </div>
  );
};

export default ProcessingFees;
