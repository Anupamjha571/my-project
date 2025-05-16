import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';

import RightVector from '@/public/right-vector.svg';
import { capitalize } from '@/utils/helper';
import type { AvaliableProductTypes } from '@/utils/interfaceConstants';

import Heading from '../heading';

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
  loading,
  allProducts,
  loaderGetProducts,
  layout,
}) => {
  const [avaliableProducts, setAvaliableProducts] = useState([]);
  const [renderData, setRenderData] = useState([]);

  useEffect(() => {
    setAvaliableProducts(allProducts?.availableProducts);
  }, [allProducts]);

  useEffect(() => {
    if (avaliableProducts?.length) {
      const merged = avaliableProducts.map((item1) => {
        const match = layout?.cts?.find((item2) => item2.subTy === item1.type);
        return match ? { ...item1, ...match } : item1;
      });

      setRenderData(merged);
    } else {
      setRenderData(layout?.cts);
    }
  }, [avaliableProducts]);

  return (
    <>
      {(loading || loaderGetProducts) && (
        <div className={`flex animate-pulse flex-col gap-3 py-8 `}>
          <div className="h-6 w-3/4 rounded-md bg-gray-200" />
          <div className="h-4 w-2/3 rounded-md bg-gray-200" />
        </div>
      )}
      <Heading title={layout?.t} subTitle={layout?.st}>
        <div className="grid grid-cols-4 gap-5">
          {loading || loaderGetProducts ? (
            Array(4)
              .fill(0)
              ?.map?.((_, i) => <ShimmerCard key={i} />)
          ) : (
            <>
              {renderData?.map((data, index) => (
                <div
                  className="relative col-span-1 rounded-md border border-solid border-gray-c10"
                  key={index}
                >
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
                    <p className="text-sm font-normal text-gray-c9">
                      {data?.st}
                    </p>
                    {data?.tag ? (
                      <header className="absolute left-1 top-1 whitespace-nowrap rounded-full bg-custom-b1 px-1.5 py-[0.5px] text-xxs text-white-0">
                        {data?.tag || ''}
                      </header>
                    ) : null}

                    <Link
                      href={
                        data?.subTy !== 'GOLD_LOAN'
                          ? `/product-details/${data?.subTy}`
                          : '/loans/gold-loan'
                      }
                      className="flex items-center gap-2 text-xs font-medium text-blue-900"
                    >
                      <span>View more </span>
                      <span>
                        <Image src={RightVector} alt="RightVector" />
                      </span>
                    </Link>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>
      </Heading>
    </>
  );
};

export default AvaliableProductcard;
