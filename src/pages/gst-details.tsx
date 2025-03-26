/* eslint-disable no-nested-ternary */
import { useRouter } from 'next/router';
import React, { useState } from 'react';
import { useCookies } from 'react-cookie';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

import ButtonForUpload from '@/components/ButtonForUpload';
import FormWrapper from '@/components/formWrapper';
import TextInfo from '@/components/textInfo';
import useNewHttp from '@/hooks/useNewHttp';
import useWindowDimesions from '@/hooks/useWindowDimensions';
import BusinessSvg from '@/public/business-img.svg';
import LockScreen from '@/public/lockScreen.svg';
import UploadSvg from '@/public/upload.svg';
import WelcomeEclipiseSvg from '@/public/welcome-eclipise.svg';
import { AuthMain } from '@/templates/AuthMain';
import {
  BASIC_TOKEN,
  GST_ANALYSIS,
  USER_PROFILE_SAVE,
} from '@/utils/APIConstant';
import {
  GstInfoConstants,
  GstInfoScreenText,
  OnBoardingCardBtnClass,
} from '@/utils/constants';

const GstDetails = () => {
  const [cookies] = useCookies(['userId']);
  const router = useRouter();
  const { isDesktopView } = useWindowDimesions();
  const [isgstStmt, setIsGstStmt] = useState(false);
  const [errorFetchGst, loadingFetchGst, sendFetchGstReq] = useNewHttp();
  const [errorSendReq, loader, sendPostRequest] = useNewHttp();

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

  const submitHandler = async (data: any) => {
    setIsGstStmt(true);
    const body = {
      staticPageRes: data,
      data: null,
      pageId: data?.payload?.page?.id,
    };

    sendPostRequest?.(
      `${USER_PROFILE_SAVE}${cookies?.userId}`,
      'POST',
      body,
      getPostRes
    );
  };
  const OnSubmitHandler = async (submitData: any) => {
    console.log('submit');
  };

  function getGstRes(submitData: any) {
    OnSubmitHandler(submitData);
  }

  const onFetchGstSubmit = async (e) => {
    e.preventDefault();
    const allFields = watch();

    if (allFields?.gstEmail?.trim() === '') {
      setError('gstEmail', { type: 'custom', message: 'Email is required' });
      return;
    }
    clearErrors('gstEmail');

    const body = {
      type: 'EMAIL',
      reportType: 'GST',
      userId: cookies?.userId,
      request: {
        type: 'EMAIL',
        // gstin: [userDetails?.businessDetails?.businessGSTIN],
        email: [allFields?.gstEmail],
      },
    };

    sendFetchGstReq(
      `${GST_ANALYSIS}/report`,
      'POST',
      body,
      getGstRes,
      null,
      BASIC_TOKEN
    );
  };

  return (
    <>
      {!isDesktopView ? (
        <div className="block sm:hidden">
          <AuthMain
            img={BusinessSvg}
            eclipiseSvg={WelcomeEclipiseSvg}
            title={GstInfoScreenText.title}
            subTitle={GstInfoScreenText.subTitle}
            headerText={GstInfoScreenText.headerText}
          >
            {/* <div className="mt-2 flex items-center justify-center gap-2">
                <p className="text-xs font-normal text-[#244CA1]">
                  Skip this step
                </p>
              </div> */}
            <TextInfo
              img={LockScreen}
              alt="LockScreen"
              text={GstInfoScreenText.securityText}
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
                submitHandler={submitHandler}
                setValue={setValue}
                btnClass={OnBoardingCardBtnClass}
                btnDivClass={'h-[7vh]'}
                setFocus={setFocus}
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
          </AuthMain>
        </div>
      ) : (
        <>
          <TextInfo
            img={LockScreen}
            alt="LockScreen"
            text={GstInfoScreenText.securityText}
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
              btnDivClass={'h-[7vh]'}
              setFocus={setFocus}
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
    </>
  );
};

export default GstDetails;
