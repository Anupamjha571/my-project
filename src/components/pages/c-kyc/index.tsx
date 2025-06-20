import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';
import toast from 'react-hot-toast';

import Button from '@/components/Button';
import Loader from '@/components/loader';
import TextInfo from '@/components/textInfo';
import useNewHttp from '@/hooks/useNewHttp';
import LockScreen from '@/public/lockScreen.svg';
import { UPDATE_KYC, USER_PROFILE_SAVE } from '@/utils/APIConstant';
import { CookieNames } from '@/utils/constants';
import { callFlutterHandlers } from '@/utils/helper';
import type { OnBoardingProps } from '@/utils/interfaceConstants';
import { attachParams } from '@/utils/urlHelper';

export const KYCSection = (props) => (
  <div className="flex h-[55vh] flex-col items-center justify-between sm:h-[43vh]">
    {/* <Image src={RedirectGif} alt="RedirectGif" /> */}
    <div className="w-full">
      <TextInfo
        img={LockScreen}
        alt="LockScreen"
        text={`Your data is 100% safe and secure.`}
        classNName={undefined}
      />
      <Button
        className=""
        btnType="primary"
        btnName={props?.btnName ? props?.btnName : 'Proceed'}
        loader={false}
        onClick={props.handleDigioSubmit}
        formBtn={true}
      />
    </div>
  </div>
);

const CKyc: React.FC<OnBoardingProps> = ({ data }) => {
  const router = useRouter();
  const [cookies] = useCookies(CookieNames);
  const [errorPatch, loadingPatchReq, sendPatchRequest] = useNewHttp();
  const [kyc, setKyc] = useState(true);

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

  async function getPostRes(submitData: any) {
    if (submitData?.payload?.nextPageId) {
      window.location.reload();
      await router.replace({
        pathname: `/on-boarding`,
        query: { pageId: '' },
      });
      toast.success('Details Submitted Successfully');
    }
    if (submitData?.errorMessage) toast.error(submitData?.errorMessage);
  }

  const sendUpdateReq = async (
    status: string,
    success: boolean,
    response: any
  ) => {
    const url = attachParams(UPDATE_KYC, {
      status,
      userId: cookies?.profileId || cookies?.userId,
      success,
      kid: data?.payload?.digioKycResponse?.access_token?.entity_id,
    });
    async function getRes(patchData: any) {
      if (patchData?.payload === 'Success') {
        const body = {
          staticPageRes: patchData,
          data: null,
          pageId: data?.payload?.pageId,
          pageCategory: data?.payload?.page?.category,
          refId:
            data?.payload?.digioKycResponse?.access_token?.entity_id || null,
          prvPageId: data?.payload?.page?.prvPageId,
        };
        setKyc(false);
        sendPatchRequest?.(
          `${USER_PROFILE_SAVE}${cookies?.profileId || cookies?.userId}`,
          'POST',
          body,
          getPostRes
        );
      }
    }
    await sendPatchRequest?.(url.href, 'PATCH', { digioRes: response }, getRes);
  };

  const handleDigioSubmit = async () => {
    if (loadingPatchReq) return;
    const requestId = data?.payload?.digioKycResponse?.access_token?.entity_id;
    const identifier = data?.payload?.digioKycResponse?.customer_identifier;
    const tokenId = data?.payload?.digioKycResponse?.access_token?.id;
    const callbackUrl = `${process.env.NEXT_PUBLIC_MERCHANT_V2}/on-boarding/?pageId=`;

    // https://app.digio.in/sdk/v10/digio.js?requestId=KID250612170914870MHBDQGQZMDCHH6&identifier=7897846095&tokenId=GWT250612170914975LTBHHG4D8OGM3S

    const url = `${process.env.NEXT_PUBLIC_DIGIO_SDK}/sdk/v10/digio.js/document/esign?requestId=${requestId}&identifier=${identifier}&tokenId=${tokenId}`;
    let isFlutterSuccess = false;
    if (window.flutter_inappwebview) {
      if (cookies.source) {
        const response = await callFlutterHandlers({
          digioUrl: url,
          documentId: data?.payload?.digioKycResponse?.access_token?.entity_id,
        });

        if (response?.code !== 1001) {
          sendUpdateReq('Rejected', false, response);
        } else if (response) {
          isFlutterSuccess = true;
          sendUpdateReq('Accepted', true, response);
        }
      } else {
        const response = await callFlutterHandlers({
          digioUrl: `https://app.digio.in/#/gateway/login/${requestId}/vI3atY/${identifier}`,
        });
        if (response?.code !== 1001) {
          sendUpdateReq('Rejected', false, response);
        } else if (response) {
          isFlutterSuccess = true;
          sendUpdateReq('Accepted', true, response);
        }
      }
      return;
    }
    if (typeof window !== 'undefined' && (window as any).Digio) {
      const options = {
        // Use the environment variable for dynamic configuration
        //   environment: process.env.NEXT_PUBLIC_DIGIO_ENV,  Uncomment this line when setting up for development

        // Remove this hardcoded line once the environment variable is properly set up
        environment: 'production',
        callback(response: any) {
          if (response.hasOwnProperty('error_code')) {
            sendUpdateReq('Rejected', false, response);
          } else {
            sendUpdateReq('Accepted', true, response);
          }
        },
        is_iframe: !cookies?.source,
        Is_redirection_approach: false, // <--- IMPORTANT
        // redirect_url: callbackUrl,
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

      if (isFlutterSuccess) {
        toast.success('Details Submitted Successfully');
      }

      if (isFlutterSuccess) {
        toast.success('Details Submitted Successfully');
        router.replace({
          pathname: `/on-boarding`,
          query: { pageId: '' },
        });
        return;
      }
      digio.submit(requestId, identifier, tokenId);
    } else {
      console.error('Digio SDK not loaded');
    }
  };

  useEffect(() => {
    if (cookies?.source === 'mobile_app' || window.flutter_inappwebview) return;
    setTimeout(() => {
      handleDigioSubmit();
    }, 500);
  }, [loadingPatchReq]);

  return (
    <div className="relative">
      {loadingPatchReq && (
        <div className="absolute left-2/4 flex h-[90vh] items-center">
          <Loader />
        </div>
      )}

      {/* DESKTOP VIEW */}
      <div
        className={`relative hidden sm:block ${
          loadingPatchReq && 'opacity-30'
        }`}
      >
        {kyc ? <KYCSection handleDigioSubmit={handleDigioSubmit} /> : ''}
      </div>

      {/* MOBILE VIEW */}
      <div className={`block sm:hidden ${loadingPatchReq && 'opacity-30'}`}>
        {kyc ? <KYCSection handleDigioSubmit={handleDigioSubmit} /> : ''}
      </div>
    </div>
  );
};

export default CKyc;
