import React from 'react';

import { capitalize } from '@/utils/helper';

const CustomerCard = ({ data, amt }) => {
  function transformString(input) {
    return input
      ?.replace(/([a-z])([A-Z])/g, '$1 $2') // Add space before uppercase letters
      ?.replace(/\b\w/g, (char) => char.toUpperCase()); // Capitalize first letter of each word
  }

  return (
    <div>
      <p className='my-3 text-sm font-medium text-black-c1'>More details</p>

      <div className='grid grid-cols-2 gap-4 rounded-lg border border-solid border-gray-g12 p-3'>
        {Object.keys(data || {})
          .filter(
            (ele) =>
              ![
                'billnetamount',
                'billNumber',
                'billSurcharge',
                'cellNumber',
                'maxBillAmount',
                'statusMessage',
              ].includes(ele)
          )
          .map((ele) => (
            <div
              className='col-span-1 flex flex-col gap-1 text-xs text-black-c1'
              key={ele}
            >
              <p className='!m-0 font-normal'>{transformString(ele)}</p>
              <p className='!m-0  font-medium'>
                {typeof data[ele] === 'boolean'
                  ? capitalize(`${data[ele]}`)
                  : ele === 'billAmount'
                  ? amt
                  : data[ele]}
              </p>
            </div>
          ))}
      </div>
    </div>
  );
};

export default CustomerCard;
