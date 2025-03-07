import Image from 'next/image';
import React from 'react';

import elipsis from '@/public/ellipsis.svg';

const DirectorCardDetails = ({ index, data }) => (
  <div className="mt-4 rounded-lg border border-[#D3E8FE] p-3">
    <div className="flex flex-col gap-3">
      <div className="flex justify-between">
        <div className="text-sm font-medium text-black-1000">{`Director No. ${
          index + 1
        }`}</div>
        <Image src={elipsis} alt="elipsis" />
      </div>

      <div className="rounded-md border border-[#F0F8FF] bg-[#F0F8FF] p-4">
        <div className="flex flex-col gap-5">
          <div className="flex justify-between">
            <div className="flex flex-col justify-between">
              <div className="text-xs font-normal text-black-1000">
                PAN Number
              </div>
              <div className="text-xs font-medium text-black-1000">
                {data?.DirectorPanNumber}
              </div>
            </div>
            <div className="flex flex-col">
              <div className="text-xs font-normal text-black-1000">
                Name as per PAN
              </div>
              <div className="text-xs font-medium text-black-1000">
                {data?.directorName}
              </div>
            </div>
          </div>
          <div className="flex ">
            <div className="flex flex-col justify-between">
              <div className="text-xs font-normal text-black-1000">Address</div>
              <div className="text-xs font-medium text-black-1000">
                {`${data?.addressLine1} ${data?.addressLine2} ${data?.addressLine3} ${data?.pincode} ${data?.city} ${data?.state} `}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default DirectorCardDetails;
