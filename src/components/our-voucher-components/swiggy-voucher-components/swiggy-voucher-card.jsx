import Image from "next/image";

const Card = () => {
  return (
    <>
      <div className="bg-[linear-gradient(180deg,_#224079_0%,_#3F76DF_100%)] p-5  rounded-tl-2xl rounded-tr-2xl  items-center  h-[138px] text-center">
        <div>
          <div className="p-5 ">
            <p className="text-white text-3xl font-bold flex  items-center justify-center gap-2 text-white-0">
              ₹1500
              <Image
                src="/pencil.svg"
                width={16}
                height={16}
                alt="pencil"
                className=""
              />
            </p>
            <p className="text-[12px] text-white-0">3 vouchers purchased</p>
          </div>
        </div>
      </div>
      <div className="flex justify-between  bg-[#2A4F95] items-center space-x-1  rounded-br-2xl  rounded-bl-2xl  h-[48px] pl-4 pr-4">
        <div className="flex gap-1">
          <Image
            src="/swiggy.svg"
            alt="Swiggy"
            width={56}
            height={56}
            className="w-5 h-5  rounded-full"
          />
          <span className="text-sm text-white-0">Swiggy voucher</span>
        </div>

        <p className="text-xs text-right text-white-0 mt-1">
          Valid till
          <br />
          15 Aug 2025
        </p>
      </div>
    </>
  );
};

export default Card;
