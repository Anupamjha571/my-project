import Image from "next/image";
import Link from "next/link";

const vouchers = [
  {
    id: 1,
    href: "/our-voucher/voucher-active",
    amount: 2000,
    count: 1,
    validityText: "Use by 24 Jul 2025",
    statusImg: "/active.svg",
    statusAlt: "Active",
    statusText: "Status",
  },
  {
    id: 2,
    href: "/our-voucher/voucher-expire",
    amount: 2000,
    count: 1,
    validityText: "Expired on 16 August",
    statusImg: "/expire.svg",
    statusAlt: "Expired",
    statusText: "Status",
  },
];

const Card = () => {
  return (
    <>
      {vouchers.map((voucher) => (
        <Link key={voucher.id} href={voucher.href}>
          <div className="mt-6 flex size-full h-full">
            {/* <div className="h-full"> */}
            <div className="flex min-h-full w-12 flex-col justify-center gap-3 rounded-l-2xl bg-blue-100">
              {Array(4)
                .fill(null)
                .map((ele, i) => (
                  <div className="relative right-1.5  size-4 rounded-full bg-white-0 "></div>
                ))}
            </div>

            <div className="size-full rounded-r-2xl shadow">
              <div className="flex justify-between p-3">
                <div className="flex gap-2">
                  <Image
                    src="/swiggy.svg"
                    width={40}
                    height={40}
                    alt="Swiggy logo"
                  />
                  <h6 className="mt-3.5 align-middle text-[14px] text-black-100">
                    Swiggy voucher
                  </h6>
                </div>
                <div>
                  <h6 className="text-[18px] text-black-100">
                    ₹{voucher.amount}
                  </h6>
                  <h6 className="text-[12px] text-black-100">
                    {voucher.count} Voucher
                  </h6>
                </div>
              </div>

              <Image
                src="/line.svg"
                width={96}
                height={12}
                className="mt-4 w-full"
                alt="divider line"
              />

              <div className="flex justify-between p-3">
                <span>
                  <h4 className="text-[12px] text-[#3B3E43]">Validity</h4>
                  <h6 className="text-[12px] text-black-100">
                    {voucher.validityText}
                  </h6>
                </span>
                <span className="text-[12px] text-[#3B3E43]">
                  {voucher.statusText}
                  <Image
                    src={voucher.statusImg}
                    width={45}
                    height={18}
                    alt={voucher.statusAlt}
                  />
                </span>
              </div>

              <div className="w-full  rounded-br-2xl bg-[#F2F5FF] px-[92px] py-2">
                <span className="flex justify-center gap-4">
                  <h6 className="text-[12px] text-[#477DFF]">View Detail</h6>
                  <Image
                    src="/right-vector.svg"
                    width={12}
                    height={12}
                    alt="right arrow"
                  />
                </span>
              </div>
            </div>
          </div>
        </Link>
      ))}
    </>
  );
};

export default Card;
