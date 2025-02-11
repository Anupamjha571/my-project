import { useRouter } from 'next/router';
import React from 'react';
import { useForm, useWatch } from 'react-hook-form';

import FormWrapper from '@/components/formWrapper';
import useWindowDimesions from '@/hooks/useWindowDimensions';
import BusinessSvg from '@/public/business-img.svg';
import WelcomeEclipiseSvg from '@/public/welcome-eclipise.svg';
import { AuthMain } from '@/templates/AuthMain';
import {
  GstDetailsForm,
  GstDetailsScreenText,
  OnBoardingCardBtnClass,
  PanDetailsForm,
  PanDetailsScreenText,
} from '@/utils/constants';

const BusinessIdentity = () => {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
    watch,
  } = useForm();
  const { isDesktopView } = useWindowDimesions();

  const submitHandler = async (data: any) => {
    await router.push('/business-details');
  };

  const handleClick = () => {
    console.log('click');
  };

  const checked = useWatch({ control, name: 'gstCheckbox' });

  const FormSection = ({ btnClass }) => (
    <div className="mt-8 w-1/2">
      <FormWrapper
        btnText={
          checked ? PanDetailsScreenText.btnText : GstDetailsScreenText.btnText
        }
        form={checked ? PanDetailsForm : GstDetailsForm}
        errors={errors}
        register={register}
        handleSubmit={handleSubmit}
        watch={watch}
        submitHandler={submitHandler}
        btnClass={`${btnClass} bottom-[12%]`}
        onClick={handleClick}
      />
    </div>
  );
  return (
    <>
      {!isDesktopView ? (
        <div className="block sm:hidden">
          <AuthMain
            img={BusinessSvg}
            eclipiseSvg={WelcomeEclipiseSvg}
            title={GstDetailsScreenText.title}
            subTitle={GstDetailsScreenText.subTitle}
            headerText={
              checked
                ? PanDetailsScreenText.headerText
                : GstDetailsScreenText.headerText
            }
          >
            <FormSection btnClass={undefined} />
            <div className="mt-2 flex items-center justify-center gap-2">
              <p className="text-xs font-normal text-[#244CA1]">
                Skip this step
              </p>
            </div>
          </AuthMain>
        </div>
      ) : (
        <FormSection btnClass={OnBoardingCardBtnClass} />
      )}
    </>
  );
};

export default BusinessIdentity;
