import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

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
      className='col-span-1 h-full flex flex-col overflow-hidden rounded-xl bg-white-0 text-black '
      style={{
        boxShadow: `rgba(17, 17, 26, 0.1) 0px 0px 10px, rgba(17, 17, 26, 0.1) 0px 0px 10px, rgba(17, 17, 26, 0.1) 0px 5px 8px`,
      }}
    >
      <div className='!h-24 w-full'>
        <Image
          src={item?.url}
          alt='Banner'
          sizes='100vw'
          fill={false}
          width={0}
          height={0}
          className='w-full p-2 h-full object-contain object-center'
        />
      </div>
      <div className='p-3 flex flex-col justify-between gap-3 bg-slate-200 h-full'>
        {/*   <div className="absolute top-1/3 left-1/3 flex flex-col gap-2">
        <div className="h-9 w-9 rounded-[50px] bg-white-0">
            <Image src={PaytmIcon} alt="PaytmIcon" />
          </div>
          <h4 className="text-xxs font-bold">{capitalize(item?.brand)}</h4>
        </div> */}
        <div className='flex flex-col gap-2 h-full justify-between'>
          <h6 className='text-xs font-bold !text-black-10'>
            {item?.description}
          </h6>
          <header className='text-xxs font-normal !text-black-10'>
            additional discount
          </header>
        </div>
        <header className='cursor-pointer text-xxs font-bold text-blue-800 !hover:no-underline'>
          Buy Now
        </header>
      </div>
    </Link>
  );
};

export default OffersCard;
