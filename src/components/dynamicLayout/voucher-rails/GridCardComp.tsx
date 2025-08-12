import Image from 'next/image';
import React from 'react';

import type { VoucherProps } from '@/utils/interfaceConstants';

import Heading from './heading';

const chunkArray = (arr, size) => {
  const result = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
};

const GridCardComp: React.FC<VoucherProps> = ({ layout }) => {
  const cards = layout?.cts || [];
  const grouped = chunkArray(cards, 2);
  return (
    <div className="p-4">
      <Heading heading={'By Category'} />
      <div className="mt-4 overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="mb-4 flex gap-4">
          {grouped.map((col, colIndex) => (
            <div key={colIndex} className="flex flex-col gap-4">
              {col.map((ele, i) => (
                <div
                  key={i}
                  style={{ height: '102px', width: '140px' }}
                  className="flex flex-col justify-between rounded-2xl border border-solid border-[#FAFAFA] p-3 shadow"
                >
                  <div className="flex flex-col gap-2">
                    <h4 className="text-xs">{ele?.t}</h4>
                    <span className="text-xs text-[#168819]">{ele?.st}</span>
                  </div>
                  <div className="flex justify-end -space-x-2 overflow-hidden">
                    <Image
                      src={ele?.icon}
                      alt="icon"
                      height={85}
                      width={85}
                      className="h-7 w-auto"
                    />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GridCardComp;
