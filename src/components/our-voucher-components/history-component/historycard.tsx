import Image from 'next/image';
import Link from 'next/link';

const Card = ({
  statuscard,
  selectedStatus,
}: {
  statuscard: any[];
  selectedStatus: string;
}) => {
  const filteredVouchers =
    selectedStatus === 'ALL'
      ? statuscard
      : statuscard.filter((voucher) => voucher.status === selectedStatus);

  return (
    <>
      {filteredVouchers.map((voucher, index) => (
        <Link
          key={voucher.id || index}
          href={
            voucher.status === 'COMPLETED'
              ? '/our-voucher/voucher-active'
              : voucher.status === 'FAILED'
              ? '/our-voucher/voucher-expire'
              : '/our-voucher/voucher-expire'
          }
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
                <div className="flex gap-2">
                  <Image
                    src={voucher?.brandLogo}
                    width={40}
                    height={40}
                    alt={`${voucher.image?.fileName || 'Voucher'} logo`}
                  />
                  <h6 className="mt-3.5 text-[14px] text-black-100">
                    {voucher.image?.fileName || ''}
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
                  <h4 className="text-[12px] text-[#3B3E43]">Validity</h4>
                  <h6 className="text-[12px] text-black-100"></h6>
                </span>
                <span className="text-[12px] text-[#3B3E43]">
                  <h6 className="text-center">Status</h6>
                  <div
                    className={`rounded-full px-2 py-1 text-xs text-white-0 ${
                      voucher.status === 'COMPLETED'
                        ? 'bg-green-10'
                        : voucher.status === 'FAILED'
                        ? 'bg-red-100'
                        : 'bg-yellow-500'
                    }`}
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
