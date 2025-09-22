import Image from 'next/image';
import Link from 'next/link';
import React, { useMemo } from 'react';

import type { VoucherItemProps } from '@/utils/interfaceConstants';

const Voucher: React.FC<VoucherItemProps> = ({ data, searchTerm }) => {
  const filteredData = useMemo(
    () =>
      data?.payload?.filter((ele) =>
        ele?.name?.toLowerCase().includes(searchTerm.toLowerCase())
      ),
    [searchTerm, data?.payload]
  );

  return (
    <>
      <div className="mt-2 flex items-center justify-between ">
        <h5>
          {filteredData?.length ? filteredData?.length : data?.payload?.length}
          Vouchers
        </h5>
      </div>

      <div className="mt-3 flex max-h-[70vh] w-[500px] flex-col gap-4 overflow-y-auto">
        {filteredData?.map((ele, i) => (
          <div key={i}>
            <Link
              className="flex items-center gap-4 p-2"
              href={`/our-voucher/voucher-detail?name=${ele?.name}&id=${ele?.id}`}
            >
              <div className="flex  size-14 items-center justify-center rounded-2xl">
                <Image
                  src={ele?.logo || '/placeholder.svg'}
                  alt={`${ele?.name} logo`}
                  width={40}
                  height={40}
                  className="size-14 rounded-xl"
                />
              </div>
              <div>
                <p className="text-sm font-medium text-[#3B3E43]">
                  {ele?.name}
                </p>
                <p className="text-base font-semibold text-[#168819]">
                  {ele?.discount}
                </p>
              </div>
            </Link>
            <hr></hr>
          </div>
        ))}
      </div>
    </>
  );
};

export default Voucher;
