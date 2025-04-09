import { useRouter } from 'next/router';
import React, { useEffect } from 'react';
import { useCookies } from 'react-cookie';

import Loader from '@/components/loader';
import useNewHttp from '@/hooks/useNewHttp';
import { bn, did, UPDATE_ENACH } from '@/utils/APIConstant';
import { CookieNames } from '@/utils/constants';
import type { OnBoardingProps } from '@/utils/interfaceConstants';

const MandateSign: React.FC<OnBoardingProps> = ({ data }) => {
  const router = useRouter();
  const [cookies] = useCookies(CookieNames);
  const [loadingPatch, errorPatch, sendPatchRequest] = useNewHttp();

  async function getPatchData(patchData) {
    if (patchData) {
      await router.replace({
        pathname: `/on-boarding`,
        query: { pageId: '' },
      });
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
      const urlFromQueryParam = data?.payload?.enachPageUrl?.split('/')[5];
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
          documentId: urlFromQueryParam,
        };

        sendPatchRequest?.(
          UPDATE_ENACH + cookies?.userId,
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
      {loadingPatch && (
        <div className="absolute left-2/4 top-1/3">
          <Loader />
        </div>
      )}
      <div className={`mt-4 ${loadingPatch && 'opacity-35'}`}>
        <iframe
          src={`${data?.payload?.enachPageUrl || ''}`}
          className="min-h-screen w-full"
        ></iframe>
      </div>
    </div>
  );
};

export default MandateSign;
