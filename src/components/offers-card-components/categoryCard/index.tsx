import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

interface CategoryCardProps {
  ele: {
    categoryId: string;
    url?: string;
    categoryName?: string;
  };
}

const CategoryCard: React.FC<CategoryCardProps> = ({ ele }) => {
  return (
    <Link
      className='flex cursor-pointer flex-col items-center gap-0 text-blue-800 mb-3'
      href={`/brands/${ele.categoryId}`}
    >
      <div className='flex justify-center items-center overflow-hidden w-[49px] h-[49px] rounded-[50px] bg-white-0'>
        <Image
          sizes='100vw'
          fill={false}
          width={0}
          height={0}
          src={ele?.url}
          alt={'logo'}
          className='w-full h-full'
        />
      </div>
      <span className='text-xxs font-semibold tracking-[0.12px] whitespace-nowrap'>
        {ele.categoryName}
      </span>
    </Link>
  );
};

export default CategoryCard;
