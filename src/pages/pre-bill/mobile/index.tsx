import type { GetServerSideProps } from 'next';
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';

import Button from '@/components/dynamicLayout/button';
import Plans from '@/components/mobile-recharge/plans';
import SearchInput from '@/components/searchInput';
import { details } from '@/context/DetailsContext';
import { useFetch } from '@/hooks/useFetch';
import BillFetchSvg from '@/public/bill-fetch.svg';
import LensIcon from '@/public/dynamic-icons/search-lens.svg';
import DetailsTemplate from '@/templates/DetailsTemplate';
import { GET_PLAN_TYPE, GET_RECHARGE_PLAN } from '@/utils/APIConstant';
import FetchApi from '@/utils/FetchApi';
import { attachParams } from '@/utils/urlHelper';
import { useCookies } from 'react-cookie';
import { CookieNames } from '@/utils/constants';

const MobileRechargePlans = ({ subType }: { subType: string }) => {
  const [cookies] = useCookies(CookieNames);
  const { data: mobileDetails, setData: setMobileDetails } = details();
  const router = useRouter();
  const [searchValue, setSearchValue] = useState('');
  const [selectedOption, setSelectedOption] = useState<string>('');
  const [loader, setLoader] = useState<boolean>(false);

  useEffect(() => {
    if (!mobileDetails) {
      router.push(`/pre-bill/?subType=${subType}`);
    } else {
      setLoader(false);
    }
  }, []);

  const fetchLayoutJson = async (subType: string) => {
    if (!subType || loader) return;
    const resData = await FetchApi(GET_PLAN_TYPE, 'GET', {
      Authorization: `Bearer ${cookies?.token}`,
      os: 'WEB',
      dt: 'BROWSER',
      bn: 1,
    });

    return resData;
  };

  const {
    data: scrollData,
    isLoading: isScrollDataLoading,
    isFetching: isScrollDataFetching,
  } = useFetch({
    name: ['pageLayoutData', subType],
    fn: () => fetchLayoutJson(subType),
  });

  const fetchRechargePlan = async (mobileDetails: any) => {
    if (!mobileDetails?.opId || !mobileDetails?.id) return;
    const url = attachParams(GET_RECHARGE_PLAN, {
      opId: mobileDetails?.opId,
      cirId: mobileDetails?.cirId,
      type: '',
    });

    const resData = await FetchApi(url.href, 'GET', {
      Authorization: `Bearer ${cookies?.token}`,
      os: 'WEB',
      dt: 'BROWSER',
      bn: 1,
    });

    return resData;
  };

  const {
    data: rechargePlans,
    isLoading: isRechargePlansLoading,
    isFetching: isRechargePlansFetching,
  } = useFetch({
    name: ['getRechargePlans', mobileDetails],
    fn: () => fetchRechargePlan(mobileDetails),
  });

  const [planTypes, setPlanTypes] = useState<
    { description: string; type: string }[]
  >([]);
  const [groupedPlans, setGroupedPlans] = useState<
    { description: string; type: string }[]
  >([]);
  const [selectedPlans, setSelectedPlans] = useState([]);
  useEffect(() => {
    if (rechargePlans?.payload?.plans && scrollData?.payload) {
      const groupedData = rechargePlans?.payload?.plans?.reduce(
        (acc: any, item: any) => {
          if (!acc[`${item.planType}`]) {
            acc[`${item.planType}`] = [];
          }
          acc[`${item.planType}`].push(item);
          return acc;
        },
        {}
      );
      const filteredPlanType = scrollData?.payload?.filter(
        (ele: any) => groupedData[ele.type]
      );
      setPlanTypes([
        { description: 'All Plans', type: '' },
        ...filteredPlanType,
      ]);
      setGroupedPlans(groupedData);
    }
  }, [rechargePlans?.payload, scrollData]);

  useEffect(() => {
    if (!rechargePlans?.payload) return;
    if (!selectedOption) {
      setSelectedPlans(rechargePlans?.payload?.plans);
      return;
    }
    const filterdPlansOnType = groupedPlans[selectedOption];
    setSelectedPlans(filterdPlansOnType);
  }, [selectedOption, rechargePlans?.payload]);

  const searchHandle = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e!.target!.value);
  };

  useEffect(() => {
    if (!mobileDetails) {
      router.push('/pre-bill/?subType=mobile&st=mobile');
    }
  }, []);

  return (
    <DetailsTemplate
      heading='Mobile Recharge'
      childrenClass='overflow-hidden'
      className='flex flex-col'
      onClick={() => {
        router.push(`/pre-bill/?subType=mobile`);
      }}
      img={BillFetchSvg}
    >
      <div className='flex h-full flex-col'>
        <div className='h-fit'>
          <div className='flex items-center justify-between'>
            <div className='flex items-center gap-3'>
              <img
                src={`https://static.mobikwik.com/appdata/operator_icons/op${mobileDetails?.opId}.png`}
                alt='JvnlLogo'
                className='h-9 w-9 rounded-[50px] object-cover'
              />
              <div className='text-black-c1'>
                <p className='text-xs font-medium'>{mobileDetails?.name}</p>
                <p className='mt-1 text-xs font-normal'>
                  {mobileDetails?.number}
                </p>
              </div>
            </div>
            <Button
              className='!rounded-md !bg-custom-blue2 !font-medium !text-blue-800'
              btnName='Change'
              btnType='secondary'
              onClick={() => {
                router.push('/pre-bill/?subType=mobile&st=mobile');
                setMobileDetails({ ...mobileDetails, currentPage: 1 });
              }}
            />
          </div>

          <div className='my-6'>
            <SearchInput
              SearchIcon={LensIcon}
              placeholder={'Search plans'}
              handleOnChange={searchHandle}
              className='rounded-full border border-custom-g4 !bg-white-0'
              inputClass='!bg-white-0'
            />
          </div>
          <div className='flex gap-5 overflow-x-auto border-b border-custom-g2'>
            {rechargePlans?.payload?.plans &&
              planTypes?.map((ele: any, i: number) => (
                <p
                  key={i}
                  className={`whitespace-nowrap text-xs ${
                    selectedOption === ele?.type
                      ? 'border-b-2 border-solid border-blue-900 pb-2 font-medium text-black-c1'
                      : 'font-normal text-gray-0'
                  }`}
                  onClick={() => {
                    setSelectedOption(ele?.type);
                  }}
                >
                  {ele?.description}
                </p>
              ))}
          </div>
        </div>
        <Plans
          isLoading={
            !mobileDetails ||
            isScrollDataLoading ||
            isScrollDataFetching ||
            isRechargePlansLoading ||
            isRechargePlansFetching
          }
          rechargePlans={selectedPlans}
          searchValue={searchValue}
          mobileDetails={mobileDetails}
        />
      </div>
    </DetailsTemplate>
  );
};

export default MobileRechargePlans;

export const getServerSideProps: GetServerSideProps = async (context) => {
  const { resolvedUrl } = context;
  const subType = resolvedUrl?.split('/')[2];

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
      subType: subType || {},
    },
  };
};
