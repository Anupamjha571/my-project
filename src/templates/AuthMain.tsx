import Image from 'next/image';
import { useRouter } from 'next/router';
import type { ReactNode } from 'react';

import Header from '@/components/header';
import useWindowDimesions from '@/hooks/useWindowDimensions';

import AuthMainForDesktop from './AuthMainForDesktop';

import PrivacySvg from '@/public/privacy.svg';
import RbiSvg from '@/public/RBI.svg';
import SecureSvg from '@/public/secure2.svg';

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
  isLoginPage?: boolean;
};

const AuthMain = (props: IAuthMainProps) => {
  const { isDesktopView } = useWindowDimesions();
  const router = useRouter();
  return (
    <>
      {!isDesktopView ? (
        <div className='block sm:hidden'>
          {props?.hideHeader ? null : (
            <Header headerText={props.headerText} onBack={props.onBack} />
          )}
          <div className='h-screen flex flex-col gap-8 overflow-auto p-4'>
            <div className='h-full'>
              <div className='flex flex-col gap-8'>
                <div
                  className={`my-5 flex flex-row-reverse items-start justify-between gap-20 text-gray-700 antialiased`}
                >
                  <div className='flex flex-col items-center gap-2'>
                    <Image
                      src={props.img}
                      alt='MainSvg'
                      width={100}
                      height={150}
                      className={`${router?.pathname === '/login' && 'hidden'}`}
                    />
                    {props.eclipiseSvg ? (
                      <Image src={props.eclipiseSvg} alt='ShadowSvg' />
                    ) : (
                      ''
                    )}
                  </div>

                  <div className='flex flex-col gap-2 text-black-1000'>
                    <Image
                      src={props.logo}
                      alt='logo'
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
                      <h1 className='whitespace-nowrap text-xl font-medium tracking-[0.08px]'>
                        {props.title}
                      </h1>{' '}
                      <div
                        className={`${
                          router?.pathname !== '/login' && 'hidden'
                        }`}
                      >
                        <Image
                          src={props.img}
                          alt='MainSvg'
                          width={router?.pathname === '/login' ? 150 : 100}
                          height={150}
                        />
                      </div>
                    </div>
                    {props.subTitle ? (
                      <h5 className=' font-semibold tracking-[0.07px] opacity-80'>
                        {props.subTitle}
                      </h5>
                    ) : (
                      ''
                    )}
                    {props.subTitle2 ? (
                      <h5 className=' font-thin text-xs opacity-80'>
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
            {props?.isLoginPage && (
              <div className='w-full gap-3 bottom-6 items-center flex justify-between p-4 sm:hidden'>
                <div className='flex flex-col items-center flex-1'>
                  <Image src={SecureSvg} alt='SecureSvg' className='mb-2' />
                  <h3 className='text-[7px] text-[#767676] font-thin'>
                    AES 256-BIT
                  </h3>
                  <h3 className='text-[9px] text-black font-thin'>
                    SSL Secured
                  </h3>
                </div>
                <div className='flex flex-col items-center  flex-1'>
                  <Image src={PrivacySvg} alt='SecureSvg' className='mb-2' />

                  <h3 className='text-[7px] text-[#767676] font-thin'>
                    100% Data Privacy
                  </h3>
                  <h3 className='text-[9px] text-black font-thin'>
                    With leading protocols
                  </h3>
                </div>
                <div className='flex flex-col items-center  flex-1'>
                  <Image src={RbiSvg} alt='RbiSvg' className='mb-2' />

                  <h3 className='text-[7px] text-[#767676] font-thin'>
                    RBI Registered NBFC’s
                  </h3>
                  <h3 className='text-[9px] text-black font-thin'>
                    RBI Licensed
                  </h3>
                </div>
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
