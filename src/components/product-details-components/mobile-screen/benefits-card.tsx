import Image from 'next/image';

import GrowthSvg from '@/public/growth.svg';

const BenefitCardList = ({ count = 4 }) => (
  <div className="flex flex-col gap-4">
    {[...Array(count)].map((_, i) => (
      <div key={i} className="flex flex-col gap-4">
        <div className="flex items-center gap-4">
          <Image
            src={GrowthSvg}
            alt="GrowthSvg"
            className="h-[21px] w-[22px]"
          />
          <p className="text-xs font-normal">
            Fast processing with 95% approval rate.
          </p>
        </div>
        <hr />
      </div>
    ))}
  </div>
);

export default BenefitCardList;
