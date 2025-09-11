import { useRouter } from 'next/router';
import React, { useCallback, useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

import FormWrapper from '@/components/formWrapper';
import useNewHttp from '@/hooks/useNewHttp';
import {
  GET_BANK_DETAILS,
  MASTER_BANK_V1,
  UPDATE_BANK,
  USER_PROFILE_SAVE,
  VALIDATE_IFSC_V1,
} from '@/utils/APIConstant';
import {
  BankAccountConstants,
  CookieNames,
  OnBoardingCardBtnClass,
} from '@/utils/constants';
import type { OnBoardingProps } from '@/utils/interfaceConstants';
import { attachParams } from '@/utils/urlHelper';

const BankAccountDetails: React.FC<OnBoardingProps> = ({ data }) => {
  const router = useRouter();
  const [cookies] = useCookies(CookieNames);
  const [form, setForm] = useState(BankAccountConstants);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorGetVerify, loadingGetVerify, sendGetRequestVerify] = useNewHttp();
  const [errorSaveBank, loadingSaveBank, sendSavePostRequest] = useNewHttp();
  const [errorSubmitData, loadingSubmitData, sendSubmitRequest] = useNewHttp();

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
  const values = watch();

  async function getBankRes(data: any) {
    if (data?.payload?.ifsc) {
      const newForm = [...form]?.map((ele) => ({ ...ele, disable: true }));
      setForm(newForm);
      setSuccessMsg('Account verified successfully');
    }
    reset({
      accountNumber: data?.payload?.accountNumber,
      ifsc: data?.payload?.ifsc,
      bankName: data?.payload?.bankName,
      accountHolderName: data?.payload?.accountHolderName,
    });
  }

  const callBankDetailsAPi = useCallback(() => {
    sendGetRequestVerify?.(
      GET_BANK_DETAILS + cookies?.profileId || cookies?.userId,
      'GET',
      null,
      getBankRes
    );
  }, []);

  useEffect(() => {
    callBankDetailsAPi();
  }, []);

  const verifyBank = async (
    apiData: PromiseLike<{ payload: any }> | { payload: any }
  ) => {
    const { payload } = await apiData;
    if (apiData?.errorMessage) toast.error(apiData?.errorMessage);
    if (payload?.accountStatus === 'VALID') {
      setSuccessMsg('Account verified successfully');
    } else {
      setSuccessMsg('Account verification failed, try again');
    }
  };

  const handleVerification = () => {
    if (Object.entries(values).filter(([k, v]) => !!v)?.length === 0) {
      toast.error('Fill required details');
      return;
    }

    const verifyBankUrl = attachParams(MASTER_BANK_V1, {
      name: values?.accountHolderName?.replace(' ', '+'),
      bankAccount: values?.accountNumber,
      ifsc: values?.ifsc,
    });

    setSuccessMsg('Verifying...');
    sendGetRequestVerify?.(verifyBankUrl.href, 'GET', null, verifyBank);
  };

  async function getPostRes(apiRes: any) {
    if (apiRes?.payload?.nextPageId) {
      await router.replace({
        pathname: `/on-boarding`,
        query: { pageId: '' },
      });
      reset({});
      toast.success('Details Submitted Successfully');
    }
    if (apiRes?.errorMessage) toast.error(apiRes?.errorMessage);
  }

  const submitResponse = async (apiData: any) => {
    const dataRes = await apiData;
    if (dataRes?.errorMessage === 'accountNumber already exists') {
      setSuccessMsg('Account number already exists');
    }

    if (dataRes?.errorMessage) {
      toast.error(dataRes?.errorMessage);
      return;
    }

    const body = {
      data: null,
      pageId: data?.payload?.pageId,
      pageCategory: data?.payload?.page?.category,
      prvPageId: data?.payload?.page?.prvPageId,
      staticPageRes: apiData,
    };

    sendSubmitRequest?.(
      `${USER_PROFILE_SAVE}${cookies?.profileId || cookies?.userId}`,
      'POST',
      body,
      getPostRes
    );
  };

  const submitHandler = useCallback(
    (submitData: any) => {
      if (loadingGetVerify) return;

      if (!successMsg?.includes('success')) {
        toast.error('Verify your bank account');
        return;
      }
      const updateBankBody = {
        ...values,
        userId: cookies?.profileId || cookies?.userId,
      };

      sendSavePostRequest?.(
        UPDATE_BANK,
        'POST',
        updateBankBody,
        submitResponse
      );
    },
    [successMsg, loadingGetVerify]
  );

  useEffect(() => {
    if (values?.ifsc?.length === 11) {
      sendGetRequestVerify?.(
        `${VALIDATE_IFSC_V1}${values?.ifsc}`,
        'GET',
        null,
        (apiData) => {
          if (apiData?.payload?.valid === false) {
            setError('ifsc', { type: 'custom', message: 'Invalid IFSC' });
          }
          clearErrors('ifsc');

          reset({
            ...values,
            bankName: apiData?.payload?.bank,
          });
        }
      );
    }
  }, [values?.ifsc]);

  useEffect(() => {
    setFocus(form?.[0]?.id);
  }, [form]);

  return (
    <div className="mt-5">
      <FormWrapper
        btnText={'Proceed'}
        form={form}
        errors={errors}
        register={register}
        handleSubmit={handleSubmit}
        watch={watch}
        submitHandler={submitHandler}
        setValue={setValue}
        setFocus={setFocus}
        btnClass={`${OnBoardingCardBtnClass} !right-0 bottom-[0%]`}
        btnDivClass={'!h-[25vh]'}
        btnType={'primary'}
        loader={Boolean(
          loadingGetVerify || loadingSaveBank || loadingSubmitData
        )}
        successMsg={successMsg}
        handleVerification={handleVerification}
        formBtn={true}
        clearErrors={clearErrors}
        getValues={getValues}
      />
    </div>
  );
};

export default BankAccountDetails;
