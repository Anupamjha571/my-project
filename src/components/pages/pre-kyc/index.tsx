import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';

import FormWrapper from '@/components/formWrapper';
import Loader from '@/components/loader';
import TextInfo from '@/components/textInfo';
import useNewHttp from '@/hooks/useNewHttp';
import useWindowDimensions from '@/hooks/useWindowDimensions';
import LockScreen from '@/public/lockScreen.svg';
import {
  ItrDetailsScreenText,
  OnBoardingCardBtnClass,
  PreKycConstants,
} from '@/utils/constants';
import type { OnBoardingProps } from '@/utils/interfaceConstants';

const PreKyc: React.FC<OnBoardingProps> = ({ data }) => {
  const router = useRouter();
  const { isDesktopView } = useWindowDimensions();
  const [errorSendOtp, loaderSendOtp, sendOtpReq] = useNewHttp();
  const [errorSendReq, loader, sendPostRequest] = useNewHttp();
  const [form, setForm] = useState(PreKycConstants);
  const loading = loaderSendOtp || loader;

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
    setFocus,
  } = useForm();

  useEffect(() => {
    setFocus('pan');
  }, [form]);

  const handleVerification = () => {};

  const onTriggerOtp = () => {};

  return (
    <div className="relative">
      {loading && (
        <div className="absolute left-2/4 top-1/3">
          <Loader />
        </div>
      )}
      <div className={`${loading && 'opacity-40'}`}>
        {!isDesktopView ? (
          <div className="block sm:hidden">
            <TextInfo
              img={LockScreen}
              alt="LockScreen"
              text={ItrDetailsScreenText.securityText}
              classNName="m"
            />
            <div className="mt-8">
              <FormWrapper
                btnText={'Confirm & Proceed'}
                form={form}
                errors={errors}
                btnType="primary"
                register={register}
                handleSubmit={handleSubmit}
                watch={watch}
                submitHandler={onTriggerOtp}
                setValue={setValue}
                btnClass={OnBoardingCardBtnClass}
                btnDivClass={'h-[1vh]'}
                setFocus={setFocus}
                hidebtn={true}
                verifyBank={'Verify details'}
                handleVerification={handleVerification}
              />
            </div>
          </div>
        ) : (
          <>
            <TextInfo
              img={LockScreen}
              alt="LockScreen"
              text={ItrDetailsScreenText.securityText}
              classNName="m"
            />
            <div className="mt-8 w-1/2">
              <FormWrapper
                btnText={'Confirm & Proceed'}
                form={form}
                errors={errors}
                btnType="secondary"
                register={register}
                handleSubmit={handleSubmit}
                watch={watch}
                submitHandler={onTriggerOtp}
                setValue={setValue}
                btnClass={OnBoardingCardBtnClass}
                btnDivClass={'!h-[0vh]'}
                setFocus={setFocus}
                hidebtn={true}
                verifyBank={'Verify details'}
                handleVerification={handleVerification}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default PreKyc;
