import DetailsTemplate from '@/templates/DetailsTemplate';
import { GET_ALL_OPERATORS } from '@/utils/APIConstant';
import { fetchWithAuth } from '@/utils/helper';
import BillFetchSvg from '@/public/bill-fetch.svg';
import { GetServerSidePropsContext } from 'next';
import { useRouter } from 'next/router';
import React, { useState } from 'react';
import Image from 'next/image';
import SearchInput from '@/components/searchInput';
import { details } from '@/context/DetailsContext';
import { formatHeading } from '@/pages/add-new-bill';
import { capitalizeFirstLetter } from '@/pages/bill-fetch';

const Index = ({ pageData }: { pageData: any }) => {
  const { setData } = details();
  const router = useRouter();
  const [query, setQuery] = useState('');

  const searchHandle = (e: any) => {
    setQuery(e.target.value);
  };

  return (
    <DetailsTemplate
      img={BillFetchSvg}
      heading={
        capitalizeFirstLetter(formatHeading(router?.query?.type)) ||
        router?.query?.type ||
        ''
      }
      childrenClass='overflow-hidden'
      className='flex h-screen max-h-screen flex-col'
      onClick={() => {
        localStorage.getItem('page-id')
          ? router.push(`/page/?id=${localStorage.getItem('page-id')}`)
          : router.push(`/`);
      }}
    >
      {/* <h1 className="mb-4 text-sm font-semibold text-black-c1">
        Select Operator
      </h1> */}
      <div className='mb-4 h-fit'>
        <SearchInput
          placeholder={'Search by name.'}
          handleOnChange={searchHandle}
        />
      </div>
      {/* <h1 className="mb-4 text-sm font-semibold text-black-c1">Rajasthan</h1> */}

      <div className='flex flex-col gap-4 h-full max-h-full overflow-auto pb-16'>
        {pageData?.payload &&
          pageData?.payload
            ?.filter((ele: { name: string }) =>
              ele?.name
                ?.toLocaleLowerCase()
                ?.includes(query?.toLocaleLowerCase() || '')
            )
            ?.map((ele: any, i: number) => (
              <div key={i}>
                <div
                  className='flex items-center gap-4'
                  onClick={() => {
                    setData(ele);
                    router.push(`/pre-bill/${ele?.category}/form`);
                  }}
                >
                  <div className='w-9 h-9 overflow-hidden rounded-full border border-solid border-[#DDD]'>
                    <Image
                      src={`https://static.mobikwik.com/appdata/operator_icons/op${ele?.opId}.png`}
                      alt='Logo'
                      width={34}
                      height={34}
                      className='h-full w-full object-cover'
                      unoptimized
                    />
                  </div>
                  <p className='text-xs font-normal text-black-c1'>
                    {ele?.name}
                  </p>
                </div>
                <div className='my-4 h-[1px] bg-[#EDEDED]'></div>
              </div>
            ))}
      </div>
    </DetailsTemplate>
  );
};

export default Index;

export async function getServerSideProps(context: GetServerSidePropsContext) {
  const { token } = context.req.cookies;
  const { type } = context?.query;
  if (!type) {
    return {
      redirect: {
        destination: '/',
        permanent: false,
      },
    };
  }

  const url = `${GET_ALL_OPERATORS}/${type}/operators`;
  const newData = await fetchWithAuth(url, token, context, {
    os: 'WEB',
    dt: 'BROWSER',
    bn: '1',
  });

  if (!newData?.props?.data?.payload) {
    return {
      redirect: {
        destination: '/',
        permanent: false,
      },
    };
  }

  return {
    props: {
      pageData: newData?.props?.data || null,
      loading: false,
    },
  };
}
