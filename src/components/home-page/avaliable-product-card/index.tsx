import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

import RightVector from '@/public/right-vector.svg';
import { capitalize } from '@/utils/helper';
import type { AvaliableProductTypes } from '@/utils/interfaceConstants';

const ShimmerCard = () => (
  <div className="col-span-1 animate-pulse rounded-md border border-solid border-gray-300">
    <div className="relative h-16 bg-[#EBF7F5]">
      <div className="absolute left-4 top-7 h-[69px] w-[63px] rounded-md bg-gray-300" />
    </div>
    <div className="mt-5 flex flex-col gap-3 p-4">
      <div className="h-4 w-3/4 rounded bg-gray-300" />
      <div className="h-3 w-full rounded bg-gray-200" />
      <div className="h-3 w-1/3 rounded bg-gray-200" />
    </div>
  </div>
);

const AvaliableProductcard: React.FC<AvaliableProductTypes> = ({
  data,
  loading,
}) => {
  return (
    <>
      {loading ? (
        Array(4)
          .fill(0)
          ?.map?.((_, i) => <ShimmerCard key={i} />)
      ) : (
        <div className="relative col-span-1 rounded-md border border-solid border-gray-c10">
          <div className="relative h-16 bg-[#EBF7F5]">
            <Image
              src={data?.icon}
              width={63}
              height={69}
              alt="ProductSvg"
              className="absolute left-4 top-7 h-[69px] w-[63px]"
            />
          </div>
          <div className="!mt-7 flex flex-col gap-3 p-4">
            <h4 className="text-base font-medium text-black-c4">
              {data?.t ? capitalize(data?.t) : ''}
            </h4>
            <p className="text-sm font-normal text-gray-c9">{data?.st}</p>
            {data?.tag ? (
              <header className="absolute left-1 top-1 whitespace-nowrap rounded-full bg-custom-b1 px-1.5 py-[0.5px] text-xxs text-white-0">
                {data?.tag || ''}
              </header>
            ) : null}

            <Link
              href={`/product-details/${data?.subTy}`}
              className="flex items-center gap-2 text-xs font-medium text-blue-900"
            >
              <span>View more </span>
              <span>
                <Image src={RightVector} alt="RightVector" />
              </span>
            </Link>
          </div>
        </div>
      )}
    </>
  );
};

export default AvaliableProductcard;
