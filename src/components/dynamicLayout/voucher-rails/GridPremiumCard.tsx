import Image from 'next/image';
import Link from 'next/link';

import type { VoucherProps } from '@/utils/interfaceConstants';

import Heading from './heading';

const GridPremiumCard: React.FC<VoucherProps> = ({ layout, heading }) => {
  return (
    <div className="p-4 text-base">
      <b>
        <Heading heading={heading} redirection={'/our-voucher/brands'} />
      </b>
      <div className="grid  grid-cols-2  flex-wrap gap-6 py-2">
        {layout &&
          layout?.cts?.map((ele, i) => (
            <Link
              key={i}
              href={`/our-voucher/voucher-detail?name=${encodeURIComponent(
                ele?.t
              )}&id=${ele?.cta?.action}`}
            >
              <div
                key={i}
                className="relative flex aspect-square w-full flex-col justify-between gap-2 rounded-xl bg-[#F6F4F4] p-2"
                style={{
                  backgroundImage: `url(${ele?.bgImg})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              >
                {/* <AppIcon
                icon={ele?.icon}
                className="!size-14"
                loaderClassName="!rounded"
              /> */}
                <Image
                  src={ele?.icon || '/placeholder.png'}
                  alt="imagine"
                  width={56}
                  height={56}
                  className="float-left size-14 rounded-full  "
                />
                <div className="h-16 w-full items-center rounded-lg bg-white-0 p-3 ">
                  <label className="block text-[11px]   font-medium text-[#3B3E43]">
                    {ele?.t}
                  </label>
                  <span className="mt-1 flex items-center justify-between gap-4">
                    <h6 className="text-xs font-semibold  text-[#168819] ">
                      {ele?.st}
                    </h6>
                    <Image
                      src="/rightcirclearrow.svg"
                      width={56}
                      height={56}
                      className="size-5"
                      alt={'arrow'}
                    />
                  </span>
                </div>
              </div>
            </Link>
          ))}
      </div>
    </div>
  );
};

export default GridPremiumCard;
