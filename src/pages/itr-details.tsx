/* eslint-disable no-nested-ternary */
import { useRouter } from 'next/router';
import React, { useCallback, useEffect } from 'react';
import { useCookies } from 'react-cookie';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

import ButtonForUpload from '@/components/ButtonForUpload';
import FormWrapper from '@/components/formWrapper';
import Loader from '@/components/loader';
import TextInfo from '@/components/textInfo';
import useNewHttp from '@/hooks/useNewHttp';
import useWindowDimesions from '@/hooks/useWindowDimensions';
import UploadSvg from '@/public/fetch.svg';
import LockScreen from '@/public/lockScreen.svg';
import { SUBMIT_ITR_FORM, USER_PROFILE_SAVE } from '@/utils/APIConstant';
import {
  CookieNames,
  ItrDetailsConstants,
  ItrDetailsScreenText,
  OnBoardingCardBtnClass,
} from '@/utils/constants';
import type { OnBoardingProps } from '@/utils/interfaceConstants';

const ItrDetails: React.FC<OnBoardingProps> = ({ data }) => {
  const router = useRouter();
  const [cookies] = useCookies(CookieNames);
  const { isDesktopView } = useWindowDimesions();
  const [errorfetchItr, loaderFetchItr, sendFetchItrReq] = useNewHttp();
  const [errorSendReq, loader, sendPostRequest] = useNewHttp();

  const loading = loaderFetchItr || loader;

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
    setFocus,
    setError,
    clearErrors,
    reset,
  } = useForm();
  const allFields = watch();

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
    const body = {
      staticPageRes: submitData,
      data: null,
      pageId: data?.payload?.pageId,
      pageCategory: data?.payload?.page?.category,
      refId: submitData?.payload?.refId || null,
      prvPageId: data?.payload?.page?.prvPageId,
    };

    sendPostRequest?.(
      `${USER_PROFILE_SAVE}${cookies?.profileId || cookies?.userId}`,
      'POST',
      body,
      getPostRes
    );
  };

  async function getItrRes(res: any) {
    if (!res?.payload?.success) {
      toast.error(res?.payload?.msg);
      return;
    }
    submitHandler(res);
  }

  const onFetchItrSubmit = async () => {
    if (loading) return;

    const requiredFields = [
      { key: 'userName', label: 'Pan number' },
      { key: 'itrPass', label: 'Password' },
    ];

    for (const field of requiredFields) {
      const value = allFields?.[field.key]?.trim();
      if (!value) {
        setError(field.key, {
          type: 'custom',
          message: `${field.label} is required`,
        });
        return;
      }
      clearErrors(field.key);
    }

    const body = {
      type: 'ITR_REPORT',
      reportType: 'ITR',
      userId: cookies?.profileId || cookies?.userId,
      request: {
        type: 'ITR_REPORT',
        username: allFields?.userName,
        password: allFields?.itrPass,
      },
    };
    sendFetchItrReq?.(SUBMIT_ITR_FORM, 'POST', body, getItrRes);
  };

  useEffect(() => {
    if (data?.payload?.meta?.pan) {
      reset({
        ...allFields,
        userName: data?.payload?.meta?.pan,
      });
    }
  }, [data?.payload?.meta]);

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
              text={ItrDetailsScreenText.securityText}
              classNName="m"
            />
            <div className="mt-8">
              <FormWrapper
                btnText={'Confirm & Proceed'}
                form={ItrDetailsConstants}
                errors={errors}
                btnType="primary"
                register={register}
                handleSubmit={handleSubmit}
                watch={watch}
                submitHandler={submitHandler}
                setValue={setValue}
                btnClass={OnBoardingCardBtnClass}
                btnDivClass={'h-[1vh]'}
                setFocus={setFocus}
                hidebtn={true}
                pageData={data?.payload}
                onSkipHandeler={onSkipHandeler}
              />
            </div>
            <ButtonForUpload
              btnName={'Fetch details '}
              btnImg={UploadSvg}
              btnClass="ml-2 rounded-sm"
              btnType={'primary'}
              onClick={onFetchItrSubmit}
            />
          </div>
        ) : (
          <>
            <TextInfo
              img={LockScreen}
              alt="LockScreen"
              text={ItrDetailsScreenText.securityText}
              classNName="m"
            />
            <div className="mt-8 w-1/2">
              <FormWrapper
                btnText={'Confirm & Proceed'}
                form={ItrDetailsConstants}
                errors={errors}
                btnType="secondary"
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
            </div>
            <ButtonForUpload
              btnName={'Fetch details'}
              btnImg={UploadSvg}
              btnClass="ml-2 rounded-sm"
              btnType={'primary'}
              onClick={onFetchItrSubmit}
            />
          </>
        )}
      </div>
    </div>
  );
};

export default ItrDetails;
