import Image from 'next/image';

interface RequirementGridProps {
  ele: {
    cts: {
      icon: string;
      t: string;
    }[];
  };
}

const RequirementGrid: React.FC<RequirementGridProps> = ({ ele }) => (
  <div className="grid grid-cols-2 gap-4">
    {ele?.cts?.map((data, i) => (
      <div
        key={i}
        className="col-span-1 rounded-lg border border-solid border-custom-g2"
      >
        <div className="bg-[#F5F8FF] p-3">
          <div className="flex size-10 items-center justify-center rounded-[50px] bg-white-0">
            <Image
              src={data?.icon}
              alt="GrowthSvg"
              className="size-8"
              width={32}
              height={32}
            />
          </div>
        </div>
        <p className="px-2 py-3 text-xs font-normal">{data?.t}</p>
      </div>
    ))}
  </div>
);

export default RequirementGrid;
