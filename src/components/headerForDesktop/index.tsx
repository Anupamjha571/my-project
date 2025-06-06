import Image from 'next/image';
import { useRouter } from 'next/router';
import React, { useState } from 'react';
import { useCookies } from 'react-cookie';

import KredmintLogo from '@/public/kredmint-logo.svg';
import LogoutSvg from '@/public/logout.svg';
import ProfileLogo from '@/public/profile.svg';
import WhiteKredmintLogo from '@/public/white-kredmint-logo.svg';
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
      className={`px-7 py-3 xl:px-11 ${
        router.pathname === '/' ? 'bg-[#26417B]' : 'bg-white-0'
      }`}
      onMouseLeave={() => setShowTooltip(false)}
    >
      <div className="flex justify-between">
        <Image
          src={router.pathname === '/' ? WhiteKredmintLogo : KredmintLogo}
          alt="KredmintLogo"
          className="cursor-pointer"
          onClick={() => router.push('/')}
        />
        <div className="flex items-center gap-3">
          {/* <NeedHelp /> */}
          <div
            className="flex size-10 cursor-pointer items-center justify-center rounded-[50px] bg-white-0"
            onMouseEnter={() => setShowTooltip(true)}
            onClick={() => setShowTooltip(!showTooltip)}
          >
            <Image src={ProfileLogo} alt="ProfileLogo" />
          </div>

          {showTooltip && (
            <div className="absolute right-4 top-14 z-10 flex flex-col gap-2 rounded-lg border border-gray-300 bg-white-0 p-2 shadow-md">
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
