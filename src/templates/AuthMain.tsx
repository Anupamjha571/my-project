import Image from 'next/image';
import { useRouter } from 'next/router';
import { type ReactNode, useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';

import Header from '@/components/header';
import useWindowDimesions from '@/hooks/useWindowDimensions';
import { CookieNames } from '@/utils/constants';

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
  isLoginPage?: { logo: any; title: string; subTitle: string }[];
  className?: string;
};

const AuthMain = (props: IAuthMainProps) => {
  const { isDesktopView } = useWindowDimesions();
  const router = useRouter();
  const [cookies] = useCookies(CookieNames);

  const [isFlutterWebView, setIsFlutterWebView] = useState(false);

  useEffect(() => {
    if (!window.flutter_inappwebview) return;
    if (cookies?.source === 'mobile_app') setIsFlutterWebView(true);
    else setIsFlutterWebView(false);
  }, [cookies?.source]);

  return (
    <>
      {!isDesktopView ? (
        <div className="relative block sm:hidden">
          {props?.hideHeader || isFlutterWebView ? null : (
            <Header
              headerText={props.headerText}
              onBack={props.onBack}
              cookies={cookies}
              className={props.className}
            />
          )}
          <div className="flex h-screen flex-col gap-8 overflow-auto p-4">
            <div className="h-full">
              <div className="flex flex-col gap-8">
                <div
                  className={`flex flex-row-reverse items-start justify-between pb-5 pt-10 text-gray-700 antialiased ${
                    router?.pathname === '/login' ? 'gap-0' : 'gap-20'
                  }`}
                >
                  <div className="flex flex-col items-center gap-2">
                    <Image
                      src={props.img}
                      alt="MainSvg"
                      width={100}
                      height={150}
                      className={`h-24 ${
                        router?.pathname === '/login' && 'hidden'
                      }`}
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
                      className={`whitespace text-lg font-medium tracking-[0.08px] text-black-1000 ${
                        router?.pathname === '/login' && 'hidden'
                      }`}
                    >
                      {props.title}
                    </h1>{' '}
                    <div
                      className={`flex items-center gap-2 ${
                        router?.pathname !== '/login' && 'hidden'
                      }`}
                    >
                      <h1 className="whitespace text-xl font-medium tracking-[0.08px]">
                        {props.title}
                      </h1>{' '}
                      <div
                        className={`${
                          router?.pathname !== '/login' && 'hidden'
                        }`}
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
                      <h5
                        className={`text-sm font-normal tracking-[0.07px] !text-black-1000 ${
                          router?.pathname === '/login' ? 'mt-14' : ''
                        }`}
                      >
                        {props.subTitle}
                      </h5>
                    ) : (
                      ''
                    )}
                    {props.subTitle2 ? (
                      <h5 className="text-xs font-thin !text-[#767676]">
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
            {props?.isLoginPage?.length && (
              <div className="bottom-6 flex w-full items-center justify-between gap-3 sm:hidden">
                {props?.isLoginPage?.map((ele, i) => (
                  <div className="flex flex-1 flex-col items-center" key={i}>
                    <Image
                      src={ele?.logo}
                      alt={`${ele?.logo}`}
                      className="mb-2"
                    />
                    <h3 className="text-center text-[7px] font-thin text-[#767676]">
                      {ele?.title}
                    </h3>
                    <h3 className="text-center text-[9px] font-thin text-black-10">
                      {ele?.subTitle}
                    </h3>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      ) : (
        <AuthMainForDesktop>{props.children}</AuthMainForDesktop>
      )}
    </>
  );
};

export { AuthMain };
