import Image from 'next/image';
import GrowthSvg from '@/public/growth.svg';

const GrowthList = ({ count = 3 }) => (
  <div className="my-4 flex justify-between">
    {[...Array(count)].map((_, i) => (
      <div key={i}>
        <Image src={GrowthSvg} alt="GrowthSvg" className="w-10 h-10" />
        <p className="text-xs font-normal mt-1">Growth</p>
      </div>
    ))}
  </div>
);

export default GrowthList;
