import type { GetServerSidePropsContext } from 'next';
import Head from 'next/head';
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
import CKyc from '@/components/pages/c-kyc';
import DirectorDetails from '@/components/pages/director-details.tsx';
import ESign from '@/components/pages/e-sign';
import KfsSign from '@/components/pages/kfs-sign';
import KycDetails from '@/components/pages/kyc-details';
import LoiSummary from '@/components/pages/loi-summary';
import MandateSign from '@/components/pages/mandate-sign';
import PreKyc from '@/components/pages/pre-kyc';
import ProcessingFees from '@/components/pages/processing-fees';
import SuccessCard from '@/components/pages/success';
import useNewHttp from '@/hooks/useNewHttp';
import useWindowDimesions from '@/hooks/useWindowDimensions';
import BusinessSvg from '@/public/business-img.svg';
import WelcomeEclipiseSvg from '@/public/welcome-eclipise.svg';
import { AuthMain } from '@/templates/AuthMain';
import MainForDesktop from '@/templates/MainForDesktop';
import {
  DELETE_DOC_URL,
  DOC_UPLOAD_URL,
  GET_PAGE,
  PIN_CODE,
  REFRESH_TOKEN_V1,
  USER_PROFILE_SAVE,
  VALIDATE_GST,
} from '@/utils/APIConstant';
import { FileUploadApi } from '@/utils/apiUtils';
import {
  AddressConstants,
  BankAccountConstants,
  CookieNames,
  KycConstantTest,
  META_TITLE,
  OnBoardingCardBtnClass,
  OnBoardingDetailsScreenText,
  VerificationText,
} from '@/utils/constants';
import {
  callFlutterHandlers,
  disableField,
  fetchWithAuth,
  formatObBoardingBody,
  parseCookies,
  RefreshAuthToken,
} from '@/utils/helper';
import type { OnBoardingProps } from '@/utils/interfaceConstants';
import { attachParams } from '@/utils/urlHelper';

import BankDetails from './bank-details';
import GstDetails from './gst-details';
import ItrDetails from './itr-details';
import ReviewScreen from './review-screen';

function formatDate(inputDate: string) {
  const input = inputDate;
  const [day, month, year] = input.split(/[/-]/);
  const formatted = `${year}-${month}-${day}`;
  return formatted;
}

const Onboarding: React.FC<OnBoardingProps> = ({ data }) => {
  const router = useRouter();
  const pinCodeRef = useRef('');
  const initialPinRef = useRef('');
  const initialGstRef = useRef('');
  const gstRef = useRef('');

  const { isDesktopView } = useWindowDimesions();
  const [cookies, setCookie, removeCookie] = useCookies(CookieNames);
  const [fields, setFields] = useState([]);
  const [errorSendReq, loader, sendPostRequest] = useNewHttp();
  const [errorGetPincode, loadingPinCode, sendGetPincodeReq] = useNewHttp();
  const [fileUploadLoader, setFileUploadLoader] = useState(false);
  const [allFiles, setAllFiles] = useState([]);
  const [kycErrors, setKycErrors] = useState<string[]>(
    KycConstantTest.Required_doc
  );
  const [gstApiRes, setGstApiRes] = useState(null);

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
    if (data?.payload?.profileId)
      setCookie('profileId', data?.payload?.profileId, { path: '/' });

    if (data?.payload?.product === 'AGRO') {
      window.location.href = `${
        process.env.NEXT_PUBLIC_MERCHANT_V1
      }/auth?token=${cookies?.token}&userId=${
        cookies?.profileId || cookies?.userId
      }&refreshToken=${cookies?.refreshToken}&version=${
        cookies?.version
      }&route=/farmer-details&source=${cookies?.source || ''}&mobile=${
        cookies?.mobile
      }`;
    }

    if (data?.payload?.product === 'CASH_ADVANCE') {
      const route = isDesktopView ? 'use-limit' : '/';
      window.location.href = `${
        process.env.NEXT_PUBLIC_MERCHANT_V1
      }/auth?token=${cookies?.token}&userId=${
        data?.payload?.profileId
      }&version=${
        cookies?.version
      }&route=${route}&productType=CASH_ADVANCE&refreshToken=${
        cookies?.refreshToken
      }&source=${cookies?.source || ''}&mobile=${cookies?.mobile}`;
      return;
    }
    if (data?.payload?.page?.category === undefined) router.push('/');
    return;

    window.location.href = `${process.env.NEXT_PUBLIC_MERCHANT_V1}/auth?token=${
      cookies?.token
    }&userId=${cookies?.profileId || cookies?.userId}&version=${
      cookies?.version
    }&route=/`;
  }, [
    data?.payload?.page?.category,
    cookies,
    isDesktopView,
    data?.payload?.profileId,
  ]);

  const renderComponent = () => {
    const category = data?.payload?.page?.category?.toLowerCase();
    if (process.env.NODE_ENV === 'development') console.log(data?.payload);

    if (category?.includes('kycdetail') && data?.payload?.staticPageRes?.length)
      return <PreKyc data={data} />;

    if (
      category?.includes('kycdetail') &&
      !data?.payload?.digioKycResponse &&
      !data?.payload?.staticPageRes?.length
    ) {
      return (
        <KycDetails data={data} allFiles={allFiles} setAllFiles={setAllFiles} />
      );
    }

    if (category?.includes('promoter')) {
      return <DirectorDetails data={data} />;
    }

    switch (data?.payload?.page?.category) {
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
        return <BankAccountDetails data={data} />;
      case 'MandateSignUrl':
        return <MandateSign data={data} />;
      case 'ProcessingFee':
        return <ProcessingFees data={data} />;
      case 'KycDetail':
        return <CKyc data={data} />;
      default:
        return null;
    }
  };

  useEffect(() => {
    const apiFields = data?.payload?.page?.fields;

    if (!apiFields?.length) return;

    const newArr = apiFields
      ?.filter((ele) => !ele?.hidden)
      ?.flatMap(
        ({ label, type, fieldId, option, disabled, placeholder, ...rest }) => {
          switch (type) {
            case 'address':
              return [
                {
                  inputType: 'heading',
                  label,
                  span: 'one',
                },
                ...AddressConstants,
              ];
            case 'bank':
              return [
                {
                  inputType: 'heading',
                  label,
                  span: 'one',
                },
                ...BankAccountConstants,
              ];
            default:
              return [
                {
                  label,
                  type,
                  inputType: type,
                  id: fieldId || rest?.id,
                  placeholder,
                  form: {
                    required:
                      type === 'checkbox'
                        ? 'consent is required'
                        : type === 'file' && rest?.value?.length
                        ? false
                        : rest?.mandatory
                        ? `${label} is required`
                        : false,
                  },
                  span:
                    type === 'radio' ||
                    type === 'heading' ||
                    type === 'file' ||
                    type === 'checkbox' ||
                    type === 'card'
                      ? 'one'
                      : 'two',
                  options: option,
                  disable: disabled,
                  files: type === 'file' ? rest?.value : [],
                  docType: rest?.docType,
                  docCount: rest?.docCount,
                  minCount: rest?.minCount,
                  regex: rest?.regex ? new RegExp(rest?.regex) : '',
                  regexMessage: rest?.regexMessage || '',
                  accept: rest?.accept || '',
                  isFieldOptional: rest?.isOptional || '',
                  values: type === 'card' ? rest?.value : {},
                },
              ];
          }
        }
      );

    const kycDocValues = apiFields
      ?.filter((ele) => {
        if (
          ele?.fieldId?.toLowerCase()?.includes('pan_') ||
          ele?.fieldId?.toLowerCase()?.includes('aadhar_') ||
          ele?.fieldId?.toLowerCase()?.includes('selfie_')
        )
          return ele;
      })
      ?.map((ele) => ele?.value);

    const singleKycDocArr = [
      ...(kycDocValues?.[0]?.length ? kycDocValues[0] : []),
      ...(kycDocValues?.[1]?.length ? kycDocValues[1] : []),
      ...(kycDocValues?.[2]?.length ? kycDocValues[2] : []),
    ];

    if (singleKycDocArr?.length) setAllFiles(singleKycDocArr);

    const values = apiFields.reduce((acc, { fieldId, value }) => {
      acc[fieldId] = value;

      if (fieldId?.includes('incorporationdate') && value) {
        const formatedDate = formatDate(value);
        acc[fieldId] = formatedDate;
      }

      return acc;
    }, {});

    const AddressValues = Object.entries(values || {}).filter(([key]) =>
      key.toLowerCase().includes('address')
    );
    setTimeout(
      () =>
        reset({
          ...values,
          addressLine1: AddressValues?.[0]?.[1]?.addressLine1,
          addressLine2: AddressValues?.[0]?.[1]?.addressLine2,
          addessLine3: AddressValues?.[0]?.[1]?.addressLine3,
          city: AddressValues?.[0]?.[1]?.city,
          state: AddressValues?.[0]?.[1]?.state,
          pincode: AddressValues?.[0]?.[1]?.pincode,
        }),
      0
    );
    setFields(newArr);
  }, [data?.payload?.page?.fields, reset]);

  useEffect(() => {
    if (data?.payload?.product)
      setCookie('productType', data?.payload?.product, { path: '/' });
    if (data?.payload?.prvPageId && data?.payload?.prePageEnable)
      setCookie('prevPgId', data?.payload?.prvPageId, { path: '/' });
    else removeCookie('prevPgId', { path: '/' });
  }, [data?.payload?.prvPageId, data?.payload?.product]);

  async function getPostRes(apiRes: any) {
    if (apiRes?.payload?.nextPageId) {
      await router.replace({
        pathname: `/on-boarding`,
        query: { pageId: apiRes?.payload?.nextPageId || '' },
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

      const documents = fields
        ?.filter((ele) => {
          if (ele?.files?.length) return ele;
        })
        ?.map((ele) => {
          const res = {
            [ele?.id]: ele?.files,
          };
          return res;
        })
        ?.reduce((acc, curr) => {
          return { ...acc, ...curr };
        }, {});

      const kycDocs: Record<string, any[]> = {};

      if (allFiles?.length) {
        Object.keys(updatedObject || {}).forEach((key) => {
          const matchedDocs = allFiles.filter((doc) => {
            return doc?.docType
              ?.toLowerCase()
              .includes(key?.toLowerCase()?.split('_')?.[1]);
          });

          if (matchedDocs.length > 0) {
            kycDocs[key] = matchedDocs;
          }
        });
      }

      const body = {
        data: {
          ...(updatedObject || {}),
          ...(documents || {}),
          ...(allFiles?.length ? kycDocs : []),
        },
        pageId: data?.payload?.pageId,
        pageCategory: data?.payload?.page?.category,
        prvPageId: data?.payload?.page?.prvPageId,
        staticPageRes: gstApiRes,
      };

      // const kycFields = fields?.filter((ele) => {
      //   if (
      //     (ele?.id?.includes('kyc_aadhar') ||
      //       ele?.id?.includes('kyc_selfie') ||
      //       ele?.id?.includes('kyc_pan')) &&
      //     ele?.type === 'file'
      //   )
      //     return ele;
      // });

      // return;

      sendPostRequest?.(
        `${USER_PROFILE_SAVE}${cookies?.profileId || cookies?.userId}`,
        'POST',
        body,
        getPostRes
      );
    },
    [loader, fields, data, cookies, sendPostRequest, getPostRes]
  );

  const onSkipHandeler = useCallback(
    (skipPage: boolean) => {
      if (loader) return;

      const body = {
        data: null,
        pageId: data?.payload?.pageId,
        pageCategory: data?.payload?.page?.category,
        prvPageId: data?.payload?.page?.prvPageId,
        skipPage,
      };

      sendPostRequest?.(
        `${USER_PROFILE_SAVE}${cookies?.profileId || cookies?.userId}`,
        'POST',
        body,
        getPostRes
      );
    },
    [loader, fields, data, cookies, sendPostRequest, getPostRes]
  );

  useEffect(() => {
    const entries = Object.entries(filedValues);

    // --- Initial Setup (pincode & gst) ---
    if (!initialPinRef.current) {
      initialPinRef.current = entries.find(([key]) =>
        key.includes('pincode')
      )?.[1];
    }

    if (!initialGstRef.current) {
      initialGstRef.current = entries.find(([key]) => key.includes('gst'))?.[1];
    }

    // --- Handle Pincode Logic ---
    const pincodeEntry = entries.find(
      ([key, value]) => key.includes('pincode') && String(value)?.length === 6
    );

    const name = entries.find(
      ([key, value]) => key.includes('name') && String(value)?.length === 6
    );

    if (pincodeEntry) {
      const [pinKey, pinValue] = pincodeEntry;

      if (
        pinValue !== initialPinRef.current &&
        pinValue !== pinCodeRef.current
      ) {
        pinCodeRef.current = pinValue;

        sendGetPincodeReq?.(
          `${PIN_CODE}${pinValue}`,
          'GET',
          null,
          (apiData) => {
            const updatedValues = { ...filedValues };

            Object.keys(filedValues).forEach((k) => {
              if (k.includes('city')) {
                updatedValues[k] = apiData?.payload?.division;
              } else if (k.includes('state')) {
                updatedValues[k] = apiData?.payload?.state;
              }
            });

            reset(updatedValues);
          }
        );
      }
    }

    // --- Handle GST Logic ---
    const gstEntry = entries.find(
      ([key, value]) =>
        key.includes('gst') &&
        !key.includes('certificate') &&
        !key.includes('card') &&
        String(value)?.length === 15
    );

    if (gstEntry) {
      const [gstKey, gstValue] = gstEntry;

      if (
        (gstValue !== initialGstRef.current && gstValue !== gstRef.current) ||
        gstRef.current === ''
      ) {
        gstRef.current = gstValue;

        sendGetPincodeReq?.(
          `${VALIDATE_GST}${gstValue?.toUpperCase()}&name=${name || ''}`,
          'GET',
          null,
          (apiData) => {
            if (apiData?.errorCode === 429) {
              setError(gstKey, {
                type: 'custom',
                message: apiData?.appErrorTitle,
              });
              return;
            }

            const updatedValues = { ...filedValues };

            if (apiData?.errorMessage) {
              setError(gstKey, {
                type: 'custom',
                message: apiData?.errorMessage,
              });
              return;
            }

            if (apiData?.payload?.gstInStatus === 'Cancelled') {
              setError(gstKey, {
                type: 'custom',
                message: 'GST status cancelled',
              });
              return;
            }

            if (apiData?.payload?.valid === false) {
              setError(gstKey, {
                type: 'custom',
                message: 'Wrong GST provided',
              });
              return;
            }

            if (apiData?.payload?.nameMatched === false && name) {
              setError(gstKey, {
                type: 'custom',
                message: 'Business name does not match the GST no.',
              });
              return;
            }
            clearErrors(gstKey);
            let newFields = [...fields];
            if (apiData?.payload?.valid === true) {
              Object.keys(filedValues).forEach((k) => {
                if (k?.toLowerCase().includes('pan_')) {
                  newFields = disableField(newFields, true, k);
                  updatedValues[k] = gstValue.slice(2, 12);
                } else if (k?.toLowerCase().includes('name'?.toLowerCase())) {
                  newFields = disableField(newFields, true, k);
                  updatedValues[k] =
                    apiData?.payload?.tradeName ||
                    apiData?.payload?.trade_name ||
                    apiData?.payload?.legalName ||
                    apiData?.payload?.legal_name;
                } else if (
                  k?.toLowerCase().includes('businesstype') ||
                  k?.toLowerCase().includes('companytype') ||
                  k?.toLowerCase().includes('company_type') ||
                  k?.toLowerCase().includes('business_type')
                ) {
                  const businessType =
                    apiData?.payload?.constitutionOfBusiness?.toLowerCase() ??
                    apiData?.payload?.constitution_of_business?.toLowerCase() ??
                    apiData?.payload?.businessType?.toLowerCase();

                  // newFields = disableField(newFields, true, k);
                  updatedValues[k] = businessType;
                } else if (k?.toLowerCase().includes('incorporationdate')) {
                  const input = apiData?.payload?.dateOfRegistration;
                  const formatted = formatDate(input);
                  updatedValues[k] = formatted;
                }
              });
            }
            setGstApiRes(apiData?.payload);
            setFields([...newFields]);
            toast.success(`GST ${VerificationText}`);
            reset(updatedValues);
          }
        );
      }
    } else {
      setGstApiRes(null);
    }
  }, [filedValues]);

  useEffect(() => {
    if (fields?.length) {
      setFocus(fields?.[0]?.id);
    }
  }, [fields?.length, setFocus]);

  const onFileChange = async (
    e: React.ChangeEvent<HTMLInputElement>,
    docType: string,
    id: string
  ) => {
    const formData = new FormData();
    formData.append('file', e?.target?.files[0]);
    formData.append('docType', docType);

    const file = e.target.files?.[0];
    const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50 MB

    if (file && file.size > MAX_FILE_SIZE) {
      toast.error('File size should not exceed 50 MB');
      e.target.value = '';
      return;
    }

    if (file && file.size < MAX_FILE_SIZE) {
      setFileUploadLoader(true);
      const docUploadUrl = attachParams(DOC_UPLOAD_URL, {
        userId: cookies?.profileId || cookies?.userId,
      });
      try {
        const makeRequest = async (authToken?: string | null) => {
          const resp = FileUploadApi(
            docUploadUrl.href,
            'POST',
            {
              Authorization: authToken
                ? `Bearer ${authToken}`
                : `Bearer ${cookies?.token}`,
              did: '05080095516537368704280141537360914412301668593416629',
              bn: '1',
              os: 'webos',
              dt: 'browser',
              // Version: '2.0',
            },
            formData
          );
          return resp;
        };
        const rawRes = makeRequest();

        const res = await rawRes;
        if (res.status === 413) {
          toast.error('File too large');
          setFileUploadLoader(false);
          return;
        }
        if (res.status === 401) {
          if (window.flutter_inappwebview) {
            callFlutterHandlers({
              logout: true,
            });
            return;
          }
          const refreshed = await RefreshAuthToken(
            cookies?.token,
            cookies?.refreshToken,
            REFRESH_TOKEN_V1
          );
          if (refreshed?.access_token) {
            localStorage.setItem('token', refreshed.access_token);
            setCookie('token', refreshed.access_token, { path: '/' });
            setCookie('refreshToken', refreshed.refresh_token, { path: '/' });

            await makeRequest(refreshed.access_token);
          } else {
            CookieNames.forEach((cookie) => {
              removeCookie(cookie, { path: '/' });
            });
            router.replace('/login');
            return;
          }
        }
        const jsonRes = await res.json();

        const newArr = [...fields]?.map((ele) => {
          if (ele?.id === id) {
            const newFile = {
              userId: cookies.userId,
              id: jsonRes?.payload?.id,
              name: jsonRes?.payload?.name,
              url: jsonRes?.payload?.url,
              relativeUrl: jsonRes?.payload?.relativeUrl,
            };

            if (!Array.isArray(ele.files)) {
              ele.files = [];
            }

            ele.files.push(newFile);
            return ele;
          }
          return ele;
        });
        setFields([...newArr]);
      } catch (e) {
      } finally {
        setFileUploadLoader(false);
      }
    }
  };

  const fileDeleteHandeler = (documentId: string, fieldId: string) => {
    setFileUploadLoader(true);

    const getUrl = attachParams(DELETE_DOC_URL, {
      id: documentId,
      uid: cookies?.profileId || cookies?.userId,
    });
    async function getRes() {
      const newArr = [...fields].map((ele) => {
        if (ele?.id === fieldId) {
          const newFiles = ele?.files?.map((item) => {
            if (item.id === documentId) {
              return { ...item, deleted: true };
            }
            return item;
          });
          ele.name = '';
          ele.fileId = '';
          ele.relativeUrl = '';
          ele.files = newFiles?.filter((item) => !item.deleted);
        }
        return ele;
      });

      setFields([...newArr]);
      setFileUploadLoader(false);
    }
    sendPostRequest?.(getUrl.href, 'DELETE', null, getRes);
  };

  if (data?.payload?.page?.category === 'Success') {
    return <SuccessCard data={data} />;
  }

  return (
    <>
      <Head>
        <title>{META_TITLE.ON_BOARDING}</title>
      </Head>
      {isDesktopView ? (
        <MainForDesktop
          title={headings}
          loader={Boolean(loader || fileUploadLoader)}
        >
          {data?.payload?.allowSkip ? (
            <a
              onClick={() => onSkipHandeler(true)}
              className="mt-4 flex justify-end text-sm font-medium underline"
            >
              Skip
            </a>
          ) : (
            ''
          )}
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
                formBtn={true}
                onFileChange={onFileChange}
                fileDeleteHandeler={fileDeleteHandeler}
                setAllFiles={setAllFiles}
                allFiles={allFiles}
                setKycErrors={setKycErrors}
                kycErrors={kycErrors}
                clearErrors={clearErrors}
                getValues={getValues}
              />
            </div>
          )}
        </MainForDesktop>
      ) : (
        <>
          <AuthMain
            img={headings?.logo || BusinessSvg}
            eclipiseSvg={WelcomeEclipiseSvg}
            title={headings.headerText}
            subTitle={headings.subTitle}
            headerText={OnBoardingDetailsScreenText.headerText}
            onBack={() => {
              if (!data?.payload?.prvPageId) {
                window?.parent?.postMessage('close', '*');
                return;
              }

              router.push({
                pathname: '/on-boarding',
                query: { pageId: data?.payload?.prvPageId },
              });
            }}
          >
            {data?.payload?.allowSkip ? (
              <a
                onClick={() => onSkipHandeler(true)}
                className="flex justify-end text-sm font-medium underline"
              >
                Skip
              </a>
            ) : (
              ''
            )}
            {renderComponent() ? (
              renderComponent()
            ) : (
              <div
                className={`${(loader || fileUploadLoader) && 'opacity-25'}`}
              >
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
                  loader={Boolean(loader || fileUploadLoader)}
                  formBtn={true}
                  onFileChange={onFileChange}
                  fileDeleteHandeler={fileDeleteHandeler}
                  setAllFiles={setAllFiles}
                  allFiles={allFiles}
                  setKycErrors={setKycErrors}
                  kycErrors={kycErrors}
                  clearErrors={clearErrors}
                  getValues={getValues}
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
    userProfileId: cookies?.profileId || '',
    pageId: context.query?.pageId || '',
    pcId: cookies?.programId || '',
    accId: cookies?.userId || cookies?.accountId || '',
  });

  const data = await fetchWithAuth(url.href, cookies.token, context);

  console.log({ data: data?.props?.data, url: url.href, token: cookies.token });

  if (data?.props?.data?.payload?.product === 'AGRO') {
    return {
      redirect: {
        destination: `${process.env.NEXT_PUBLIC_MERCHANT_V1}/auth?token=${
          cookies?.token
        }&userId=${cookies?.userId}&refreshToken=${
          cookies?.refreshToken
        }&version=${cookies?.version}&route=/farmer-details&source=${
          cookies?.source || ''
        }&mobile=${cookies?.mobile}`,
        permanent: false,
      },
    };
  }

  return data;
}
