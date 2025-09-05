import Image from 'next/image';
import { useRouter } from 'next/router';
import React from 'react';

const Search = ({
  data,
  searchTerm,
  setSearchTerm,
}: {
  data: { payload: any } | null;
  searchTerm: string;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
}) => {
  const router = useRouter();

  return (
    <>
      <div className="flex h-[47px] items-center justify-between rounded-full border-2 border-transparent bg-white-0 px-4 shadow">
        <Image
          src="/search.svg"
          alt="search icon"
          width={16}
          height={16}
          className="size-4"
        />
        <input
          className="mx-2 flex-1 text-sm outline-none"
          placeholder="Search brands"
          onChange={(e) => setSearchTerm(e.target.value)}
          value={searchTerm}
        />
        <Image
          src="/close.svg"
          alt="close icon"
          width={16}
          height={16}
          className="size-4 cursor-pointer"
          onClick={() => setSearchTerm('')}
        />
      </div>

      <div className="mt-5 flex gap-3 overflow-x-auto whitespace-nowrap [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <button
          className="rounded-full bg-white-0 px-4 text-sm hover:bg-blue-500"
          onClick={() => window.location.reload()}
        >
          ALL
        </button>

        {data?.payload?.map((item, i) => (
          <span
            key={i}
            onClick={() =>
              router.replace(
                {
                  pathname: '/our-voucher/brands/',
                  query: { categoryId: item?.id },
                },
                { shallow: true }
              )
            }
            className={`cursor-pointer rounded-full px-4 py-2 text-sm ${
              router?.query?.categoryId === item.id
                ? 'bg-blue-500 text-white-0'
                : 'bg-white-0 text-black-10'
            }`}
          >
            {item?.name}
          </span>
        ))}
      </div>
    </>
  );
};

export default Search;
