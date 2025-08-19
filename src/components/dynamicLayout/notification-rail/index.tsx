import Link from "next/link";
import { useRouter } from "next/router";
import React, { useMemo } from "react";
import { useCookies } from "react-cookie";
import Slider from "react-slick";

import { useFetch } from "@/hooks/useFetch";
import useWindowDimensions from "@/hooks/useWindowDimensions";
import { NOTIFICATION_LEADS } from "@/utils/APIConstant";
import { CookieNames } from "@/utils/constants";
import FetchApi from "@/utils/FetchApi";
import type { NotificationDetails } from "@/utils/interfaceConstants";
import { attachParams } from "@/utils/urlHelper";

import Button from "../button";
import Carousel from "../carousel";
import { AppIcon } from "../default-rail";
import type { LayoutDataInterface } from "../layout";

const NotificationRail = ({ layout }: { layout: LayoutDataInterface }) => {
  const [cookies, setCookie] = useCookies(CookieNames);
  const { isDesktopView } = useWindowDimensions();
  const router = useRouter();
  const getNotificationData = async (isDynamic: boolean) => {
    if (!isDynamic) return;
    const url = attachParams(NOTIFICATION_LEADS, {
      accId: cookies?.userId || cookies?.accountId,
    });
    const data = await FetchApi(url.href, "GET", {
      Authorization: `Bearer ${cookies?.token}`,
    });
    return data;
  };

  const {
    data: invoicesData,
    isLoading: invoicesDataLoading,
    isFetching: isInvoicesDataFetching,
  } = useFetch({
    name: ["getNotification", layout?.dynamic],
    fn: () => getNotificationData(layout?.dynamic),
  });
  const settings = useMemo(() => {
    return {
      dots: false,
      infinite: true,
      speed: 500,
      slidesToShow: 6,
      slidesToScroll: 1,
      initialSlide: 0,
      arrows: false,
      autoplay: false,
      // autoplay: invoicesData?.payload?.length > 1,
      appendDots: (dots: any) => (
        <div
          style={{
            top: "100%",
            position: "absolute",
          }}
        >
          <ul
            style={{ margin: 0 }}
            className="!mt-2 flex items-center justify-center"
          >
            {dots}
          </ul>
        </div>
      ),
      customPaging: () => (
        <div
          className="size-2 rounded-full border border-[#B7CDFF]"
          id="notification-dot"
        ></div>
      ),
      responsive: [
        {
          breakpoint: 1024,
          settings: {
            slidesToShow: 3,
            slidesToScroll: 3,
            infinite: true,
            dots: true,
          },
        },
        {
          breakpoint: 768,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
            dots: true,
          },
        },
      ],
    };
  }, [invoicesData]);

  const handleClick = async (notification: NotificationDetails) => {
    if (notification?.type === "LOAN_APPLICATION") {
      setCookie("profileId", notification?.profileId, { path: "/" });
      await router.push("/on-boarding");
    }
  };

  if (
    !(invoicesDataLoading || isInvoicesDataFetching) &&
    invoicesData?.payload &&
    invoicesData?.payload?.length === 0
  ) {
    return <></>;
  }
  return (
    <>
      {invoicesData?.payload?.length ? (
        <div
          className="flex flex-col gap-3 pb-5 text-custom-b2"
          style={{ background: `#${layout?.bgClr || "red"}` }}
        >
          <div className="flex items-center  justify-between px-4">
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
                onClick={() => console.log("")}
              />
            )}
          </div>
          {invoicesDataLoading || isInvoicesDataFetching ? (
            <div className="skeleton mx-4 h-20  rounded-lg bg-gray-200" />
          ) : (
            <Carousel
              isSingleData={(invoicesData?.payload || [])?.length <= 1}
              isDesktopView={isDesktopView}
            >
              {(invoicesData?.payload || [])?.length > 1 ? (
                <Slider {...settings}>
                  {invoicesData?.payload?.map(
                    (notification: NotificationDetails, ind: number) => (
                      <div
                        className="!flex items-center justify-between rounded-lg border border-[#EEE] bg-white-0 p-3 px-4"
                        key={ind}
                      >
                        <div className="relative flex items-center gap-3">
                          <AppIcon
                            icon={notification?.icon}
                            className="!h-8 !w-8"
                          />
                          <div>
                            <header className="text-[13px] font-medium text-[#1F3262]">
                              {notification?.title}
                            </header>
                            <header className="text-[11px] font-normal leading-4 text-[#1F3262]">
                              {notification?.subTitle}
                            </header>
                          </div>
                        </div>
                        <Button
                          btnName="Continue"
                          btnType="primary"
                          className="h-fit !p-[7px]"
                          onClick={() => handleClick(notification)}
                        />
                      </div>
                    )
                  )}
                </Slider>
              ) : (
                invoicesData?.payload?.map(
                  (notification: NotificationDetails, ind: number) => (
                    <div
                      className="flex items-center justify-between  rounded-lg border border-[#EEE] bg-white-0 p-3 px-4"
                      key={ind}
                    >
                      <div className="relative flex items-center gap-3">
                        <AppIcon
                          icon={notification?.icon}
                          className="!h-8 !w-8"
                        />
                        <div>
                          <header className="text-[13px] font-medium text-[#1F3262]">
                            {notification?.title}
                          </header>
                          <header className="text-[11px] font-normal leading-4 text-[#1F3262]">
                            {notification?.subTitle}
                          </header>
                        </div>
                      </div>

                      <Link
                        href={
                          notification?.type === "LOAN_APPLICATION"
                            ? "/on-boarding"
                            : "#"
                        }
                        className="rounded-md bg-blue-100 p-2 text-xxs text-white-0"
                        onClick={() =>
                          notification?.type === "LOAN_APPLICATION"
                            ? setCookie("profileId", notification?.profileId, {
                                path: "/",
                              })
                            : ""
                        }
                      >
                        Continue
                      </Link>
                      {/* <Button
                        btnName="Continue"
                        btnType="primary"
                        className="h-fit !p-[7px]"
                        onClick={() => handleClick(notification)}
                      /> */}
                    </div>
                  )
                )
              )}
            </Carousel>
          )}
        </div>
      ) : (
        ""
      )}
    </>
  );
};

export default NotificationRail;
