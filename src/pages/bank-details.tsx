/* eslint-disable no-nested-ternary */
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';

import ButtonForUpload from '@/components/ButtonForUpload';
import FormWrapper from '@/components/formWrapper';
import TextInfo from '@/components/textInfo';
import ToggleBtn from '@/components/ToggleButton';
import useWindowDimesions from '@/hooks/useWindowDimensions';
import BusinessSvg from '@/public/business-img.svg';
import LockScreen from '@/public/lockScreen.svg';
import UploadSvg from '@/public/upload.svg';
import WelcomeEclipiseSvg from '@/public/welcome-eclipise.svg';
import { AuthMain } from '@/templates/AuthMain';
import {
  BankDetailsScreenText,
  BankStatements,
  OnBoardingCardBtnClass,
} from '@/utils/constants';

const BankDetails = ({ data }) => {
  const { isDesktopView } = useWindowDimesions();
  const [toggleData, setToggleData] = useState([
    'Netbanking',
    'Upload bank statment',
  ]);
  const [toggleValue, setToggleValue] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
    setFocus,
  } = useForm();

  const submitHandler = async (data: any) => {
    console.log(data);
  };

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log(e.target.files[0]);
  };

  const commonElements = () => {
    return (
      <>
        <TextInfo
          img={LockScreen}
          alt="LockScreen"
          text={BankDetailsScreenText.securityText}
          classNName="m"
        />
        <ToggleBtn
          className="mb-6 mt-10"
          toggleText={toggleData}
          onChange={setToggleValue}
          value={toggleValue}
          mainClass={'!w-64'}
        />
        {!toggleValue ? (
          <ButtonForUpload
            btnName={'Fetch bank statement'}
            btnImg={UploadSvg}
            btnClass="ml-2 rounded-sm"
            btnType={'primary'}
          />
        ) : (
          <FormWrapper
            btnText={'Proceed'}
            form={BankStatements}
            errors={errors}
            register={register}
            handleSubmit={handleSubmit}
            watch={watch}
            submitHandler={submitHandler}
            setValue={setValue}
            btnClass={`${OnBoardingCardBtnClass} bottom-[11%]`}
            // btnDivClass={'h-[7vh]'}
            setFocus={setFocus}
            onFileChange={onFileChange}
          />
        )}
      </>
    );
  };

  return (
    <>
      {!isDesktopView ? (
        <div className="block sm:hidden">
          <AuthMain
            img={BusinessSvg}
            eclipiseSvg={WelcomeEclipiseSvg}
            title={BankDetailsScreenText.title}
            subTitle={BankDetailsScreenText.subTitle}
            headerText={BankDetailsScreenText.headerText}
          >
            {commonElements()}
          </AuthMain>
        </div>
      ) : (
        <>{commonElements()}</>
      )}
    </>
  );
};

export default BankDetails;
