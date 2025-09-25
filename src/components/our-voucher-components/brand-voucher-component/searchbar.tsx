import Image from 'next/image';
import { useRouter } from 'next/router';
import React, { useEffect, useRef } from 'react';

import type { SearchBar } from '@/utils/interfaceConstants';

const Search: React.FC<SearchBar> = ({
  data,
  searchTerm,
  setSearchTerm,
  setSelectedCategory,
}) => {
  const router = useRouter();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const selectedCategoryRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (selectedCategoryRef.current && scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const selected = selectedCategoryRef.current;

      const containerRect = container.getBoundingClientRect();
      const selectedRect = selected.getBoundingClientRect();

      const offset = selectedRect.left - containerRect.left;
      container.scrollTo({
        left: offset - container.clientWidth / 2 + selected.clientWidth / 2,
        behavior: 'smooth',
      });
    }
  }, []);

  return (
    <>
      <div className="flex h-12 items-center justify-between rounded-full border-2 border-transparent bg-white-0 px-4 shadow">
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

      <div
        ref={scrollContainerRef}
        className="mt-5 flex gap-3 overflow-x-auto whitespace-nowrap [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <button
          className={`rounded-full px-4 text-sm ${
            !router.query.categoryId
              ? 'bg-blue-500 text-white-0'
              : 'bg-white-0 text-black-10 hover:bg-blue-500 hover:text-white-0'
          }`}
          onClick={() => {
            setSelectedCategory('');
            router.replace('/our-voucher/brands/');
          }}
        >
          ALL
        </button>

        {data?.payload?.map((item, i) => {
          const isSelected = router?.query?.categoryId === item.id;
          return (
            <span
              key={i}
              ref={isSelected ? selectedCategoryRef : null}
              onClick={() => {
                setSelectedCategory(item.id);
                router.replace(
                  {
                    pathname: '/our-voucher/brands/',
                    query: { categoryId: item?.id },
                  },
                  { shallow: true }
                );
              }}
              className={`cursor-pointer rounded-full px-4 py-2 text-sm ${
                isSelected
                  ? 'bg-blue-500 text-white-0'
                  : 'bg-white-0 text-black-10'
              }`}
            >
              {item?.name}
            </span>
          );
        })}
      </div>
    </>
  );
};

export default Search;
