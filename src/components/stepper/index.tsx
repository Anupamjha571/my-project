import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React, { useEffect, useMemo } from 'react';
import { useCookies } from 'react-cookie';

import { useSidebarData } from '@/context/SidebarDataContext';
import LockSvg from '@/public/lock.svg';
import { CookieNames } from '@/utils/constants';
import { formatKey } from '@/utils/helper';

const Stepper = () => {
  const pathname = usePathname();
  const [_, setCookie] = useCookies(CookieNames);
  const { sidebarData, loading } = useSidebarData();

  const sortedData = useMemo(
    () =>
      [...(sidebarData?.pageInfoDtoList || [])].sort(
        (a, b) => (a?.sequence || 0) - (b?.sequence || 0)
      ),
    [sidebarData]
  );

  const currentIndex = sortedData.findIndex((ele) => ele.route === pathname);

  const pageId = useMemo(
    () => sortedData.find((ele) => ele.route === pathname)?.pageId || '',

    [sortedData, pathname]
  );

  useEffect(() => {
    setCookie('pageId', pageId, { path: '/' });
  }, [pageId]);

  return (
    <div className="flex justify-center p-4 xl:pt-7">
      {sortedData.map((ele, i) => (
        <Link
          key={i}
          className="flex flex-row items-center gap-2"
          href={ele?.route}
        >
          {i <= currentIndex ? (
            <div className="flex size-7 items-center justify-center rounded-[50px] bg-green-100 text-sm font-bold text-green-10">
              {i + 1}
            </div>
          ) : (
            <Image src={LockSvg} alt="LockSvg" className="size-7" />
          )}

          <span
            className={`text-xs font-medium opacity-60 ${
              i <= currentIndex ? 'text-green-10' : 'text-black-1000'
            }`}
          >
            {formatKey(ele?.pageType)}
          </span>

          {i !== sortedData.length - 1 && (
            <div
              className={`mr-3 w-10 border border-solid xl:w-16 ${
                i <= currentIndex ? 'border-green-c1' : 'border-gray-c3'
              }`}
            ></div>
          )}
        </Link>
      ))}
    </div>
  );
};

export default Stepper;
