import Image from 'next/image';
import { useRouter } from 'next/router';
import React, { useState } from 'react';
import { useCookies } from 'react-cookie';

import LogoutSvg from '@/public/logout.svg';
import ProfileLogo from '@/public/profile.svg';
import ProfileVectorSvg from '@/public/profile-vector.svg';
import { LOG_OUT } from '@/utils/APIConstant';
import { CookieNames } from '@/utils/constants';
import FetchApi from '@/utils/FetchApi';
import { callFlutterHandlers } from '@/utils/helper';

const Logout = () => {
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
  };

  return (
    <div
      className="relative flex items-center gap-2"
      onMouseEnter={() => setShowTooltip(true)}
      onClick={() => setShowTooltip(!showTooltip)}
    >
      {/* <NeedHelp /> */}
      <div className="flex size-10 cursor-pointer items-center justify-center rounded-[50px] bg-blue-c10">
        <Image src={ProfileLogo} alt="ProfileLogo" />
      </div>
      <Image src={ProfileVectorSvg} alt="ProfileVectorSvg" />

      {showTooltip && (
        <div className="absolute right-0 top-11 z-10 flex w-24 flex-col gap-2 rounded-lg border border-gray-300 bg-white-0 !p-2 shadow-md">
          <button
            className="flex items-center gap-2 rounded text-sm text-gray-700 hover:bg-gray-100"
            onClick={onLogoutHandeler}
          >
            <Image src={LogoutSvg} alt="LogoutSvg" />
            Logout
          </button>
        </div>
      )}
    </div>
  );
};

export default Logout;
