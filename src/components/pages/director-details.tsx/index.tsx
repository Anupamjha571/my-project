/* eslint-disable no-nested-ternary */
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
import GstSvg from '@/public/gst.svg';
import { USER_PROFILE_SAVE } from '@/utils/APIConstant';
import {
  AddressConstants,
  BankAccountConstants,
  CookieNames,
  DirectorDetailsScreenText,
  OnBoardingCardBtnClass,
} from '@/utils/constants';
import type { OnBoardingProps } from '@/utils/interfaceConstants';

const DirectorDetails: React.FC<OnBoardingProps> = ({ data }) => {
  const router = useRouter();
  const [cookies, setCookie, removeCookie] = useCookies(CookieNames);
  const [errorSendReq, loader, sendPostRequest] = useNewHttp();
  const [isConfirmDirectorDetails, setIsConfirmDirectorDetails] =
    useState(false);
  const [formModal, setFormModal] = useState(false);
  const [directors, setDirectors] = useState([]);
  const [fields, setFields] = useState([]);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
    reset,
    setFocus,
  } = useForm();

  const headings = useMemo(
    () => ({
      headerText: data?.payload?.page?.heading?.title,
      subTitle: data?.payload?.page?.heading?.subTitle,
    }),
    [data]
  );

  useEffect(() => {
    const apiFields = data?.payload?.page?.fields;

    if (!apiFields?.length) return;

    const newArr = apiFields?.flatMap(({ label, type, fieldId, option }) => {
      switch (type) {
        case 'address':
          return AddressConstants;
        case 'bank':
          return BankAccountConstants;
        default:
          return {
            label,
            type,
            inputType: type,
            id: fieldId,
            placeholder: label,
            form: { required: `${label} is required` },
            span: type === 'radio' ? 'one' : 'two',
            options: option,
          };
      }
    });

    setFields(newArr);
  }, [data?.payload?.page]);

  useEffect(() => {
    if (data?.payload?.prvPageId)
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

  const submitHandler = async (data: any) => {
    setIsConfirmDirectorDetails(true);
    setDirectors([...directors, data]);
    setFormModal(false);
    reset({});
  };

  const directorAddHandeler = () => setFormModal(!formModal);

  const directorEditHandeler = (data: any) => {
    reset(data);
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

  const onSaveHandeler = (submitData) => {
    // if (loader) return;
    const body = {
      staticPageRes: directors,
      data: null,
      pageId: data?.payload?.page?.id,
      pageCategory: data?.payload?.page?.category,
    };

    sendPostRequest?.(
      `${USER_PROFILE_SAVE}${cookies?.userId}`,
      'POST',
      body,
      getPostRes
    );
  };

  return (
    <div className="relative">
      {true && (
        <div>
          <Loader />
        </div>
      )}

      <div className={`z-[799] ${true && 'opacity-35'}`}>
        {formModal ? (
          <DirectorDetailsModal>
            <div className="relative m-auto overflow-y-auto">
              <div className="rounded-t-lg bg-white-0">
                <div className="mb-5 flex items-center justify-between gap-24">
                  <div className="flex flex-col gap-2">
                    <h1 className="text-2xl font-medium text-black-1000">
                      {headings?.headerText}
                    </h1>
                    <h4 className="text-sm font-normal text-black-c1">
                      {headings?.subTitle}
                    </h4>
                  </div>
                  <Image src={GstSvg} alt="GstSvg" />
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
                />
              </div>
            </div>
          </DirectorDetailsModal>
        ) : (
          <>
            <ConfirmDirectorDetails
              data={directors}
              addMoreDirector={directorAddHandeler}
              onEdit={directorEditHandeler}
              onDelete={onDeleteHandeler}
              onSave={onSaveHandeler}
            />
          </>
        )}
      </div>
    </div>
  );
};

export default DirectorDetails;
