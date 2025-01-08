import '../styles/global.css';
import 'react-toastify/dist/ReactToastify.css';
import 'react-date-range/dist/styles.css';
import 'react-date-range/dist/theme/default.css';

import type { AppProps } from 'next/app';
import { usePathname } from 'next/navigation';
import { useRouter } from 'next/router';
import Script from 'next/script';
import NextTopLoader from 'nextjs-toploader';
import { useEffect } from 'react';
import { QueryClient, QueryClientProvider } from 'react-query';
import { ToastContainer } from 'react-toastify';

import useWindowDimesions from '@/hooks/useWindowDimensions';
import { GlobalTemplateForDesktop } from '@/templates/GlobalTemplateForDesktop';

import useDisableRightClick from '../hooks/useDisableRightClick';

const MyApp = ({ Component, pageProps }: AppProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const { isDesktopView } = useWindowDimesions();

  useDisableRightClick();
  const queryClient = new QueryClient();
  useEffect(() => {
    if (top !== self) {
      top.location = self.location;
    }
  }, []);
  const getLayout =
    Component.getLayout ??
    ((page) => (
      <GlobalTemplateForDesktop heading={pathname}>
        {page}
      </GlobalTemplateForDesktop>
    ));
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
        <NextTopLoader />

        {isDesktopView ? (
          <div className="relative hidden sm:block">
            {router?.pathname !== '/login' &&
            router?.pathname !== '/otp' &&
            router?.pathname !== '/payment-details' &&
            router?.pathname !== '/payment-confirm' &&
            router?.pathname !== '/auth' &&
            router?.pathname !== `/initiate-payment` ? (
              getLayout(<Component {...pageProps} />)
            ) : (
              <Component {...pageProps} />
            )}
          </div>
        ) : (
          <div className="block sm:hidden">
            <Component {...pageProps} />
          </div>
        )}

        <ToastContainer
          position="top-right"
          autoClose={1500}
          hideProgressBar={false}
          closeOnClick={true}
          draggable={true}
          theme="light"
        />
        <Script src="https://checkout.razorpay.com/v1/checkout.js" />
        {/* <Script src='https://sdk.cashfree.com/js/v3/cashfree.js' /> */}
      </QueryClientProvider>
    </>
  );
};

export default MyApp;
