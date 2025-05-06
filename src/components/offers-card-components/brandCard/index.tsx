import React from 'react';
import HNMSvg from '@/public/H&M.svg';
import Link from 'next/link';

interface BrandCardProps {
  item: {
    logo: string;
    discount: string;
    id: string;
  };
}

const BrandCard: React.FC<BrandCardProps> = ({ item }) => {
  return (
    <>
      <Link
        href={`/coupons/${item?.id}`}
        style={{
          boxShadow: `rgba(17, 17, 26, 0.1) 0px 0px 10px, rgba(17, 17, 26, 0.1) 0px 0px 10px, rgba(17, 17, 26, 0.1) 0px 5px 8px`,
        }}
        className='w-full flex flex-col justify-between overflow-hidden min-h-16 h-full bg-white-0 rounded'
      >
        <div className='object-contain'>
          <img
            src={item?.logo || HNMSvg}
            alt='HNMSvg'
            className='w-full h-full p-2'
          />
        </div>
        <p className='bg-slate-200 text-black-10 text-center !m-0 py-2 text-xs font-bold w-full h-fit'>
          {item?.discount}
        </p>
      </Link>
    </>
  );
};

export default BrandCard;
