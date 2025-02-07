import '../styles/global.css';

import type { AppProps } from 'next/app';
import { usePathname } from 'next/navigation';
import { useRouter } from 'next/router';
import Script from 'next/script';
import NextTopLoader from 'nextjs-toploader';
import { useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import { QueryClient, QueryClientProvider } from 'react-query';

import MainForDesktop from '@/templates/MainForDesktop';

import useDisableRightClick from '../hooks/useDisableRightClick';

const MyApp = ({ Component, pageProps }: AppProps) => {
  const router = useRouter();
  const pathname = usePathname();

  useDisableRightClick();
  const queryClient = new QueryClient();
  useEffect(() => {
    if (top !== self) {
      top.location = self.location;
    }
  }, []);

  const getLayout =
    Component.getLayout ?? ((page) => <MainForDesktop>{page}</MainForDesktop>);

  return (
    <>
      {/* <Script src='https://sdk.cashfree.com/js/v3/cashfree.js' /> */}
      <QueryClientProvider client={queryClient}>
        <NextTopLoader />

        {router.pathname === '/' ? (
          getLayout(<Component {...pageProps} />)
        ) : (
          <Component {...pageProps} />
        )}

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
