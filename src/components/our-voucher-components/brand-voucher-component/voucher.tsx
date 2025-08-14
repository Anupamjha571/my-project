import Image from 'next/image';
import router from 'next/router';
import React from 'react';

const Voucher = ({ data }) => {
  console.log(data);

  return (
    <>
      <div className="mt-4 flex items-center justify-between ">
        <h5>{data?.payload?.length} vouchers</h5>
        <div className="flex h-[33px] items-center gap-2 rounded-full border-2 border-transparent bg-[#F0F4FF] px-3 text-[12px] text-[#477DFF] ">
          <Image
            src="/set.svg"
            alt="sort icon"
            width={16}
            height={16}
            className="size-4"
          />
          <span>Sort</span>
        </div>
      </div>

      <div className="mt-6 flex h-screen w-[500px] flex-col gap-4 overflow-y-scroll">
        {data?.payload?.map((ele, i) => (
          <div key={i}>
            <div
              className="flex items-center gap-4 p-2"
              onClick={() => router.push('/our-voucher/swiggy-voucher')}
            >
              <div className="flex  size-14 items-center justify-center rounded-2xl">
                <Image
                  src={ele?.logo}
                  alt="Swiggy"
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
            </div>
            <Image
              src="/line.svg"
              alt=""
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
