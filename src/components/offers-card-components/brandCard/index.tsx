import Link from 'next/link';
import React from 'react';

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
        className="flex size-full min-h-16 flex-col justify-between overflow-hidden rounded bg-white-0"
      >
        <div className="object-contain">
          <img
            src={
              item?.logo
                ? item?.logo
                : 'https://kredmint-public.s3.ap-south-1.amazonaws.com/brand_logo/Zambar'
            }
            alt="HNMSvg"
            className="size-full p-2"
          />
        </div>
        <p className="!m-0 h-fit w-full bg-slate-200 py-2 text-center text-xs font-bold text-black-10">
          {item?.discount}
        </p>
      </Link>
    </>
  );
};

export default BrandCard;
