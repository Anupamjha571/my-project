import Image from 'next/image';
import React from 'react';

import SideVector from '@/public/side-vector.svg';
import { TitleCaseCapitalize } from '@/utils/helper';

type ListData = {
  id: number;
  label: string;
  subLabel?: string;
  img: string;
  percent?: string;
  status?: string;
  statusStyle?: string;
  onClick?: () => void;
}[];
interface KeyFactorProps {
  listData?: ListData;
  tabs?: string[];
  heading?: string;
  vector?: boolean;
  activeTab?: string;
  setActiveTab?: React.Dispatch<React.SetStateAction<string>>;
}
const KeyFactor: React.FC<KeyFactorProps> = ({
  listData,
  heading,
  vector = true,
  tabs,
  activeTab,
  setActiveTab,
}) => {
  return (
    <div className="">
      <header className="mb-4 text-sm font-semibold text-blue-950">
        {heading || ''}
      </header>
      {tabs && tabs?.length > 0 && (
        <div className="mb-4 flex items-center justify-start gap-2.5 self-stretch">
          {tabs?.map((tab, i) => (
            <div
              className={`${
                activeTab === tab
                  ? 'bg-blue-400 text-white-0'
                  : 'bg-gray-200 text-black-10'
              } rounded-md px-3 py-1 text-center text-xs font-normal`}
              key={i}
              onClick={() => setActiveTab && setActiveTab(tab)}
            >
              {tab}
            </div>
          ))}
        </div>
      )}
      {listData &&
        listData?.length > 0 &&
        listData?.map((data, i) => (
          <div
            className={`${i !== listData.length - 1 && 'mb-4'}`}
            key={data?.id}
            onClick={data?.onClick}
          >
            <div className="flex justify-between rounded-[11px] bg-white-0 p-3 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex size-8 items-center justify-center rounded-full bg-blue-c19">
                  <Image
                    src={data?.img}
                    alt="logo"
                    className="size-5 object-contain"
                  />
                </div>

                <div>
                  <h1 className="text-xs font-medium text-blue-950">
                    {TitleCaseCapitalize(data?.label)}
                  </h1>
                  {data?.subLabel && (
                    <h2
                      className={`text-xs font-medium text-blue-950 opacity-60`}
                    >
                      {TitleCaseCapitalize(data?.subLabel)}
                    </h2>
                  )}
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex flex-col items-end justify-center">
                  <h1
                    className={`whitespace-nowrap text-xs font-semibold text-blue-950 ${
                      !data?.percent && 'hidden'
                    }`}
                  >
                    {data?.percent}
                  </h1>
                  <h1
                    className={`text-xs font-semibold ${data?.statusStyle} ${
                      !data?.status && 'hidden'
                    }`}
                  >
                    {data?.status}
                  </h1>
                </div>
                {vector && <Image src={SideVector} alt="vector" />}
              </div>
            </div>
          </div>
        ))}
      {listData?.length === 0 && (
        <h1 className="rounded-xl bg-white-0 p-4 text-center text-xs text-red-500">
          No {activeTab}
        </h1>
      )}
    </div>
  );
};

export default KeyFactor;
