import Image from 'next/image';
import GrowthSvg from '@/public/growth.svg';

const BenefitCardList = ({ count = 4 }) => (
  <div className="flex flex-col gap-4">
    {[...Array(count)].map((_, i) => (
      <div key={i} className="flex flex-col gap-4">
        <div className="flex gap-4 items-center">
          <Image
            src={GrowthSvg}
            alt="GrowthSvg"
            className="w-[22px] h-[21px]"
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
