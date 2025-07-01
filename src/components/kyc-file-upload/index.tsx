import { useRouter } from 'next/router';
import Image from 'node_modules/next/image';
import React, { useEffect, useRef, useState } from 'react';
import { useCookies } from 'react-cookie';
import toast from 'react-hot-toast';

import useNewHttp from '@/hooks/useNewHttp';
import camera from '@/public/addBtn.svg';
import deleteBin from '@/public/deleteBin.svg';
import selfieFrame from '@/public/selfieFrame.svg';
import selfieGuy from '@/public/selfieGuy.svg';
import {
  DELETE_DOC_URL_MANUAL_KYC,
  DOC_UPLOAD_URL_MANUAL_KYC,
  REFRESH_TOKEN_V1,
} from '@/utils/APIConstant';
import { FileUploadApi } from '@/utils/apiUtils';
import { CookieNames } from '@/utils/constants';
import { callFlutterHandlers, RefreshAuthToken } from '@/utils/helper';
import { attachParams } from '@/utils/urlHelper';

import Loader from '../loader';

interface KYCFileUploaderProps {
  docType: string;
  placeholderText?: string;
  setAllFiles: any;
  allFiles: any;
  selfieUpload?: boolean;
  isDesktopView?: boolean;
  errors: string[];
  setErrors?: any;
  placeholderText2: string;
}

const KYCFileUploader = ({
  docType,
  placeholderText,
  setAllFiles,
  allFiles,
  selfieUpload,
  isDesktopView,
  errors,
  placeholderText2,
  setErrors,
  data,
  promoterData,
}: KYCFileUploaderProps) => {
  const router = useRouter();
  const [cookies, setCookie, removeCookie] = useCookies(CookieNames);
  const fileSelfieRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [fileName, setFileName] = useState(null);
  const [loader, setLoader] = useState(false);
  const [imagePreview, setImagePreview] = useState();
  const [docId, setDocId] = useState('');
  const [errorDelete, loadingDelete, sendDeleteReq] = useNewHttp();

  useEffect(() => {
    if (errorDelete) {
      setLoader(false);
    }
  }, [errorDelete]);

  const handleFileClick = () => {
    if (!imagePreview) fileInputRef?.current?.click();
  };

  const handleSelfieClick = () => {
    if (!fileName) fileSelfieRef?.current.click();
  };

  useEffect(() => {
    function prefillDoc() {
      allFiles?.forEach((element) => {
        if (element?.docType === docType || element?.documentType === docType) {
          setImagePreview(element.url);
          setDocId(element.id);
          setFileName(element?.name);
        }
      });
    }
    prefillDoc();
  }, [allFiles]);

  const uploadInvoice = async (formData: FormData) => {
    const docUploadUrl = attachParams(DOC_UPLOAD_URL_MANUAL_KYC, {
      userId: cookies?.profileId || '',
      pageCategory: data?.payload?.pageCategory || '',
      pan: promoterData?.promoterPan || '',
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
      if (res.status === 401) {
        if (window.flutter_inappwebview) {
          callFlutterHandlers({
            logout: true,
          });
          return;
        }
        await router.replace('/login');
        return;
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
      if (res.ok) {
        const { payload } = await res.json();
        setImagePreview(payload.url);
        setDocId(payload.id);

        const newFile = {
          id: payload?.id,
          url: payload?.url,
          name: payload?.name,
          relativeUrl: payload?.relativeUrl,
          docType: payload?.documentType,
        };
        setAllFiles((preVal: any) => [...preVal, newFile]);
        setLoader(false); // Check if 'KYC_PAN_FRONT' is available in the array
        const index = errors.indexOf(docType);

        // If it's available, remove it
        if (index > -1) {
          errors.splice(index, 1);
        }
        setErrors(errors);
      }
    } catch (e) {
    } finally {
    }
  };

  const onFileUpload = (file) => {
    // if (error) return;
    if (file) {
      setLoader(true);
      const formData = new FormData();
      formData.append('file', file);
      formData.append('docType', docType);

      uploadInvoice(formData);
    }
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];

    if (file) {
      if (
        !file.name.endsWith('.jpg') &&
        !file.name.endsWith('.jpeg') &&
        !file.name.endsWith('.png')
      ) {
        toast.error("Can't upload file, try formats like jpg,jpeg,png");
        return;
      }

      const reader = new FileReader();

      reader.onload = () => {
        setFileName(file.name);
        onFileUpload?.(file);
      };

      reader.onerror = () => {
        toast.error("Can't upload file, try formats like jpg,jpeg,png");
      };

      reader.readAsText(file);
    }
  };

  const getRes = async (apiData) => {
    const { payload } = await apiData;

    if (payload) {
      setImagePreview('');
      setFileName('');
      setErrors((prevErrors) => [...prevErrors, docType]);
    }
    setLoader(false);
    const tempObj = [...allFiles]?.filter((ele) => ele?.id !== docId);

    setAllFiles(tempObj);
  };

  const handleDelete = (e: React.SyntheticEvent) => {
    e.preventDefault();
    if (docId && router?.query?.profileId) {
      setLoader(true);
      const stepUrl = attachParams(DELETE_DOC_URL_MANUAL_KYC, {
        id: docId,
        uid: cookies?.profileId || '',
        pageCategory: data?.payload?.page?.coategory || '',
        pan: promoterData?.promoterPan || '',
      });

      sendDeleteReq?.(stepUrl.href, 'DELETE', null, getRes);
    }
  };

  if (selfieUpload) {
    return (
      <div
        className={`flex w-full items-center justify-between rounded-[7px] border border-[#0A4492] pb-4 pl-[14px] pr-7 pt-[15px] ${
          fileName ? '' : 'cursor-pointer'
        }`}
        onClick={handleSelfieClick}
      >
        <input
          type="file"
          name="picture"
          accept="image/*"
          capture="user"
          className="hidden"
          ref={fileSelfieRef}
          onChange={handleFileChange}
          onClick={(event) => {
            event.currentTarget.value = null;
          }}
        />
        {loader ? (
          <div className="mx-auto">
            <Loader />
          </div>
        ) : (
          <>
            {fileName ? (
              <>
                <div className="flex w-full justify-between">
                  <div className="w-40 truncate text-xs">{fileName}</div>
                  <Image
                    src={deleteBin}
                    alt="placeholder"
                    className="cursor-pointer"
                    onClick={handleDelete}
                  />
                </div>
              </>
            ) : (
              <>
                <div>
                  <div
                    className={`mb-2 max-w-[96px] ${
                      isDesktopView ? 'text-xs' : 'text-xxs'
                    } text-[#0A4492]`}
                  >
                    Take selfie with Aadhar card
                  </div>
                  <div
                    className={`${
                      isDesktopView ? 'text-xxs' : 'text-[6px]'
                    } font-medium text-gray-0`}
                  >
                    Please take the selfie with the identity selected above
                  </div>
                </div>
                <div className="relative">
                  <Image src={selfieFrame} alt="selfie" />
                  <Image
                    src={selfieGuy}
                    alt="Upload photo"
                    className="absolute left-1/2 top-1/2 translate-x-[-50%] translate-y-[-60%]"
                  />
                </div>
              </>
            )}
          </>
        )}
      </div>
    );
  }

  return (
    <div
      onClick={handleFileClick}
      className={`relative h-32 w-[145px] ${
        imagePreview ? '' : 'cursor-pointer'
      } rounded border-2 border-[#224091] px-[6px] pb-5 pt-[6px] ${
        !imagePreview ? '!flex flex-col items-center justify-center gap-2' : ''
      } ${imagePreview && 'border-green-400'}`}
    >
      {loader ? (
        <div className="flex h-full items-center justify-center">
          <Loader />
        </div>
      ) : (
        <>
          <input
            type="file"
            accept=".jpg,.jpeg,.png"
            onChange={handleFileChange}
            ref={fileInputRef}
            className="hidden"
          />
          {imagePreview ? (
            <div className="relative h-full">
              <img
                src={imagePreview}
                alt="preview"
                className="!static size-full"
              />
              <Image
                src={deleteBin}
                alt="placeholder"
                className="absolute right-0 top-0 cursor-pointer"
                onClick={handleDelete}
              />
            </div>
          ) : (
            <Image src={camera} alt="placeholder" />
          )}
        </>
      )}
      {!imagePreview ? (
        <div className="flex flex-col items-center gap-1">
          <div className="text-xs font-semibold text-black-10">
            {placeholderText}
          </div>
          <div className="text-xxs font-semibold text-[#888]">
            {placeholderText2}
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default KYCFileUploader;
