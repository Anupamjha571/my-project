import Image from 'next/image';
import { useRouter } from 'next/router';
import type { ReactNode } from 'react';

import Header from '@/components/header';
import useWindowDimesions from '@/hooks/useWindowDimensions';

import AuthMainForDesktop from './AuthMainForDesktop';

type IAuthMainProps = {
  children: ReactNode;
  title: string;
  subTitle: string;
  img: any;
  eclipiseSvg: any;
  headerText?: string;
  hideHeader?: boolean;
};

const AuthMain = (props: IAuthMainProps) => {
  const { isDesktopView } = useWindowDimesions();
  const router = useRouter();
  return (
    <>
      {!isDesktopView ? (
        <div className="block sm:hidden">
          {props?.hideHeader ? null : <Header headerText={props.headerText} />}
          <div className="h-screen gap-8 overflow-auto p-4">
            <div className="flex flex-col gap-8">
              <div className={`text-gray-700 antialiased`}>
                <div className="flex flex-col items-center gap-2 pt-16">
                  <Image
                    src={props.img}
                    alt="MainSvg"
                    width={router?.pathname === '/login' ? 150 : 100}
                    height={150}
                  />
                  {props.eclipiseSvg ? (
                    <Image src={props.eclipiseSvg} alt="ShadowSvg" />
                  ) : (
                    ''
                  )}
                  {/* <LottieAnimation
        loop={true}
        autoplay={true}
        speed={1}
        width="86px"
        height="144px"
      /> */}
                </div>
                <div className="mt-7 flex flex-col gap-2 text-black-1000">
                  <h3 className="text-xl font-medium tracking-[0.08px]">
                    {props.title}
                  </h3>
                  {props.subTitle ? (
                    <h5 className="text-sm font-normal tracking-[0.07px] opacity-80">
                      {props.subTitle}
                    </h5>
                  ) : (
                    ''
                  )}
                </div>
              </div>
            </div>
            {props.children}
          </div>
        </div>
      ) : (
        <AuthMainForDesktop>{props.children}</AuthMainForDesktop>
      )}
    </>
  );
};

export { AuthMain };
