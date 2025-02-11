import React from 'react';
import { useForm } from 'react-hook-form';

import FormWrapper from '@/components/formWrapper';
import useWindowDimesions from '@/hooks/useWindowDimensions';
import BusinessSvg from '@/public/business-img.svg';
import WelcomeEclipiseSvg from '@/public/welcome-eclipise.svg';
import { AuthMain } from '@/templates/AuthMain';
import {
  BusinessDetailsConstants,
  BusinessDetailsScreenText,
  OnBoardingCardBtnClass,
} from '@/utils/constants';

const BuisnessDetails = () => {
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
            title={BusinessDetailsScreenText.title}
            subTitle={BusinessDetailsScreenText.subTitle}
            headerText={BusinessDetailsScreenText.headerText}
          >
            <div className="mt-2 flex items-center justify-center gap-2">
              <p className="text-xs font-normal text-[#244CA1]">
                Skip this step
              </p>
            </div>
          </AuthMain>
        </div>
      ) : (
        <div>
          <FormWrapper
            btnText={'Proceed'}
            form={BusinessDetailsConstants}
            errors={errors}
            register={register}
            handleSubmit={handleSubmit}
            watch={watch}
            submitHandler={submitHandler}
            setValue={setValue}
            btnClass={`${OnBoardingCardBtnClass} bottom-[11%]`}
            btnDivClass={'h-[7vh]'}
          />
        </div>
      )}
    </>
  );
};

export default BuisnessDetails;
