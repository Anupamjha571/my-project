import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

import ProductSvg from '@/public/product.svg';
import RightVector from '@/public/right-vector.svg';

type Props = {};

const AvaliableProductcard = (props: Props) => {
  return (
    <div className="col-span-1 rounded-md border border-solid border-gray-c10">
      <div className="relative h-16 bg-[#EBF7F5]">
        <Image
          src={ProductSvg}
          alt="ProductSvg"
          className="absolute left-4 top-7"
        />
      </div>
      <div className="mt-5 flex flex-col gap-3 p-4">
        <h4 className="text-base font-medium text-black-c4">Loans</h4>
        <p className="text-sm font-normal text-gray-c9">
          Personal, Business & More – Find the Right Loan for Every Goal
        </p>
        <Link
          href={'#'}
          className="flex items-center gap-2 text-xs font-medium text-blue-900"
        >
          <span>View more </span>
          <span>
            <Image src={RightVector} alt="RightVector" />
          </span>
        </Link>
      </div>
    </div>
  );
};

export default AvaliableProductcard;
