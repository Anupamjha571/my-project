import React from 'react';
import { useForm } from 'react-hook-form';

import FormWrapper from '@/components/formWrapper';
import useWindowDimesions from '@/hooks/useWindowDimensions';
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
    setFocus,
    getValues,
    clearErrors,
  } = useForm();

  const FormSection = () => (
    <div className="mt-8">
      <FormWrapper
        btnText={'Verify'}
        form={PanDetailsForm}
        errors={errors}
        register={register}
        handleSubmit={handleSubmit}
        watch={watch}
        setFocus={setFocus}
        clearErrors={clearErrors}
        getValues={getValues}
      />
    </div>
  );

  const { isDesktopView } = useWindowDimesions();
  return (
    <>
      {!isDesktopView ? (
        <div className="block sm:hidden">
          <AuthMain
            img={PanScreenSvg}
            eclipiseSvg={WelcomeEclipiseSvg}
            title={PanDetailsScreenText.title}
            subTitle={PanDetailsScreenText.subTitle}
            headerText={PanDetailsScreenText.headerText}
          >
            <FormSection />
            <div className="mt-2 flex items-center justify-center gap-2">
              <p className="text-xs font-normal text-[#244CA1]">
                Skip this step
              </p>
            </div>
          </AuthMain>
        </div>
      ) : (
        <FormSection />
      )}
    </>
  );
};

export default PanDetails;
