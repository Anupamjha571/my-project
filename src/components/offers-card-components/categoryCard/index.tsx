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
      className="mb-3 flex cursor-pointer flex-col items-center gap-0 text-blue-800"
      href={`/brands/${ele.categoryId}`}
    >
      <div className="flex size-[49px] items-center justify-center overflow-hidden rounded-[50px] bg-white-500">
        <Image
          sizes="100vw"
          fill={false}
          width={0}
          height={0}
          src={ele?.url}
          alt={'logo'}
          className="size-full"
        />
      </div>
      <span className="whitespace-nowrap text-xxs font-semibold tracking-[0.12px] text-black-100">
        {ele.categoryName}
      </span>
    </Link>
  );
};

export default CategoryCard;
