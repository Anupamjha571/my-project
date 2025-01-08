import type { ReactNode } from 'react';

import { StepperData } from '@/components/mock-data/MockData';
import ProgressHeaderDesktop from '@/components/progressHeaderDesktop';
import SideBarForDesktop from '@/components/sidebarForDesktop';
import StepperForDesktop from '@/components/stepperForDesktop';

type IMainProps = {
  meta?: ReactNode;
  children?: ReactNode;
  heading?: string;
  isUploadDetails?: boolean;
  subHeading?: string;
  n?: number;
  pageTitle?: string;
  subPageTitle?: string;
  svg?: {};
  user: string;
};
const MainDesktop = (props: IMainProps) => (
  <div className="text-gray-700 antialiased">
    <div className="flex h-screen overflow-hidden">
      <div
        className={`content flex text-xl ${
          props.user === 'OLD_USER'
            ? 'flex h-screen basis-[18%] bg-blue-900 pr-10 text-xl'
            : 'basis-[35%]'
        }`}
      >
        {props.user === 'OLD_USER' ? (
          <SideBarForDesktop highlighted={2} />
        ) : (
          <ProgressHeaderDesktop
            heading={props.heading}
            subHeading={props.subHeading}
            svg={props.svg}
          />
        )}
      </div>
      <div
        className={`flex h-screen basis-[65%] flex-col  bg-white-0 ${
          props.isUploadDetails
            ? 'px-10 pt-10'
            : 'justify-center px-10 md:px-36'
        } overflow-y-auto`}
      >
        <h1 className="text-3xl font-semibold text-black">{props.pageTitle}</h1>
        <p className="mb-5 pt-4 text-lg font-normal text-black">
          {props.subPageTitle}
        </p>
        {props.isUploadDetails && (
          <StepperForDesktop
            stepperPaths={StepperData}
            mainPage={true}
            n={props.n}
          />
        )}
        {props.children}
      </div>
    </div>
  </div>
);

export { MainDesktop };
