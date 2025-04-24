import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';

import Button from '@/components/Button';
import Loader from '@/components/loader';
import useNewHttp from '@/hooks/useNewHttp';
import { UPDATE_KYC } from '@/utils/APIConstant';
import { CookieNames } from '@/utils/constants';
import { attachParams } from '@/utils/urlHelper';

const KYCSection = (props) => (
  <div className="mt-[35%] flex h-[55vh] flex-col items-center justify-between sm:mt-[20%] sm:h-[43vh]">
    {/* <Image src={RedirectGif} alt="RedirectGif" /> */}
    <div className="w-full">
      <Button
        className="mb-6"
        btnType="primary"
        btnName={'Proceed'}
        onClick={props.handleDigioSubmit}
      />
      <label className="flex justify-center gap-2 text-xs font-normal sm:text-sm sm:font-medium">
        {/* <Image alt="LockSvg" src={LockSvg} /> */}
        Your data is 100% safe and secure.
      </label>
    </div>
  </div>
);

const CKyc = () => {
  const router = useRouter();
  const [cookies] = useCookies(CookieNames);
  const [errorPatch, loadingPatchReq, sendPatchRequest] = useNewHttp();
  const [data, setData] = useState({});
  const [loader, setLoader] = useState(false);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = `${process.env.NEXT_PUBLIC_DIGIO_SDK}/sdk/v10/digio.js`;
    script.type = 'text/javascript';
    script.async = true;
    script.onload = () => console.info('Digio SDK Loaded');
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const sendUpdateReq = async (status, success) => {
    setLoader(true);
    const url = attachParams(UPDATE_KYC, {
      status,
      userId: cookies?.userId,
      success,
    });
    async function getRes(data: any) {
      if (data?.payload === 'Success') {
        await router.push('/on-boarding');
        return;
      }

      setLoader(false);
    }
    await sendPatchRequest?.(url.href, 'PATCH', null, getRes);
  };

  const handleDigioSubmit = () => {
    if (loader) return;
    if (typeof window !== 'undefined' && (window as any).Digio) {
      const options = {
        // Use the environment variable for dynamic configuration
        //   environment: process.env.NEXT_PUBLIC_DIGIO_ENV, Uncomment this line when setting up for development

        // Remove this hardcoded line once the environment variable is properly set up
        environment: 'production',
        callback(response: any) {
          if (response.hasOwnProperty('error_code')) {
            sendUpdateReq('Rejected', false);
            console.error('Error occurred in process:', response.message);
          } else {
            console.log('Signing completed successfully:', response?.message);

            sendUpdateReq('Accepted', true);
          }
        },
        is_iframe: true,
        Is_redirection_approach: false,
        logo: 'https://kredmint-public.s3.ap-south-1.amazonaws.com/kredmint_icon.jpg',
        theme: {
          primaryColor: '#AB3498',
          secondaryColor: '#000000',
        },
      };

      const digio = new (window as any).Digio(options);

      digio.init();

      if (typeof digio.on === 'function') {
        digio.on('digioEvent', (event: any) => {
          console.log('Digio Event Triggered:', event);
        });
      } else {
        console.error('Event listener method not found in Digio SDK');
      }

      const requestId = data?.access_token?.entity_id;
      const identifier = data?.customer_identifier;
      const tokenId = data?.access_token?.id;

      // const url = `${process.env.NEXT_PUBLIC_DIGIO_SDK}/document/esign?requestId=${requestId}&identifier=${identifier}&tokenId=${tokenId}`;

      // if (window.flutter_inappwebview) {
      //   callFlutterHandlers({
      //     digioUrl: url,
      //   });
      //   console.log('Sent KYC URL to Flutter:', url);
      // }

      digio.submit(requestId, identifier, tokenId);
    } else {
      console.error('Digio SDK not loaded');
    }
  };

  return (
    <div className="relative">
      {loader && (
        <div className="absolute left-2/4 flex h-[90vh] items-center">
          <Loader />
        </div>
      )}

      {/* DESKTOP VIEW */}
      <div className={`relative hidden sm:block ${loader && 'opacity-30'}`}>
        <KYCSection handleDigioSubmit={handleDigioSubmit} />
      </div>

      {/* MOBILE VIEW */}
      <div className={`block sm:hidden ${loader && 'opacity-30'}`}>
        <KYCSection handleDigioSubmit={handleDigioSubmit} />
      </div>
    </div>
  );
};

export default CKyc;
