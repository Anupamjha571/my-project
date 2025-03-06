/* eslint-disable no-nested-ternary */
import Image from 'next/image';
import React, { useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';
import { useForm } from 'react-hook-form';

import ConfirmDirectorDetails from '@/components/ConfirmDirectorDetails';
import DirectorDetailsModal from '@/components/director-details-modal';
import FormWrapper from '@/components/formWrapper';
import useNewHttp from '@/hooks/useNewHttp';
import useWindowDimesions from '@/hooks/useWindowDimensions';
import BusinessSvg from '@/public/business-img.svg';
import GstSvg from '@/public/gst.svg';
import WelcomeEclipiseSvg from '@/public/welcome-eclipise.svg';
import { AuthMain } from '@/templates/AuthMain';
import { PAGE_CONSTANTS } from '@/utils/APIConstant';
import {
  DirectorDetailsConstants,
  DirectorDetailsScreenText,
  OnBoardingCardBtnClass,
} from '@/utils/constants';

const DirectorDetails = () => {
  const [cookies] = useCookies('pageId');
  const { isDesktopView } = useWindowDimesions();
  const [pageId, setPageId] = useState('');
  const [pageData, setPageData] = useState<any[]>([]);
  const [_, pageDataLoading, setPageDataGetReq] = useNewHttp();
  const [fieldsConstants, setFieldsConstants] = useState<any[]>([]);
  const [isConfirmDirectorDetails, setIsConfirmDirectorDetails] =
    useState(false);
  const [formModal, setFormModal] = useState(true);
  const [directors, setDirectors] = useState([]);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = useForm();

  const submitHandler = async (data: any) => {
    setIsConfirmDirectorDetails(true);
    console.log(data);
    setDirectors([...directors, data]);
    setFormModal(false);
  };

  async function getPageDataRes(data: any) {
    setPageData(data);
  }

  useEffect(() => {
    setPageId(cookies?.pageId);
  }, [cookies?.pageId]);

  useEffect(() => {
    const fetchPageData = async () => {
      try {
        await setPageDataGetReq?.(
          `${PAGE_CONSTANTS}${pageId}`,
          'GET',
          null,
          getPageDataRes
        );
      } catch (error) {
        console.error('Error fetching sidebar data:', error);
      }
    };

    if (pageId && pageData?.length === 0) {
      fetchPageData();
    }
  }, [pageId, pageData.length]);

  useEffect(() => {
    if (!pageData?.fields?.length) return;

    setFieldsConstants(
      pageData?.fields?.map(({ label, type, fieldId }) => ({
        label,
        type,
        inputType: type,
        id: fieldId,
        placeholder: label,
        form: { required: true },
        span: 'two',
      }))
    );
  }, [pageData]);

  return (
    <>
      {!isDesktopView ? (
        <div className="block sm:hidden">
          <AuthMain
            img={BusinessSvg}
            eclipiseSvg={WelcomeEclipiseSvg}
            title={DirectorDetailsScreenText.title}
            subTitle={DirectorDetailsScreenText.subTitle}
            headerText={DirectorDetailsScreenText.headerText}
          >
            <div className="mt-5">
              <FormWrapper
                btnText={DirectorDetailsScreenText.btnText}
                form={DirectorDetailsConstants}
                errors={errors}
                register={register}
                handleSubmit={handleSubmit}
                watch={watch}
                submitHandler={submitHandler}
                setValue={setValue}
                btnClass={OnBoardingCardBtnClass}
                btnDivClass={'h-[7vh]'}
              />
            </div>
            <div className="mt-2 flex items-center justify-center gap-2">
              <p className="text-xs font-normal text-[#244CA1]">
                Skip this step
              </p>
            </div>
          </AuthMain>
        </div>
      ) : isConfirmDirectorDetails ? (
        <>
          {directors?.map((ele, i) => (
            <ConfirmDirectorDetails key={i} />
          ))}
        </>
      ) : (
        <div className="z-[799]">
          {formModal ? (
            <DirectorDetailsModal>
              <div className="relative m-auto overflow-y-auto">
                <div className="rounded-t-lg bg-white-0">
                  <div className="mb-5 flex items-center justify-between gap-24">
                    <div className="flex flex-col gap-2">
                      <h1 className="text-2xl font-medium text-black-1000">
                        {'GST Details'}
                      </h1>
                      <h4 className="text-sm font-normal text-black-c1">
                        {'Provide your gst number'}
                      </h4>
                    </div>
                    <Image src={GstSvg} alt="GstSvg" />
                  </div>
                  <FormWrapper
                    btnText={DirectorDetailsScreenText.btnText}
                    form={DirectorDetailsConstants}
                    errors={errors}
                    register={register}
                    handleSubmit={handleSubmit}
                    watch={watch}
                    submitHandler={submitHandler}
                    setValue={setValue}
                    btnClass={OnBoardingCardBtnClass}
                    btnDivClass={'h-[7vh]'}
                  />
                </div>
              </div>
            </DirectorDetailsModal>
          ) : null}
        </div>
      )}
    </>
  );
};

export default DirectorDetails;
