/* eslint-disable no-nested-ternary */
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

import ButtonForUpload from '@/components/ButtonForUpload';
import FormWrapper from '@/components/formWrapper';
import Loader from '@/components/loader';
import TextInfo from '@/components/textInfo';
import useNewHttp from '@/hooks/useNewHttp';
import useWindowDimesions from '@/hooks/useWindowDimensions';
import LockScreen from '@/public/lockScreen.svg';
import UploadSvg from '@/public/upload.svg';
import {
  DELETE_DOC_URL,
  DOC_UPLOAD_URL,
  NET_BANKING,
  REFRESH_TOKEN_V1,
  USER_PROFILE_SAVE,
} from '@/utils/APIConstant';
import { FileUploadApi } from '@/utils/apiUtils';
import {
  BankDetailsScreenText,
  BankStatements,
  CookieNames,
  OnBoardingCardBtnClass,
} from '@/utils/constants';
import { callFlutterHandlers, RefreshAuthToken } from '@/utils/helper';
import type { OnBoardingProps } from '@/utils/interfaceConstants';
import { attachParams } from '@/utils/urlHelper';

const Toggle = ({ values, onChange, value }) => {
  return (
    <div className="mb-6 mt-10 flex items-center gap-5">
      {values?.map((ele, i) => {
        return (
          <span key={i} className="whitespace-nowrap">
            <input
              type="radio"
              checked={value === ele}
              name="ownership"
              id={ele.id}
              onChange={() => onChange(ele)}
              className="mr-2 cursor-pointer"
            />
            <label
              htmlFor={ele}
              className={`text-xs ${ele === 'Netbanking' ? 'mr-7' : ''} ${
                ele === value ? 'text-blue-800' : 'text-gray-c7'
              }`}
            >
              {ele}
            </label>
          </span>
        );
      })}
    </div>
  );
};

const BankDetails: React.FC<OnBoardingProps> = ({ data }) => {
  const router = useRouter();
  const [cookies, setCookie, removeCookie] = useCookies(CookieNames);
  const { isDesktopView } = useWindowDimesions();
  const [toggleData, setToggleData] = useState([
    'Netbanking',
    'Upload bank statment',
  ]);
  const [fileUploadLoader, setFileUploadLoader] = useState(false);
  const [toggleValue, setToggleValue] = useState('Upload bank statment');
  const [form, setForm] = useState(BankStatements);
  const [errorSendReq, loader, sendPostRequest] = useNewHttp();
  const [errorNetBankingReq, loaderNetBanking, sendNetBankingReq] =
    useNewHttp();
  const [errorDeleteReq, loadingDeleteReq, sendDeleteReq] = useNewHttp();
  const [file, setFile] = useState<null | File>(null);
  const [filePassword, setFilePassword] = useState('');

  const loading =
    loader || loaderNetBanking || fileUploadLoader || loadingDeleteReq;

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
    setFocus,
    reset,
    getValues,
    clearErrors,
  } = useForm();

  async function getPostRes(data: any) {
    const newArr = [...form]?.map((ele) => {
      ele.files = [];
      return ele;
    });
    setForm([...newArr]);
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

  const submitHandler = async (submitData: any) => {
    if (!form?.[0]?.files?.length) {
      toast.error('Upload bank statement');
      return;
    }

    const body = {
      documents: form?.[0]?.files?.length ? form?.[0]?.files : [],
      staticPageRes: {
        txnId: router?.query?.txnId,
        status: router?.query?.status,
      },
      data: null,
      pageId: data?.payload?.pageId,
      pageCategory: data?.payload?.page?.category,
      refId: submitData?.payload?.refId || null,
      prvPageId: data?.payload?.page?.prvPageId,
    };

    sendPostRequest?.(
      `${USER_PROFILE_SAVE}${cookies?.profileId || cookies?.userId}`,
      'POST',
      body,
      getPostRes
    );
  };

  const fileUploadHandeler = async (inputFile: File) => {
    const newFile = inputFile || file;

    const formData = new FormData();
    formData.append('file', newFile);
    formData.append('docType', 'BANK_STATEMENT');
    formData.append('password', filePassword);

    const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50 MB

    if (newFile && newFile.size > MAX_FILE_SIZE) {
      toast.error('File size should not exceed 50 MB');
      const newArr = [...form]?.map((ele) => {
        return { ...ele, passwordOption: false };
      });
      setForm([...newArr]);
      // e.target.value = '';
      return;
    }

    if (newFile && newFile.size < MAX_FILE_SIZE) {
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

        const newArr = [...form]?.map((ele) => {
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
        });
        setForm([...newArr]);
      } catch (e) {
      } finally {
        setFileUploadLoader(false);
        const newArr = [...form]?.map((ele) => {
          return { ...ele, passwordOption: false };
        });
        setForm([...newArr]);
      }
    }
  };

  const onFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputFile = e.target.files?.[0];
    setFile(inputFile);
    if (inputFile) {
      const reader = new FileReader();
      reader.readAsArrayBuffer(inputFile);
      reader.onload = function () {
        const files = new Blob([reader.result], { type: 'application/pdf' });
        files.text().then(async (x) => {
          const openmodal = x.includes('Encrypt');

          if (openmodal === true) {
            const newArr = [...form]?.map((ele) => {
              return { ...ele, passwordOption: true };
            });
            setForm([...newArr]);
          } else {
            fileUploadHandeler(inputFile);
          }
        });
      };
    }
  };

  async function getNetBankingRes(netBankingData: any) {
    if (netBankingData?.errorMessage) {
      toast.error(netBankingData?.errorMessage);
      setFileUploadLoader(false);
      return;
    }
    if (netBankingData?.payload?.success === false) {
      toast.error(netBankingData?.payload?.errorMsg);
      setFileUploadLoader(false);
      return;
    }
    if (netBankingData?.payload?.success === true) {
      const newWindow = window.open(
        netBankingData?.payload?.redirectUrl,
        '_blank'
      );

      const checkWindowClosed = setInterval(() => {
        if (newWindow?.closed) {
          clearInterval(checkWindowClosed);
          setFileUploadLoader(false);
        }
      }, 500);
    }
    // submitHandler(netBankingData);
  }

  const fetchHandeler = () => {
    if (loading) return;
    if (router?.query?.txnId === '' || router?.query?.status || '') return;
    setFileUploadLoader(true);
    sendNetBankingReq?.(
      `${NET_BANKING}${cookies?.profileId || cookies?.userId}`,
      'GET',
      null,
      getNetBankingRes
    );
  };

  const fileDeleteHandeler = (documentId: string) => {
    setFileUploadLoader(true);

    const getUrl = attachParams(DELETE_DOC_URL, {
      id: documentId,
      uid: cookies?.profileId || cookies?.userId,
    });
    async function getRes() {
      const newArr = [...form].map((ele) => {
        const newFiles = ele.files?.map((item) => {
          if (item.id === documentId) {
            return { ...item, deleted: true };
          }
          return item;
        });

        ele.name = '';
        ele.fileId = '';
        ele.relativeUrl = '';
        ele.files = newFiles?.filter((item) => !item.deleted);
        return ele;
      });

      setForm([...newArr]);
      setFileUploadLoader(false);
    }
    sendDeleteReq?.(getUrl.href, 'DELETE', null, getRes);
  };

  useEffect(() => {
    if (!router?.isReady) return;

    if (!router?.query?.status) return;

    if (router?.query?.status === 'false') {
      toast.error(
        'Unable to fetch bank statement at the moment. Please try again later.'
      );
    } else submitHandler();
  }, [router.isReady]);

  const commonElements = () => {
    return (
      <>
        <TextInfo
          img={LockScreen}
          alt="LockScreen"
          text={BankDetailsScreenText.securityText}
          classNName="m"
        />
        <Toggle
          values={toggleData}
          onChange={(val) => setToggleValue(val)}
          value={toggleValue}
        />
        {/* <ToggleBtn
          className="mb-6 mt-10"
          toggleText={toggleData}
          onChange={setToggleValue}
          value={toggleValue}
          mainClass={'!w-64'}
        /> */}
        {toggleValue === 'Netbanking' ? (
          <ButtonForUpload
            btnName={'Fetch bank statement'}
            btnImg={UploadSvg}
            btnClass="ml-2 rounded-sm !mb-4"
            btnType={'primary'}
            onClick={fetchHandeler}
          />
        ) : (
          <FormWrapper
            btnText={'Proceed'}
            form={form}
            errors={errors}
            register={register}
            handleSubmit={handleSubmit}
            watch={watch}
            submitHandler={submitHandler}
            setValue={setValue}
            btnClass={`${OnBoardingCardBtnClass} !right-0 bottom-[11%]`}
            btnDivClass={'!h-[37vh]'}
            setFocus={setFocus}
            onFileChange={onFileChange}
            fileDeleteHandeler={fileDeleteHandeler}
            btnType={'primary'}
            formBtn={true}
            setFilePassword={setFilePassword}
            password={filePassword}
            fileUploadHandeler={fileUploadHandeler}
            clearErrors={clearErrors}
            getValues={getValues}
          />
        )}
      </>
    );
  };

  return (
    <div className="relative">
      {loading && (
        <div className="absolute left-2/4 top-1/3">
          <Loader />
        </div>
      )}
      <div className={`${loading && 'opacity-40'} pb-10`}>
        {!isDesktopView ? (
          <div className="block sm:hidden">
            {/* <AuthMain
            img={BusinessSvg}
            eclipiseSvg={WelcomeEclipiseSvg}
            title={BankDetailsScreenText.title}
            subTitle={BankDetailsScreenText.subTitle}
            headerText={BankDetailsScreenText.headerText}
          > */}
            {commonElements()}
            {/* </AuthMain> */}
          </div>
        ) : (
          <>{commonElements()}</>
        )}
      </div>
    </div>
  );
};

export default BankDetails;
