import Image from 'next/image';
import React from 'react';

import SideVector from '@/public/side-vector.svg';
import { TitleCaseCapitalize } from '@/utils/helper';

interface KeyFactorProps {
  listData: Number[];
  tabs?: boolean;
  heading?: string;
  vector?: boolean;
  onClick?: () => void;
}
const KeyFactor: React.FC<KeyFactorProps> = ({
  listData = [1, 2, 3, 4],
  tabs = false,
  heading,
  vector = true,
}) => {
  if (!listData || listData?.length === 0) return null;
  return (
    <div className="">
      <header className="mb-4 text-sm font-semibold text-blue-950">
        {heading || ''}
      </header>
      {tabs && (
        <div className="mb-4 flex items-center justify-start gap-2.5 self-stretch">
          {[1, 2, 3].map((tab, i) => (
            <div
              className="flex flex-col items-center justify-center gap-2.5 rounded-xl bg-blue-500 px-3.5 py-1.5"
              key={i}
            >
              <div className="justify-start text-center font-['Inter'] text-xs font-normal text-white-0">
                All
              </div>
            </div>
          ))}
        </div>
      )}
      {listData &&
        listData?.map((data, i) => (
          <div
            className={`${i !== listData.length - 1 && 'mb-4'}`}
            key={data?.id}
            onClick={data?.onClick}
          >
            <div className="flex justify-between rounded-[11px] bg-white-0 p-3 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#EDF4FF] flex items-center justify-center">
                  <Image
                    src={data?.img}
                    alt="logo"
                    className="w-5 h-5 object-contain"
                  />
                </div>

                <div>
                  <h1 className="text-xs font-medium text-blue-950">
                    {TitleCaseCapitalize(data?.label)}
                  </h1>
                  <h2
                    className={`text-xs font-medium text-blue-950 opacity-60 ${
                      !data?.subLabel && 'hidden'
                    }`}
                  >
                    {TitleCaseCapitalize(data?.subLabel)}
                  </h2>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex flex-col items-end justify-center">
                  <h1
                    className={`whitespace-nowrap text-xs font-semibold text-blue-950 ${
                      !data?.percent && 'hidden'
                    }`}
                  >
                    {data?.percent || '---'}
                  </h1>
                  <h1
                    className={`text-xs font-semibold ${data?.statusStyle} ${
                      !data?.status && 'hidden'
                    }`}
                  >
                    {data?.status || '---'}
                  </h1>
                </div>
                {vector && <Image src={SideVector} alt="vector" />}
              </div>
            </div>
          </div>
        ))}
    </div>
  );
};

export default KeyFactor;
