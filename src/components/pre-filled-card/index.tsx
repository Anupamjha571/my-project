import React from 'react';

import { camelCaseToWords } from '@/utils/helper';

const PreFilledCard = ({ values }) => {
  return (
    <div className="relative max-w-full rounded-lg border border-[#D3E8FE] p-3">
      <div className="flex flex-col gap-3">
        <div className="rounded-md border border-white-400 bg-white-400 p-4">
          <div className="flex flex-col gap-5">
            <div className="grid grid-cols-2 gap-4 sm:gap-x-10">
              {Object.keys(values || {})?.map((ele, i) => {
                if (ele?.toLowerCase().includes('address')) {
                  const data = values[ele];
                  return (
                    <div className="col-span-2 flex" key={i}>
                      <div className="flex flex-col justify-between">
                        <div className="text-xs font-normal text-black-1000">
                          Address
                        </div>
                        <div className="text-xs font-bold text-black-1000">
                          {data?.address?.addressLines
                            ? data?.address?.addressLines
                            : [
                                data?.address?.addressLine1 ||
                                  data?.addressLine1,
                                data?.address?.addressLine2 ||
                                  data?.addressLine2,
                                data?.address?.addressLine3 ||
                                  data?.addressLine3,
                                data?.address?.pincode || data?.pincode,
                                data?.address?.city || data?.city,
                                data?.address?.state || data?.state,
                              ]
                                .filter(Boolean)
                                .join(', ')}
                        </div>
                      </div>
                    </div>
                  );
                }
                return (
                  <div className="col-span-1 flex flex-col" key={i}>
                    <div className="text-xs font-normal text-black-1000">
                      {ele ? camelCaseToWords(ele) : ''}
                    </div>
                    <div className="text-xs font-bold text-black-1000">
                      {values[ele]}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PreFilledCard;
