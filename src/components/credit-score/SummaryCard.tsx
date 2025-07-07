import React from 'react';

type Stats = {
  label: string;
  value: string;
}[];
interface SummaryCardProps {
  heading: string;
  status?: string;
  stats?: Stats;
  statusStyle?: string;
}

const SummaryCard: React.FC<SummaryCardProps> = ({
  heading,
  status,
  stats,
  statusStyle,
}) => {
  return (
    <div className="w-full rounded-xl border bg-white-0  p-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xs font-medium text-blue-950">{heading}</h1>

        <div
          className={`${
            !status && 'hidden'
          } justify-start rounded-md  px-2 py-1 text-center text-xxs font-medium  outline outline-1 outline-offset-[-1px] ${statusStyle}`}
        >
          {status}
        </div>
      </div>
      {stats && (
        <div className="mt-4 overflow-scroll rounded-b-xl p-1">
          <div className="flex justify-between gap-2">
            {stats.map((stat, i) => (
              <div key={i}>
                <h1 className="whitespace-nowrap text-xs text-blue-c7 opacity-60">
                  {stat.label}
                </h1>
                <h2
                  className={`${i === 1 && 'text-center'} ${
                    i === stats.length - 1 && 'text-end'
                  } text-xs font-medium text-blue-c7`}
                >
                  {stat.value}
                </h2>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SummaryCard;
