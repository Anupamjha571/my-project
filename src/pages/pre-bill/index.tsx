import type { GetServerSideProps } from 'next';
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';

import PreviousRecharges from '@/components/mobile-recharge/previous-recharge';
import { details } from '@/context/DetailsContext';
import { useFetch } from '@/hooks/useFetch';
import BillFetchSvg from '@/public/bill-fetch.svg';
import DetailsTemplate from '@/templates/DetailsTemplate';
import { GET_SUBTYPE_USER } from '@/utils/APIConstant';
import { CookieNames } from '@/utils/constants';
import FetchApi from '@/utils/FetchApi';

const Index = (props: { queries: { subType: string; st?: string } }) => {
  const [cookies] = useCookies(CookieNames);
  const router = useRouter();
  const { data: mobileDetails, setData } = details();
  const [currentPage, setCurrentPage] = useState(
    mobileDetails?.currentPage || 0
  );
  useEffect(() => {
    if (mobileDetails?.currentPage) {
      setData({ ...mobileDetails, currentPage: 0 });
    }
  }, []);
  const fetchLayoutJson = async (subType: string) => {
    if (!subType) return;
    const url = `${GET_SUBTYPE_USER}${
      router?.query?.userId || cookies?.accountId || cookies?.userId
    }/accounts?subType=${subType.toLocaleUpperCase()}`;

    const resData = await FetchApi(url, 'GET', {
      Authorization: `Bearer ${cookies?.token}`,
      os: 'WEB',
      dt: 'BROWSER',
      bn: 1,
    });

    return resData;
  };

  const {
    data: layoutData,
    isLoading: isLayoutLoading,
    isFetching: isLayoutFetching,
  } = useFetch({
    name: ['pageLayoutData', props?.queries],
    fn: () => fetchLayoutJson(props?.queries?.subType),
  });

  return (
    <DetailsTemplate
      img={BillFetchSvg}
      heading={
        props?.queries?.subType === 'DTH' ? 'DTH Recharge' : 'Mobile Recharge'
      }
      childrenClass='overflow-hidden  !h-full'
      className='flex flex-col '
      onClick={() => {
        currentPage
          ? setCurrentPage((prev: any) => prev - 1)
          : router.push('/');
      }}
    >
      <PreviousRecharges
        isLoading={isLayoutLoading || isLayoutFetching}
        billData={layoutData}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        subType={props?.queries?.subType}
      />
    </DetailsTemplate>
  );
};

export default Index;
export const getServerSideProps: GetServerSideProps = async (context) => {
  const { subType } = context?.query;

  if (!subType) {
    return {
      redirect: {
        destination: '/',
        permanent: false,
      },
    };
  }
  return {
    props: {
      queries: context?.query || {},
    },
  };
};
