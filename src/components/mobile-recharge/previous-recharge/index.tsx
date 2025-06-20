import Image from 'next/image';
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';

import Button from '@/components/dynamicLayout/button';
import Loader from '@/components/loader';
import SearchInput from '@/components/searchInput';
import { details } from '@/context/DetailsContext';
import { useFetch } from '@/hooks/useFetch';
import LensIcon from '@/public/dynamic-icons/search-lens.svg';
import WhiteCheckIcon from '@/public/white-check.svg';
import { GET_ALL_OPERATORS, GET_RECHARGE_CIRCLES } from '@/utils/APIConstant';
import FetchApi from '@/utils/FetchApi';
import { useCookies } from 'react-cookie';
import { CookieNames } from '@/utils/constants';

const OperatorSelector = ({
  subType,
  setCurrentPage,
  setMobileDetails,
}: {
  subType: string;
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
  setMobileDetails: React.Dispatch<React.SetStateAction<any>>;
}) => {
  const [cookies] = useCookies(CookieNames);
  const fetchOperator = async (subType: string) => {
    if (!subType) return;
    const url = `${GET_ALL_OPERATORS}/${subType.toLocaleUpperCase()}/operators`;

    const resData = await FetchApi(url, 'GET', {
      Authorization: `Bearer ${cookies?.token}`,
      os: 'WEB',
      dt: 'BROWSER',
      bn: 1,
    });

    return resData;
  };

  const {
    data: operatorData,
    isLoading: isOperatorDataLoading,
    isFetching: isOperatorDataFetching,
  } = useFetch({
    name: ['operatorData', subType],
    fn: () => fetchOperator(subType),
  });
  const [selectedOperator, setSelectedOperator] = useState<any>(null);
  // console.log('selectedOperator', selectedOperator);

  if (isOperatorDataLoading || isOperatorDataFetching) {
    return (
      <div className='flex h-[60vh] items-center justify-center'>
        <Loader />
      </div>
    );
  }
  return (
    <div className='flex h-full flex-col justify-between gap-6'>
      <div className='flex h-full flex-col divide-y overflow-auto rounded'>
        {operatorData?.payload &&
          operatorData?.payload?.map((operator: any, i: number) => (
            <div
              className='flex items-center justify-between p-4'
              key={i}
              onClick={() => setSelectedOperator(operator)}
            >
              <div className='flex items-center gap-4'>
                <img
                  src={`https://static.mobikwik.com/appdata/operator_icons/op${operator?.opId}.png`}
                  alt='icon'
                  className='flex h-10 w-10 items-center justify-center overflow-hidden rounded-lg bg-white-0'
                />
                <header className='text-sm font-semibold'>
                  {operator?.name}
                </header>
              </div>
              <div
                className={`h-6 w-6  rounded-full ${
                  selectedOperator?.opId === operator?.opId
                    ? 'bg-custom-blue1'
                    : 'border-2 border-custom-g3'
                }`}
              >
                <Image src={WhiteCheckIcon} alt='check' />
              </div>
            </div>
          ))}
      </div>
      <Button
        btnType='primary'
        btnName='Continue'
        className='!w-full !rounded-md !bg-custom-blue1 !px-4 !py-2.5 !text-sm !font-medium !text-white-0'
        onClick={() => {
          setCurrentPage((prev) => prev + 1);
          setMobileDetails((prev: any) => ({
            ...prev,
            ...selectedOperator,
          }));
        }}
      />
    </div>
  );
};
const CircleSelector = ({
  subType,
  mobileDetails,
}: {
  subType: string;
  mobileDetails: any;
}) => {
  const [cookies] = useCookies(CookieNames);
  const router = useRouter();
  const { setData } = details();
  // console.log('mobileDetails', mobileDetails);

  const fetchOperator = async (subType: string) => {
    if (!subType) return;
    const resData = await FetchApi(GET_RECHARGE_CIRCLES, 'GET', {
      Authorization: `Bearer ${cookies?.token}`,
      os: 'WEB',
      dt: 'BROWSER',
      bn: 1,
    });

    return resData;
  };

  const {
    data: circleData,
    isLoading: isCircleDataLoading,
    isFetching: isCircleDataFetching,
  } = useFetch({
    name: ['circleData', subType],
    fn: () => fetchOperator(subType),
  });

  const [selectedCircle, setCircleOperator] = useState<any>(null);
  if (isCircleDataLoading || isCircleDataFetching) {
    return (
      <div className='flex h-[60vh] items-center justify-center'>
        <Loader />
      </div>
    );
  }
  return (
    <div className='flex h-full flex-col justify-between gap-6 pb-4'>
      <div className='flex flex-col divide-y overflow-auto'>
        {circleData?.payload &&
          circleData?.payload?.map((operator: any, i: number) => (
            <div
              key={i}
              className={`flex items-center justify-between px-4 py-3`}
              onClick={() => setCircleOperator(operator)}
            >
              <header className='text-sm font-semibold'>
                {operator?.name}
              </header>

              <div
                className={`h-6 w-6  rounded-full ${
                  selectedCircle?.id === operator?.id
                    ? 'bg-custom-blue1'
                    : 'border-2 border-custom-g3'
                }`}
              >
                <Image src={WhiteCheckIcon} alt='check' />
              </div>
            </div>
          ))}
      </div>
      <Button
        btnType='primary'
        btnName='Proceed'
        className='!w-full !rounded-md !bg-custom-blue1 !px-4 !py-2.5 !text-sm !font-medium !text-white-0'
        onClick={() => {
          router.push('pre-bill/mobile');
          setData({
            ...mobileDetails,
            ...selectedCircle,
            cirId: selectedCircle?.id,
          });
        }}
      />
    </div>
  );
};

const PreviousRecharges = ({
  isLoading,
  billData,
  currentPage,
  setCurrentPage,
  subType,
}: {
  isLoading: boolean;
  billData: any;
  currentPage: number;
  subType: string;
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
}) => {
  const router = useRouter();
  const { data, setData } = details();
  const [searchValue, setSearchValue] = useState('');
  const [mobileDetails, setMobileDetails] = useState<any>(null);
  const [filteredList, setFilteredList] = useState([]);

  useEffect(() => {
    if (!data) return;
    setMobileDetails(data);
  }, [data]);

  useEffect(() => {
    if (!billData?.payload) return;
    setFilteredList(billData?.payload);
  }, [billData?.payload]);

  const searchHandle = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e!.target!.value);
    const filterMobile = billData?.payload?.filter((data: any) =>
      data?.number?.includes(e!.target!.value)
    );

    setFilteredList(filterMobile);
  };
  if (isLoading) {
    return (
      <div className='flex h-[60vh] items-center justify-center'>
        <Loader />
      </div>
    );
  }
  if (currentPage === 1) {
    return (
      <OperatorSelector
        subType={subType}
        setCurrentPage={setCurrentPage}
        setMobileDetails={setMobileDetails}
      />
    );
  }
  if (currentPage === 2) {
    return <CircleSelector subType={subType} mobileDetails={mobileDetails} />;
  }
  return (
    <>
      {subType === 'DTH' ? (
        <div
          onClick={() => router.push('/pre-bill/DTH')}
          className='flex cursor-default items-center gap-4 rounded-lg border border-dashed border-custom-blue1 p-4 text-center text-sm font-semibold text-custom-blue1'
        >
          <div className='flex h-8 w-8 items-center justify-center rounded-full bg-custom-blue1 text-lg text-white-0'>
            N
          </div>
          <header className='text-sm font-normal'>Add New DTH Account</header>
        </div>
      ) : (
        <div className='h-fit'>
          <SearchInput
            SearchIcon={LensIcon}
            placeholder={'Enter mobile number'}
            handleOnChange={searchHandle}
            className='rounded-full border border-custom-g4 !bg-white-0'
            inputClass='!bg-white-0'
          />
        </div>
      )}
      <div className='h-full max-h-full'>
        {searchValue.match(/^[6-9]\d{9}$/) && filteredList?.length === 0 && (
          <div
            className='mt-4 flex items-center gap-4 rounded border border-dashed border-custom-blue1 p-4 text-custom-blue1'
            onClick={() => {
              setCurrentPage(1);
              setMobileDetails({ number: searchValue });
            }}
          >
            <header className='flex aspect-square h-10 items-center justify-center rounded-full bg-custom-blue1 text-white-0'>
              N
            </header>
            <div className='flex flex-col'>
              <header className='text-sm font-medium text-custom-b2'>
                New Number
              </header>
              <header className='text-xs text-custom-g3'>{searchValue}</header>
              <header className='text-xs font-medium text-custom-blue1'>
                Tap to add this number
              </header>
            </div>
          </div>
        )}
        <h1 className='my-4 text-sm font-semibold text-black-c1'>
          Previous Recharges
        </h1>
        <div className='flex pb-24 h-full max-h-full flex-col divide-y divide-custom-g2 overflow-auto rounded-lg p-3'>
          {filteredList && filteredList?.length > 0
            ? filteredList?.map((data: any, index: number) => (
                <div
                  className='flex items-center justify-between gap-5 py-3'
                  key={index}
                >
                  <div className='flex items-center gap-3'>
                    <img
                      src={`https://static.mobikwik.com/appdata/operator_icons/op${data?.opId}.png`}
                      alt='icon'
                      className='flex h-10 w-10 items-center justify-center overflow-hidden rounded-lg bg-white-0'
                    />
                    <p className='text-sm font-normal text-black-c1'>
                      {data?.number}
                    </p>
                  </div>
                  <Button
                    className='!rounded-full !bg-custom-blue1 !p-2 !text-xs !font-medium !text-white-0'
                    btnName='Recharge Now'
                    btnType='primary'
                    onClick={() => {
                      if (subType === 'DTH') {
                        router.push('/pre-bill/DTH/payment/');
                      } else {
                        router.push('/pre-bill/mobile');
                      }
                      setData(data);
                    }}
                  />
                </div>
              ))
            : null}
        </div>
      </div>
    </>
  );
};

export default PreviousRecharges;
