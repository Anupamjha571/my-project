import '../styles/global.css';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

import type { AppProps } from 'next/app';
import { usePathname } from 'next/navigation';
import Script from 'next/script';
import NextTopLoader from 'nextjs-toploader';
import type { ReactElement, ReactNode } from 'react';
import { useEffect, useMemo } from 'react';
import { Toaster } from 'react-hot-toast';
import { QueryClient, QueryClientProvider } from 'react-query';

import { CibilProvider } from '@/context/CibilContext';
import { DetailsProvide } from '@/context/DetailsContext';
import { UserDataProvider } from '@/context/UserDataContext';
import useDisableRightClick from '@/hooks/useDisableRightClick';
import useWindowDimesions from '@/hooks/useWindowDimensions';
import { StepperData } from '@/utils/constants';

type NextPageWithLayout = {
  getLayout?: (page: ReactElement) => ReactNode;
};

const MyApp = ({ Component, pageProps }: AppProps) => {
  const { isDesktopView } = useWindowDimesions();
  const pathname = usePathname();

  const isStepperRoute = useMemo(() => {
    return StepperData.find(
      (step) => step.route === pathname || `${step.route}/` === pathname
    );
  }, [StepperData, pathname]);
  useDisableRightClick();
  const queryClient = new QueryClient();
  useEffect(() => {
    if (top !== self) {
      top.location = self.location;
    }
  }, []);

  const getUserContextData =
    (Component as NextPageWithLayout).getLayout ??
    ((page) => <UserDataProvider>{page}</UserDataProvider>);

  return (
    <>
      {/* <Script src='https://sdk.cashfree.com/js/v3/cashfree.js' /> */}
      <Script
        strategy="lazyOnload"
        src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS}`}
      />
      <Script strategy="lazyOnload" id="google-analytics">
        {`
                    window.dataLayer = window.dataLayer || [];
                    function gtag(){dataLayer.push(arguments);}
                    gtag('js', new Date());
                    gtag('config', '${process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS}', {
                    page_path: window.location.pathname,
                    });
                `}
      </Script>
      <QueryClientProvider client={queryClient}>
        <CibilProvider>
          <NextTopLoader />
          <DetailsProvide>
            {isDesktopView ? (
              <div className="relative hidden sm:block">
                {isStepperRoute ? (
                  getUserContextData(<Component {...pageProps} />)
                ) : (
                  <Component {...pageProps} />
                )}
              </div>
            ) : (
              <div className="block sm:hidden">
                {isStepperRoute ? (
                  getUserContextData(<Component {...pageProps} />)
                ) : (
                  <Component {...pageProps} />
                )}
              </div>
            )}
          </DetailsProvide>
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 1000,
              success: {
                style: {
                  background: 'green',
                  color: 'white',
                },
                error: {
                  style: {
                    background: 'red',
                    color: 'white',
                  },
                },
              },
            }}
          />

          <Script src="https://checkout.razorpay.com/v1/checkout.js" />
          {/* <Script src='https://sdk.cashfree.com/js/v3/cashfree.js' /> */}
        </CibilProvider>
      </QueryClientProvider>
    </>
  );
};

export default MyApp;
