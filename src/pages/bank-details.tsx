/* eslint-disable no-nested-ternary */
import React from 'react';
import { useForm } from 'react-hook-form';

import FormWrapper from '@/components/formWrapper';
import TextInfo from '@/components/textInfo';
import useWindowDimesions from '@/hooks/useWindowDimensions';
import BusinessSvg from '@/public/business-img.svg';
import LockScreen from '@/public/lockScreen.svg';
import WelcomeEclipiseSvg from '@/public/welcome-eclipise.svg';
import { AuthMain } from '@/templates/AuthMain';
import {
  BankDetailsScreenText,
  DirectorDetailsConstants,
  OnBoardingCardBtnClass,
} from '@/utils/constants';

const BankDetails = () => {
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
            title={BankDetailsScreenText.title}
            subTitle={BankDetailsScreenText.subTitle}
            headerText={BankDetailsScreenText.headerText}
          >
            <div className="mt-2 flex items-center justify-center gap-2">
              <p className="text-xs font-normal text-[#244CA1]">
                Skip this step
              </p>
            </div>
          </AuthMain>
        </div>
      ) : (
        <>
          <TextInfo
            img={LockScreen}
            alt="LockScreen"
            text="Your credentials are 100% safe and secure."
          />
          <FormWrapper
            btnText={'Proceed'}
            form={DirectorDetailsConstants}
            errors={errors}
            register={register}
            handleSubmit={handleSubmit}
            watch={watch}
            submitHandler={submitHandler}
            setValue={setValue}
            btnClass={OnBoardingCardBtnClass}
            btnDivClass={'h-[7vh]'}
          />
        </>
      )}
    </>
  );
};

export default BankDetails;
