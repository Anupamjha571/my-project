import Image from "next/image";
import React, { useMemo, useState } from "react";

const Search = ({ data }: { data: { payload: any[] } | null }) => {
  const [change, setChange] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredData = useMemo(() => {
    if (!data?.payload) return [];

    return data.payload.filter((item) =>
      item?.name?.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, data]);
  return (
    <>
      <div className="flex  h-[47px] items-center justify-between rounded-full border-2 border-transparent bg-white-0 px-4 shadow ">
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
          onClick={() => setSearchTerm("")}
        />
      </div>

      <div className="mt-5 flex gap-3 overflow-x-auto whitespace-nowrap [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {data?.payload?.map((item, i) => (
          <span
            key={i}
            onClick={() => setChange(item)}
            className={`cursor-pointer rounded-full px-4 py-2 text-sm ${
              change === item
                ? "bg-blue-500 text-white-0"
                : "bg-white-0 text-black-10"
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
