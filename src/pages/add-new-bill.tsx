import type { GetServerSidePropsContext } from 'next';
import { useRouter } from 'next/router';
import React, { useCallback, useEffect, useState } from 'react';

import CreateNewElectricityBill from '@/components/electricity-components/new-electricity-bill';
import useNewHttp from '@/hooks/useNewHttp';
import BillFetchSvg from '@/public/bill-fetch.svg';
import DetailsTemplate from '@/templates/DetailsTemplate';
import { GET_ALL_OPERATORS } from '@/utils/APIConstant';
import { fetchWithAuth } from '@/utils/helper';
import Loader from '@/components/loader';

export function formatHeading(text: string) {
  return text
    ?.replace(/_/g, ' ')
    .replace(/\b([A-Z]+)\b/g, (match) => match.toLowerCase())
    .replace(/\bto\b/, 'to');
}
const BillScreen = ({ data }) => {
  const router = useRouter();
  const [heading, setHeading] = useState('');
  const [showData, setShowData] = useState(data);
  const [errorGet, sendGetReq] = useNewHttp();
  const [loader, setLoader] = useState(true);

  const searchHandle = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = e.target.value;

      function searchByName(arr, searchTerm) {
        return arr?.payload?.filter((item) =>
          item?.name.toLowerCase().includes(searchTerm.toLowerCase())
        );
      }
      const newData = searchByName(data, newValue);
      setShowData({ payload: newData });
    },
    [router]
  );

  useEffect(() => {
    if (!router.isReady) return;
    if (router?.query?.subType === 'FAS_TAG') {
      setHeading('FASTag');
    } else {
      setHeading(formatHeading(router?.query?.subType));
    }
    setLoader(false);
  }, [router.isReady]);

  return (
    <DetailsTemplate
      heading={`Pay ${heading} Bill`}
      // className='pb-24'
      className={'flex flex-col'}
      img={BillFetchSvg}
      childrenClass={'!overflow-auto'}
      onClick={() => {
        router?.query?.prevData === 'true' ? router.push('/') : router.back();
      }}
    >
      {loader ? (
        <div className='h-full justify-center items-center flex'>
          <Loader />
        </div>
      ) : (
        <CreateNewElectricityBill
          searchHandle={searchHandle}
          heading={heading}
          data={showData}
        />
      )}
    </DetailsTemplate>
  );
};

export default BillScreen;

export async function getServerSideProps(context: GetServerSidePropsContext) {
  const subType = context.query.subType || '';
  const { token } = context.req.cookies;

  return fetchWithAuth(
    `${GET_ALL_OPERATORS}/${subType}/operators`,
    token,
    context
  );
}
