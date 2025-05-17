import React from 'react';

import ProgressBar from '@/components/progress-bar';
import { formatCurrency } from '@/utils/helper';

const OverAllLimit = ({ data }) => {
  return (
    <div className="m-5 flex flex-col gap-4 rounded-xl bg-[#F2F6FF] px-4 py-5">
      {/* <div className="flex justify-between">
        <p className="text-xs font-normal opacity-60">Overall approved limit</p>
        <p className="text-sm font-medium">
          ₹{formatCurrency(data?.creditLimit) ?? '--'}
        </p>
      </div> */}

      {data?.availableCredit ? (
        <>
          <div className="flex justify-between text-black-1000">
            <p className="text-xs font-normal opacity-60">Limit</p>
            <p className="text-sm font-medium">
              ₹{formatCurrency(data?.availableCredit) ?? '--'}
            </p>
          </div>
          <ProgressBar
            bgColor={'#477DFF'}
            progress={(data?.availableCredit / data?.creditLimit) * 100}
          />
        </>
      ) : (
        ''
      )}
    </div>
  );
};

export default OverAllLimit;
