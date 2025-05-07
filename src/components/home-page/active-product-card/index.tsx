import Image from 'next/image';
import React, { useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';

import Button from '@/components/Button';
import CircleChart from '@/components/circle-chart';
import useNewHttp from '@/hooks/useNewHttp';
import { GET_WALLET_BY_ACCOUNT_ID } from '@/utils/APIConstant';
import { CookieNames } from '@/utils/constants';
import { capitalize } from '@/utils/helper';
import type { ActiveProductTypes } from '@/utils/interfaceConstants';

const ShimmerCard = () => (
  <div className="col-span-1 w-[328px] animate-pulse rounded-[11px] border border-solid border-gray-300 p-5 xl:w-[368px]">
    <div className="mb-5">
      <div className="flex flex-col gap-3">
        <div className="h-[69px] w-[63px] rounded-md bg-gray-300" />
        <div className="h-4 w-3/4 rounded bg-gray-300" />
        <div className="h-3 w-1/2 rounded bg-gray-200" />
      </div>
    </div>
    <div className="h-9 w-full rounded-md bg-gray-300" />
  </div>
);

const ActiveProductCard: React.FC<ActiveProductTypes> = ({ data, loading }) => {
  const [cookies] = useCookies(CookieNames);
  const [errorGetWallet, loaderGetWallet, sendGetWalletReq] = useNewHttp();
  const [walletsData, setWalletsData] = useState();
  // const [walletData, setWalletData] = useState({});

  async function getWalletData(walletData: any) {
    setWalletsData(walletData);
  }
  useEffect(() => {
    if (loading) return;
    sendGetWalletReq(
      `${GET_WALLET_BY_ACCOUNT_ID}?accountId=${cookies?.userId}`,
      'GET',
      null,
      getWalletData
    );
  }, [loading]);

  // useEffect(() => {
  //   if (!walletsData?.length) return;
  //   setWalletData
  // }, [walletsData?.length]);

  return (
    <>
      {loading || loaderGetWallet ? (
        Array(3)
          .fill(0)
          ?.map((_, i) => <ShimmerCard key={i} />)
      ) : (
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
                Total Limit: ₹20,00,000
              </p>
            </div>
            <div className="w-36">
              <CircleChart seriesNo={[10]} color={`#6290FE`} />
            </div>
          </div>
          <Button btnType="primary" btnName="Manage" loader={false} />
        </div>
      )}
    </>
  );
};

export default ActiveProductCard;
