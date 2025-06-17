import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

import { DemoLogo } from '@/utils/constants';

interface OffersCardProps {
  item: {
    url: string;
    brand: string;
    description: string;
    id: string;
  };
}

const OffersCard: React.FC<OffersCardProps> = ({ item }) => {
  return (
    <Link
      href={`/offers/${item?.id}`}
      className="col-span-1 flex h-full flex-col overflow-hidden rounded-xl bg-white-0 text-black-10"
      style={{
        boxShadow: `rgba(17, 17, 26, 0.1) 0px 0px 10px, rgba(17, 17, 26, 0.1) 0px 0px 10px, rgba(17, 17, 26, 0.1) 0px 5px 8px`,
      }}
    >
      <div className="!h-24 w-full">
        <Image
          src={item?.url || DemoLogo}
          alt="Banner"
          sizes="100vw"
          fill={false}
          width={0}
          height={0}
          className="size-full object-contain object-center p-2"
        />
      </div>
      <div className="flex h-full flex-col justify-between gap-3 bg-slate-200 p-3">
        {/*   <div className="absolute top-1/3 left-1/3 flex flex-col gap-2">
        <div className="h-9 w-9 rounded-[50px] bg-white-0">
            <Image src={PaytmIcon} alt="PaytmIcon" />
          </div>
          <h4 className="text-xxs font-bold">{capitalize(item?.brand)}</h4>
        </div> */}
        <div className="flex h-full flex-col justify-between gap-2">
          <h6 className="text-xs font-bold !text-black-10">
            {item?.description}
          </h6>
          <header className="text-xxs font-normal !text-black-10">
            additional discount
          </header>
        </div>
        <header className="!hover:no-underline cursor-pointer text-xxs font-bold text-blue-800">
          Buy Now
        </header>
      </div>
    </Link>
  );
};

export default OffersCard;
