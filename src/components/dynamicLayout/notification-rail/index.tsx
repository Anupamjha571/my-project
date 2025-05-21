import React, { useMemo } from 'react';
import { LayoutDataInterface } from '../layout';
import Button from '../button';
import { useFetch } from '@/hooks/useFetch';
import FetchApi from '@/utils/FetchApi';
import { AppIcon } from '../default-rail';
import { NotificationDetails } from '@/utils/interfaceConstants';
import Carousel from '../carousel';
import Slider from 'react-slick';
import { attachParams } from '@/utils/urlHelper';
import { NOTIFICATION_LEADS } from '@/utils/APIConstant';
import { useRouter } from 'next/router';
import { useCookies } from 'react-cookie';
import { CookieNames } from '@/utils/constants';

const NotificationRail = ({ layout }: { layout: LayoutDataInterface }) => {
  const [cookies] = useCookies(CookieNames);

  const router = useRouter();
  const getNotificationData = async (isDynamic: boolean) => {
    if (!isDynamic) return;
    const url = attachParams(NOTIFICATION_LEADS, {
      accId:
        cookies?.userId || cookies?.accountId || localStorage.getItem('id'),
    });
    const data = await FetchApi(url.href, 'GET', {
      Authorization: `Bearer ${localStorage.getItem('token')}`,
    });
    return data;
  };

  const {
    data: invoicesData,
    isLoading: invoicesDataLoading,
    isFetching: isInvoicesDataFetching,
  } = useFetch({
    name: ['getNotification', layout?.dynamic],
    fn: () => getNotificationData(layout?.dynamic),
  });
  var settings = useMemo(() => {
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
            top: '100%',
            position: 'absolute',
          }}
        >
          <ul
            style={{ margin: 0 }}
            className='flex justify-center items-center !mt-2'
          >
            {dots}
          </ul>
        </div>
      ),
      customPaging: () => (
        <div
          className='h-2 w-2 rounded-full border border-[#B7CDFF]'
          id='notification-dot'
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
          breakpoint: 600,
          settings: {
            slidesToShow: 2,
            slidesToScroll: 2,
            initialSlide: 2,
          },
        },
        {
          breakpoint: 480,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
            dots: true,
          },
        },
      ],
    };
  }, [invoicesData]);

  const handleClick = (notification: NotificationDetails) => {
    router.push({
      pathname: `/auth`,
      query: {
        profileId: notification?.profileId,
        token: cookies?.token || localStorage.getItem('token'),
      },
    });
  };

  if (
    !(invoicesDataLoading || isInvoicesDataFetching) &&
    invoicesData?.payload &&
    invoicesData?.payload?.length === 0
  ) {
    return <></>;
  }
  return (
    <div
      className='flex flex-col gap-3 pb-5 text-custom-b2'
      style={{ background: `#${layout?.bgClr || 'red'}` }}
    >
      <div className='flex px-4  items-center justify-between'>
        <div className='flex flex-col gap-0'>
          <header className='text-sm font-medium'>{layout?.t}</header>
          <header className='text-xs font-normal text-custom-g3'>
            {layout?.st}
          </header>
        </div>
        {layout?.showCta && (
          <Button
            btnName={layout?.ct}
            btnType='default'
            onClick={() => console.log('')}
          />
        )}
      </div>
      {invoicesDataLoading || isInvoicesDataFetching ? (
        <div className='h-20 bg-gray-200 skeleton  mx-4 rounded-lg' />
      ) : (
        <Carousel isSingleData={(invoicesData?.payload || [])?.length <= 1}>
          {(invoicesData?.payload || [])?.length > 1 ? (
            <Slider {...settings}>
              {invoicesData?.payload?.map(
                (notification: NotificationDetails, ind: number) => (
                  <div
                    className='!flex justify-between px-4 items-center rounded-lg bg-white-0 p-3 border border-[#EEE]'
                    key={ind}
                  >
                    <div className='flex gap-3 items-center'>
                      <AppIcon
                        icon={notification?.icon}
                        className='!h-8 !w-8'
                      />
                      <div>
                        <header className='text-[13px] font-medium text-[#1F3262]'>
                          {notification?.title}
                        </header>
                        <header className='text-[11px] font-normal text-[#1F3262] leading-4'>
                          {notification?.subTitle}
                        </header>
                      </div>
                    </div>
                    <Button
                      btnName='Continue'
                      btnType='primary'
                      className='!p-[7px] h-fit'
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
                  className='flex justify-between px-4 mx-4  items-center rounded-lg bg-white-0 p-3 border border-[#EEE]'
                  key={ind}
                >
                  <div className='flex gap-3 items-center relative'>
                    <AppIcon icon={notification?.icon} className='!h-8 !w-8' />
                    <div>
                      <header className='text-[13px] font-medium text-[#1F3262]'>
                        {notification?.title}
                      </header>
                      <header className='text-[11px] font-normal text-[#1F3262] leading-4'>
                        {notification?.subTitle}
                      </header>
                    </div>
                  </div>
                  <Button
                    btnName='Continue'
                    btnType='primary'
                    className='!p-[7px] h-fit'
                    onClick={() => handleClick(notification)}
                  />
                </div>
              )
            )
          )}
        </Carousel>
      )}
    </div>
  );
};

export default NotificationRail;
