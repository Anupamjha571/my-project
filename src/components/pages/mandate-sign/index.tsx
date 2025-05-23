import { useRouter } from 'next/router';
import React, { useEffect } from 'react';
import { useCookies } from 'react-cookie';
import toast from 'react-hot-toast';

import Loader from '@/components/loader';
import useNewHttp from '@/hooks/useNewHttp';
import { bn, did, UPDATE_ENACH, USER_PROFILE_SAVE } from '@/utils/APIConstant';
import { CookieNames } from '@/utils/constants';
import type { OnBoardingProps } from '@/utils/interfaceConstants';

const MandateSign: React.FC<OnBoardingProps> = ({ data }) => {
  const router = useRouter();
  const [cookies] = useCookies(CookieNames);
  const [errorPatch, loadingPatch, sendPatchRequest] = useNewHttp();
  const [errorSubmitData, loadingSubmitData, sendSubmitRequest] = useNewHttp();

  async function getPostRes(submitData: any) {
    if (submitData?.errorMessage) {
      toast.error(submitData?.errorMessage);
      return;
    }
    await router.push({
      pathname: `${process.env.NEXT_PUBLIC_MERCHANT_V1}/auth`,
      query: {
        token: cookies?.token,
        userId: cookies?.profileId || cookies?.userId,
        version: cookies?.version,
        refreshToken: cookies?.refreshToken || '',
      },
    });
    toast.success('Details Submitted Successfully');
  }

  async function getPatchData(patchData) {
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
        error_code: string;
        message: string;
        txn_id: string;
      };
    }) => {
      if (event.data.digio_doc_id) {
        const body = {
          sid: event.data?.sid,
          status:
            event.data.message === 'Authentication Success'
              ? 'SIGNED'
              : undefined,
          digioResponse: {
            digioDocId: event.data.digio_doc_id,
            message: event.data.message,
            txnId: event.data.txn_id,
          },
          documentId: event.data.digio_doc_id,
        };

        sendPatchRequest?.(
          UPDATE_ENACH + cookies?.profileId || cookies?.userId,
          'PATCH',
          body,
          getPatchData,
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
        <iframe
          src={`${data?.payload?.enachPageUrl || ''}`}
          className="min-h-screen w-full"
        ></iframe>
      </div>
    </div>
  );
};

export default MandateSign;
