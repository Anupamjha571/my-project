import Image from 'next/image';

interface GrowthListProps {
  ele: {
    icon: string;
    t: string;
  }[];
}

const GrowthList: React.FC<GrowthListProps> = ({ ele }) => (
  <div className="my-4 flex justify-between">
    {ele?.map((data, i: number) => (
      <div key={i}>
        <Image
          src={data?.icon}
          alt="GrowthSvg"
          className="size-10"
          width={40}
          height={40}
        />
        <p className="mt-1 text-xs font-normal">{data?.t}</p>
      </div>
    ))}
  </div>
);

export default GrowthList;
