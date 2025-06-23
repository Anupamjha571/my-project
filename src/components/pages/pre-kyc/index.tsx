import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';
import toast from 'react-hot-toast';

import Button from '@/components/Button';
import Loader from '@/components/loader';
import useNewHttp from '@/hooks/useNewHttp';
import useWindowDimensions from '@/hooks/useWindowDimensions';
import {
  SEND_PROMOTER_OTP,
  USER_PROFILE_SAVE,
  VERIFY_PROMOTER_OTP,
} from '@/utils/APIConstant';
import { CookieNames } from '@/utils/constants';
import type { OnBoardingProps } from '@/utils/interfaceConstants';
import { attachParams } from '@/utils/urlHelper';

import Card from './card';
import VerificationModal from './verification-modal';

const PreKyc: React.FC<OnBoardingProps> = ({ data }) => {
  const { isDesktopView } = useWindowDimensions();
  const [cookies] = useCookies(CookieNames);
  const router = useRouter();
  const [errorSendOtp, loaderSendOtp, sendOtpReq] = useNewHttp();
  const [errorSendReq, loader, sendPostRequest] = useNewHttp();
  const [errorVerify, verifyLoader, sendVerifyOtpReq] = useNewHttp();
  const loading = loaderSendOtp || loader;
  const [modal, setModal] = useState(false);
  const [promoterData, setPromoterData] = useState({});
  const [btnDisable, setBtnDisable] = useState(true);
  const [info, setInfo] = useState(false);

  useEffect(() => {
    const array = data?.payload?.staticPageRes;
    const allOtpVerified = array.every(
      (item) => item.otpVerified === true && item?.fieldSummaries?.length
    );
    const anyNotMatched = array.some((item) => item.allMatched === false);

    const showInfo = allOtpVerified && anyNotMatched;

    if (showInfo) {
      setInfo(true);
    } else {
      setInfo(false);
    }

    const allVerified = array?.every((item) => item.otpVerified === true);
    if (!allVerified) {
      setBtnDisable(true);
    } else {
      setBtnDisable(false);
    }
  }, [data?.payload?.staticPageRes]);

  async function getPostRes(data: any) {
    if (data?.payload?.nextPageId) {
      await router.replace({
        pathname: `/on-boarding`,
        query: { pageId: '' },
      });
      toast.success('Details Submitted Successfully');
    }
    if (data?.errorMessage) toast.error(data?.errorMessage);
  }

  const onSubmit = () => {
    if (info) {
      router.push('/');
      return;
    }
    if (loading) return;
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

  async function getOtpRes(otpData: { payload: boolean }) {
    if (otpData?.payload) setModal(true);
  }

  const onSendOtp = (data) => {
    const url = attachParams(SEND_PROMOTER_OTP, {
      userProfileId:
        cookies?.profileId || cookies?.userId || cookies?.accountId,
      mobile: data?.mobile,
      pan: data?.promoterPan,
    });

    sendOtpReq(url?.href, 'POST', null, getOtpRes);
  };

  async function getVerifyOtpRes(verifyData: { payload: any }) {
    if (!verifyData?.payload) {
      toast.error('Please enter correct OTP');
      return;
    }
    setModal(false);
    setPromoterData({});
    await router?.replace('/on-boarding');
  }

  const onVerifyOtpReq = (otp: string) => {
    const url = attachParams(VERIFY_PROMOTER_OTP, {
      userProfileId:
        cookies?.profileId || cookies?.userId || cookies?.accountId,
      mobile: promoterData?.mobile,
      pan: promoterData?.promoterPan,
      otp,
    });

    sendVerifyOtpReq(url.href, 'POST', null, getVerifyOtpRes);
  };

  return (
    <div className="relative pb-20 sm:pb-10">
      {loading && (
        <div className="absolute left-2/4 top-1/3">
          <Loader />
        </div>
      )}
      <div className={`${loading ? 'opacity-50' : ''}`}>
        <div className="my-8 flex grid-cols-2 flex-col gap-8 sm:grid sm:flex-row">
          {data?.payload?.staticPageRes?.map((ele, i) => (
            <Card
              key={i}
              ind={i}
              ele={ele}
              onGetOtp={onSendOtp}
              setPromoterData={setPromoterData}
            />
          ))}
        </div>
        {info ? (
          <div
            className={`my-8 flex flex-col justify-start gap-2 rounded-lg bg-blue-c5 p-2`}
          >
            <b className="text-xs text-red-100">Your KYC has been rejected.</b>
            <p className="text-xs">Please contact support for assistance:</p>
            <p className="text-xs">📞 Contact – (+91) 98183 99611</p>
            <p className="text-xs">📧 Email: care@kredmint.com</p>
          </div>
        ) : (
          ''
        )}
        <Button
          btnName={!info ? 'Proceed' : 'Go To Dashboard'}
          btnType="primary"
          onClick={onSubmit}
          loader={Boolean(loader)}
          formBtn={true}
          disabled={btnDisable}
        />
      </div>
      {modal ? (
        <VerificationModal
          onSubmit={onVerifyOtpReq}
          loader={verifyLoader}
          isDesktopView={isDesktopView}
          promoterData={promoterData}
          onGetOtp={onSendOtp}
        />
      ) : (
        ''
      )}
    </div>
  );
};

export default PreKyc;
