import React from 'react';
import { useForm } from 'react-hook-form';

import FormWrapper from '@/components/formWrapper';
import PanScreenSvg from '@/public/PanScreen.svg';
import WelcomeEclipiseSvg from '@/public/welcome-eclipise.svg';
import { AuthMain } from '@/templates/AuthMain';
import { PanDetailsForm, PanDetailsScreenText } from '@/utils/constants';

const PanDetails = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm();
  return (
    <AuthMain
      img={PanScreenSvg}
      eclipiseSvg={WelcomeEclipiseSvg}
      title={PanDetailsScreenText.title}
      subTitle={PanDetailsScreenText.subTitle}
      headerText={PanDetailsScreenText.headerText}
    >
      <div className="mt-8">
        <FormWrapper
          btnText={'Verify'}
          form={PanDetailsForm}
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

export default PanDetails;
