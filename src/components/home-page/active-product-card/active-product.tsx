import React, { useCallback, useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';
import toast from 'react-hot-toast';

import useNewHttp from '@/hooks/useNewHttp';
import { GET_WALLET_BY_ACCOUNT_ID } from '@/utils/APIConstant';
import { CookieNames } from '@/utils/constants';

import Heading from '../heading';
import ActiveProductCard from '.';

interface ActiveProductProps {
  layout: {
    t: string;
    st: string;
  };
}

const ShimmerCard = () => (
  <div
    className="col-span-1 animate-pulse rounded-[11px] bg-white-0 p-5"
    style={{ boxShadow: '0 2px 8px rgba(19,9,81,.16)' }}
  >
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className="size-[31px] rounded-full bg-gray-200" />
        <div className="h-4 w-24 rounded bg-gray-200" />
      </div>
      <div className="h-6 w-14 rounded bg-gray-200" />
    </div>

    <hr className="mt-4" />

    <div className="mt-4 flex items-center justify-between">
      <div className="size-36 rounded-full bg-gray-200" />

      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <div className="size-3 rounded-full bg-gray-200" />
          <div className="h-3 w-20 rounded bg-gray-200" />
          <div className="h-4 w-16 rounded bg-gray-200" />
        </div>
        <div className="flex items-center gap-2">
          <div className="size-3 rounded-full bg-gray-200" />
          <div className="h-3 w-20 rounded bg-gray-200" />
          <div className="h-4 w-16 rounded bg-gray-200" />
        </div>
      </div>
    </div>

    <div className="mt-4 h-8 w-24 rounded bg-gray-200" />
  </div>
);

const ActiveProduct: React.FC<ActiveProductProps> = ({
  layout,
  allProducts,
  loaderGetProducts,
}) => {
  const [cookies] = useCookies(CookieNames);
  const [errorGetWallet, loaderGetWallet, sendGetWalletReq] = useNewHttp();
  const [productsData, setProductsData] = useState([]);
  const [walletsData, setWalletsData] = useState();

  useEffect(() => {
    setProductsData(allProducts?.activeProducts);
  }, [allProducts]);

  async function getWalletData(walletData: any) {
    if (walletData?.errorMessage) {
      toast.error(walletData?.errorMessage);
      return;
    }
    setWalletsData(walletData?.payload);
  }

  const fetchWalletData = useCallback(() => {
    sendGetWalletReq(
      `${GET_WALLET_BY_ACCOUNT_ID}?accountId=${
        cookies?.accountId || cookies?.userId || cookies?.profileId
      }`,
      'GET',
      null,
      getWalletData
    );
  }, [cookies?.accountId, cookies?.userId, cookies?.profileId]);

  useEffect(() => {
    if (!productsData?.length) return;
    fetchWalletData();
  }, [productsData?.length]);

  return (
    <>
      {(loaderGetProducts || loaderGetWallet) && (
        <div className={`flex animate-pulse flex-col gap-3 py-8 `}>
          <div className="h-6 w-3/4 rounded-md bg-gray-200" />
          <div className="h-4 w-2/3 rounded-md bg-gray-200" />
        </div>
      )}
      <div
        className={`${
          (loaderGetProducts || loaderGetWallet) &&
          'grid grid-cols-2 gap-5 py-8'
        }`}
      >
        {(loaderGetProducts || loaderGetWallet) &&
          Array(2)
            .fill(0)
            .map((_, i) => <ShimmerCard key={i} />)}
      </div>

      {productsData?.length ? (
        <Heading title={layout?.t} subTitle={layout?.st}>
          <div className="grid grid-cols-2 gap-6 xl:grid-cols-3">
            {productsData?.map((ele, i) => (
              <ActiveProductCard data={ele} key={i} walletsData={walletsData} />
            ))}
          </div>
        </Heading>
      ) : (
        ''
      )}
    </>
  );
};

export default ActiveProduct;
