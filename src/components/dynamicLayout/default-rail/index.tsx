import Image from 'next/image';
import { useRouter } from 'next/router';
import React, { useState } from 'react';
import { useCookies } from 'react-cookie';

import useNewHttp from '@/hooks/useNewHttp';
import useWindowDimensions from '@/hooks/useWindowDimensions';
import { GET_PROFILE_BY_PRODUCT } from '@/utils/APIConstant';
import { CookieNames } from '@/utils/constants';
import { getDynamicRoutes } from '@/utils/helper';
import type { CtaType, SubType, TyType } from '@/utils/interfaceConstants';
import { attachParams } from '@/utils/urlHelper';

import Button from '../button';
import type { LayoutDataInterface } from '../layout';

interface RailInterface {
  layout: LayoutDataInterface;
  isDefaultRail: boolean;
}

export const AppIcon = ({
  icon,
  className,
}: {
  icon: any;
  className?: string;
}) => {
  const [isLoading, setIsLoading] = React.useState(true);
  return (
    <>
      {isLoading && (
        <div className="skeleton absolute inset-0 overflow-hidden rounded-full"></div>
      )}
      <Image
        sizes="100vw"
        fill={false}
        width={0}
        height={0}
        onLoad={() => setIsLoading(false)}
        src={icon}
        alt="icon"
        className={`size-12 object-contain ${className || ''}`}
      />
    </>
  );
};
const DefaultRail = ({ layout, isDefaultRail }: RailInterface) => {
  const { isDesktopView } = useWindowDimensions();
  const router = useRouter();
  const [cookies, setCookie] = useCookies(CookieNames);
  const [errorLoadReq, loadingGetReq, sendGetReq] = useNewHttp();
  const [loader, setLoader] = useState(false);
  const redirectToScreen = async (
    ty: TyType,
    subTy: SubType,
    cta?: CtaType
  ) => {
    // if (subTy === 'FEE_PAYMENT') {
    //   router.push(`/fee-payment`);
    //   return;
    // }
    if (ty === 'LOAN_DASHBOARD' && !subTy) {
      const route = isDesktopView ? '/' : 'loans';
      router.push(
        `${process.env.NEXT_PUBLIC_MERCHANT_V1}/auth?userId=${
          cookies?.userId
        }&token=${cookies?.token}&route=${route}&version=${
          cookies?.version
        }&refreshToken=${cookies?.refreshToken}&source=${
          cookies?.source || ''
        }&mobile=${cookies?.mobile}`
      );
      return;
    }

    if (ty === 'LOAN_DASHBOARD' && subTy) {
      setLoader(true);
      const url = attachParams(GET_PROFILE_BY_PRODUCT, {
        accId: cookies?.userId,
        productType: subTy,
      });
      sendGetReq(url.href, 'GET', null, async (res: { payload: [] }) => {
        if (res?.payload?.length > 1) {
          router.push(`loans-review/${subTy}`);
          setLoader(false);
        } else if (res?.payload?.length === 0) {
          router.push(`product-details/${subTy}`);
          setLoader(false);
        } else if (
          res?.payload?.length === 1 &&
          res?.payload?.[0]?.state?.toLowerCase() === 'active'
        ) {
          router.push(
            `${process.env.NEXT_PUBLIC_MERCHANT_V1}/auth?userId=${
              res?.payload?.[0]?.id
            }&token=${cookies?.token}&route=loans&version=v2&refreshToken=${
              cookies?.refreshToken
            }&source=${cookies?.source || ''}&mobile=${cookies?.mobile}`
          );
          setLoader(false);
        } else if (
          res?.payload?.length === 1 &&
          res?.payload?.[0]?.state?.toLowerCase() !== 'active'
        ) {
          setCookie('profileId', res?.payload?.[0]?.id, { path: '/' });
          await router.push('/on-boarding');
          setLoader(false);
        }
      });

      // const route = isDesktopView ? '/' : 'loans';
      // router.push(
      //   `${process.env.NEXT_PUBLIC_MERCHANT_V1}/auth?userId=${cookies?.userId}&token=${cookies?.token}&route=${route}&version=${cookies?.version}`
      // );
      return;
    }
    if (ty === 'GOLD_LOAN') {
      router.push(`/loans/gold-loan`);
      return;
    }
    if (ty === 'LAP_LOAN') {
      router.push(`/loans/micro-lap`);
      return;
    }

    if (cta?.action === 'OFFERS_PAGE') {
      router.push(`/offers`);
      return;
    }
    if (ty === 'BBPS_DEFAULT' && subTy === 'DTH') {
      const routes = `/pre-bill?subType=${subTy}`;
      await router.push(routes);
      return;
    }
    const route = getDynamicRoutes(ty, subTy);

    if (ty === 'PRE_BILL') {
      const routes = `${route}?subType=${
        subTy === 'MOBILE' ? 'mobile' : subTy
      }`;
      await router.push(routes);
    } else if (ty === 'BBPS_DEFAULT') {
      await router.push(route);
    } else if (ty === 'PAGE' && cta?.acTy === 'PAGE_API') {
      await router.push(`/page?${cta?.action}`);
    } else if (route) {
      await router.push(`${route}?subType=${subTy}`);
    } else {
      await router.push(`${route}`);
    }
  };

  return (
    <div
      className="flex flex-col gap-3 px-4 pb-5 text-custom-b2"
      style={{ background: `#${layout?.bgClr || ''}` }}
    >
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-0">
          <header className="text-sm font-medium">{layout?.t}</header>
          <header className="text-xs font-normal text-custom-g3">
            {layout?.st}
          </header>
        </div>
        {layout?.showCta && (
          <Button
            btnName={layout?.ct}
            btnType="default"
            onClick={() => console.log('')}
          />
        )}
      </div>
      <div
        className={`grid ${
          layout?.cts?.length && layout?.cts?.length === 3
            ? 'grid-cols-3'
            : `grid-cols-4`
        }  gap-3 rounded-lg border border-[#EEE] bg-white-0 p-3 ${
          loader || loadingGetReq ? 'opacity-60' : ''
        }`}
      >
        {layout?.cts?.map((item) => (
          <div
            key={item?.t}
            className="flex h-full flex-1 flex-col items-center"
            onClick={() => redirectToScreen(item?.ty, item?.subTy, item?.cta)}
          >
            <div
              className={`relative flex size-12 items-center justify-center rounded-full`}
            >
              <AppIcon icon={item?.icon} />

              {item?.tag && (
                <header className="absolute -bottom-2 whitespace-nowrap rounded-full bg-custom-b1 px-1.5 py-[0.5px] text-xxs text-white-0">
                  {item?.tag || ''}
                </header>
              )}
            </div>
            <header className="mt-[0.4rem] text-center text-xs leading-4">
              {item?.t}
            </header>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DefaultRail;
