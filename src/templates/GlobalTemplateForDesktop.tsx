import { useState, type ReactNode, useEffect } from 'react';

import HeaderForDesktop from '@/components/headerForDesktop';
import SideBarForDesktop from '@/components/sidebarForDesktop';
import ProgressHeaderDesktop from '@/components/progressHeaderDesktop';
import { sideBarData } from '@/utils/constants';
import { useRouter } from 'next/router';
import StepperForDesktop from '@/components/stepperForDesktop';
import useWindowDimensions from '@/hooks/useWindowDimensions';
import { StepperData } from '@/components/mock-data/MockData';

interface IGlobalTemplateForDesktopProps {
  meta?: ReactNode;
  children?: ReactNode;
  heading: string;
  highlighted: number;
}
const GlobalTemplateForDesktop = (props: IGlobalTemplateForDesktopProps) => {
  const router = useRouter();
  const [localUserStatus, setLocalUserStatus] = useState('');
  const [getSideBarData, setGetSIdeBarData] = useState([]);
  const { isDesktopView } = useWindowDimensions();
  const [showProgressHeader, setShowProgressHeader] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setLocalUserStatus(localStorage.getItem('user'));
    }
  }, []);

  useEffect(() => {
    if (
      (router?.pathname === '/company-details' ||
        router?.pathname === '/identityProof' ||
        router?.pathname === '/promoter-details' ||
        router?.pathname === '/bank-details' ||
        router?.pathname === '/upload-docs') &&
      localUserStatus === 'NEW_USER'
    )
      setShowProgressHeader(true);
    else setShowProgressHeader(false);

    if (router?.isReady) {
      const getData = sideBarData.filter((ele) => {
        if (ele?.page === router.pathname) return ele?.data;
      });
      setGetSIdeBarData(getData?.[0]?.data);
    }
  }, [router?.isReady, localUserStatus, router?.pathname]);

  return (
    <div className="text-gray-700 antialiased">
      <div className="flex h-screen overflow-hidden">
        <div
          className={`flex h-screen min-w-[256px] overflow-y-auto overflow-x-hidden bg-blue-900 pr-10 text-xl ${
            !showProgressHeader ? 'basis-[17%]' : 'basis-[45%]'
          } `}
        >
          {!showProgressHeader ? (
            <SideBarForDesktop highlighted={2} />
          ) : (
            <ProgressHeaderDesktop
              heading={getSideBarData?.heading}
              subHeading={getSideBarData?.description}
              svg={getSideBarData?.svg}
            />
          )}
          {/* <SideBarForDesktop highlighted={props.highlighted} /> */}
        </div>
        <div
          className={`flex h-screen basis-[80%] flex-col overflow-y-auto bg-white-0 grow`}
        >
          <HeaderForDesktop heading={props.heading} />
          <div className="px-8 py-4">
            {getSideBarData && (
              <>
                <h1 className="text-3xl font-semibold text-black">
                  {getSideBarData?.pageTitle}
                </h1>
                <h1 className="text-3xl font-semibold text-black">
                  {getSideBarData?.pageHeading}
                </h1>
                <p className="mb-5 pt-4 text-lg font-normal text-black">
                  {getSideBarData?.pageSubHeading}
                </p>
                {isDesktopView && (
                  <StepperForDesktop
                    stepperPaths={StepperData}
                    mainPage={true}
                    n={getSideBarData?.n}
                  />
                )}
              </>
            )}
            {props.children}
          </div>
        </div>
      </div>
    </div>
  );
};

export { GlobalTemplateForDesktop };
