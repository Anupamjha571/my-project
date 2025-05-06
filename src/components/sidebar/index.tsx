import Image from 'next/image';
import React from 'react';

import UserLogoSvg from '../../../public/userlogo.svg';
import Link from 'next/link';
import { getPath } from '@/utils/urlHelper';

const SideBar = ({
  sideBarConstant,
  title,
  onSideBarClick,
  setShowSideBar,
}) => {
  return (
    <div
      className="drawer-side flex h-full flex-col justify-between bg-white-0 pt-6"
      style={{ boxShadow: '0px 1px 20px rgba(0, 0, 0, 0.15)' }}
    >
      <ul className="menu w-60 bg-base-100 p-4 pt-0 text-base-content">
        <div className="ml-3 flex h-16 w-16 items-center justify-center rounded-[50px] bg-white-100">
          <div className="h-6 w-6 object-cover">
            <Image
              src={UserLogoSvg}
              alt="UserLogoSvg"
              className="h-full w-full"
            />
          </div>
        </div>
        <h1 className="mt-3 ml-3 text-base font-semibold	text-black">{title}</h1>
        {sideBarConstant.map((ele, i: number) => {
          const route = getPath(ele?.fieldName);
          return (
            <>
              {ele?.fieldName === 'Logout' ? (
                <li
                  key={i}
                  className="mt-2"
                  onClick={() => onSideBarClick(ele)}
                >
                  <a className="pl-0 text-sm font-medium">
                    <img src={ele.icon.src} alt={ele.icon} className="pl-3" />
                    {ele?.fieldName}
                  </a>
                </li>
              ) : (
                <li
                  key={i}
                  className="mt-2"
                  onClick={() => setShowSideBar(false)}
                >
                  <Link className="pl-0 text-sm font-medium" href={route}>
                    <img src={ele.icon.src} alt={ele.icon} className="pl-3" />
                    {ele?.fieldName}
                  </Link>
                </li>
              )}
            </>
          );
        })}
      </ul>
      <div className="menu flex gap-2 bg-base-100 p-4 pt-0 text-base-content">
        <p className=" pl-3 text-xs font-medium">App Version</p>
        <h1 className="pl-3 text-sm font-medium text-black">V.1.0</h1>
      </div>
    </div>
  );
};

export default SideBar;
