'use client';

import { useRouter } from 'next/router';
import type { ReactNode } from 'react';
import { useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';

import Navbar from '@/components/navbar';
import SideBar from '@/components/sidebar';
import TemplateHeader from '@/components/templeteHeader';
import { useUserData } from '@/context/UserDataContext';
import useNewHttp from '@/hooks/useNewHttp';
import HomeSvg from '@/public/homesidebar.svg';
import LogoutSvg from '@/public/logout.svg';
import MyCouponSvg from '@/public/my-coupon.svg';
import PrivacySvg from '@/public/privacy.svg';
import TermsSvg from '@/public/terms.svg';
import { LOG_OUT } from '@/utils/APIConstant';
import { CookieNames } from '@/utils/constants';
// import { LOGOUT } from '@/utils/APIConstant';
import FetchApi from '@/utils/FetchApi';
import {
  callFlutterHandlers,
  capitalize,
  sendMessageToApp,
  setLocalStorage,
} from '@/utils/helper';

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

  const userData = useUserData();
  const [isFlutterWebView, setIsFlutterWebView] = useState(false);

  useEffect(() => {
    if (!window.flutter_inappwebview) return;
    if (cookies?.source === 'mobile_app') setIsFlutterWebView(true);
    else setIsFlutterWebView(false);
  }, [cookies?.source]);

  const sideBarClass = `${
    !showSideBar
      ? 'hidden absolute top-0 bottom-0 z-[100]'
      : 'absolute top-0 bottom-0 z-[100] w-60'
  }`;

  const bodyClass = `mx-auto h-screen max-w-screen-md ${
    props?.apiData > 0 && 'mb-36'
  } ${props.isDesktopView && 'w-96'}`;

  const sideBarConstant = [
    {
      fieldName: 'Home',
      icon: HomeSvg,
      pathName: '/',
    },
    // {
    //   fieldName: 'Repayments',
    //   icon: RepaymentSvg,
    //   pathName: 'repayment',
    // },
    // {
    //   fieldName: 'Invoices',
    //   icon: InvoiceSvg,
    //   pathName: 'invoice-list',
    // },
    {
      fieldName: 'My Coupons',
      icon: MyCouponSvg,
      pathName: 'my-coupons',
    },
    {
      fieldName: 'Documents',
      icon: MyCouponSvg,
      pathName: 'documents',
    },
    {
      fieldName: 'Help & Support',
      icon: MyCouponSvg,
      pathName: 'history-queries',
    },
    {
      fieldName: 'Privacy Policy',
      icon: PrivacySvg,
      pathName: 'https://www.kredmint.com/privacy-policy/',
    },
    {
      fieldName: 'Terms & Conditions',
      icon: TermsSvg,
      pathName: 'https://www.kredmint.com/terms-condition/',
    },
    {
      fieldName: 'Logout',
      icon: LogoutSvg,
      pathName: '/login',
    },
  ];

  useEffect(() => {
    if (showSideBar) {
      document.body.style.overflow = 'hidden';
    } else document.body.style.overflow = 'unset';
  }, [showSideBar]);

  const onSideBarClick = async (i: { fieldName: string; pathName: string }) => {
    if (i.fieldName === 'Logout') {
      const res = await FetchApi(LOG_OUT, 'POST', {
        Authorization: `Bearer ${cookies?.token}`,
      });
      if (res?.payload) {
        sendMessageToApp({ message: 'logout' });
        if (window.flutter_inappwebview) {
          callFlutterHandlers({
            logout: true,
          });
        }
        await router.replace('/login');
        return;
      }
    }
    const url = `${process.env.NEXT_PUBLIC_MERCHANT_V1}/auth?userId=${
      cookies?.accountId || cookies?.userId
    }&token=${cookies?.token}&route=${i?.pathName}&version=${
      cookies?.version
    }&refreshToken=${cookies?.refreshToken || ''}&source=${
      cookies?.source
    }&mobile=${cookies?.mobile}`;
    if (i?.pathName === '/') await router.push('/');
    else if (i.fieldName === 'Privacy Policy') await router.push(i?.pathName);
    else if (i.fieldName === 'Terms & Conditions')
      await router.push(i?.pathName);
    else await router.push(url);
    setShowSideBar(false);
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

  // async function getUser(apiData: any) {
  //   const { payload } = await apiData;
  //   setUserData(payload);
  //   setName(capitalize(payload?.businessName));
  // }

  useEffect(() => {
    if (userData?.userData?.businessName)
      setName(capitalize(userData?.userData?.businessName));
  }, [userData?.userData?.businessName]);

  const titleName = () => {
    let greeting: string = 'Hello';
    if (props?.pageTitle) {
      greeting = props.pageTitle;
    } else if (name) {
      greeting = `Hello, ${name}`;
    }

    return greeting;
  };

  // useEffect(() => {
  //   sendUserGet?.(
  //     `/api/user-data/${
  //       cookies?.userId || cookies?.accountId || cookies?.profileId
  //     }`,
  //     'GET',
  //     null,
  //     getUser
  //   );
  // }, [cookies?.userId, cookies?.accountId, cookies?.profileId]);

  return (
    <>
      <div
        className="relative text-gray-700 antialiased"
        onClick={() => {
          if (showSideBar) setShowSideBar(false);
        }}
      >
        {props.meta}
        <div
          className={`${bodyClass || ''} ${
            props?.bodyClassName || ''
          } flex h-dvh flex-col justify-between bg-white-300`}
        >
          {props.showHeader && !isFlutterWebView ? (
            <>
              <TemplateHeader
                title={titleName()}
                tColor={props.tColor}
                img={props.img}
                setShowSideBar={setShowSideBar}
                headerBgColor={props?.headerBgColor}
              />
              {!props?.isShowTabHidden && (
                <div className="flex gap-4 px-4 pt-4">
                  {props.tabs &&
                    userData?.userData?.dashboards?.map(
                      (ele: string, i: number) => (
                        <p
                          key={i}
                          onClick={() => props.setUserType(ele)}
                          className={`mb-3 cursor-pointer rounded-3xl p-2 text-xs font-medium text-white-0 ${
                            ele === props.userType ? 'bg-blue-900' : 'bg-gray-0'
                          }`}
                        >
                          {capitalize(ele)}
                        </p>
                      )
                    )}
                </div>
              )}
            </>
          ) : null}
          <div
            className={`content h-full overflow-auto px-3 py-5 pt-0 text-xl ${
              props?.className || ''
            }`}
          >
            {props.children}
          </div>
          {!props?.hideNavBar && !isFlutterWebView && (
            <Navbar disableTab={props.disableTab} />
          )}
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
      {showSideBar ? (
        <div
          className="fixed inset-0 bg-black-10 opacity-25"
          onClick={() => {
            if (showSideBar) setShowSideBar(false);
          }}
        ></div>
      ) : (
        ''
      )}
    </>
  );
};

export default GlobalTemplate;
