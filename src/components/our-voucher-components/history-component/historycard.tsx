import Image from 'next/image';
import Link from 'next/link';

function getStatus(code: string) {
  let color = '';

  switch (code) {
    case 'COMPLETED':
      color = 'bg-green-10';
      break;
    case 'FAILED':
      color = 'bg-red-100';
      break;
    default:
      color = 'bg-yellow-500';
  }
  return color;
}
const Card = ({
  status,
  selectedStatus,
}: {
  status: any[];
  selectedStatus: string;
}) => {
  const filteredVouchers =
    selectedStatus === 'ALL'
      ? status
      : status.filter((voucher) => voucher.status === selectedStatus);

  return (
    <>
      {filteredVouchers.map((voucher, index) => (
        <Link
          key={voucher.id || index}
          href={`/our-voucher/voucher-status?id=${voucher.id}`}
        >
          <div className="mt-6 flex size-full h-full">
            <div className="flex min-h-full w-12 flex-col justify-center gap-3 rounded-l-2xl bg-blue-100">
              <div className="relative inset-[100px] left-3 size-0 -rotate-90 text-lg text-white-0">
                VOUCHER
              </div>
              {Array(4)
                .fill(null)
                .map((_, i) => (
                  <div
                    key={i}
                    className="relative bottom-1.5 right-1.5 size-4 rounded-full bg-white-0"
                  ></div>
                ))}
            </div>

            <div className="size-full rounded-r-2xl shadow">
              <div className="flex justify-between p-3">
                <div className=" flex gap-3 ">
                  <Image
                    src={voucher?.brandLogo || '/placeholder.svg'}
                    width={40}
                    height={40}
                    alt={`${voucher?.image?.fileName || 'Voucher'} logo`}
                    className="size-12 rounded-lg "
                  />

                  <h6 className="mt-1.5 align-middle text-[14px] text-black-100">
                    {voucher.image?.fileName || voucher?.productCode}
                  </h6>
                </div>
                <div>
                  <h6 className="text-[18px] text-black-100">
                    ₹{voucher.price}
                  </h6>
                  <h6 className="text-[12px] text-black-100">
                    {voucher.quantity} Voucher
                  </h6>
                </div>
              </div>

              <hr />

              <div className="flex justify-between p-3">
                <span>
                  <h4 className="text-[12px] text-[#3B3E43]"></h4>
                  <h6 className="text-[12px] text-black-100"></h6>
                </span>
                <span className="text-[12px] text-[#3B3E43]">
                  <h6 className="text-center">Status</h6>
                  <div
                    className={`rounded-full px-2 py-1 text-xs text-white-0 ${getStatus(
                      voucher?.status
                    )}`}
                  >
                    {voucher.status}
                  </div>
                </span>
              </div>

              <div className="w-full rounded-br-2xl bg-[#F2F5FF] px-[92px] py-2">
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
