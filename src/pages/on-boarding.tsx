import type { GetServerSidePropsContext } from 'next';
import { useRouter } from 'next/router';
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { useCookies } from 'react-cookie';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

import FormWrapper from '@/components/formWrapper';
import BankAccountDetails from '@/components/pages/bank-account-details';
import DirectorDetails from '@/components/pages/director-details.tsx';
import ESign from '@/components/pages/e-sign';
import KfsSign from '@/components/pages/kfs-sign';
import LoiSummary from '@/components/pages/loi-summary';
import MandateSign from '@/components/pages/mandate-sign';
import ProcessingFees from '@/components/pages/processing-fees';
import useNewHttp from '@/hooks/useNewHttp';
import useWindowDimesions from '@/hooks/useWindowDimensions';
import BusinessSvg from '@/public/business-img.svg';
import WelcomeEclipiseSvg from '@/public/welcome-eclipise.svg';
import { AuthMain } from '@/templates/AuthMain';
import MainForDesktop from '@/templates/MainForDesktop';
import { GET_PAGE, PIN_CODE, USER_PROFILE_SAVE } from '@/utils/APIConstant';
import {
  AddressConstants,
  BankAccountConstants,
  CookieNames,
  OnBoardingCardBtnClass,
  OnBoardingDetailsScreenText,
} from '@/utils/constants';
import {
  fetchWithAuth,
  formatObBoardingBody,
  parseCookies,
} from '@/utils/helper';
import type { OnBoardingProps } from '@/utils/interfaceConstants';
import { attachParams } from '@/utils/urlHelper';

import BankDetails from './bank-details';
import GstDetails from './gst-details';
import ItrDetails from './itr-details';
import ReviewScreen from './review-screen';

const Onboarding: React.FC<OnBoardingProps> = ({ data }) => {
  const router = useRouter();
  const pinCodeRef = useRef('');
  const initialPinRef = useRef('');
  const { isDesktopView } = useWindowDimesions();
  const [cookies, setCookie, removeCookie] = useCookies(CookieNames);
  const [fields, setFields] = useState([]);
  const [errorSendReq, loader, sendPostRequest] = useNewHttp();
  const [errorGetPincode, loadingPinCode, sendGetPincodeReq] = useNewHttp();

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
    reset,
    setFocus,
  } = useForm();
  const filedValues = watch();

  const headings = useMemo(
    () => ({
      headerText: data?.payload?.page?.heading?.title,
      subTitle: data?.payload?.page?.heading?.subTitle,
    }),
    [data]
  );

  const renderComponent = () => {
    console.log(data?.payload);

    switch (data?.payload?.page?.category) {
      case 'Promoter':
        return <DirectorDetails data={data} />;
      case 'BankStatement':
        return <BankDetails data={data} />;
      case 'Itr':
        return <ItrDetails data={data} />;
      case 'Gst':
        return <GstDetails data={data} />;
      case 'Review':
        return <ReviewScreen />;
      case 'LoiSummary':
        return <LoiSummary data={data} />;
      case 'KfsEsignUrl':
        return <KfsSign data={data} />;
      case 'LaEsignUrl':
        return <ESign data={data} />;
      case 'BankDetail':
        return <BankAccountDetails />;
      case 'MandateSignUrl':
        return <MandateSign data={data} />;
      case 'ProcessingFee':
        return <ProcessingFees data={data} />;
      default:
        return '';
    }
  };

  useEffect(() => {
    const apiFields = data?.payload?.page?.fields;

    if (!apiFields?.length) return;

    const newArr = apiFields?.flatMap(
      ({ label, type, fieldId, option, disabled }) => {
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
              disable: disabled,
            };
        }
      }
    );

    const values = apiFields.reduce((acc, { fieldId, value }) => {
      acc[fieldId] = value;
      return acc;
    }, {});

    reset(values);
    setFields(newArr);
  }, [data?.payload?.page?.fields]);

  useEffect(() => {
    if (data?.payload?.prvPageId && data?.payload?.prePageEnable)
      setCookie('prevPgId', data?.payload?.prvPageId, { path: '/' });
    else removeCookie('prevPgId', { path: '/' });
  }, [data?.payload?.prvPageId]);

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

  const submitHandler = useCallback(
    (submitData: any) => {
      if (loader) return;
      const updatedObject = formatObBoardingBody(submitData, fields);
      const body = {
        data: updatedObject,
        pageId: data?.payload?.page?.id,
        pageCategory: data?.payload?.page?.category,
      };

      sendPostRequest?.(
        `${USER_PROFILE_SAVE}${cookies?.userId}`,
        'POST',
        body,
        getPostRes
      );
    },
    [loader, fields, data, cookies, sendPostRequest, getPostRes]
  );

  useEffect(() => {
    // Store initial pincode only once (e.g., during update mode)
    if (!initialPinRef.current) {
      const initialPin = Object.entries(filedValues).find(([key]) =>
        key.includes('pincode')
      )?.[1];

      if (initialPin) {
        initialPinRef.current = initialPin;
      }
    }

    const entries = Object.entries(filedValues);

    for (const [key, value] of entries) {
      if (key.includes('pincode') && String(value)?.length === 6) {
        // Skip if value is same as initial prefilled one
        if (value === initialPinRef.current || pinCodeRef.current === value)
          return;

        pinCodeRef.current = value;

        sendGetPincodeReq?.(`${PIN_CODE}${value}`, 'GET', null, (apiData) => {
          const updatedValues = { ...filedValues };

          Object.keys(filedValues).forEach((k) => {
            if (k.includes('city')) {
              updatedValues[k] = apiData?.payload?.division;
            } else if (k.includes('state')) {
              updatedValues[k] = apiData?.payload?.state;
            }
          });

          reset(updatedValues);
        });

        break;
      }
    }
  }, [filedValues]);
  return (
    <>
      {isDesktopView ? (
        <MainForDesktop title={headings} loader={Boolean(loader)}>
          {renderComponent() ? (
            renderComponent()
          ) : (
            <div className="mt-5">
              <FormWrapper
                btnText={'Proceed'}
                form={fields}
                errors={errors}
                register={register}
                handleSubmit={handleSubmit}
                watch={watch}
                submitHandler={submitHandler}
                setValue={setValue}
                setFocus={setFocus}
                btnClass={`${OnBoardingCardBtnClass} bottom-[11%]`}
                btnDivClass={'h-[7vh]'}
                btnType={'primary'}
                loader={Boolean(loader)}
              />
            </div>
          )}
        </MainForDesktop>
      ) : (
        <>
          <AuthMain
            img={BusinessSvg}
            eclipiseSvg={WelcomeEclipiseSvg}
            title={OnBoardingDetailsScreenText.title}
            subTitle={OnBoardingDetailsScreenText.subTitle}
            headerText={OnBoardingDetailsScreenText.headerText}
          >
            {renderComponent() ? (
              renderComponent()
            ) : (
              <div className="mt-5">
                <FormWrapper
                  btnText={'Proceed'}
                  form={fields}
                  errors={errors}
                  register={register}
                  handleSubmit={handleSubmit}
                  watch={watch}
                  submitHandler={submitHandler}
                  setValue={setValue}
                  setFocus={setFocus}
                  btnClass={`${OnBoardingCardBtnClass} bottom-[11%]`}
                  btnDivClass={'h-[7vh]'}
                  btnType={'primary'}
                  loader={Boolean(loader)}
                />
              </div>
            )}
          </AuthMain>
        </>
      )}
    </>
  );
};

export default Onboarding;

export async function getServerSideProps(context: GetServerSidePropsContext) {
  const cookies = parseCookies(context.req);

  const url = attachParams(GET_PAGE, {
    userProfileId: cookies?.userId,
    pageId: context.query?.pageId,
  });

  const data = await fetchWithAuth(url.href, '', context);

  return data;
}
