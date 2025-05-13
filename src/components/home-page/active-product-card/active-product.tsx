import React, { useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';

import useNewHttp from '@/hooks/useNewHttp';
import { ALL_PRODUCTS, GET_WALLET_BY_ACCOUNT_ID } from '@/utils/APIConstant';
import { CookieNames } from '@/utils/constants';
import type { ProductTypes } from '@/utils/interfaceConstants';
import { attachParams } from '@/utils/urlHelper';

import Heading from '../heading';
import ActiveProductCard from '.';

interface ActiveProductProps {
  layout: {
    t: string;
    st: string;
  };
}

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

const ActiveProduct: React.FC<ActiveProductProps> = ({ layout }) => {
  const [cookies] = useCookies(CookieNames);
  const [errorGetProducts, loaderGetProducts, sendGetProducts] = useNewHttp();
  const [errorGetWallet, loaderGetWallet, sendGetWalletReq] = useNewHttp();
  const [productsData, setProductsData] = useState([]);
  const [walletsData, setWalletsData] = useState();

  const getProductRes = (productData: ProductTypes) => {
    setProductsData(productData?.payload?.activeProducts || []);
  };

  useEffect(() => {
    const url = attachParams(ALL_PRODUCTS, {
      accountId: cookies?.userId,
    });

    sendGetProducts(url.href, 'GET', null, getProductRes);
  }, []);

  async function getWalletData(walletData: any) {
    setWalletsData(walletData?.payload);
  }

  useEffect(() => {
    if (!productsData?.length) return;
    sendGetWalletReq(
      `${GET_WALLET_BY_ACCOUNT_ID}?accountId=${cookies?.userId}`,
      'GET',
      null,
      getWalletData
    );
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
          'grid grid-cols-3 gap-5 py-8'
        }`}
      >
        {(loaderGetProducts || loaderGetWallet) &&
          Array(3)
            .fill(0)
            .map((_, i) => <ShimmerCard key={i} />)}
      </div>

      {productsData?.length ? (
        <Heading title={layout?.t} subTitle={layout?.st}>
          <div className="grid grid-cols-3 gap-5">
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
