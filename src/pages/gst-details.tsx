/* eslint-disable no-nested-ternary */
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';

import ButtonForUpload from '@/components/ButtonForUpload';
import CongratsUser from '@/components/congratsUser';
import FormWrapper from '@/components/formWrapper';
import TextInfo from '@/components/textInfo';
import useWindowDimesions from '@/hooks/useWindowDimensions';
import BusinessSvg from '@/public/business-img.svg';
import LockScreen from '@/public/lockScreen.svg';
import UploadSvg from '@/public/upload.svg';
import WelcomeEclipiseSvg from '@/public/welcome-eclipise.svg';
import { AuthMain } from '@/templates/AuthMain';
import {
  GstInfoConstants,
  GstInfoScreenText,
  OnBoardingCardBtnClass,
} from '@/utils/constants';

const GstDetails = () => {
  const { isDesktopView } = useWindowDimesions();
  const [isgstStmt, setIsGstStmt] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
    setFocus,
  } = useForm();
  const submitHandler = async (data: any) => {
    setIsGstStmt(true);
    console.log(data);
  };
  const OnSubmitHandler = async () => {
    console.log('submit');
  };

  return (
    <>
      {!isDesktopView ? (
        <div className="block sm:hidden">
          {isgstStmt ? (
            <CongratsUser handleClick={OnSubmitHandler} />
          ) : (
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
                text="We will send a link to your email address. "
                classNName={undefined}
              />

              <div className="mt-8 w-1/2">
                <FormWrapper
                  btnText={'Confirm & Proceed'}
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
              />
            </AuthMain>
          )}
        </div>
      ) : isgstStmt ? (
        <CongratsUser handleClick={OnSubmitHandler} />
      ) : (
        <>
          <TextInfo
            img={LockScreen}
            alt="LockScreen"
            text="We will send a link to your email address. "
            classNName={undefined}
          />

          <div className="mt-8 w-1/2">
            <FormWrapper
              btnText={'Confirm & Proceed'}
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
          />
        </>
      )}
    </>
  );
};

export default GstDetails;
