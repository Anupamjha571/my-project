import Image from 'next/image';
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';

import Button from '@/components/Button';
import CircleChart from '@/components/circle-chart';
import ProfilesUi from '@/components/ProfilesUi';
import SideModal from '@/components/sideModal';
import useWindowDimensions from '@/hooks/useWindowDimensions';
import { CookieNames } from '@/utils/constants';
import { capitalize, formatCurrency } from '@/utils/helper';
import type {
  ActiveProductTypes,
  WalletData,
} from '@/utils/interfaceConstants';

const ActiveProductCard: React.FC<ActiveProductTypes> = ({
  data,
  walletsData,
}) => {
  const { isDesktopView } = useWindowDimensions();
  const router = useRouter();
  const [cookies, setCookie] = useCookies(CookieNames);
  const [walletData, setWalletData] = useState<WalletData>({});
  const [percentage, setPercentage] = useState(0);
  const [loader, setLoader] = useState(true);
  const [sideModal, setSideModal] = useState(false);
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
    <>
      <div className="col-span-1 w-[328px] rounded-[11px] border border-solid border-gray-c10 p-5 xl:w-[368px]">
        <div className="mb-5 flex justify-between gap-1">
          <div className="flex flex-col gap-2">
            <Image
              src={data?.icon}
              alt="ProductSvg"
              width={63}
              height={69}
              className="h-[69px] w-[63px]"
            />
            <h1 className="text-sm font-medium text-black-c4">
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
        <Button
          btnType="primary"
          btnName="Manage"
          loader={false}
          onClick={() => {
            if (data?.count === 1) {
              setCookie('profileId', data?.userProfileId, { path: '/' });
              router.push(
                `${process.env.NEXT_PUBLIC_MERCHANT_V1}/auth?token=${cookies?.token}&userId=${data?.userProfileId}&route=/&version=${cookies?.version}`
              );
            } else if (data?.count > 1) {
              if (isDesktopView) setSideModal(true);
              else router.push(`/loans-review/${data?.type}`);
            }
          }}
        />
      </div>
      <SideModal
        setModal={() => setSideModal(false)}
        heading={data?.title ? capitalize(data?.title) : ''}
        // className={'!w-3/4'}
        loader={loader}
        open={sideModal}
        padding={'p-10'}
      >
        <ProfilesUi productType={data?.type} />
      </SideModal>
    </>
  );
};

export default ActiveProductCard;
