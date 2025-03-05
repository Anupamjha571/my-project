/* eslint-disable no-nested-ternary */
import React from 'react';
import { useForm } from 'react-hook-form';

import ButtonForUpload from '@/components/ButtonForUpload';
import FormWrapper from '@/components/formWrapper';
import TextInfo from '@/components/textInfo';
import ToggleBtn from '@/components/ToggleButton';
import useWindowDimesions from '@/hooks/useWindowDimensions';
import BusinessSvg from '@/public/business-img.svg';
import LockScreen from '@/public/lockScreen.svg';
import UploadSvg from '@/public/upload.svg';
import WelcomeEclipiseSvg from '@/public/welcome-eclipise.svg';
import { AuthMain } from '@/templates/AuthMain';
import {
  ItrDetailsConstants,
  ItrDetailsScreenText,
  OnBoardingCardBtnClass,
} from '@/utils/constants';

const ItrDetails = () => {
  const { isDesktopView } = useWindowDimesions();

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = useForm();
  const submitHandler = async (data: any) => {
    console.log(data);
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
              text="We will auto fetch the ITR details in username & password "
              classNName="m"
            />
            <ToggleBtn
              mainClass="!w-600px"
              className="mb-6 mt-10"
              toggleText1="Username & Password"
              toggleText2="Upload ITR statment"
            />
            <div className="mt-8 w-1/2">
              <FormWrapper
                btnText={'Finish'}
                form={ItrDetailsConstants}
                errors={errors}
                btnType="primary"
                register={register}
                handleSubmit={handleSubmit}
                watch={watch}
                submitHandler={submitHandler}
                setValue={setValue}
                btnClass={OnBoardingCardBtnClass}
                btnDivClass={'h-[7vh]'}
              />
            </div>
            <ButtonForUpload
              btnName={'Fetch details '}
              btnImg={UploadSvg}
              btnClass="ml-2 rounded-sm"
              btnType={'primary'}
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
            text="We will auto fetch the ITR details in username & password "
            classNName="m"
          />
          <ToggleBtn
            mainClass="!w-600px"
            className="mb-6 mt-10"
            toggleText1="Username & Password"
            toggleText2="Upload ITR statment"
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
            />
          </div>
          <ButtonForUpload
            btnName={'Fetch details'}
            btnImg={UploadSvg}
            btnClass="ml-2 rounded-sm"
            btnType={'primary'}
          />
        </>
      )}
    </>
  );
};

export default ItrDetails;
