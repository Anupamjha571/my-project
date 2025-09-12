import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

import type { VoucherProps } from '@/utils/interfaceConstants.js';

import Heading from './heading';

const GridBasicComp: React.FC<VoucherProps> = ({ layout, heading }) => {
  return (
    <div className="p-4 text-base">
      <b>
        <Heading heading={heading} redirection={'/our-voucher/brands'} />
      </b>
      <div className="mt-2 grid grid-cols-2 gap-6  ">
        {layout &&
          layout?.cts?.map((ele, i) => (
            <Link
              key={i}
              href={`/our-voucher/voucher-detail?name=${encodeURIComponent(
                ele?.t
              )}&id=${ele?.cta?.action}`}
            >
              <div
                className="relative flex aspect-auto  w-full flex-col  gap-14 overflow-hidden  rounded-xl p-3 "
                key={i}
                style={{
                  backgroundColor: ele?.bgClr ? `#${ele?.bgClr}` : '#F6F4F4',
                }}
              >
                <Image
                  src={ele?.icon}
                  width={56}
                  height={56}
                  alt="uber"
                  className="float-left size-14 "
                />
                <div className="overflow-hidden text-left">
                  <label className="block text-sm font-medium text-[#3B3E43]">
                    {ele?.t}
                  </label>
                  <span className="text-sm font-semibold text-[#168819]">
                    {ele?.st}
                  </span>
                  <Image
                    src={ele?.bgImg}
                    width={58}
                    height={53}
                    alt="Carsvg"
                    className=" absolute -bottom-2 -right-2 rounded-br-xl"
                  />
                </div>
              </div>
            </Link>
          ))}
      </div>
    </div>
  );
};

export default GridBasicComp;
