import { useRouter } from 'next/router';
import React from 'react';

import type { VoucherProps } from '@/utils/interfaceConstants';

import { AppIcon } from '../default-rail';
import Heading from './heading';

const GridComp: React.FC<VoucherProps> = ({ layout, heading }) => {
  const router = useRouter();

  return (
    <div className="p-4">
      <Heading heading={heading} />
      <div className="mt-5 grid grid-cols-3 justify-between gap-5 sm:grid-cols-1 ">
        {layout &&
          layout?.cts?.map((ele, i) => (
            <div
              className="flex flex-col items-center gap-2 "
              key={i}
              onClick={() => router.push('/our-voucher/brand-voucher')}
            >
              <AppIcon
                icon={ele?.icon}
                className="!size-14"
                loaderClassName="!rounded"
              />
              {/* <Image
                src={ele?.icon}
                alt="SwiggyImg"
                height={40}
                width={40}
                className="size-9 "
              /> */}

              <div className="flex flex-col text-center">
                <label className="text-[12px] font-medium text-[#3B3E43]">
                  {ele?.t}
                </label>
                <span className="text-[12px] font-semibold text-[#168819]">
                  {ele?.st}
                </span>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default GridComp;
