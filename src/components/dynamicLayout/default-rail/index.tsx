import Image from 'next/image';
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';
import toast from 'react-hot-toast';

import useNewHttp from '@/hooks/useNewHttp';
import useWindowDimensions from '@/hooks/useWindowDimensions';
import CrossIcon from '@/public/cross-icon.svg';
import {
  BILL_NOTIFICATION,
  GET_BILL_DETAILS,
  GET_PROFILE_BY_PRODUCT,
  MARK_READ_NOTIFICATION,
} from '@/utils/APIConstant';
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
  loaderClassName,
}: {
  icon: any;
  className?: string;
  loaderClassName?: string;
}) => {
  const [isLoading, setIsLoading] = React.useState(true);
  return (
    <div className="relative">
      {isLoading && (
        <div
          className={`skeleton absolute inset-0 overflow-hidden rounded-full ${
            loaderClassName ?? ''
          }`}
        ></div>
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
    </div>
  );
};
const DefaultRail = ({ layout, isDefaultRail }: RailInterface) => {
  const { isDesktopView } = useWindowDimensions();
  const router = useRouter();
  const [cookies, setCookie] = useCookies(CookieNames);
  const [errorNotification, loadingNotification, sendNotificationReq] =
    useNewHttp();
  const [errorLoadReq, loadingGetReq, sendGetReq] = useNewHttp();
  const [loader, setLoader] = useState(false);
  const [notificationData, setNotificationData] = useState([]);

  const fetchNotificationData = () => {
    if (!layout?.footer) return;
    const url = attachParams(`${BILL_NOTIFICATION}`, {
      accId: cookies?.userId || cookies?.aaccountId || '',
      type: layout?.footer,
    });
    sendNotificationReq?.(
      url.href,
      'GET',
      null,
      async (data: { payload: any }) => setNotificationData(data?.payload)
    );
  };

  useEffect(() => {
    fetchNotificationData();
  }, [layout?.footer]);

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

  const onNotificationMark = (id: string) => {
    sendGetReq(
      `${MARK_READ_NOTIFICATION}?accId=${
        cookies?.userId || cookies?.accountId || ''
      }&notificationId=${id}`,
      'PATCH',
      null,
      (res: any) => {
        if (res?.errorMessage) {
          toast.error(res?.errorMessage);
          return;
        }
        fetchNotificationData();
      }
    );
  };

  const onPayBill = (id: string) => {
    sendGetReq(
      `${GET_BILL_DETAILS}/${
        cookies?.userId || cookies?.accountId || ''
      }/bill/${id}`,
      'GET',
      null,
      async (data: any) => {
        if (data?.errorMessage) {
          toast.error(data?.errorMessage);
          return;
        }
        router.push({
          pathname: 'bill-fetch',
          query: {
            data: JSON.stringify(data?.payload),
            subTy: data?.payload?.subType,
          },
        });
      }
    );
  };

  const loading = loader || loadingGetReq || loadingNotification;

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
      <div className="rounded-lg border border-[#EEE] bg-white-0 p-3">
        <div
          className={`grid ${
            layout?.cts?.length && layout?.cts?.length === 3
              ? 'grid-cols-3'
              : `grid-cols-4`
          }  gap-3 ${loading ? 'opacity-60' : ''}`}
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
        {layout?.footer && notificationData?.length ? (
          <footer
            className={`mt-4 flex w-full gap-4 overflow-y-auto ${
              loading ? 'opacity-60' : ''
            }`}
          >
            {notificationData?.map((ele, i) => (
              <div
                className="relative flex w-full min-w-[284px] items-center justify-between gap-1 rounded-xl bg-blue-c24 p-3"
                key={i}
              >
                <div className="flex gap-3">
                  <Image
                    src={ele?.icon}
                    alt="JvnlLogo"
                    className="size-10"
                    height={40}
                    width={40}
                  />
                  <div className="flex flex-col gap-1">
                    <h5 className="text-xs font-medium text-blue-c7">
                      {ele?.subTitle}
                    </h5>
                    {/* <p className="!m-0 text-xxs text-red-c3">{ele?.subTitle}</p> */}
                  </div>
                </div>
                <Button
                  btnName="Pay Now"
                  btnType="primary"
                  className="!w-[162px] !rounded-lg"
                  onClick={() => onPayBill(ele?.billId)}
                />

                <Image
                  src={CrossIcon}
                  alt="CrossIcon"
                  className="absolute right-1 top-1 size-4 rounded-[50px] bg-white-0"
                  onClick={() => onNotificationMark(ele?.billId)}
                />
              </div>
            ))}
          </footer>
        ) : null}
      </div>
    </div>
  );
};

export default DefaultRail;
