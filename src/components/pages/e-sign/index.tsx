import { useRouter } from 'next/router';
import React, { useEffect } from 'react';
import { useCookies } from 'react-cookie';
import toast from 'react-hot-toast';

import Loader from '@/components/loader';
import useNewHttp from '@/hooks/useNewHttp';
import { bn, did, UPDATE_ESIGN, USER_PROFILE_SAVE } from '@/utils/APIConstant';
import { CookieNames } from '@/utils/constants';
import { callFlutterHandlers } from '@/utils/helper';
import type { OnBoardingProps } from '@/utils/interfaceConstants';

import { KYCSection } from '../c-kyc';

const ESign: React.FC<OnBoardingProps> = ({ data }) => {
  const router = useRouter();
  const [cookies] = useCookies(CookieNames);
  const [loadingPatch, errorPatch, sendPatchRequest] = useNewHttp();
  const [loadingSubmitData, errorSubmitData, sendSubmitRequest] = useNewHttp();

  async function getPostRes(data: any) {
    if (data?.payload?.nextPageId) {
      await router.replace({
        pathname: `/on-boarding`,
        query: { pageId: '' },
      });
      toast.success('Details Submitted Successfully');
    }
    if (data?.errorMessage) toast.error(data?.errorMessage);
  }

  async function getPatchRes(patchData) {
    if (patchData) {
      const body = {
        staticPageRes: patchData,
        data: null,
        pageId: data?.payload?.pageId,
        pageCategory: data?.payload?.page?.category,
        prvPageId: data?.payload?.page?.prvPageId,
      };

      sendSubmitRequest?.(
        `${USER_PROFILE_SAVE}${cookies?.profileId || cookies?.userId}`,
        'POST',
        body,
        getPostRes
      );
    }
  }

  useEffect(() => {
    const messageFunction = async (event: {
      data: {
        digio_doc_id: string;
        message: string;
        txn_id: string;
      };
    }) => {
      if (event.data.message === 'Signed Successfully') {
        const body = {
          sid: localStorage.getItem('sid'),
          status: 'SIGNED',
          digioResponse: {
            digioDocId: event.data.digio_doc_id,
            message: event.data.message,
            txnId: event.data.txn_id,
          },
          documentId: data?.payload?.esignUrl?.split('/')[6],
        };
        sendPatchRequest?.(
          UPDATE_ESIGN + cookies?.profileId || cookies?.userId,
          'PATCH',
          body,
          getPatchRes,
          {
            did,
            bn,
          }
        );
      }
    };
    window.addEventListener('message', messageFunction);
    return () => {
      window.removeEventListener('message', messageFunction);
    };
  }, []);

  async function handleDigioSubmit() {
    if (window.flutter_inappwebview && cookies.source) {
      const digioRes = await callFlutterHandlers({
        digioUrl: data?.payload?.esignUrl,
        documentId: data?.payload?.esignUrl?.split('/')[6],
      });
      if (digioRes?.code === 1001) {
        const body = {
          sid: localStorage.getItem('sid'),
          status: 'SIGNED',
          digioResponse: {
            digioDocId: data?.payload?.esignUrl?.split('/')[6],
            message: digioRes?.message || '',
            txnId: digioRes?.txn_id || null,
          },
          documentId:
            localStorage.getItem('documentId') ||
            data?.payload?.esignUrl?.split('/')[6],
        };
        sendPatchRequest?.(
          UPDATE_ESIGN + cookies?.profileId || cookies?.userId,
          'PATCH',
          body,
          getPatchRes,
          {
            did,
            bn,
          }
        );
      }
    } else {
      console.error('Digio SDK not loaded');
    }
  }

  return (
    <div className="relative">
      {(loadingPatch || loadingSubmitData) && (
        <div className="absolute left-2/4 top-1/3">
          <Loader />
        </div>
      )}
      <div
        className={`mt-4 ${
          (loadingPatch || loadingSubmitData) && 'opacity-35'
        }`}
      >
        {cookies?.source === 'mobile_app' && window.flutter_inappwebview ? (
          <KYCSection handleDigioSubmit={handleDigioSubmit} />
        ) : (
          <iframe
            src={`${data?.payload?.esignUrl || ''}`}
            className="min-h-screen w-full"
          ></iframe>
        )}
      </div>
    </div>
  );
};

export default ESign;
