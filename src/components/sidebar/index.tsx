import Image from 'next/image';
import React from 'react';

import { getPath } from '@/utils/urlHelper';

import UserLogoSvg from '../../../public/userlogo.svg';

const SideBar = ({
  sideBarConstant,
  title,
  onSideBarClick,
  setShowSideBar,
}) => {
  return (
    <div
      className="flex h-full flex-col justify-between bg-white-0 pt-6"
      style={{ boxShadow: '0px 1px 20px rgba(0, 0, 0, 0.15)' }}
    >
      <ul className="menu w-60 bg-base-100 p-4 pt-0 text-base-content">
        <div className="ml-3 flex size-16 items-center justify-center rounded-[50px] bg-white-100">
          <div className="size-6 object-cover">
            <Image src={UserLogoSvg} alt="UserLogoSvg" className="size-full" />
          </div>
        </div>
        <h1 className="ml-3 mt-3 text-base font-semibold text-black-10">
          {title}
        </h1>
        {sideBarConstant.map((ele, i: number) => {
          const route = getPath(ele?.fieldName);
          return (
            <React.Fragment key={i}>
              <li className="mt-2" onClick={() => onSideBarClick(ele)}>
                <a className="pl-0 text-sm font-medium text-black-10">
                  <img
                    src={ele.icon.src}
                    alt={ele.icon}
                    className="h-5 w-7 pl-3"
                  />
                  {ele?.fieldName}
                </a>
              </li>
            </React.Fragment>
          );
        })}
      </ul>
      <div className="menu flex gap-2 bg-base-100 p-4 pt-0 text-base-content">
        <p className=" pl-3 text-xs font-medium">App Version</p>
        <h1 className="pl-3 text-sm font-medium text-black-10">V.1.0</h1>
      </div>
    </div>
  );
};

export default SideBar;
