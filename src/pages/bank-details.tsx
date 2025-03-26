/* eslint-disable no-nested-ternary */
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';

import Button from '@/components/Button';
import ButtonForUpload from '@/components/ButtonForUpload';
import TextInfo from '@/components/textInfo';
import ToggleBtn from '@/components/ToggleButton';
import useWindowDimesions from '@/hooks/useWindowDimensions';
import BusinessSvg from '@/public/business-img.svg';
import LockScreen from '@/public/lockScreen.svg';
import UploadSvg from '@/public/upload.svg';
import WelcomeEclipiseSvg from '@/public/welcome-eclipise.svg';
import { AuthMain } from '@/templates/AuthMain';
import { BankDetailsScreenText } from '@/utils/constants';

const BankDetails = () => {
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
  } = useForm();

  const submitHandler = async (data: any) => {
    console.log(data);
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
          ''
        )}
      </>
    );
  };

  console.log(toggleValue);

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
            <Button
              className="float-end mt-5 !w-1/2"
              btnName={'Confirm & Proceed'}
              btnType={'secondary'}
            />
          </AuthMain>
        </div>
      ) : (
        <>
          {commonElements()}
          <Button
            className="float-end mt-5 !w-1/3"
            btnName={'Confirm & Proceed'}
            btnType={'secondary'}
          />
        </>
      )}
    </>
  );
};

export default BankDetails;
