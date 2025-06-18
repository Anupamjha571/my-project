import Image from 'next/image';
import { useRouter } from 'next/router';
import React, { useState } from 'react';
import { useCookies } from 'react-cookie';

import KredmintLogo from '@/public/kredmint-logo.svg';
import LogoutSvg from '@/public/logout.svg';
import ProfileLogo from '@/public/profile.svg';
import { LOG_OUT } from '@/utils/APIConstant';
import { CookieNames } from '@/utils/constants';
import FetchApi from '@/utils/FetchApi';
import { callFlutterHandlers } from '@/utils/helper';

const Header = () => {
  const router = useRouter();
  const [cookies, setCookie, removeCookie] = useCookies(CookieNames);
  const [showTooltip, setShowTooltip] = useState(false);

  const onLogoutHandeler = async () => {
    const res = await FetchApi(LOG_OUT, 'POST', {
      Authorization: `Bearer ${cookies?.token}`,
    });
    if (res?.payload) {
      if (window.flutter_inappwebview) {
        callFlutterHandlers({
          logout: true,
        });
      }
      CookieNames.forEach((cookie) => {
        removeCookie(cookie, { path: '/' });
      });
      await router.replace('/login');
    }
    // await router.replace('/login');
  };

  return (
    <div
      className={`bg-white-0 px-7 py-2 xl:px-11`}
      onMouseLeave={() => setShowTooltip(false)}
      style={{ boxShadow: '0px 0px 11.7px 0px #E2EEFF' }}
    >
      <div className="m-auto flex  w-full max-w-[1529px] justify-between">
        <Image
          src={KredmintLogo}
          alt="KredmintLogo"
          className="cursor-pointer"
          onClick={() => router.push('/')}
        />
        <div
          className="relative flex items-center gap-2"
          onMouseEnter={() => setShowTooltip(true)}
          onClick={() => setShowTooltip(!showTooltip)}
        >
          {/* <NeedHelp /> */}
          <div className="flex size-10 cursor-pointer items-center justify-center rounded-[50px] bg-blue-c10">
            <Image src={ProfileLogo} alt="ProfileLogo" />
          </div>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="12"
            height="8"
            viewBox="0 0 12 8"
            fill="none"
          >
            <path
              d="M1.39062 1.59741L6.19578 6.40256L11.0009 1.59741"
              stroke="#264CA7"
              stroke-width="1.44155"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>

          {showTooltip && (
            <div className="absolute top-14 z-10 flex flex-col gap-2 rounded-lg border border-gray-300 bg-white-0 !p-2 shadow-md">
              <button
                className="flex items-center gap-2 rounded px-3 py-1 text-sm text-gray-700 hover:bg-gray-100"
                onClick={onLogoutHandeler}
              >
                <Image src={LogoutSvg} alt="LogoutSvg" />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
      {/* <Stepper /> */}
    </div>
  );
};

export default Header;
