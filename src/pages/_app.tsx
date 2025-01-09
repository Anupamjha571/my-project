import '../styles/global.css';

import type { AppProps } from 'next/app';
import { usePathname } from 'next/navigation';
import { useRouter } from 'next/router';
import Script from 'next/script';
import NextTopLoader from 'nextjs-toploader';
import { useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import { QueryClient, QueryClientProvider } from 'react-query';

import useWindowDimesions from '@/hooks/useWindowDimensions';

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
  return (
    <>
      {/* <Script src='https://sdk.cashfree.com/js/v3/cashfree.js' /> */}
      <QueryClientProvider client={queryClient}>
        <NextTopLoader />

        <Component {...pageProps} />
        {/* {isDesktopView ? (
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
        )} */}

        <Toaster
          position="top-right"
          toastOptions={{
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
        {/* <Script src='https://sdk.cashfree.com/js/v3/cashfree.js' /> */}
      </QueryClientProvider>
    </>
  );
};

export default MyApp;
