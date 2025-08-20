import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';
import toast from 'react-hot-toast';

import Button from '@/components/Button';
import ContactUs from '@/components/contact-us';
import DirectorDetailsModal from '@/components/director-details-modal';
import Loader from '@/components/loader';
import useNewHttp from '@/hooks/useNewHttp';
import useWindowDimensions from '@/hooks/useWindowDimensions';
import CrossIcon from '@/public/cross-icon.svg';
import {
  SEND_PROMOTER_OTP,
  UPDATE_KYC,
  USER_PROFILE_SAVE,
  VERIFY_PROMOTER_OTP,
} from '@/utils/APIConstant';
import { CookieNames } from '@/utils/constants';
import { callFlutterHandlers } from '@/utils/helper';
import type { OnBoardingProps } from '@/utils/interfaceConstants';
import { attachParams } from '@/utils/urlHelper';

import KycDetails from '../kyc-details';
import Card from './card';
import VerificationModal from './verification-modal';

const PreKyc: React.FC<OnBoardingProps> = ({ data }) => {
  const { isDesktopView } = useWindowDimensions();
  const [cookies] = useCookies(CookieNames);
  const router = useRouter();

  const [modal, setModal] = useState(false);
  const [promoterData, setPromoterData] = useState({});
  const [btnDisable, setBtnDisable] = useState(true);
  const [info, setInfo] = useState(false);
  const [manualKyc, setManualKyc] = useState(false);
  const [allFiles, setAllFiles] = useState([]);

  const [errorSendOtp, loaderSendOtp, sendOtpReq] = useNewHttp();
  const [errorSendReq, loader, sendPostRequest] = useNewHttp();
  const [errorVerify, verifyLoader, sendVerifyOtpReq] = useNewHttp();
  const [errorPatch, loadingPatchReq, sendPatchRequest] = useNewHttp();

  const loading = loaderSendOtp || loader;

  useEffect(() => {
    const script = document.createElement('script');
    script.src = `${process.env.NEXT_PUBLIC_DIGIO_SDK}/sdk/v10/digio.js`;
    script.async = true;
    script.onload = () => console.info('Digio SDK Loaded');
    document.body.appendChild(script);
    return () => document.body.removeChild(script);
  }, []);

  useEffect(() => {
    const pages = data?.payload?.staticPageRes || [];
    const allOtpVerified = pages.every(
      (p) => p.otpVerified && p?.fieldSummaries?.length
    );
    const anyNotMatched = pages.some((p) => p.allMatched === false);

    setInfo(allOtpVerified && anyNotMatched);
    setBtnDisable(!pages.every((p) => p?.digitalKycDone || p?.manualKycDone));
  }, [data?.payload?.staticPageRes]);

  const getPostRes = async (res: any) => {
    if (res?.payload?.nextPageId) {
      await router.replace({ pathname: '/on-boarding', query: { pageId: '' } });
      toast.success('Details Submitted Successfully');
    } else if (res?.errorMessage) toast.error(res.errorMessage);
  };

  const onSubmit = () => {
    if (info) return router.push('/');
    if (loading || btnDisable) return '';

    const body = {
      staticPageRes: data?.payload?.staticPageRes,
      data: null,
      pageId: data?.payload?.pageId,
      pageCategory: data?.payload?.page?.category,
      prvPageId: data?.payload?.page?.prvPageId,
    };

    sendPostRequest?.(
      `${USER_PROFILE_SAVE}${
        cookies?.profileId || cookies?.userId || cookies?.accountId
      }`,
      'POST',
      body,
      getPostRes
    );
  };

  const getOtpRes = (res: { payload: boolean }, isToast: boolean) => {
    if (res?.payload) {
      setModal(true);
      if (isToast) toast.success('Otp send successfully');
    }
  };

  const onSendOtp = (promoter: any, isToast: boolean) => {
    const url = attachParams(SEND_PROMOTER_OTP, {
      userProfileId:
        cookies?.profileId || cookies?.userId || cookies?.accountId,
      mobile: promoter?.mobile,
      pan: promoter?.promoterPan,
    });
    sendOtpReq(url.href, 'POST', null, (res: { payload: boolean }) =>
      getOtpRes(res, isToast)
    );
  };

  const getVerifyOtpRes = async (res: {
    payload: any;
    errorMessage?: string;
  }) => {
    if (!res?.payload)
      return toast.error(res.errorMessage || 'Please enter correct OTP');
    setModal(false);
    setPromoterData({});
    await router.replace('/on-boarding');
  };

  const onVerifyOtpReq = (otp: string) => {
    const url = attachParams(VERIFY_PROMOTER_OTP, {
      userProfileId:
        cookies?.profileId || cookies?.userId || cookies?.accountId,
      mobile: promoterData?.mobile,
      pan: promoterData?.promoterPan,
      otp,
      ckycEnable: promoterData?.ckycEnable,
    });
    sendVerifyOtpReq(url.href, 'POST', null, getVerifyOtpRes);
  };

  const sendUpdateReq = async (
    status: string,
    success: boolean,
    response: any,
    digioKycResponse: any,
    panNumber: string
  ) => {
    const url = attachParams(UPDATE_KYC, {
      status,
      userId: cookies?.profileId || cookies?.userId,
      success,
      kid: digioKycResponse?.access_token?.entity_id,
      pan: panNumber || '',
      type: 'digital',
    });
    const getRes = async (res: any) => {
      if (res?.payload === 'Success') {
        await router.replace({
          pathname: '/on-boarding',
          query: { pageId: '' },
        });
      }
    };
    sendPatchRequest?.(url.href, 'PATCH', { digioRes: response }, getRes);
  };

  const handleDigioSubmit = async (
    digioKycResponse,
    panNumber,
    customKyc,
    manualKycDocs
  ) => {
    if (customKyc) {
      setAllFiles(manualKycDocs?.length ? manualKycDocs : []);
      setManualKyc(true);
      return;
    }
    if (loadingPatchReq) return;
    const { entity_id: requestId } = digioKycResponse?.access_token || {};
    const identifier = digioKycResponse?.customer_identifier;
    const tokenId = digioKycResponse?.access_token?.id;

    const digioUrl = `${process.env.NEXT_PUBLIC_DIGIO_SDK}/sdk/v10/digio.js/document/esign?requestId=${requestId}&identifier=${identifier}&tokenId=${tokenId}`;

    if (window.flutter_inappwebview) {
      const flutterUrl = cookies.source
        ? digioUrl
        : `https://app.digio.in/#/gateway/login/${requestId}/vI3atY/${identifier}`;

      const response = await callFlutterHandlers({
        digioUrl: flutterUrl,
        documentId: requestId,
      });

      const status = response?.code === 1001 ? 'Accepted' : 'Pending';
      const success = response?.code === 1001;

      return sendUpdateReq(
        status,
        success,
        response,
        digioKycResponse,
        panNumber
      );
    }

    if (typeof window !== 'undefined' && (window as any).Digio) {
      const digio = new (window as any).Digio({
        environment: 'production',
        callback: (res: any) => {
          const success = !res?.error_code;
          sendUpdateReq(
            success ? 'Accepted' : 'Pending',
            success,
            res,
            digioKycResponse,
            panNumber
          );
        },
        is_iframe: !cookies?.source,
        Is_redirection_approach: false,
        logo: 'https://kredmint-public.s3.ap-south-1.amazonaws.com/kredmint_icon.jpg',
        theme: {
          primaryColor: '#AB3498',
          secondaryColor: '#000000',
        },
      });

      digio.init();
      digio.submit(requestId, identifier, tokenId);
    } else {
      console.error('Digio SDK not loaded');
    }
  };

  const onSubmitManualKyc = async () => {
    if (allFiles?.length !== 5) return;
    setManualKyc(false);
    setPromoterData({});
    setAllFiles([]);
    await router.replace({
      pathname: '/on-boarding',
      query: { pageId: '' },
    });
  };

  return (
    <div className="relative pb-20 sm:pb-10">
      {loading && (
        <div className="absolute left-2/4 top-1/3">
          <Loader />
        </div>
      )}
      <div className={loading ? 'opacity-50' : ''}>
        <div className="my-8 flex grid-cols-2 flex-col gap-8 sm:grid sm:flex-row">
          {data?.payload?.staticPageRes?.map((ele, i) => (
            <Card
              key={i}
              ind={i}
              ele={ele}
              onGetOtp={onSendOtp}
              setPromoterData={setPromoterData}
              handleDigioSubmit={handleDigioSubmit}
            />
          ))}
        </div>

        {info && <ContactUs />}

        <Button
          btnName={!info ? 'Proceed' : 'Go To Dashboard'}
          btnType="primary"
          onClick={onSubmit}
          loader={Boolean(loader)}
          formBtn={true}
          disabled={btnDisable}
        />
      </div>

      {modal && (
        <VerificationModal
          onSubmit={onVerifyOtpReq}
          loader={verifyLoader}
          isDesktopView={isDesktopView}
          promoterData={promoterData}
          onGetOtp={onSendOtp}
        />
      )}

      {manualKyc ? (
        <DirectorDetailsModal className={''} onClose={() => {}}>
          <div className="mb-5 flex items-start justify-between gap-24">
            <div className="flex flex-col gap-2">
              <h1 className="text-2xl font-medium text-black-1000">KYC</h1>
            </div>
            <Link
              href={'/on-boarding'}
              onClick={async () => {
                setPromoterData({});
                setManualKyc(false);
              }}
            >
              <Image
                src={CrossIcon}
                alt="CrossIcon"
                className="cursor-pointer"
              />
            </Link>
          </div>
          <KycDetails
            data={data}
            onSubmit={onSubmitManualKyc}
            promoterData={promoterData}
            allFiles={allFiles}
            setAllFiles={setAllFiles}
          />
        </DirectorDetailsModal>
      ) : (
        ''
      )}
    </div>
  );
};

export default PreKyc;
