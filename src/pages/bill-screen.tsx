import type { GetServerSidePropsContext } from 'next';
import { useRouter } from 'next/router';
import React, { useCallback, useEffect, useState } from 'react';

import CreateNewElectricityBill from '@/components/electricity-components/new-electricity-bill';
import useNewHttp from '@/hooks/useNewHttp';
import BillFetchSvg from '@/public/bill-fetch.svg';
import DetailsTemplate from '@/templates/DetailsTemplate';
import { GET_ALL_OPERATORS, GET_PREV_BILLS } from '@/utils/APIConstant';
import { fetchWithAuth } from '@/utils/helper';
import PendingBills from '@/components/electricity-components/pending-bills';
import Loader from '@/components/loader';
import Button from '@/components/oldButton';
import { useCookies } from 'react-cookie';
import { CookieNames } from '@/utils/constants';

export function formatHeading(text: string) {
  return text
    ?.replace(/_/g, ' ')
    .replace(/\b([A-Z]+)\b/g, (match) => match.toLowerCase())
    .replace(/\bto\b/, 'to');
}
const BillScreen = () => {
  const router = useRouter();
  const [heading, setHeading] = useState('');
  const [errorDelete, loadingDelete, sendGetReq] = useNewHttp();
  const [prevBillData, setPrevBillData] = useState([]);
  const [loader, setLoader] = useState(true);
  const [cookies] = useCookies(CookieNames);

  async function getRes(data: type) {
    if (data?.payload && data?.payload?.length > 0) {
      setPrevBillData(data?.payload);
      setLoader(false);
    } else {
      router.replace(
        `/add-new-bill?&subType=${router?.query?.subType || ''}&prevData=true`
      );
    }
  }

  useEffect(() => {
    if (!router.isReady) return;
    if (router?.query?.subType === 'FAS_TAG') {
      setHeading(formatHeading('FASTag'));
    } else {
      setHeading(formatHeading(router?.query?.subType));
    }

    sendGetReq?.(
      `${GET_PREV_BILLS}/${cookies?.userId}/accounts?subType=${router?.query?.subType}`,
      'GET',
      null,
      getRes
    );
  }, [router.isReady]);

  return (
    <DetailsTemplate
      heading={`Pay ${heading} Bill`}
      // className='pb-24'
      className={'flex flex-col'}
      img={BillFetchSvg}
      childrenClass={'!overflow-auto'}
      onClick={() => router.push('/')}
    >
      {loader ? (
        <div className='h-full justify-center items-center flex'>
          <Loader />
        </div>
      ) : (
        <div className='flex flex-col'>
          <div className='h-full overflow-auto  pb-24'>
            <PendingBills apiData={prevBillData || []} />
          </div>
          <Button
            className={'!capitalize'}
            ctaText={`Add New ${heading || ''}`}
            onClick={() =>
              router.push(
                `/add-new-bill?&subType=${router?.query?.subType || ''}`
              )
            }
          />
        </div>
      )}
    </DetailsTemplate>
  );
};

export default BillScreen;
