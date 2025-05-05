import Image from 'next/image';
import React from 'react';

import Button from '@/components/Button';
import ProductSvg from '@/public/product.svg';

const ActiveProductCard = () => {
  return (
    <div className="w-[368px] rounded-[11px] border border-solid border-gray-c10 p-5">
      <div className="mb-5">
        <div className="flex flex-col gap-3">
          <Image src={ProductSvg} alt="ProductSvg" />
          <h1 className="text-base font-medium text-black-c4">SCF</h1>
          <p className="text-sm font-normal text-gray-c11">
            Total Limit: ₹20,00,000
          </p>
        </div>
      </div>
      <Button btnType="primary" btnName="Manage" loader={false} />
    </div>
  );
};

export default ActiveProductCard;
