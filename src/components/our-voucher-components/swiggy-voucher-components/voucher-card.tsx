import Image from 'next/image';

const Card = ({ cardName, data, selectedAmount, quantity }) => {
  return (
    <>
      <div className="h-[138px] items-center  rounded-t-2xl bg-[linear-gradient(180deg,_#224079_0%,_#3F76DF_100%)]  p-5  text-center ">
        <div>
          <div className="p-5 ">
            <p className="text-white flex items-center justify-center  gap-2 text-3xl font-bold text-white-0">
              ₹ {selectedAmount}
              {/* <Image
                src="/pencil.svg"
                width={16}
                height={16}
                alt="pencil"
                className=""
              /> */}
            </p>
            <p className="text-[12px] text-white-0">{quantity} voucher</p>
          </div>
        </div>
      </div>
      <div className="flex h-[48px]  items-center justify-between space-x-1  rounded-b-2xl  bg-[#2A4F95]  px-4">
        <div className="flex items-center justify-center gap-2">
          {data?.brandLogo && (
            <Image
              src={data.brandLogo}
              alt="brand image"
              width={20}
              height={20}
              className=" size-9 rounded-full object-cover"
            />
          )}

          <span className=" text-sm text-white-0">
            {cardName || ''} voucher
          </span>
        </div>

        <p className="mt-1 text-right text-xs text-white-0">
          {data?.validity || ''}
        </p>
      </div>
    </>
  );
};

export default Card;
