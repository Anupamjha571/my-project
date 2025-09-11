import Image from 'next/image';
import router from 'next/router';
import React from 'react';
import { useForm } from 'react-hook-form';

import FormWrapper from '@/components/formWrapper';
import BackArrow from '@/public/BackArrow.svg';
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
    setFocus,
    getValues,
    clearErrors,
  } = useForm();
  const submitHandler = async (data: any) => router.push('/');
  return (
    <AuthMain
      img={EmailScreenSvg}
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

        <p className=" hidden text-3xl font-medium text-black-1000 sm:block">
          Sign in{' '}
        </p>
      </div>
      <p className=" mt-10 hidden text-base font-medium sm:block">
        {' '}
        Sign in with email and password
      </p>
      <div className="mt-8">
        <FormWrapper
          forgotPass={true}
          btnText={'Proceed '}
          form={EmailPageForm}
          errors={errors}
          register={register}
          handleSubmit={handleSubmit}
          watch={watch}
          submitHandler={submitHandler}
          setFocus={setFocus}
          clearErrors={clearErrors}
          getValues={getValues}
        />
      </div>
      {/* <div className="mt-2 flex items-center justify-center gap-2">
        <p className="text-xs font-normal text-[#244CA1]">Skip this step</p>
      </div> */}
    </AuthMain>
  );
};

export default EmailPage;
