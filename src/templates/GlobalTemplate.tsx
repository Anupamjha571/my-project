import { useRouter } from 'next/router';
import type { ReactNode } from 'react';
import { useEffect, useState } from 'react';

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
import { LOGOUT } from '@/utils/APIConstant';
import FetchApi from '@/utils/FetchApi';
import {
  callFlutterHandlers,
  capitalize,
  sendMessageToApp,
  setLocalStorage,
} from '@/utils/helper';
import { getPath } from '@/utils/urlHelper';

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
  setUserType: (type: string) => void;
};

const GlobalTemplate = (props: IMainProps) => {
  const router = useRouter();
  const [showSideBar, setShowSideBar] = useState(false);
  const [errorUser, sendUserGet] = useNewHttp();
  const [userData, setUserData] = useState();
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
      const res = await FetchApi(LOGOUT, 'POST', {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      });
      if (res?.payload) {
        localStorage.clear();
        sendMessageToApp({ message: 'logout' });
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

  if (router?.query.id) {
    setLocalStorage('id', router?.query.id);
  }
  if (router?.query.token) {
    setLocalStorage('token', router?.query.token);
  }

  if (
    typeof localStorage !== 'undefined' &&
    (!localStorage?.getItem('id') || !localStorage?.getItem('token'))
  ) {
    // re-route to home
    router.push(`/login?next=${router.asPath}`);
  }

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
    return greeting;
  };

  useEffect(() => {
    sendUserGet?.(
      `/api/user-data/${router?.query?.userId || localStorage.getItem('id')}`,
      'GET',
      null,
      getUser
    );
  }, []);

  return (
    <>
      <div
        className="relative text-gray-700 antialiased "
        onClick={() => {
          if (showSideBar) setShowSideBar(false);
        }}
      >
        {props.meta}
        <div className={bodyClass}>
          {props.showHeader ? (
            <>
              <Header
                title={titleName()}
                tColor={props.tColor}
                setShowSideBar={setShowSideBar}
              />
              <div className="flex gap-4 px-4 pt-4">
                {props.tabs &&
                  userData?.dashboards?.map((ele: string, i: number) => (
                    <p
                      key={i}
                      onClick={() => props.setUserType(ele)}
                      className={`p-2 rounded-3xl text-white-0 text-xs font-medium cursor-pointer mb-3 ${
                        ele === props.userType ? 'bg-blue-900' : 'bg-gray-0'
                      }`}
                    >
                      {capitalize(ele)}
                    </p>
                  ))}
              </div>
            </>
          ) : null}
          <div className="content mb-48 py-5 px-4 pt-0 text-xl ">
            {props.children}
          </div>
          <Navbar disableTab={props.disableTab} />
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
