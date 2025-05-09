import Image from 'next/image';
import GrowthSvg from '@/public/growth.svg';

const RequirementGrid = ({ count = 4 }) => (
  <div className="grid grid-cols-2 gap-4">
    {[...Array(count)].map((_, i) => (
      <div
        key={i}
        className="col-span-1 border border-solid border-custom-g2 rounded-lg"
      >
        <div className="bg-[#F5F8FF] p-3">
          <div className="w-10 h-10 bg-white-0 rounded-[50px] flex items-center justify-center">
            <Image src={GrowthSvg} alt="GrowthSvg" className="w-8 h-8" />
          </div>
        </div>
        <p className="text-xs font-normal py-3 px-2">Turnover of Rs 1 Crore</p>
      </div>
    ))}
  </div>
);

export default RequirementGrid;
