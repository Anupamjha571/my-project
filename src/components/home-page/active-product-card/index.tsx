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
      <div
        className="col-span-1 rounded-[11px] bg-white-0 p-5"
        style={{ boxShadow: '0px 4px 11.3px 0px rgba(175, 175, 175, 0.25)' }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Image
              src={data?.icon}
              alt="ProductSvg"
              width={31}
              height={31}
              className="size-[31px]"
            />
            <h1 className="text-sm font-semibold text-blue-c7">
              {data?.title ? capitalize(data?.title) : ''}
            </h1>
          </div>
          <label className="rounded-lg border border-solid border-[#99D583] bg-[#EBFFE4] px-2 py-1 text-xs font-medium text-green-c1">
            Active
          </label>
        </div>

        <hr className="mt-4" />

        <div className="flex items-center justify-between">
          <div className="w-36">
            <CircleChart seriesNo={[percentage]} color={`#6290FE`} />
          </div>
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <div className="size-3 rounded-[50px] bg-[#D4E0FF]"></div>
              <p className="text-xs font-normal opacity-60">Limit approved</p>
              <p className="text-sm font-medium">
                ₹
                {walletData?.creditLimit
                  ? formatCurrency(walletData?.creditLimit)
                  : 0}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="size-3 rounded-[50px] bg-custom-b1"></div>
              <p className="text-xs font-normal opacity-60">Limit left </p>
              <p className="text-sm font-medium">
                ₹
                {walletData?.availableCredit
                  ? formatCurrency(walletData?.availableCredit)
                  : 0}
              </p>
            </div>
          </div>
        </div>
        <Button
          btnType="primary"
          btnName="Manage"
          loader={false}
          className="!p-[9px] !text-[11px]"
          onClick={async () => {
            if (data.type === 'VOUCHER') {
              await router.push('/promocode/dashboard');
              return;
            }

            if (data.type === 'BBPS') {
              await router.push(`/product-details/${data.type}`);
              return;
            }

            if (data?.count === 1) {
              setCookie('profileId', data?.userProfileId, { path: '/' });
              router.push(
                `${process.env.NEXT_PUBLIC_MERCHANT_V1}/auth?token=${
                  cookies?.token
                }&userId=${data?.userProfileId}&route=/&version=${
                  cookies?.version
                }&refreshToken=${cookies?.refreshToken}&source=${
                  cookies?.source || ''
                }&mobile=${cookies?.mobile}`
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
