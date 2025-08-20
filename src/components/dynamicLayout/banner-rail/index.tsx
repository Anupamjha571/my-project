import Image from "next/image";
import { useRouter } from "next/router";
import React, { useState } from "react";
import { useCookies } from "react-cookie";
import Slider from "react-slick";

import useNewHttp from "@/hooks/useNewHttp";
import useWindowDimensions from "@/hooks/useWindowDimensions";
import { GET_PROFILE_BY_PRODUCT } from "@/utils/APIConstant";
import { CookieNames } from "@/utils/constants";
import type {
  CtaActionType,
  CtaType,
  SubType,
  TyType,
} from "@/utils/interfaceConstants";
import { attachParams } from "@/utils/urlHelper";

import Button from "../button";

type ClientType = {
  bgClr: string;
  icon: any;
  cta: CtaType;
  t: string;
  ty: TyType;
  st: string;
  subTy: SubType | null;
};
interface CarouselInterface {
  content: Array<ClientType>;
  slidesToShow?: number;
  slidesToScroll?: number;
  autoplay?: boolean;
  dots?: boolean;
  mdSlidesToShow?: number;
  isSingleData?: boolean;
}

const handlePageRef = (
  action: CtaActionType,
  router: any,
  cookies: {
    userId: string;
    token: string;
    version: string;
    refreshToken: string;
    source: string;
    mobile: string;
  },
  isDesktopView: boolean,
  subTy,
  callApi,
  setCookie
) => {
  const route = isDesktopView ? "/" : "loans";

  if (action === "LOAN_DASHBOARD" && subTy) {
    const url = attachParams(GET_PROFILE_BY_PRODUCT, {
      accId: cookies?.userId,
      productType: subTy,
    });
    callApi(url.href, "GET", null, (res: { payload: [] }) => {
      if (res?.payload?.length > 1) {
        router.push(`loans-review/${subTy}`);
      } else if (res?.payload?.length === 0) {
        router.push(`product-details/${subTy}`);
      } else if (
        res?.payload?.length === 1 &&
        res?.payload?.[0]?.state?.toLowerCase() === "active"
      ) {
        router.push(
          `${process.env.NEXT_PUBLIC_MERCHANT_V1}/auth?userId=${
            res?.payload?.[0]?.id
          }&token=${cookies?.token}&route=loans&version=v2&refreshToken=${
            cookies?.refreshToken
          }&source=${cookies?.source || ""}&mobile=${cookies?.mobile || ""}`
        );
      } else if (
        res?.payload?.length === 1 &&
        res?.payload?.[0]?.state?.toLowerCase() !== "active"
      ) {
        setCookie("profileId", res?.payload?.[0]?.id, { path: "/" });
        router.push("/on-boarding");
      }
    });

    // const route = isDesktopView ? '/' : 'loans';
    // router.push(
    //   `${process.env.NEXT_PUBLIC_MERCHANT_V1}/auth?userId=${cookies?.userId}&token=${cookies?.token}&route=${route}&version=${cookies?.version}`
    // );
    return;
  }
  switch (action) {
    case "LOAN_DASHBOARD":
      router.push(
        `${process.env.NEXT_PUBLIC_MERCHANT_V1}/auth?userId=${
          cookies?.userId
        }&token=${cookies?.token}&route=${route}&version=${
          cookies?.version
        }&refreshToken=${cookies?.refreshToken}&source=${
          cookies?.source || ""
        }&mobile=${cookies?.mobile}`
      );
      break;
    case "OFFER_DASHBOARD":
      router.push("/offers");
      break;
    case "GOLD_LOAN":
      router.push("/loans/gold-loan");
      break;
    case 'CREDIT_SCORE':
      router.push('/cibil');
      break;
    default:
      break;
  }
  // /loans/
};
const handleClickCarousel = (
  cta: CtaType,
  router: any,
  cookies: { userId: string; token: string; version: string },
  isDesktopView: boolean,
  subTy,
  callApi,
  setCookie
) => {
  if (cta?.acTy === "ID") {
    router.push(`/offers/${cta?.action}`);
    return;
  }

  if (!cta) return;
  switch (cta?.acTy) {
    case "PAGE_REF":
      handlePageRef(
        cta?.action,
        router,
        cookies,
        isDesktopView,
        subTy,
        callApi,
        setCookie
      );
      break;
    case "URL":
      window.open(cta?.action, "_blank", "noopener,noreferrer");
      break;
    case "PAGE_API":
      break;
    case "DEEPLINK":
      break;
    default:
      break;
  }
};
const BannerWithBtn = ({
  client,
  cookies,
  isDesktopView,
  subTy,
  callApi,
  setCookie,
}: {
  client: ClientType;
}) => {
  const router = useRouter();
  return (
    <div
      className={`!flex size-full min-h-24 items-center justify-between overflow-hidden rounded-lg text-custom-b2`}
      style={{ background: `#${client?.bgClr || "FAFAFA"}` }}
    >
      <div className="flex flex-col gap-2.5 py-3 pl-3">
        <div className="flex flex-col text-sm ">
          <header className="font-normal">{client?.t}</header>
          <header className="font-semibold">{client?.st}</header>
        </div>
        <Button
          btnName={client?.cta?.t || "Check Now"}
          btnType="secondary"
          className="!rounded-full !p-1"
          onClick={() =>
            handleClickCarousel(
              client?.cta,
              router,
              cookies,
              isDesktopView,
              subTy,
              callApi,
              setCookie
            )
          }
        />
      </div>
      <img src={client?.icon} alt="" className="h-full object-contain" />
    </div>
  );
};

const BannerWithoutBtn = ({
  client,
  cookies,
  isDesktopView,
  subTy,
  callApi,
  setCookie,
}: {
  client: ClientType;
}) => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  return (
    <div
      onClick={() =>
        handleClickCarousel(
          client?.cta,
          router,
          cookies,
          isDesktopView,
          subTy,
          callApi,
          setCookie
        )
      }
      className={`relative !flex size-full items-center justify-between overflow-hidden sm:h-[180px] sm:rounded-2xl sm:object-cover xl:h-[240px]`}
      style={{ background: `#${client?.bgClr || ""}` }}
    >
      {isLoading && (
        <div className="skeleton absolute inset-0 overflow-hidden rounded" />
      )}
      <Image
        src={client?.icon}
        alt="banner"
        className={`${isLoading ? "min-h-28" : ""} w-full`}
        sizes="100vw"
        fill={false}
        width={0}
        height={0}
        onLoad={() => setIsLoading(false)}
      />
    </div>
  );
};
const Carousel = ({
  settings,
  content,
  isSingleData,
}: {
  isSingleData: boolean;
  content: Array<ClientType>;
  settings: any;
}) => {
  const [cookies, setCookie] = useCookies(CookieNames);
  const { isDesktopView } = useWindowDimensions();
  const [errorLoadReq, loadingGetReq, sendGetReq] = useNewHttp();

  if (isSingleData) {
    return content?.map((client, index) => {
      if (client?.ty === "BANNER_WITH_BTN") {
        return (
          <BannerWithBtn
            key={index}
            client={client}
            cookies={cookies}
            isDesktopView={isDesktopView}
            subTy={client?.subTy}
            callApi={sendGetReq}
            setCookie={setCookie}
          />
        );
      }
      return (
        <BannerWithoutBtn
          key={index}
          client={client}
          cookies={cookies}
          isDesktopView={isDesktopView}
          subTy={client?.subTy}
          callApi={sendGetReq}
          setCookie={setCookie}
        />
      );
    });
  }

  return (
    <Slider {...settings}>
      {content?.map((client, index) => {
        if (client?.ty === "BANNER_WITH_BTN") {
          return (
            <div key={index}>
              <BannerWithBtn
                key={index}
                client={client}
                cookies={cookies}
                isDesktopView={isDesktopView}
                subTy={client?.subTy}
                callApi={sendGetReq}
                setCookie={setCookie}
              />
            </div>
          );
        }
        return (
          <div key={index}>
            <BannerWithoutBtn
              key={index}
              client={client}
              cookies={cookies}
              isDesktopView={isDesktopView}
              subTy={client?.subTy}
              callApi={sendGetReq}
              setCookie={setCookie}
            />
          </div>
        );
        // return (
        //   <div>
        //     <div
        //       className={`w-full !flex items-center justify-between overflow-hidden text-custom-b2 rounded-lg h-full min-h-[6rem]`}
        //       key={index}
        //       style={{ background: `#${client?.bgClr || 'FAFAFA'}` }}
        //     >
        //       <div className='flex flex-col gap-2.5 py-3 pl-3'>
        //         <div className='flex flex-col text-sm '>
        //           <header className='font-normal'>{client?.t}</header>
        //           <header className='font-semibold'>{client?.st}</header>
        //         </div>
        //         {client?.ty === 'BANNER_WITH_BTN' && (
        //           <Button
        //             btnName={client?.cta?.t || 'Check Now'}
        //             btnType='secondary'
        //             className='!p-1 !rounded-full'
        //             onClick={() => console.log('test')}
        //           />
        //         )}
        //       </div>
        //       <img
        //         src={client?.icon}
        //         alt=''
        //         className='h-full object-contain'
        //       />
        //     </div>
        //   </div>
        // );
      })}
    </Slider>
  );
};

export default Carousel;
