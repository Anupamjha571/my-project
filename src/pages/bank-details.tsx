/* eslint-disable no-nested-ternary */
import { useRouter } from 'next/router';
import React, { useState } from 'react';
import { useCookies } from 'react-cookie';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

import ButtonForUpload from '@/components/ButtonForUpload';
import FormWrapper from '@/components/formWrapper';
import Loader from '@/components/loader';
import TextInfo from '@/components/textInfo';
import ToggleBtn from '@/components/ToggleButton';
import useNewHttp from '@/hooks/useNewHttp';
import useWindowDimesions from '@/hooks/useWindowDimensions';
import LockScreen from '@/public/lockScreen.svg';
import UploadSvg from '@/public/upload.svg';
import {
  DOC_UPLOAD_URL,
  NET_BANKING,
  USER_PROFILE_SAVE,
} from '@/utils/APIConstant';
import { FileUploadApi } from '@/utils/apiUtils';
import {
  BankDetailsScreenText,
  BankStatements,
  CookieNames,
  OnBoardingCardBtnClass,
} from '@/utils/constants';
import type { OnBoardingProps } from '@/utils/interfaceConstants';
import { attachParams } from '@/utils/urlHelper';

const BankDetails: React.FC<OnBoardingProps> = ({ data }) => {
  const router = useRouter();
  const [cookies] = useCookies(CookieNames);
  const { isDesktopView } = useWindowDimesions();
  const [toggleData, setToggleData] = useState([
    'Netbanking',
    'Upload bank statment',
  ]);
  const [fileUploadLoader, setFileUploadLoader] = useState(false);
  const [toggleValue, setToggleValue] = useState(false);
  const [form, setForm] = useState(BankStatements);
  const [errorSendReq, loader, sendPostRequest] = useNewHttp();
  const [errorNetBankingReq, loaderNetBanking, sendNetBankingReq] =
    useNewHttp();

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
    setFocus,
    reset,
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
    const body = {
      documents: form?.[0]?.files?.length ? form?.[0]?.files : [],
      staticPageRes: submitData,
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

  const onFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const formData = new FormData();
    formData.append('file', e?.target?.files[0]);
    formData.append('docType', 'BANK_STATEMENT');
    if (e?.target?.files[0]) {
      setFileUploadLoader(true);
      const docUploadUrl = attachParams(DOC_UPLOAD_URL, {
        userId: cookies?.userId,
      });
      try {
        const rawRes = FileUploadApi(
          docUploadUrl.href,
          'POST',
          {
            Authorization: `Bearer ${cookies?.token}`,
            did: '05080095516537368704280141537360914412301668593416629',
            bn: '1',
            os: 'webos',
            dt: 'browser',
            Version: '2.0',
          },
          formData
        );

        const res = await rawRes;
        if (res.status === 401) {
          toast.error('You are not authorized');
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
      }
    }
  };

  async function getNetBankingRes(netBankingData: any) {
    if (netBankingData?.errorMessage) {
      toast.error(netBankingData?.errorMessage);
      return;
    }
    if (netBankingData?.payload?.success === false) {
      toast.error(netBankingData?.payload?.errorMsg);
      return;
    }
    if (netBankingData?.payload?.success === true) {
      window.open(data?.payload?.redirectUrl, '_blank');
    }
    submitHandler(netBankingData);
  }

  const fetchHandeler = () => {
    sendNetBankingReq?.(
      `${NET_BANKING}${cookies?.userId}`,
      'GET',
      null,
      getNetBankingRes
    );
  };

  const commonElements = () => {
    return (
      <>
        <TextInfo
          img={LockScreen}
          alt="LockScreen"
          text={BankDetailsScreenText.securityText}
          classNName="m"
        />
        <ToggleBtn
          className="mb-6 mt-10"
          toggleText={toggleData}
          onChange={setToggleValue}
          value={toggleValue}
          mainClass={'!w-64'}
        />
        {!toggleValue ? (
          <ButtonForUpload
            btnName={'Fetch bank statement'}
            btnImg={UploadSvg}
            btnClass="ml-2 rounded-sm"
            btnType={'primary'}
            onClick={fetchHandeler}
          />
        ) : (
          <FormWrapper
            btnText={'Proceed'}
            form={BankStatements}
            errors={errors}
            register={register}
            handleSubmit={handleSubmit}
            watch={watch}
            submitHandler={submitHandler}
            setValue={setValue}
            btnClass={`${OnBoardingCardBtnClass} bottom-[11%]`}
            // btnDivClass={'h-[7vh]'}
            setFocus={setFocus}
            onFileChange={onFileChange}
            btnType={'primary'}
          />
        )}
      </>
    );
  };

  const loading = loader || loaderNetBanking || fileUploadLoader;

  return (
    <div className="relative">
      {loading && (
        <div className="absolute left-2/4 top-1/3">
          <Loader />
        </div>
      )}
      <div className={`${loading && 'opacity-40'}`}>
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
