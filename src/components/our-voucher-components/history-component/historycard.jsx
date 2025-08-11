import Image from "next/image";
import Link from "next/link";

const Card = () => {
  return (
    <>
      <Link href="/our-voucher/voucher-active">
        <div className="h-full w-full ">
          <div className="flex ">
            <div className="absolute pt-[30px] ">
              <Image src="/whitecircle.svg" width={10} height={12} />
              <br></br>
              <Image src="/whitecircle.svg" width={10} height={12} />
              <br></br>
              <Image src="/whitecircle.svg" width={10} height={12} />
              <br></br>
              <Image src="/whitecircle.svg" width={10} height={12} />
            </div>
            <Image
              src="/Rectangle .svg"
              width={56}
              height={20}
              className="rounded-tl-2xl rounded-bl-2xl  "
            />
            {/**  first part in box */}
            <div className="w-full h-full shadow  rounded-tr-2xl rounded-br-2xl    ">
              <div className="flex justify-between p-3 ">
                <div className="flex gap-2 ">
                  <Image
                    src="/swiggy.svg"
                    width={22}
                    height={22}
                    className="size-14"
                  />
                  <h6 className="align-middle mt-3.5"> Swiggy voucher</h6>
                </div>

                <div>
                  <h6> ₹2000</h6>
                  <h6>1 Voucher</h6>
                </div>
              </div>

              <Image
                src="/line.svg"
                width={96}
                height={12}
                className="mt-4 w-full"
              />
              {/** second  */}
              <div className="flex justify-between p-3">
                <span>
                  <h4 className="text-[#3B3E43]">Validity</h4>
                  <h6>Use by 24 Jul 2025</h6>
                </span>
                <span>
                  Status
                  <Image src="/active.svg" width={45} height={18} />
                </span>
              </div>

              {/** last */}
              <div className="bg-[#F2F5FF] rounded-br-2xl w-full pt-2 pb-2 pl-[92px] pr-[92px]  ">
                <span className="flex justify-center gap-4">
                  <h6 className="text-[#477DFF]">View Detail </h6>
                  <Image src="/right-vector.svg" width={23} height={23} />
                </span>
              </div>
            </div>
          </div>
        </div>
      </Link>
      {/* 2 card */}
      <Link href="/our-voucher/voucher-exp">
        <div className="h-full w-full mt-9 ">
          <div className="flex ">
            <div className="absolute pt-[30px] ">
              <Image src="/whitecircle.svg" width={10} height={12} />
              <br></br>
              <Image src="/whitecircle.svg" width={10} height={12} />
              <br></br>
              <Image src="/whitecircle.svg" width={10} height={12} />
              <br></br>
              <Image src="/whitecircle.svg" width={10} height={12} />
            </div>
            <Image
              src="/Rectangle .svg"
              width={56}
              height={20}
              className="rounded-tl-2xl rounded-bl-2xl  "
            />
            {/**  first part in box */}
            <div className="w-full h-full shadow  rounded-tr-2xl rounded-br-2xl    ">
              <div className="flex justify-between p-3 ">
                <div className="flex gap-2 ">
                  <Image
                    src="/swiggy.svg"
                    width={22}
                    height={22}
                    className="size-14"
                  />
                  <h6 className="align-middle mt-3.5"> Swiggy voucher</h6>
                </div>

                <div>
                  <h6> ₹2000</h6>
                  <h6>1 Voucher</h6>
                </div>
              </div>

              <Image
                src="/line.svg"
                width={96}
                height={12}
                className="mt-4 w-full"
              />
              {/** second  */}
              <div className="flex justify-between p-3">
                <span>
                  <h4 className="text-[#3B3E43]">Validity</h4>
                  <h6>Expired on 16 August</h6>
                </span>
                <span>
                  Status
                  <Image src="/expire.svg" width={45} height={18} />
                </span>
              </div>

              {/** last */}
              <div className="bg-[#F2F5FF] rounded-br-2xl w-full pt-2 pb-2 pl-[92px] pr-[92px]  ">
                <span className="flex justify-center gap-4">
                  <h6 className="text-[#477DFF]">View Detail </h6>
                  <Image src="/right-vector.svg" width={23} height={23} />
                </span>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </>
  );
};

export default Card;
