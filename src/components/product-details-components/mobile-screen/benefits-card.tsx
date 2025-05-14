import Image from 'next/image';

interface BenefitCardListProps {
  ele: {
    cts: {
      t: string;
      icon: string;
    }[];
  };
}

const BenefitCardList: React.FC<BenefitCardListProps> = ({ ele }) => (
  <div className="flex flex-col gap-4">
    {ele?.cts?.map((data, i: number) => (
      <div key={i} className="flex flex-col gap-4">
        <div className="flex items-center gap-4">
          <Image
            src={data?.icon}
            alt="GrowthSvg"
            width={22}
            height={21}
            className="h-[21px] w-[22px]"
          />
          <p className="text-xs font-normal">{data?.t}</p>
        </div>
        <hr />
      </div>
    ))}
  </div>
);

export default BenefitCardList;
