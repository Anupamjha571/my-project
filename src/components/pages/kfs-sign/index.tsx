import { useRouter } from 'next/router';
import React, { useEffect } from 'react';
import { useCookies } from 'react-cookie';

import Loader from '@/components/loader';
import useNewHttp from '@/hooks/useNewHttp';
import { bn, did, UPDATE_ESIGN } from '@/utils/APIConstant';
import { CookieNames } from '@/utils/constants';
import type { OnBoardingProps } from '@/utils/interfaceConstants';

const KfsSign: React.FC<OnBoardingProps> = ({ data }) => {
  const router = useRouter();
  const [cookies] = useCookies(CookieNames);
  const [loadingPatch, errorPatch, sendPatchRequest] = useNewHttp();

  async function getPatchRes(patchData) {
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
          documentId: data?.payload?.esignUrl?.split('/')[5],
        };
        sendPatchRequest?.(
          UPDATE_ESIGN + cookies?.userId,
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

  return (
    <div className="relative">
      {loadingPatch && (
        <div className="absolute left-2/4 top-1/3">
          <Loader />
        </div>
      )}
      <div className={`mt-4 ${loadingPatch && 'opacity-35'}`}>
        <iframe
          src={`${data?.payload?.esignUrl || ''}`}
          className="min-h-screen w-full"
        ></iframe>
      </div>
    </div>
  );
};

export default KfsSign;
