import Image from 'next/image';
import Link from 'next/link';
import React, { useMemo } from 'react';

const Voucher = ({
  data,
  searchTerm,
  selectedCategory,
}: {
  data: any;
  searchTerm: string;
  selectedCategory: string;
}) => {
  const filteredData = useMemo(
    () =>
      data?.payload?.filter((ele) =>
        ele?.name?.toLowerCase().includes(searchTerm.toLowerCase())
      ),
    [searchTerm, data?.payload]
  );

  return (
    <>
      <div className="mt-4 flex items-center justify-between ">
        <h5>
          {filteredData?.length ? filteredData?.length : data?.payload?.length}{' '}
          Vouchers
        </h5>
      </div>

      <div className="mt-6 flex h-screen w-[500px] flex-col gap-4 overflow-y-scroll">
        {filteredData?.map((ele, i) => (
          <div key={i}>
            <Link
              className="flex items-center gap-4 p-2"
              href={`/our-voucher/voucher?name=${ele?.name}&id=${ele?.id}`}
            >
              <div className="flex  size-14 items-center justify-center rounded-2xl">
                <Image
                  src={ele?.logo}
                  alt={`${ele?.name} logo`}
                  width={40}
                  height={40}
                  className="size-14"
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
            <Image
              src="/line.svg"
              alt="line"
              width={400}
              height={25}
              className=""
            />
          </div>
        ))}
      </div>
    </>
  );
};

export default Voucher;
