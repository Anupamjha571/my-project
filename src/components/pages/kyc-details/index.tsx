import { useRouter } from 'next/router';
import React, { useState } from 'react';
import { useCookies } from 'react-cookie';
import toast from 'react-hot-toast';

import Button from '@/components/Button';
import KYCFileUploader from '@/components/kyc-file-upload';
import Loader from '@/components/loader';
import useNewHttp from '@/hooks/useNewHttp';
import useWindowDimensions from '@/hooks/useWindowDimensions';
import { USER_PROFILE_SAVE } from '@/utils/APIConstant';
import { CookieNames, KycConstantTest } from '@/utils/constants';
import type { OnBoardingProps } from '@/utils/interfaceConstants';

const KycDetails: React.FC<OnBoardingProps> = ({
  data,
  onSubmit,
  promoterData,
  allFiles,
  setAllFiles,
}) => {
  const { isDesktopView } = useWindowDimensions();
  const router = useRouter();
  const [cookies] = useCookies(CookieNames);
  const [errors, setErrors] = useState<string[]>(KycConstantTest.Required_doc);
  // const [allFiles, setAllFiles] = useState([]);
  const [errorSendReq, loader, sendPostRequest] = useNewHttp();
  const [error, setError] = useState('');

  const submitHandler = async (submitData: any) => {
    if (allFiles?.length !== 5) {
      setError('Please upload all documents');
      return;
    }
    setError('');
    if (error || loader) return;
    const body = {
      documents: allFiles,
      data: null,
      pageId: data?.payload?.pageId,
      pageCategory: data?.payload?.page?.category,
      // refId: submitData?.payload?.refId || null,
      prvPageId: data?.payload?.page?.prvPageId,
    };

    const res = await sendPostRequest?.(
      `${USER_PROFILE_SAVE}${cookies?.userId}`,
      'POST',
      body,
      null,
      null,
      null,
      null,
      null,
      null
    );
    if (res?.errorMessage) {
      toast.error(res?.errorMessage);
      return;
    }
    await router.push({ pathname: '/on-boarding', query: { pageId: '' } });
  };
  return (
    <div className="relative">
      {loader && (
        <div className="absolute left-2/4 top-1/3">
          <Loader />
        </div>
      )}
      <div className={`${loader && 'opacity-25'}`}>
        <div className={`mb-3`}>
          <h3 className="mt-4 text-sm font-medium text-black-1000">
            PAN card upload
          </h3>
        </div>

        <div className="flex justify-center gap-6">
          <KYCFileUploader
            setAllFiles={setAllFiles}
            placeholderText2="JPG or PNG (Max 2MB)"
            docType="KYC_PAN_FRONT"
            allFiles={allFiles}
            errors={errors}
            setErrors={setErrors}
            placeholderText="Front side of PAN"
            data={data}
            promoterData={promoterData}
          />
          <KYCFileUploader
            setAllFiles={setAllFiles}
            placeholderText2="JPG or PNG (Max 2MB)"
            docType="KYC_PAN_BACK"
            allFiles={allFiles}
            errors={errors}
            setErrors={setErrors}
            placeholderText="Back side of PAN"
            data={data}
            promoterData={promoterData}
          />
        </div>

        <div className={`mb-3`}>
          <h3 className="mt-4 text-sm font-medium text-black-1000">
            Aadhar card upload
          </h3>
        </div>

        <div className="flex justify-center gap-6">
          <KYCFileUploader
            setAllFiles={setAllFiles}
            placeholderText2="JPG or PNG (Max 2MB)"
            docType="KYC_AADHAR_FRONT"
            allFiles={allFiles}
            errors={errors}
            setErrors={setErrors}
            placeholderText="Front side of aadhar"
            data={data}
            promoterData={promoterData}
          />
          <KYCFileUploader
            setAllFiles={setAllFiles}
            placeholderText2="JPG or PNG (Max 2MB)"
            docType="KYC_AADHAR_BACK"
            allFiles={allFiles}
            errors={errors}
            placeholderText="Back side of aadhar"
            setErrors={setErrors}
            data={data}
            promoterData={promoterData}
          />
        </div>

        <div className={`mb-3`}>
          <h3 className="mt-4 text-sm font-medium text-black-1000">
            Selfie upload
          </h3>
        </div>
        <KYCFileUploader
          allFiles={allFiles}
          setAllFiles={setAllFiles}
          docType={'KYC_SELFIE'}
          selfieUpload={true}
          isDesktopView={isDesktopView}
          errors={errors}
          setErrors={setErrors}
          data={data}
          promoterData={promoterData}
        />
        {error ? <p className="text-xs text-red-100">{error}</p> : null}
        <div className="float-right mt-4 pb-20">
          <Button
            btnName={'Proceed'}
            btnType={'primary'}
            disabled={allFiles?.length !== 5}
            onClick={onSubmit || submitHandler}
            formBtn={true}
          />
        </div>
      </div>
    </div>
  );
};

export default KycDetails;
