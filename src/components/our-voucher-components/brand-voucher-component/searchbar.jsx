import React, { useState } from "react";
import Image from "next/image";

const Search = () => {
  const [change, setChange] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <>
      <div className="flex  h-[47px] px-4 items-center justify-between border-2 border-transparent shadow rounded-full bg-white-0 ">
        <Image
          src="/search.svg"
          alt="search icon"
          width={16}
          height={16}
          className="w-4 h-4"
        />
        <input
          className="flex-1 mx-2 outline-none text-sm"
          placeholder="Search brands"
          onChange={(e) => setSearchTerm(e.target.value)}
          value={searchTerm}
        />
        <Image
          src="/close.svg"
          alt="close icon"
          width={16}
          height={16}
          className="w-4 h-4 cursor-pointer"
          onClick={() => setSearchTerm("")}
        />
      </div>

      <div className="flex gap-3 mt-5 overflow-x-auto whitespace-nowrap [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        {["All brands", "Travel", "Food and Beverages", "Entertainment"].map(
          (item, i) => (
            <span
              key={i}
              onClick={() => setChange(item)}
              className={`rounded-full px-4 py-2 text-sm cursor-pointer ${
                change === item
                  ? "bg-blue-500 text-white-0"
                  : "bg-white-0 text-black-10"
              }`}
            >
              {item}
            </span>
          )
        )}
      </div>
    </>
  );
};

export default Search;
