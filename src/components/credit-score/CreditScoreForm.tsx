import moment from 'moment';
import { useRouter } from 'next/router';
import React, { useEffect } from 'react';
import { useCookies } from 'react-cookie';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

import { useCibil } from '@/context/CibilContext';
import { GET_CIBIL } from '@/utils/APIConstant';
import {
  basicDetailConsentForCibil,
  CookieNames,
  CreditScoreBannerTabs,
  CreditScoreFields,
} from '@/utils/constants';
import FetchApi from '@/utils/FetchApi';

import FormWrapper from '../formWrapper';
import CreditScoreBanner from './CreditScoreBanner';

interface CreditScoreFormProps {
  fullName: string;
  dob: Date;
  pan: string;
  id: string;
}

const CreditScoreForm: React.FC<CreditScoreFormProps> = ({
  fullName,
  dob,
  pan,
}) => {
  const [cookies] = useCookies(CookieNames);
  const { setCibilData, setCibilDataLoading, cibilDataLoading } = useCibil();
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
    reset,
    setFocus,
    setError,
    clearErrors,
    getValues,
  } = useForm();
  const router = useRouter();
  const filedValues = watch();

  useEffect(() => {
    setValue('fullName', fullName || '');
    setValue('dob', dob ? moment(dob).format('YYYY-MM-DD') : '');
    setValue('pan', pan || '');
  }, [fullName, dob, pan]);

  const submitHandler = async (data: CreditScoreFormProps) => {
    setCibilDataLoading(true);
    try {
      const res = await FetchApi(
        `${GET_CIBIL}?fullName=${data?.fullName ? data.fullName : ''}&dob=${
          data?.dob ? moment(data.dob, 'YYYY-MM-DD').valueOf() : ''
        }&pan=${data?.pan ? data.pan.toUpperCase() : ''}&userId=${
          cookies?.userId || cookies?.accountId || data?.id || ''
        }`,
        'GET',
        {
          Authorization: `Bearer ${cookies?.token}`,
        }
      );

      if (res?.payload?.success) {
        router.push('/credit-score');
        setCibilData({
          ...res?.payload,
          timestamp: res?.timestamp,
        });
      } else if (
        res?.payload?.message ===
        'Authenticate Questionaire comes for this user.'
      ) {
        toast.error(
          'Service is temporarily down for maintenance. Try again after sometime.'
        );
      } else {
        toast.error(res?.payload?.message || 'Something went wrong!');
      }
    } catch (error) {
      setCibilDataLoading(false);
    } finally {
      setCibilDataLoading(false);
    }
  };

  if (cibilDataLoading) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        Fetching your credit score...
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-7">
      <CreditScoreBanner
        tabs={CreditScoreBannerTabs}
        subHeading="Your credit score is just few steps away!"
      />

      <div className="p-4">
        <div className="mb-4 text-base font-semibold leading-normal text-blue-950">
          {basicDetailConsentForCibil}
        </div>
        <FormWrapper
          form={CreditScoreFields}
          errors={errors}
          watch={watch}
          register={register}
          setValue={setValue}
          setFocus={setFocus}
          setError={setError}
          clearErrors={clearErrors}
          reset={reset}
          handleSubmit={handleSubmit}
          submitHandler={submitHandler}
          btnType={'primary'}
          btnText={'Proceed'}
          formBtn={true}
          disableBtn={!filedValues?.gstCheckbox}
          getValues={getValues}
        />
      </div>
    </div>
  );
};

export default CreditScoreForm;
