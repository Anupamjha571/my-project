import Image from 'next/image';
import React from 'react';

// import SideBarSvg from '../../../public/sidebar.svg';
import UserLogoSvg from '@/public/dynamic-icons/profile.svg';

import Title from '../title';
import Limit from './limit';

const TemplateHeader = ({
  title,
  tColor,
  setShowSideBar,
  img,
  headerBgColor,
  limit,
}: any) => {
  return (
    <div
      className={`flex h-fit justify-between ${
        headerBgColor || 'bg-white-0'
      } p-4 shadow-lg`}
    >
      <div className="flex items-center gap-3	text-white-0">
        <input id="my-drawer" type="checkbox" className="drawer-toggle" />
        <div className="drawer-content">
          <Image
            src={UserLogoSvg}
            alt="SideBarSvg"
            htmlFor="my-drawer"
            className="cursor-pointer"
            onClick={() => setShowSideBar(true)}
          />
        </div>
        <Title title={title} tColor={tColor} />
      </div>
      {img ? <Image alt={img} src={img} /> : null}

      {limit ? <Limit loader={false} /> : null}
    </div>
  );
};

export default TemplateHeader;
