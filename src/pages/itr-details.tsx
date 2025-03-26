/* eslint-disable no-nested-ternary */
import { useRouter } from 'next/router';
import React from 'react';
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
  SUBMIT_ITR_FORM,
  USER_PROFILE_SAVE,
} from '@/utils/APIConstant';
import {
  ItrDetailsConstants,
  ItrDetailsScreenText,
  OnBoardingCardBtnClass,
} from '@/utils/constants';

const ItrDetails = ({ data }) => {
  const router = useRouter();
  const [cookies] = useCookies(['userId']);
  const { isDesktopView } = useWindowDimesions();
  const [errorfetchItr, loaderFetchItr, sendFetchItrReq] = useNewHttp();
  const [errorSendReq, loader, sendPostRequest] = useNewHttp();

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
    setFocus,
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
    const body = {
      staticPageRes: submitData,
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

  async function getItrRes(res: any) {
    submitHandler(res);
  }

  const onFetchItrSubmit = async () => {
    const allFields = watch();
    const body = {
      type: 'ITR_REPORT',
      reportType: 'ITR',
      userId: localStorage.getItem('id'),
      request: {
        type: 'ITR_REPORT',
        username: allFields?.userName,
        password: allFields?.itrPass,
      },
    };
    sendFetchItrReq?.(
      SUBMIT_ITR_FORM,
      'POST',
      body,
      getItrRes,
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
            title={ItrDetailsScreenText.title}
            subTitle={ItrDetailsScreenText.subTitle}
            headerText={ItrDetailsScreenText.headerText}
          >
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
              />
            </div>
            <ButtonForUpload
              btnName={'Fetch details '}
              btnImg={UploadSvg}
              btnClass="ml-2 rounded-sm"
              btnType={'primary'}
              onClick={onFetchItrSubmit}
            />
            {/* <div className="mt-2 flex items-center justify-center gap-2">
              <p className="text-xs font-normal text-[#244CA1]">
                Skip this step
              </p>
            </div> */}
          </AuthMain>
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
              btnDivClass={'h-[7vh]'}
              setFocus={setFocus}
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
    </>
  );
};

export default ItrDetails;
