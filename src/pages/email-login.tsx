import React from 'react';
import { useForm } from 'react-hook-form';

import FormWrapper from '@/components/formWrapper';
import EmailScreenSvg from '@/public/EmailScreen.svg';
import WelcomeEclipiseSvg from '@/public/welcome-eclipise.svg';
import { AuthMain } from '@/templates/AuthMain';
import { EmailPageForm, NameScreenText } from '@/utils/constants';

const EmailPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm();
  return (
    <AuthMain
      img={EmailScreenSvg}
      eclipiseSvg={WelcomeEclipiseSvg}
      title={NameScreenText.title}
      subTitle={NameScreenText.subTitle}
      headerText={NameScreenText.headerText}
    >
      <div className="mt-8">
        <FormWrapper
          btnText={'Proceed '}
          form={EmailPageForm}
          errors={errors}
          register={register}
          handleSubmit={handleSubmit}
          watch={watch}
        />
      </div>
      {/* <div className="mt-2 flex items-center justify-center gap-2">
        <p className="text-xs font-normal text-[#244CA1]">Skip this step</p>
      </div> */}
    </AuthMain>
  );
};

export default EmailPage;
