import React from 'react';
import { useForm } from 'react-hook-form';

import FormWrapper from '@/components/formWrapper';
import BusinessSvg from '@/public/business-img.svg';
import WelcomeEclipiseSvg from '@/public/welcome-eclipise.svg';
import { AuthMain } from '@/templates/AuthMain';
import { GstDetailsForm, GstDetailsScreenText } from '@/utils/constants';

const BusinessDetails = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm();
  return (
    <AuthMain
      img={BusinessSvg}
      eclipiseSvg={WelcomeEclipiseSvg}
      title={GstDetailsScreenText.title}
      subTitle={GstDetailsScreenText.subTitle}
      headerText={GstDetailsScreenText.headerText}
    >
      <div className="mt-8">
        <FormWrapper
          btnText={'Proceed to PAN Verification'}
          form={GstDetailsForm}
          errors={errors}
          register={register}
          handleSubmit={handleSubmit}
          watch={watch}
        />
      </div>
      <div className="mt-2 flex items-center justify-center gap-2">
        <p className="text-xs font-normal text-[#244CA1]">Skip this step</p>
      </div>
    </AuthMain>
  );
};

export default BusinessDetails;
