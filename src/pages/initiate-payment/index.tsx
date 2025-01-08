import { useRouter } from 'next/router';
import { useEffect } from 'react';
import { toast } from 'react-toastify';

import Loader from '@/components/loader';
import useEasebuzzLoadScript from '@/hooks/useLoadEaseBuzzScript';
import { callFlutterHandlers } from '@/utils/helper';

const PaymentPage = () => {
  const router = useRouter();
  const isScriptLoaded = useEasebuzzLoadScript(
    process.env.NEXT_PUBLIC_EASEBUZZ_PG_SCRIPT
  );
  const { transactionId, pgOrderId, pgSessionId, history } = router.query;

  useEffect(() => {
    if (
      !router.isReady ||
      !transactionId ||
      !pgOrderId ||
      !pgSessionId ||
      !isScriptLoaded
    )
      return;

    const initializePayment = async () => {
      try {
        const paymentInitRes = await fetch(
          `/api/payment-initiate?transactionId=${transactionId}&pgOrderId=${pgOrderId}&pgSessionId=${pgSessionId}`
        );
        const res = await paymentInitRes.json();
        const key = res?.payload?.key;
        const env = process.env.NEXT_PUBLIC_EASEBUZZ_ENV;

        if (typeof EasebuzzCheckout === 'undefined') {
          toast.error('OOPS! Something went wrong');
          console.error('EasebuzzCheckout is not defined');
          return;
        }

        const easebuzzCheckout = new EasebuzzCheckout(key, env);
        const options = {
          access_key: res?.payload?.pgSessionId,
          onResponse: (response) => {
            if (response?.payload === null) return;
            const queryString = new URLSearchParams(response).toString();
            callFlutterHandlers({
              link: `${history}?data=${queryString}&pgOrderId=${pgOrderId}&pgSessionId=${pgSessionId}`,
            });
            // router.push(
            //   `${history}?data=${queryString}&pgOrderId=${pgOrderId}&pgSessionId=${pgSessionId}`
            // );
          },
          theme: '#24091',
        };
        easebuzzCheckout.initiatePayment(options);
      } catch (error) {
        toast.error('Failed to initiate payment');
        console.error(error);
      }
    };

    initializePayment();
  }, [
    transactionId,
    pgOrderId,
    pgSessionId,
    history,
    router.isReady,
    isScriptLoaded,
  ]);

  return (
    <div className="flex h-screen items-center justify-center">
      <Loader />
    </div>
  );
};

export default PaymentPage;
