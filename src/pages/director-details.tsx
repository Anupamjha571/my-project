/* eslint-disable no-nested-ternary */
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';

import ConfirmDirectorDetails from '@/components/ConfirmDirectorDetails';
import FormWrapper from '@/components/formWrapper';
import useWindowDimesions from '@/hooks/useWindowDimensions';
import BusinessSvg from '@/public/business-img.svg';
import WelcomeEclipiseSvg from '@/public/welcome-eclipise.svg';
import { AuthMain } from '@/templates/AuthMain';
import {
  DirectorDetailsConstants,
  DirectorDetailsScreenText,
  OnBoardingCardBtnClass,
} from '@/utils/constants';

const DirectorDetails = () => {
  const { isDesktopView } = useWindowDimesions();
  const [isConfirmDirectorDetails, setIsConfirmDirectorDetails] =
    useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = useForm();
  const submitHandler = async (data: any) => {
    setIsConfirmDirectorDetails(true);
    console.log(data);
  };

  return (
    <>
      {!isDesktopView ? (
        <div className="block sm:hidden">
          <AuthMain
            img={BusinessSvg}
            eclipiseSvg={WelcomeEclipiseSvg}
            title={DirectorDetailsScreenText.title}
            subTitle={DirectorDetailsScreenText.subTitle}
            headerText={DirectorDetailsScreenText.headerText}
          >
            <div className="mt-2 flex items-center justify-center gap-2">
              <p className="text-xs font-normal text-[#244CA1]">
                Skip this step
              </p>
            </div>
          </AuthMain>
        </div>
      ) : isConfirmDirectorDetails ? (
        <ConfirmDirectorDetails />
      ) : (
        <div>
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
        </div>
      )}
    </>
  );
};

export default DirectorDetails;
