import Link from 'next/link';
import React from 'react';

import type { VoucherProps } from '@/utils/interfaceConstants';

import { AppIcon } from '../default-rail';
import Heading from './heading';

const GridComp: React.FC<VoucherProps> = ({ layout, heading }) => {
  return (
    <div className=" p-4 text-base">
      <b>
        <Heading heading={heading} redirection={'/our-voucher/brands'} />
      </b>
      <div className="mt-5 grid grid-cols-3 justify-between gap-5">
        {layout &&
          layout?.cts?.map((ele, i) => (
            <Link
              key={i}
              href={`/our-voucher/voucher-detail?name=${encodeURIComponent(
                ele?.t
              )}&id=${encodeURIComponent(ele?.cta?.action)}`}
            >
              <div className="flex flex-col items-center gap-2 " key={i}>
                <AppIcon
                  icon={ele?.icon}
                  className="!size-14"
                  loaderClassName="!rounded"
                />

                <div className="flex flex-col text-center">
                  <label className="text-[12px] font-medium text-[#3B3E43]">
                    {ele?.t}
                  </label>
                  <span className="text-[12px] font-semibold text-[#168819]">
                    {ele?.st}
                  </span>
                </div>
              </div>
            </Link>
          ))}
      </div>
    </div>
  );
};

export default GridComp;
