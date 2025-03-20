/* eslint-disable no-nested-ternary */
import Image from 'next/image';
import React, { useEffect, useMemo, useState } from 'react';
import { useCookies } from 'react-cookie';
import { useForm } from 'react-hook-form';

import ConfirmDirectorDetails from '@/components/ConfirmDirectorDetails';
import DirectorDetailsModal from '@/components/director-details-modal';
import FormWrapper from '@/components/formWrapper';
import GstSvg from '@/public/gst.svg';
import {
  DirectorDetailsScreenText,
  OnBoardingCardBtnClass,
} from '@/utils/constants';
import type { OnBoardingProps } from '@/utils/interfaceConstants';

const DirectorDetails: React.FC<OnBoardingProps> = ({ data }) => {
  const [_, setCookie, removeCookie] = useCookies(['prevPgId']);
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

    const newArr = apiFields.map(({ label, type, fieldId, option }) => ({
      label,
      type,
      inputType: type,
      id: fieldId,
      placeholder: label,
      form: { required: `${label} is required` },
      span: 'two',
      options: option,
    }));

    setFields(newArr);
  }, [data?.payload?.page?.fields]);

  useEffect(() => {
    if (data?.payload?.prvPageId)
      setCookie('prevPgId', data?.payload?.prvPageId, { path: '/' });
    else removeCookie('prevPgId', { path: '/' });
  }, [data?.payload?.prvPageId]);

  useEffect(() => {
    if (!directors?.length) setFormModal(true);
  }, [directors]);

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

  return (
    <div className="z-[799]">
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
          />
        </>
      )}
    </div>
  );
};

export default DirectorDetails;
