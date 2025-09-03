import Image from 'next/image';
import { useRouter } from 'next/router';
import React from 'react';
import { useCookies } from 'react-cookie';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

import FormWrapper from '@/components/formWrapper';
import Loader from '@/components/loader';
import useNewHttp from '@/hooks/useNewHttp';
import BackArrow from '@/public/BackArrow.svg';
import NameSvg from '@/public/Name.svg';
import WelcomeEclipiseSvg from '@/public/welcome-eclipise.svg';
import { AuthMain } from '@/templates/AuthMain';
import { CHECK_ACCOUNT } from '@/utils/APIConstant';
import {
  CookieNames,
  NameDetailsForm,
  NameScreenText,
} from '@/utils/constants';

const NameDetails = () => {
  const router = useRouter();
  const [cookies] = useCookies(CookieNames);
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setFocus,
    getValues,
    clearErrors,
  } = useForm();
  const [_, loading, sendPostReq] = useNewHttp();

  const onSubmit = async (data: any) => {
    const body = {
      id: cookies?.accountId,
      name: data?.fullName,
    };

    await sendPostReq?.(CHECK_ACCOUNT, 'PATCH', body, async (res) => {
      if (res?.payload)
        // await router.push({
        //   pathname: `/on-boarding`,
        //   query: { pageId: '' },
        // });
        await router.push({
          pathname: `${process.env.NEXT_PUBLIC_MERCHANT_V1}/auth`,
          query: {
            token: cookies?.token,
            userId: cookies?.userId,
            version: cookies?.version,
            refreshToken: cookies?.refreshToken || '',
            source: cookies?.source || '',
            mobile: cookies?.mobile,
          },
        });
      else if (res?.errorMessage) toast.error(res?.errorMessage);
    });
  };

  return (
    <AuthMain
      img={NameSvg}
      eclipiseSvg={WelcomeEclipiseSvg}
      title={NameScreenText.title}
      subTitle={NameScreenText.subTitle}
      headerText={NameScreenText.headerText}
    >
      <div className="relative">
        {loading && (
          <div className="absolute left-2/4 top-2/4">
            <Loader />
          </div>
        )}

        <div className={`${loading && 'opacity-45'}`}>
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
              submitHandler={onSubmit}
              clearErrors={clearErrors}
              getValues={getValues}
            />
          </div>
          {/* <div className="mt-2 flex items-center justify-center gap-2">
        <p className="text-xs font-normal text-[#244CA1]">Skip this step</p>
      </div> */}
        </div>
      </div>
    </AuthMain>
  );
};

export default NameDetails;
