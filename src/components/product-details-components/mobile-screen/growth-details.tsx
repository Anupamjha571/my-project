import Image from 'next/image';

import GrowthSvg from '@/public/growth.svg';

const GrowthList = ({ count = 3 }) => (
  <div className="my-4 flex justify-between">
    {[...Array(count)].map((_, i) => (
      <div key={i}>
        <Image src={GrowthSvg} alt="GrowthSvg" className="size-10" />
        <p className="mt-1 text-xs font-normal">Growth</p>
      </div>
    ))}
  </div>
);

export default GrowthList;
