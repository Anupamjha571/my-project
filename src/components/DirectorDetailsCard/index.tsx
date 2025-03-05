import Image from 'next/image';
import React from 'react';

import elipsis from '@/public/ellipsis.svg';

const DirectorCardDetails = ({
  title,
  subHeading1,
  subText1,
  subHeading2,
  subHeading3,
  subText2,
  subText3,
}) => {
  return (
    <>
      <div className="mt-4 rounded-lg border border-[#D3E8FE] p-3">
        <div className="flex flex-col gap-3">
          <div className="flex justify-between">
            <div className="text-sm font-medium text-[#3B3E43]"> {title}</div>
            <Image src={elipsis} alt="elipsis" />
          </div>

          <div className="rounded-md border border-[#F0F8FF] bg-[#F0F8FF] p-4">
            <div className="flex flex-col gap-5">
              <div className="flex justify-between">
                <div className="flex flex-col justify-between">
                  <div className="text-xs font-normal text-[#3B3E43]">
                    {subHeading1}
                  </div>
                  <div className="text-xs font-medium text-[#3B3E43]">
                    {subText1}
                  </div>
                </div>
                <div className="flex flex-col">
                  <div className="text-xs font-normal text-[#3B3E43]">
                    {subHeading2}
                  </div>
                  <div className="text-xs font-medium text-[#3B3E43]">
                    {subText2}
                  </div>
                </div>
              </div>
              <div className="flex ">
                <div className="flex flex-col justify-between">
                  <div className="text-xs font-normal text-[#3B3E43]">
                    {subHeading3}
                  </div>
                  <div className="text-xs font-medium text-[#3B3E43]">
                    {subText3}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default DirectorCardDetails;
