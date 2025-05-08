import Image from 'next/image';
import React, { useEffect, useState } from 'react';

import Button from '@/components/Button';
import CircleChart from '@/components/circle-chart';
import { capitalize, formatCurrency } from '@/utils/helper';
import type {
  ActiveProductTypes,
  WalletData,
} from '@/utils/interfaceConstants';

const ActiveProductCard: React.FC<ActiveProductTypes> = ({
  data,
  walletsData,
}) => {
  const [walletData, setWalletData] = useState<WalletData>({});
  const [percentage, setPercentage] = useState(0);
  const [loader, setLoader] = useState(true);

  useEffect(() => {
    if (!walletsData?.length) {
      setLoader(false);
      return;
    }
    setLoader(true);
    const filteredData = walletsData?.filter(
      (ele) => ele?.productType === data?.type
    );
    setWalletData(filteredData?.[0]);
    setLoader(false);
  }, [walletsData?.length]);

  useEffect(() => {
    if (Object.keys(walletData || {})?.length) {
      setLoader(true);
      const per = Math.round(
        100 -
          Number(
            `${
              ((walletData?.availableCredit || 0) /
                (walletData?.creditLimit || 0)) *
              100
            }`
          ) || 0
      );
      setPercentage(per);
      setLoader(false);
    }
  }, [walletData]);

  return (
    <div className="col-span-1 w-[328px] rounded-[11px] border border-solid border-gray-c10 p-5 xl:w-[368px]">
      <div className="mb-5 flex justify-between gap-1">
        <div className="flex flex-col gap-3">
          <Image
            src={data?.icon}
            alt="ProductSvg"
            width={63}
            height={69}
            className="h-[69px] w-[63px]"
          />
          <h1 className="text-base font-medium text-black-c4">
            {data?.title ? capitalize(data?.title) : ''}
          </h1>
          <p className="text-sm font-normal text-gray-c11">
            Total Limit: ₹
            {walletData?.creditLimit
              ? formatCurrency(walletData?.creditLimit)
              : 0}
          </p>
          <p className="text-sm font-normal text-gray-c11">
            Avaliable Limit: ₹
            {walletData?.availableCredit
              ? formatCurrency(walletData?.availableCredit)
              : 0}
          </p>
        </div>
        <div className="w-36">
          <CircleChart seriesNo={[percentage]} color={`#6290FE`} />
        </div>
      </div>
      <Button btnType="primary" btnName="Manage" loader={false} />
    </div>
  );
};

export default ActiveProductCard;
