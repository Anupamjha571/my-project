/* eslint-disable no-nested-ternary */
import moment from 'moment';
import Image from 'next/image';
import { useRouter } from 'next/router';
import React, { useEffect, useMemo, useState } from 'react';
import { useCookies } from 'react-cookie';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

import ConfirmDirectorDetails from '@/components/ConfirmDirectorDetails';
import DirectorDetailsModal from '@/components/director-details-modal';
import FormWrapper from '@/components/formWrapper';
import Loader from '@/components/loader';
import useNewHttp from '@/hooks/useNewHttp';
import CrossIcon from '@/public/cross-icon.svg';
import { PIN_CODE, USER_PROFILE_SAVE, VALIDATE_PAN } from '@/utils/APIConstant';
import {
  CookieNames,
  DirectorDetailsConstants,
  DirectorDetailsScreenText,
  OnBoardingCardBtnClass,
  VerificationText,
} from '@/utils/constants';
import { formatToDDMMYYYY } from '@/utils/helper';
import type { OnBoardingProps, PanApiRes } from '@/utils/interfaceConstants';

const formatDate = (date: Date) => {
  const inputDate = new Date(date);

  const dd = String(inputDate.getDate()).padStart(2, '0');
  const mm = String(inputDate.getMonth() + 1).padStart(2, '0'); // Months are 0-based
  const yyyy = inputDate.getFullYear();

  const format2 = `${dd}-${mm}-${yyyy}`;

  return format2;
};

const DirectorDetails: React.FC<OnBoardingProps> = ({ data }) => {
  const router = useRouter();
  const [cookies, setCookie, removeCookie] = useCookies(CookieNames);
  const [errorSendReq, loader, sendPostRequest] = useNewHttp();
  const [formModal, setFormModal] = useState(false);
  const [directors, setDirectors] = useState([]);
  const [fields, setFields] = useState(DirectorDetailsConstants);
  const [errorGetPincode, loading, sendGetPincodeReq] = useNewHttp();
  const [errorPanCheck, panCheckLoading, sendPanCheckReq] = useNewHttp();
  const [edit, setEdit] = useState(false);
  const [manualError, setManualError] = useState(false);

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
  const filedValues = watch();

  const headings = useMemo(
    () => ({
      headerText: data?.payload?.page?.heading?.title,
      subTitle: data?.payload?.page?.heading?.subTitle,
      logo: data?.payload?.page?.heading?.pageLogo,
    }),
    [data]
  );

  useEffect(() => {
    if (manualError) return;
    Object.entries(filedValues || {}).forEach(([key, val]) => {
      if (val !== undefined && val !== null && val !== '') {
        if (errors[key]) {
          clearErrors(key);
        }
      }
    });
  }, [filedValues, errors, clearErrors, manualError]);

  useEffect(() => {
    if (data?.payload?.prvPageId && data?.payload?.prePageEnable)
      setCookie('prevPgId', data?.payload?.prvPageId, { path: '/' });
    else removeCookie('prevPgId', { path: '/' });
  }, [data?.payload?.prvPageId]);

  useEffect(() => {
    if (!directors?.length) setFormModal(true);
  }, [directors]);

  useEffect(() => {
    if (!data?.payload?.staticPageRes?.length) return;

    setDirectors(data?.payload?.staticPageRes);
    setFormModal(false);
  }, [data?.payload?.staticPageRes]);

  const submitHandler = async (submitData: any) => {
    const isIdPresent = directors.some((ele) => ele?.id === submitData?.id);

    if (isIdPresent) {
      setDirectors((prev) =>
        prev.map((ele) =>
          ele?.id === submitData?.id ? { ...submitData } : ele
        )
      );
    } else {
      const isPanDuplicate = directors.some(
        (ele) => ele?.pan === submitData?.pan
      );

      if (isPanDuplicate) {
        setError('pan', {
          type: 'custom',
          message: 'Director with same PAN already registered.',
        });
        return;
      }
      clearErrors('pan');

      const isMobileDuplicate = directors.some(
        (ele) => ele?.mobile === submitData?.mobile
      );

      if (isMobileDuplicate) {
        setError('mobile', {
          type: 'custom',
          message: 'Director with same mobile already registered.',
        });
        return;
      }
      clearErrors('mobile');

      const newDirector = {
        id: Date.now(),
        ...submitData,
      };
      setDirectors((prev) => [...prev, newDirector]);
    }

    setFormModal(false);
    reset({});
  };

  const directorAddHandeler = () => setFormModal(!formModal);

  const directorEditHandeler = (data: any) => {
    const newData = {
      id: data?.id,
      aadharNumber: data?.aadharNumber,
      dob: moment(data?.dob).format('YYYY-MM-DD'),
      email: data?.email,
      gender: data?.gender,
      mobile: data?.mobile,
      name: data?.name,
      pan: data?.pan,
      residence: data?.address?.residence || data?.residence,
      addressLine1: data?.address?.addressLine1 || data?.addressLine1,
      addressLine2: data?.address?.addressLine2 || data?.addressLine2,
      addressLine3: data?.address?.addressLine3 || data?.addressLine3,
      city: data?.address?.city || data?.city,
      state: data?.address?.state || data?.state,
      pincode: data?.address?.pincode || data?.pincode,
      paddressLine1:
        data?.permanentAddress?.addressLine1 || data?.paddressLine1,
      paddressLine2:
        data?.permanentAddress?.addressLine2 || data?.paddressLine2,
      paddressLine3:
        data?.permanentAddress?.addressLine3 || data?.paddressLine3,
      pcity: data?.permanentAddress?.city || data?.pcity,
      pstate: data?.permanentAddress?.state || data?.pstate,
      pPincode: data?.permanentAddress?.pincode || data?.pPincode,
      checkbox: data?.isSameAsCurrentAddress || data?.checkbox,
    };
    if (data?.email) setEdit(true);
    reset(newData);
    directorAddHandeler();
  };

  const onDeleteHandeler = (index: number) => {
    const filteredData = [...directors]?.filter((_, i) => i !== index);
    setDirectors([...filteredData]);
  };

  async function getPostRes(data: any) {
    if (data?.payload?.nextPageId) {
      await router.replace({
        pathname: `/on-boarding`,
        query: { pageId: '' },
      });
      reset();
      toast.success('Details Submitted Successfully');
    }
    if (data?.errorMessage) toast.error(data?.errorMessage);
  }

  const onSaveHandeler = () => {
    if (loader) return;
    setEdit(false);
    const newBody = [...directors]?.map((ele) => ({
      id: ele?.id,
      aadharNumber: ele?.aadharNumber,
      dob: moment(ele?.dob).valueOf(),
      email: ele?.email,
      gender: ele?.gender,
      mobile: ele?.mobile,
      name: ele?.name?.toUpperCase(),
      pan: ele?.pan?.toUpperCase(),
      residence: ele?.residence,
      address: {
        addressLine1: ele?.addressLine1 || ele?.address?.addressLine1,
        addressLine2: ele?.addressLine2 || ele?.address?.addressLine2,
        addressLine3: ele?.addressLine3 || ele?.address?.addressLine3,
        city: ele?.city || ele?.address?.city,
        state: ele?.state || ele?.address?.state,
        pincode: ele?.pincode || ele?.address?.pincode,
      },
      permanentAddress: {
        addressLine1: ele?.paddressLine1 || ele?.permanentAddress?.addressLine1,
        addressLine2: ele?.paddressLine2 || ele?.permanentAddress?.addressLine2,
        addressLine3: ele?.paddressLine3 || ele?.permanentAddress?.addressLine3,
        city: ele?.pcity || ele?.permanentAddress?.city,
        state: ele?.pstate || ele?.permanentAddress?.state,
        pincode: ele?.pPincode || ele?.permanentAddress?.pincode,
      },
      isSameAsCurrentAddress: ele?.checkbox || ele?.isSameAsCurrentAddress,
    }));
    const body = {
      staticPageRes: newBody,
      data: null,
      pageId: data?.payload?.pageId,
      pageCategory: data?.payload?.page?.category,
      prvPageId: data?.payload?.page?.prvPageId,
    };

    sendPostRequest?.(
      `${USER_PROFILE_SAVE}${cookies?.profileId || cookies?.userId}`,
      'POST',
      body,
      getPostRes
    );
  };

  const onModalClosehandeler = async () => {
    setEdit(false);
    if (!directors.length)
      await router.push({
        pathname: `/on-boarding`,
        query: { pageId: cookies?.prevPgId },
      });
    else directorAddHandeler();
  };

  const getPincodeRes = async (data) => {
    const apiData = await data;
    reset(
      {
        ...filedValues,
        city: apiData?.payload?.division,
        state: apiData?.payload?.state,
      },
      {
        keepErrors: true,
        keepDirty: true,
        keepTouched: true,
      }
    );
  };

  useEffect(() => {
    if (filedValues?.pincode?.length === 6) {
      sendGetPincodeReq?.(
        `${PIN_CODE}${filedValues?.pincode}`,
        'GET',
        null,
        getPincodeRes
      );
    }
  }, [filedValues?.pincode]);

  const getPermanentPincodeRes = async (data) => {
    const apiData = await data;
    reset(
      {
        ...filedValues,
        pcity: apiData?.payload?.division,
        pstate: apiData?.payload?.state,
      },
      {
        keepErrors: true,
        keepDirty: true,
        keepTouched: true,
      }
    );
  };

  useEffect(() => {
    if (filedValues?.pPincode?.length === 6) {
      sendGetPincodeReq?.(
        `${PIN_CODE}${filedValues?.pPincode}`,
        'GET',
        null,
        getPermanentPincodeRes
      );
    }
  }, [filedValues?.pPincode]);

  useEffect(() => {
    if (edit) return;
    const isPanDuplicate = directors.some(
      (ele) => ele?.pan === filedValues?.pan
    );

    if (isPanDuplicate) {
      setError('pan', {
        type: 'custom',
        message: 'Director with same PAN already registered.',
      });
    } else clearErrors('pan');

    const isMobileDuplicate = directors.some(
      (ele) => ele?.mobile === filedValues?.mobile
    );

    if (isMobileDuplicate) {
      setError('mobile', {
        type: 'custom',
        message: 'Director with same mobile already registered.',
      });
      return;
    }
    clearErrors('mobile');
  }, [filedValues?.pan, filedValues?.mobile, directors, edit]);

  useEffect(() => {
    const cleanTimeout = setTimeout(() => {
      const validate = async (apiData: PanApiRes) => {
        const message = apiData?.payload?.valid;

        if (apiData?.errorCode === 429 || apiData?.errorMessage) {
          setError('pan', {
            type: 'custom',
            message: apiData?.errorMessage || 'Wrong PAN number',
          });
        }

        if (message === false) {
          setManualError(true);
          setError('pan', { type: 'custom', message: 'Wrong PAN number' });
          // setFields(DirectorDetailsConstants);
          return;
        }
        clearErrors('pan');

        if (apiData?.payload?.nameMatched === false) {
          setManualError(true);
          setError('name', {
            type: 'custom',
            message: `Provided name doesn't align with PAN`,
          });
          // setFields(DirectorDetailsConstants);
          return;
        }
        clearErrors('name');

        if (apiData?.payload?.dobMatched === false) {
          setManualError(true);
          setError('dob', {
            type: 'custom',
            message: `Provided dob doesn't align with PAN`,
          });
          return;
        }
        clearErrors('dob');
        setManualError(false);
        const newFields = [...fields]?.map((ele) => {
          if (ele?.id === 'name' || ele?.id === 'pan') {
            return {
              ...ele,
              verified: true,
            };
          }
          return { ...ele };
        });
        setFields([...newFields]);
        toast.success(`PAN ${VerificationText}`);
      };

      const dateLength = filedValues?.dob?.match(/\d+/g);

      if (
        filedValues?.pan?.length > 9 &&
        filedValues?.name &&
        filedValues?.dob &&
        dateLength?.length === 3 &&
        filedValues?.gender
      ) {
        const date = formatToDDMMYYYY(filedValues?.dob);
        sendPanCheckReq?.(
          `${VALIDATE_PAN}?panNumber=${filedValues?.pan?.toUpperCase()}&name=${filedValues?.name?.toUpperCase()}&dob=${date}`,
          'GET',
          null,
          (res: PanApiRes) => validate(res)
        );
      }
    }, 1000);

    return () => {
      clearTimeout(cleanTimeout);
    };
  }, [
    filedValues?.pan,
    filedValues?.name,
    filedValues?.dob,
    filedValues?.gender,
  ]);

  useEffect(() => {
    if (
      directors?.length === 0 &&
      (data?.payload?.meta?.mobile ||
        data?.payload?.meta?.pan ||
        data?.payload?.meta?.name ||
        data?.payload?.meta?.email)
    ) {
      reset(
        {
          ...filedValues,
          mobile: data?.payload?.meta?.mobile,
          pan: data?.payload?.meta?.pan,
          name: data?.payload?.meta?.name,
          email: data?.payload?.meta?.email,
        },
        {
          keepErrors: true,
          keepDirty: true,
          keepTouched: true,
        }
      );
    } else {
      reset({});
    }
  }, [data?.payload?.meta, directors]);

  useEffect(() => {
    if (filedValues?.checkbox === true) {
      // Need to remove these

      clearErrors('paddressLine1');
      clearErrors('paddressLine2');
      clearErrors('paddressLine3');
      clearErrors('pcity');
      clearErrors('pstate');
      clearErrors('pPincode');
      reset(
        {
          ...filedValues,
          paddressLine1: filedValues?.addressLine1,
          paddressLine2: filedValues?.addressLine2,
          paddressLine3: filedValues?.addressLine3,
          pcity: filedValues?.city,
          pstate: filedValues?.state,
          pPincode: filedValues?.pincode,
        },
        {
          keepErrors: true,
          keepDirty: true,
          keepTouched: true,
        }
      );
    } else if (filedValues?.checkbox === false) {
      reset(
        {
          ...filedValues,
          paddressLine1: '',
          paddressLine2: '',
          paddressLine3: '',
          pcity: '',
          pstate: '',
          pPincode: '',
        },
        {
          keepErrors: true,
          keepDirty: true,
          keepTouched: true,
        }
      );
    }
  }, [filedValues?.checkbox]);

  useEffect(() => {
    setFocus('name');
  }, [fields, setFocus]);

  return (
    <div className="relative overflow-y-auto pb-10">
      {loader && (
        <div className="absolute left-2/4 top-1/3">
          <Loader />
        </div>
      )}

      <div className={`z-[799] ${loader && 'opacity-35'}`}>
        {formModal ? (
          <DirectorDetailsModal>
            <div className="relative m-auto overflow-y-auto">
              <div className="rounded-t-xl bg-white-0">
                <div className="mb-5 flex items-start justify-between gap-24">
                  <div className="flex flex-col gap-2">
                    <h1 className="text-2xl font-medium text-black-1000">
                      {headings?.headerText}
                    </h1>
                    <h4 className="text-sm font-normal text-black-c1">
                      {headings?.subTitle}
                    </h4>
                  </div>
                  <Image
                    src={CrossIcon}
                    alt="CrossIcon"
                    className="cursor-pointer"
                    onClick={onModalClosehandeler}
                  />
                </div>
                <FormWrapper
                  btnText={DirectorDetailsScreenText.btnText}
                  form={fields}
                  errors={errors}
                  register={register}
                  handleSubmit={handleSubmit}
                  watch={watch}
                  submitHandler={submitHandler}
                  setValue={setValue}
                  btnClass={OnBoardingCardBtnClass}
                  btnDivClass={'h-[7vh]'}
                  setFocus={setFocus}
                  btnType={DirectorDetailsScreenText.btnType}
                  formBtn={true}
                  clearErrors={clearErrors}
                  getValues={getValues}
                />
              </div>
            </div>
          </DirectorDetailsModal>
        ) : (
          <>
            <ConfirmDirectorDetails
              data={directors}
              addMoreDirector={() => {
                directorAddHandeler();
                reset({});
              }}
              onEdit={directorEditHandeler}
              onDelete={onDeleteHandeler}
              onSave={onSaveHandeler}
              category={data?.payload?.page?.category}
            />
          </>
        )}
      </div>
    </div>
  );
};

export default DirectorDetails;
