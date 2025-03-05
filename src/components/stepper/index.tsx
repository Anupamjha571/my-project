import Image from 'next/image';
import { usePathname } from 'next/navigation';
import React from 'react';

import { useSidebarData } from '@/context/SidebarDataContext';
import LockSvg from '@/public/lock.svg';
import { StepperData } from '@/utils/constants';

const Stepper = () => {
  const pathname = usePathname();
  const { sidebarData, loading } = useSidebarData();
  const currentIndex = StepperData.findIndex((ele) => ele.route === pathname);

  const data = sidebarData?.pageInfoDtoList
    ?.map(({ pageId }) => StepperData[pageId])
    .filter(Boolean); // Removes undefined mappings

  console.log(data);

  return (
    <div className="flex justify-center p-4 xl:pt-7">
      {StepperData.map((ele, i) => (
        <div key={i} className="flex flex-row items-center gap-2">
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
            {ele.pageName}
          </span>

          {i !== StepperData.length - 1 && (
            <div
              className={`mr-3 w-10 border border-solid xl:w-16 ${
                i <= currentIndex ? 'border-green-c1' : 'border-gray-c3'
              }`}
            ></div>
          )}
        </div>
      ))}
    </div>
  );
};

export default Stepper;
