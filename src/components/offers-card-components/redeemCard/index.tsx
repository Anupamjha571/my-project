import React, { FC } from 'react';

interface RedeemCardProps {
  data: string[] | undefined;
}

const RedeemCard: FC<RedeemCardProps> = ({ data }: RedeemCardProps) => {
  return (
    <div
      className="mt-2 rounded-xl bg-white-0 p-3 shadow-md"
      style={{ boxShadow: '0px 0px 10px 0px rgba(0, 0, 0, 0.15)' }}
    >
      <h1 className="my-3 text-xs font-semibold text-black">How to redeem</h1>

      <div>
        {data?.map((ele: string, i: number) => (
          <div key={i} className="mt-4 flex gap-3">
            <h1 className="flex h-5 w-5 items-center justify-center rounded-[50px] border border-solid border-blue-900 p-2 text-xxs font-medium text-blue-900">
              {i + 1}
            </h1>
            <h3 className="text-xxs font-normal text-gray-g11">{ele}</h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RedeemCard;
