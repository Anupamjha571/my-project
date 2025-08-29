import Image from "next/image";
import Link from "next/link";
import React from "react";

const Voucher = ({
  data,
  searchTerm,
  selectedCategory,
}: {
  data: any;
  searchTerm: string;
  selectedCategory: string;
}) => {
  const filteredData = data?.payload?.filter((ele, i) => {
    const matchesSearch = ele?.name
      ?.toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory = selectedCategory
      ? ele.brandDetails?.some((bd: any) =>
          bd.finalBrandName
            ?.toLowerCase()
            .includes(selectedCategory.name.toLowerCase())
        )
      : true;

    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <div className="mt-4 flex items-center justify-between ">
        <h5>{data?.payload?.length} vouchers</h5>
        {/* <div className="flex h-[33px] items-center gap-2 rounded-full border-2 border-transparent bg-[#F0F4FF] px-3 text-[12px] text-[#477DFF] ">
          <Image
            src="/set.svg"
            alt="sort icon"
            width={16}
            height={16}
            className="size-4"
          />
          <span>{data?.payload?.sort}Sort</span>
        </div> */}
      </div>

      <div className="mt-6 flex h-screen w-[500px] flex-col gap-4 overflow-y-scroll">
        {filteredData?.map((ele, i) => (
          <div key={i}>
            <Link
              className="flex items-center gap-4 p-2"
              href={`/our-voucher/voucher?name=${ele?.name}&id=${ele?.id}`}
            >
              <div className="flex  size-14 items-center justify-center rounded-2xl">
                <Image
                  src={ele?.logo}
                  alt="logo"
                  width={40}
                  height={40}
                  className="size-14"
                />
              </div>
              <div>
                <p className="text-sm font-medium text-[#3B3E43]">
                  {ele?.name}
                </p>
                <p className="text-base font-semibold text-[#168819]">
                  {ele?.discount}
                </p>
              </div>
            </Link>
            <Image
              src="/line.svg"
              alt="line"
              width={400}
              height={25}
              className=""
            />
          </div>
        ))}
      </div>
    </>
  );
};

export default Voucher;
