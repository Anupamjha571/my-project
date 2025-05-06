'use client';
import { useRouter } from 'next/router';
import type { ReactNode } from 'react';
import { useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';

import Header from '@/components/header';
import Navbar from '@/components/navbar';
import SideBar from '@/components/sidebar';
import useNewHttp from '@/hooks/useNewHttp';
import HomeSvg from '@/public/homesidebar.svg';
import InvoiceSvg from '@/public/invoice.svg';
import LogoutSvg from '@/public/logout.svg';
import MyCouponSvg from '@/public/my-coupon.svg';
import PrivacySvg from '@/public/privacy.svg';
import RepaymentSvg from '@/public/repayment.svg';
import TermsSvg from '@/public/terms.svg';
// import { LOGOUT } from '@/utils/APIConstant';
import FetchApi from '@/utils/FetchApi';
import {
  callFlutterHandlers,
  capitalize,
  sendMessageToApp,
  setLocalStorage,
} from '@/utils/helper';
import { getPath } from '@/utils/urlHelper';
import { CookieNames } from '@/utils/constants';
import TemplateHeader from '@/components/templeteHeader';

type IMainProps = {
  meta: ReactNode;
  children: ReactNode;
  showHeader?: boolean;
  tColor?: string;
  disableTab?: boolean;
  pageTitle?: string;
  apiData?: [];
  isDesktopView?: boolean;
  tabs?: boolean;
  userType?: string;
  setUserType?: (type: string) => void;
  className?: string;
  hideNavBar?: boolean;
  img?: any;
  headerBgColor?: string;
  bodyClassName?: string;
  isShowTabHidden?: boolean;
};

const GlobalTemplate = (props: IMainProps) => {
  const router = useRouter();
  const [showSideBar, setShowSideBar] = useState(false);
  const [errorUser, loadingDelete, sendUserGet] = useNewHttp();
  const [cookies] = useCookies(CookieNames);
  const [userData, setUserData] = useState(null);
  const sideBarClass = `${
    !showSideBar
      ? 'hidden absolute top-0 bottom-0 z-[100]'
      : 'absolute top-0 bottom-0 z-[100] w-60'
  }`;
  console.log(userData);

  const bodyClass = `mx-auto h-screen max-w-screen-md ${
    props?.apiData > 0 && 'mb-36'
  } ${props.isDesktopView && 'w-96'}`;

  const sideBarConstant = [
    {
      fieldName: 'Home',
      icon: HomeSvg,
    },
    {
      fieldName: 'Repayments',
      icon: RepaymentSvg,
    },
    {
      fieldName: 'Invoices',
      icon: InvoiceSvg,
    },
    {
      fieldName: 'My Coupons',
      icon: MyCouponSvg,
    },
    {
      fieldName: 'Documents',
      icon: MyCouponSvg,
    },
    {
      fieldName: 'Help & Support',
      icon: MyCouponSvg,
    },
    {
      fieldName: 'Privacy Policy',
      icon: PrivacySvg,
    },
    {
      fieldName: 'Terms & Conditions',
      icon: TermsSvg,
    },
    {
      fieldName: 'Logout',
      icon: LogoutSvg,
    },
  ];

  useEffect(() => {
    if (showSideBar) {
      document.body.style.overflow = 'hidden';
    } else document.body.style.overflow = 'unset';
  }, [showSideBar]);

  const onSideBarClick = async (i: { fieldName: string }) => {
    if (i.fieldName === 'Logout') {
      // localStorage.clear();
      // router.replace(`${process.env.NEXT_PUBLIC_MERCHANT_V2}/login`);
      return;
      const res = await FetchApi(LOGOUT, 'POST', {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      });
      if (res?.payload) {
        localStorage.clear();
        sendMessageToApp({ message: 'logout' });
        removeCookie('onboarding', { path: '/' });
        if (window.flutter_inappwebview) {
          callFlutterHandlers({
            logout: true,
          });
        }
        await router.replace('/login');
      }
    }
    const route = getPath(i.fieldName);
    setShowSideBar(false);
    router.push(route);
  };

  const [name, setName] = useState('');
  // console.log('name', name);

  if (router?.query.id) {
    setLocalStorage('id', router?.query.id);
  }
  if (router?.query.token) {
    setLocalStorage('token', router?.query.token);
  }

  // if (!cookies.token) {
  //   // re-route to home
  //   router.replace(`/login`);
  // }

  async function getUser(apiData: any) {
    const { payload } = await apiData;
    setUserData(payload);
    setName(capitalize(payload?.businessName));
  }

  const titleName = () => {
    let greeting: string = 'Hello';
    if (props?.pageTitle) {
      greeting = props.pageTitle;
    } else if (name) {
      greeting = `Hello, ${name}`;
    }
    console.log('greeting', greeting);

    return greeting;
  };

  useEffect(() => {
    sendUserGet?.(
      `/api/user-data/${router?.query?.userId || cookies?.userId}`,
      'GET',
      null,
      getUser
    );
  }, []);

  return (
    <>
      <div
        className='relative text-gray-700 antialiased'
        onClick={() => {
          if (showSideBar) setShowSideBar(false);
        }}
      >
        {props.meta}
        <div
          className={`${bodyClass || ''} ${
            props?.bodyClassName || ''
          } flex h-[100dvh] flex-col justify-between bg-white-300`}
        >
          {props.showHeader ? (
            <>
              <TemplateHeader
                title={titleName()}
                tColor={props.tColor}
                img={props.img}
                setShowSideBar={setShowSideBar}
                headerBgColor={props?.headerBgColor}
              />
              {!props?.isShowTabHidden && (
                <div className='flex gap-4 px-4 pt-4'>
                  {props.tabs &&
                    userData?.dashboards?.map((ele: string, i: number) => (
                      <p
                        key={i}
                        onClick={() => props.setUserType(ele)}
                        className={`mb-3 cursor-pointer rounded-3xl p-2 text-xs font-medium text-white-0 ${
                          ele === props.userType ? 'bg-blue-900' : 'bg-gray-0'
                        }`}
                      >
                        {capitalize(ele)}
                      </p>
                    ))}
                </div>
              )}
            </>
          ) : null}
          <div
            className={`content h-full overflow-auto py-5 px-3 pt-0 text-xl ${
              props?.className || ''
            }`}
          >
            {props.children}
          </div>
          {!props?.hideNavBar && <Navbar disableTab={props.disableTab} />}
        </div>
      </div>
      <div className={sideBarClass}>
        <SideBar
          onSideBarClick={onSideBarClick}
          title={titleName()}
          setShowSideBar={setShowSideBar}
          sideBarConstant={sideBarConstant}
        />
      </div>
    </>
  );
};

export default GlobalTemplate;
