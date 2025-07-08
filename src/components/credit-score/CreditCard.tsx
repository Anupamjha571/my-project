import Image from 'next/image';
import React from 'react';

import CalenderIcon from '@/public/calender-icon.svg';
import type { CreditCardProps } from '@/utils/interfaceConstants';

const CreditCard: React.FC<CreditCardProps> = ({ data, statusStyle }) => {
  if (!data || Object.keys(data).length === 0) return null;
  return (
    <div className="p-4">
      <div className="w-full rounded-xl border bg-white-0">
        <div className="flex items-center justify-between p-4">
          <div className="flex gap-2">
            <div className="flex size-9 items-center justify-center rounded-full bg-white-0 outline outline-[1.20px] outline-gray-200">
              <Image src={CalenderIcon} alt="logo" />
            </div>
            <div className="flex flex-col">
              <h1 className="text-xs font-medium text-blue-950">
                {data.heading}
              </h1>
              <h2 className="justify-start self-stretch text-xs font-normal text-blue-950 opacity-60 ">
                {data.subHeading}
              </h2>
            </div>
          </div>
          {data.status && (
            <div
              className={`${statusStyle} justify-start rounded-md  px-2 py-1 text-center text-xxs font-medium  outline outline-1 outline-offset-[-1px]`}
            >
              {data.status}
            </div>
          )}
        </div>
        {data.stats && (
          <div className="rounded-b-xl bg-blue-50 p-4">
            <div className="grid grid-cols-2 gap-y-2">
              {data.stats.map((stat, i) => {
                const alignment = i % 2 === 0 ? 'text-start' : 'text-end';
                return (
                  <div key={stat.id} className={alignment}>
                    <div>
                      <h1 className="text-xs font-normal text-blue-950 opacity-60">
                        {stat.label}
                      </h1>
                      <h2 className="text-xs font-medium text-blue-950">
                        {stat.value}
                      </h2>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CreditCard;
