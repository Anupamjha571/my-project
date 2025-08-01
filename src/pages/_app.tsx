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
import DashboardLayout from '@/layouts/DashboardLayout';
import { StepperData, VoucherUrls } from '@/utils/constants';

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

  const queryClient = useMemo(() => new QueryClient(), []);

  useEffect(() => {
    if (top !== self) {
      top.location = self.location;
    }
  }, []);

  const renderPage = () => {
    const page = <Component {...pageProps} />;

    if (isStepperRoute) {
      return <UserDataProvider>{page}</UserDataProvider>;
    }

    // Fallback to DashboardLayout if no custom layout is defined
    const getLayout =
      (Component as NextPageWithLayout).getLayout ??
      ((page) => <DashboardLayout>{page}</DashboardLayout>);

    const isDashboardUrl = VoucherUrls.some((ele) => ele === pathname);

    return isDashboardUrl ? getLayout(page) : page;
  };

  return (
    <>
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
          <DetailsProvide>
            <NextTopLoader />
            <div
              className={isDesktopView ? 'hidden sm:block' : 'block sm:hidden'}
            >
              {renderPage()}
            </div>

            <Toaster
              position="top-right"
              toastOptions={{
                duration: 1000,
                success: {
                  style: {
                    background: 'green',
                    color: 'white',
                  },
                },
                error: {
                  style: {
                    background: 'red',
                    color: 'white',
                  },
                },
              }}
            />

            <Script src="https://checkout.razorpay.com/v1/checkout.js" />
          </DetailsProvide>
        </CibilProvider>
      </QueryClientProvider>
    </>
  );
};

export default MyApp;
