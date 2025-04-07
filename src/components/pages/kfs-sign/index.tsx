import { useRouter } from 'next/router';
import React, { useEffect } from 'react';
import { useCookies } from 'react-cookie';

import useNewHttp from '@/hooks/useNewHttp';
import { BASIC_TOKEN, bn, did, UPDATE_ESIGN } from '@/utils/APIConstant';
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
          documentId: localStorage.getItem('documentId'),
        };
        sendPatchRequest?.(
          UPDATE_ESIGN + cookies?.userId,
          'PATCH',
          body,
          getPatchRes,
          {
            did,
            bn,
          },
          BASIC_TOKEN
        );
      }
    };
    window.addEventListener('message', messageFunction);
    return () => {
      window.removeEventListener('message', messageFunction);
    };
  }, []);

  return (
    <div className="mt-4">
      <iframe
        src={`${data?.payload?.esignUrl || ''}`}
        className="min-h-screen w-full"
      ></iframe>
    </div>
  );
};

export default KfsSign;
