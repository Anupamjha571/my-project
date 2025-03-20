import Image from 'next/image';
import router from 'next/router';
import React from 'react';
import { useForm } from 'react-hook-form';

import FormWrapper from '@/components/formWrapper';
import BackArrow from '@/public/BackArrow.svg';
import NameSvg from '@/public/Name.svg';
import WelcomeEclipiseSvg from '@/public/welcome-eclipise.svg';
import { AuthMain } from '@/templates/AuthMain';
import { NameDetailsForm, NameScreenText } from '@/utils/constants';

const NameDetails = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setFocus,
  } = useForm();
  return (
    <AuthMain
      img={NameSvg}
      eclipiseSvg={WelcomeEclipiseSvg}
      title={NameScreenText.title}
      subTitle={NameScreenText.subTitle}
      headerText={NameScreenText.headerText}
    >
      <div className="flex flex-col gap-12">
        <div className=" flex items-center gap-3">
          <Image
            src={BackArrow}
            alt="BackIcon"
            className="hidden cursor-pointer sm:block"
            onClick={() => router.back()}
          />
          <p className=" hidden text-base  font-normal text-[#3B3E43] opacity-80 sm:block">
            Go back{' '}
          </p>
        </div>

        <p className=" hidden text-2xl font-medium sm:block">
          Let’s begin with your name{' '}
        </p>
      </div>
      <p className=" mt-2 hidden text-base font-medium opacity-75 sm:block">
        Enter your full name{' '}
      </p>
      <div className="mt-8 sm:mt-20">
        <FormWrapper
          btnText={'Proceed '}
          form={NameDetailsForm}
          errors={errors}
          register={register}
          handleSubmit={handleSubmit}
          watch={watch}
          setFocus={setFocus}
        />
      </div>
      {/* <div className="mt-2 flex items-center justify-center gap-2">
        <p className="text-xs font-normal text-[#244CA1]">Skip this step</p>
      </div> */}
    </AuthMain>
  );
};

export default NameDetails;
