import Image from 'next/image';

import GrowthSvg from '@/public/growth.svg';

const RequirementGrid = ({ count = 4 }) => (
  <div className="grid grid-cols-2 gap-4">
    {[...Array(count)].map((_, i) => (
      <div
        key={i}
        className="col-span-1 rounded-lg border border-solid border-custom-g2"
      >
        <div className="bg-[#F5F8FF] p-3">
          <div className="flex size-10 items-center justify-center rounded-[50px] bg-white-0">
            <Image src={GrowthSvg} alt="GrowthSvg" className="size-8" />
          </div>
        </div>
        <p className="px-2 py-3 text-xs font-normal">Turnover of Rs 1 Crore</p>
      </div>
    ))}
  </div>
);

export default RequirementGrid;
