/* eslint-disable no-nested-ternary */
import { useRouter } from 'next/router';
import React, { useCallback, useState } from 'react';
import { useCookies } from 'react-cookie';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

import ButtonForUpload from '@/components/ButtonForUpload';
import FormWrapper from '@/components/formWrapper';
import Loader from '@/components/loader';
import TextInfo from '@/components/textInfo';
import useNewHttp from '@/hooks/useNewHttp';
import useWindowDimesions from '@/hooks/useWindowDimensions';
import LockScreen from '@/public/lockScreen.svg';
import UploadSvg from '@/public/upload.svg';
import { GST_ANALYSIS, USER_PROFILE_SAVE } from '@/utils/APIConstant';
import {
  CookieNames,
  GstInfoConstants,
  GstInfoScreenText,
  OnBoardingCardBtnClass,
} from '@/utils/constants';
import type { OnBoardingProps } from '@/utils/interfaceConstants';

const GstDetails: React.FC<OnBoardingProps> = ({ data }) => {
  const [cookies] = useCookies(CookieNames);
  const router = useRouter();
  const { isDesktopView } = useWindowDimesions();
  const [isgstStmt, setIsGstStmt] = useState(false);
  const [errorFetchGst, loadingFetchGst, sendFetchGstReq] = useNewHttp();
  const [errorSendReq, loader, sendPostRequest] = useNewHttp();

  const loading = loadingFetchGst || loader;

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
    setFocus,
    setError,
    clearErrors,
  } = useForm();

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

  const submitHandler = async (submitData: any) => {
    setIsGstStmt(true);
    const body = {
      staticPageRes: submitData,
      data: null,
      pageId: data?.payload?.pageId,
      pageCategory: data?.payload?.page?.category,
      refId: submitData?.payload?.refId,
      prvPageId: data?.payload?.page?.prvPageId,
    };

    sendPostRequest?.(
      `${USER_PROFILE_SAVE}${cookies?.profileId || cookies?.userId}`,
      'POST',
      body,
      getPostRes
    );
  };

  function getGstRes(submitData: any) {
    if (!submitData?.payload?.success) {
      toast.error(submitData?.payload?.msg);
      return;
    }
    submitHandler(submitData);
  }

  const onFetchGstSubmit = async (e) => {
    if (loading) return;
    e.preventDefault();
    const allFields = watch();

    if (allFields?.email?.trim() === '') {
      setError('email', { type: 'custom', message: 'Email is required' });
      return;
    }
    clearErrors('email');

    const body = {
      type: 'EMAIL',
      reportType: 'GST',
      userId: cookies?.profileId || cookies?.userId,
      request: {
        type: 'EMAIL',
        gstin: [data?.payload?.meta?.gst], // For Now Kredmint Gst Hardcoded
        email: [allFields?.email],
      },
    };

    sendFetchGstReq(`${GST_ANALYSIS}/report`, 'POST', body, getGstRes);
  };

  const onSkipHandeler = useCallback(
    (skipPage: boolean) => {
      if (loader) return;

      const body = {
        data: null,
        pageId: data?.payload?.pageId,
        pageCategory: data?.payload?.page?.category,
        prvPageId: data?.payload?.page?.prvPageId,
        skipPage,
      };

      sendPostRequest?.(
        `${USER_PROFILE_SAVE}${cookies?.profileId || cookies?.userId}`,
        'POST',
        body,
        getPostRes
      );
    },
    [loader, data, cookies, sendPostRequest, getPostRes]
  );

  return (
    <div className="relative">
      {loading && (
        <div className="absolute left-2/4 top-1/3">
          <Loader />
        </div>
      )}
      <div className={`${loading && 'opacity-40'}`}>
        {!isDesktopView ? (
          <div className="block sm:hidden">
            <TextInfo
              img={LockScreen}
              alt="LockScreen"
              text={`${GstInfoScreenText.securityText} ${data?.payload?.meta?.gst}.`}
              classNName={undefined}
            />

            <div className="mt-8">
              <FormWrapper
                btnText={'Finish'}
                form={GstInfoConstants}
                errors={errors}
                register={register}
                handleSubmit={handleSubmit}
                watch={watch}
                submitHandler={onFetchGstSubmit}
                setValue={setValue}
                btnClass={OnBoardingCardBtnClass}
                hidebtn={true}
                btnDivClass={'!h-[0vh]'}
                setFocus={setFocus}
                pageData={data?.payload}
                onSkipHandeler={onSkipHandeler}
              />
              {/* <p>Your email has been automatically fetched.</p> */}
            </div>
            <ButtonForUpload
              btnName={'Fetch details'}
              btnImg={UploadSvg}
              btnClass="ml-2 rounded-sm"
              btnType="primary"
              onClick={onFetchGstSubmit}
            />
          </div>
        ) : (
          <>
            <TextInfo
              img={LockScreen}
              alt="LockScreen"
              text={`${GstInfoScreenText.securityText} ${data?.payload?.meta?.gst}`}
              classNName={undefined}
            />

            <div className="mt-8 w-1/2">
              <FormWrapper
                btnText={'Finish'}
                form={GstInfoConstants}
                errors={errors}
                register={register}
                handleSubmit={handleSubmit}
                watch={watch}
                submitHandler={submitHandler}
                setValue={setValue}
                btnClass={OnBoardingCardBtnClass}
                btnDivClass={'!h-[0vh]'}
                setFocus={setFocus}
                hidebtn={true}
                pageData={data?.payload}
                onSkipHandeler={onSkipHandeler}
              />
              {/* <p>Your email has been automatically fetched.</p> */}
            </div>
            <ButtonForUpload
              btnName={'Fetch details'}
              btnImg={UploadSvg}
              btnClass="ml-2 rounded-sm"
              btnType="primary"
              onClick={onFetchGstSubmit}
            />
          </>
        )}
      </div>
    </div>
  );
};

export default GstDetails;
