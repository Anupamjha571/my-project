import React, { useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';
import { useForm } from 'react-hook-form';

import FormWrapper from '@/components/formWrapper';
import useNewHttp from '@/hooks/useNewHttp';
import useWindowDimesions from '@/hooks/useWindowDimensions';
import BusinessSvg from '@/public/business-img.svg';
import WelcomeEclipiseSvg from '@/public/welcome-eclipise.svg';
import { AuthMain } from '@/templates/AuthMain';
import { PAGE_CONSTANTS, USER_PROFILE_SAVE } from '@/utils/APIConstant';
import {
  BusinessDetailsScreenText,
  CookieNames,
  OnBoardingCardBtnClass,
} from '@/utils/constants';
import { attachParams } from '@/utils/urlHelper';

const BuisnessDetails = () => {
  const { isDesktopView } = useWindowDimesions();
  const [cookies] = useCookies(CookieNames);
  const [_, pageDataLoading, setPageDataGetReq] = useNewHttp();

  const [pageId, setPageId] = useState('');
  const [pageData, setPageData] = useState<any[]>([]);
  const [fieldsConstants, setFieldsConstants] = useState<any[]>([]);
  const [errorSendReq, sendLoader, sendPostRequest] = useNewHttp();

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
    setFocus,
    getValues,
    clearErrors,
  } = useForm();

  async function getPostRes(data: any) {
    console.log(data);
  }

  const submitHandler = async (data: any) => {
    const url = attachParams(USER_PROFILE_SAVE, {
      userProfileId: '67c93aa136bcd5670c5806cd',
      pageType: pageData?.pageType,
    });

    const body = {
      fieldValueMap: data,
    };

    sendPostRequest?.(url?.href, 'POST', body, getPostRes);
  };

  useEffect(() => {
    setPageId(cookies?.pageId);
  }, [cookies?.pageId]);

  async function getPageDataRes(data: any) {
    setPageData(data);
  }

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
        form: { required: `${label} is required` },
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
            title={BusinessDetailsScreenText.title}
            subTitle={BusinessDetailsScreenText.subTitle}
            headerText={BusinessDetailsScreenText.headerText}
          >
            <div>
              <FormWrapper
                btnText={'Proceed'}
                form={fieldsConstants}
                errors={errors}
                register={register}
                handleSubmit={handleSubmit}
                watch={watch}
                submitHandler={submitHandler}
                setValue={setValue}
                btnClass={`${OnBoardingCardBtnClass} bottom-[11%]`}
                btnDivClass={'h-[7vh]'}
                setFocus={setFocus}
                clearErrors={clearErrors}
                getValues={getValues}
              />
            </div>
            <div className="mt-2 flex items-center justify-center gap-2">
              <p className="text-xs font-normal text-[#244CA1]">
                Skip this step
              </p>
            </div>
          </AuthMain>
        </div>
      ) : (
        <div>
          <FormWrapper
            btnText={'Proceed'}
            form={fieldsConstants}
            errors={errors}
            register={register}
            handleSubmit={handleSubmit}
            watch={watch}
            submitHandler={submitHandler}
            setValue={setValue}
            btnClass={`${OnBoardingCardBtnClass} bottom-[11%]`}
            btnDivClass={'h-[7vh]'}
            setFocus={setFocus}
            clearErrors={clearErrors}
            getValues={getValues}
          />
        </div>
      )}
    </>
  );
};

export default BuisnessDetails;
