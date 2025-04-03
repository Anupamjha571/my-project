import { useRouter } from 'next/router';
import React, { useEffect } from 'react';
import { useCookies } from 'react-cookie';

import useNewHttp from '@/hooks/useNewHttp';
import { BASIC_TOKEN, bn, did, UPDATE_ENACH } from '@/utils/APIConstant';
import type { OnBoardingCardProps } from '@/utils/interfaceConstants';

const MandateSign: React.FC<OnBoardingCardProps> = ({ data }) => {
  const router = useRouter();
  const [cookies] = useCookies(['prevPgId', 'userId']);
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
      // const urlFromQueryParam = router.query?.URL?.split('/')[5];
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
          // documentId: urlFromQueryParam,
        };

        sendPatchRequest?.(
          UPDATE_ENACH + cookies?.userId,
          'PATCH',
          body,
          getPatchData,
          {
            did,
            bn,
          },
          BASIC_TOKEN
        );
        // router.push('/submitted');
        // sendGetRequest(stepURL, "GET", null, getData);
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
        src={`${data?.payload?.enachPageUrl}`}
        className="min-h-screen w-full"
      ></iframe>
    </div>
  );
};

export default MandateSign;
