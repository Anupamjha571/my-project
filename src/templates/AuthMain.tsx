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
  subTitle2?: string;
  img: any;
  logo?: any;
  eclipiseSvg?: any;
  headerText?: string;
  hideHeader?: boolean;
  onBack?: () => void;
};

const AuthMain = (props: IAuthMainProps) => {
  const { isDesktopView } = useWindowDimesions();
  const router = useRouter();
  return (
    <>
      {!isDesktopView ? (
        <div className="block sm:hidden">
          {props?.hideHeader ? null : (
            <Header headerText={props.headerText} onBack={props.onBack} />
          )}
          <div className="h-screen gap-8 overflow-auto p-4">
            <div className="flex flex-col gap-8">
              <div
                className={`my-5 flex flex-row-reverse items-start justify-between gap-20 text-gray-700 antialiased`}
              >
                <div className="flex flex-col items-center gap-2">
                  <Image
                    src={props.img}
                    alt="MainSvg"
                    width={100}
                    height={150}
                    className={`${router?.pathname === '/login' && 'hidden'}`}
                  />
                  {props.eclipiseSvg ? (
                    <Image src={props.eclipiseSvg} alt="ShadowSvg" />
                  ) : (
                    ''
                  )}
                </div>

                <div className="flex flex-col gap-2 text-black-1000">
                  <Image
                    src={props.logo}
                    alt="logo"
                    className={`${router?.pathname !== '/login' && 'hidden'}`}
                  />
                  <h1
                    className={`whitespace-nowrap text-xl font-medium tracking-[0.08px] ${
                      router?.pathname === '/login' && 'hidden'
                    }`}
                  >
                    {props.title}
                  </h1>{' '}
                  <div
                    className={`flex gap-2 items-center ${
                      router?.pathname !== '/login' && 'hidden'
                    }`}
                  >
                    <h1 className="whitespace-nowrap text-xl font-medium tracking-[0.08px]">
                      {props.title}
                    </h1>{' '}
                    <div
                      className={`${router?.pathname !== '/login' && 'hidden'}`}
                    >
                      <Image
                        src={props.img}
                        alt="MainSvg"
                        width={router?.pathname === '/login' ? 150 : 100}
                        height={150}
                      />
                    </div>
                  </div>
                  {props.subTitle ? (
                    <h5 className=" font-semibold tracking-[0.07px] opacity-80">
                      {props.subTitle}
                    </h5>
                  ) : (
                    ''
                  )}
                  {props.subTitle2 ? (
                    <h5 className=" font-thin text-xs opacity-80">
                      {props.subTitle2}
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
