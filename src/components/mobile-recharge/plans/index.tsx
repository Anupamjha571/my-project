import { useRouter } from 'next/router';
import React, { useState } from 'react';
import { toast } from 'react-hot-toast';

import BottomSheet from '@/components/bottomSheet';
import Button from '@/components/dynamicLayout/button';
import Loader from '@/components/loader';
import { details } from '@/context/DetailsContext';
import { GET_SUBTYPE_USER } from '@/utils/APIConstant';
import FetchApi from '@/utils/FetchApi';
import { useCookies } from 'react-cookie';
import { CookieNames } from '@/utils/constants';

const Plans = ({
  isLoading,
  rechargePlans,
  searchValue,
  mobileDetails,
}: {
  isLoading: boolean;
  rechargePlans: any;
  searchValue: string;
  mobileDetails: any;
}) => {
  const { setData } = details();
  const router = useRouter();
  const [loader, setLoader] = useState(false);
  const [cookies] = useCookies(CookieNames);

  const validatePlan = async (details: any) => {
    setLoader(true);
    try {
      const url = `${GET_SUBTYPE_USER}${cookies?.userId}/plan/validate`;
      const body = {
        adParams: details?.adParams,
        opId: details?.opId,
        cirId: details?.cirId || details?.circleId,
        number: details?.number,
        amt: details?.amount,
        planId: details?.planCode,
        subType: 'MOBILE',
      };

      const res = await FetchApi(
        url,
        'POST',
        {
          Authorization: `Bearer ${cookies?.token}`,
        },
        body
      );
      if (!res?.payload?.success) {
        toast.error(res?.payload?.message?.text);
        return;
      }
      setData({
        ...mobileDetails,
        ...details,
      });
      router.push('mobile/payment');
    } catch (error) {
    } finally {
      setLoader(false);
    }
  };

  const [planDetails, setPlanDetails] = useState<any>(null);

  if (isLoading || loader) {
    return (
      <div className='flex h-[60vh] items-center justify-center'>
        <Loader />
      </div>
    );
  }
  return (
    <div className='h-full max-h-full overflow-auto'>
      <div className='mt-5 flex h-full flex-col gap-4 overflow-auto'>
        {rechargePlans &&
          rechargePlans
            ?.filter((ele: any) => `${ele?.amount}`.includes(searchValue))
            ?.map((ele: any, i: number) => (
              <div
                className='flex flex-col divide-y rounded-[10px] border border-solid border-[#EAEAEA]'
                key={i}
                onClick={() => {
                  validatePlan({ ...mobileDetails, ...ele });
                  // setData({
                  //   ...ele,
                  //   ...mobileDetails,
                  // });
                  // router.push('mobile/payment');
                }}
              >
                <div className='p-4 pb-3'>
                  <div className='flex justify-between'>
                    <div className='flex items-center gap-2'>
                      {ele?.popular ? (
                        <label className='rounded-full bg-custom-blue1 px-2 py-1 text-xxs font-medium text-white-0'>
                          Popular
                        </label>
                      ) : null}
                      {ele?.special ? (
                        <label className='rounded-full bg-custom-blue1 px-2 py-1 text-xxs font-medium text-white-0'>
                          Special
                        </label>
                      ) : null}
                    </div>
                    <div
                      className='flex flex-col gap-1 py-1 pl-4 pr-1'
                      onClick={(event) => {
                        setPlanDetails(ele);
                        event.stopPropagation();
                      }}
                    >
                      {[1, 2, 3].map((dot) => (
                        <div
                          key={dot}
                          className='h-1 w-1 rounded-full bg-custom-g3'
                        />
                      ))}
                    </div>
                  </div>
                  <div className='flex items-center justify-between mt-1'>
                    <h1 className='text-xl font-medium text-black-c1'>
                      ₹{ele?.amount}
                    </h1>
                    <div>
                      <span className='text-xs font-medium text-black-c1'>
                        {ele?.validity}
                      </span>
                      <br />
                      <span className='text-xs font-normal text-gray-0'>
                        Validity
                      </span>
                    </div>
                    <div>
                      <span className='text-xs font-medium text-black-c1'>
                        {ele?.dataBenefit || 0}
                      </span>
                      <br />
                      <span className='text-xs font-normal text-gray-0'>
                        Data
                      </span>
                    </div>
                    {/* <Image src={RightArrow} alt='arrow' /> */}
                  </div>
                </div>
                <div className='p-4 pt-3'>
                  <ul className='list-disc px-4 text-xs font-normal text-black-c1'>
                    {ele?.planName && <li>Plan - {ele?.planName}</li>}
                    {ele?.planDetailItemList?.map(
                      (ele: {
                        key: string;
                        displayName: string;
                        displayValue: string;
                      }) => {
                        if (ele?.displayValue && ele?.displayValue !== '-') {
                          return (
                            <li key={ele?.key}>
                              {ele?.displayName} - {ele?.displayValue}
                            </li>
                          );
                        }
                        return null;
                      }
                    )}
                  </ul>
                </div>
                <div className='flex flex-wrap gap-3 px-4 py-2'>
                  {ele?.planBenefitItemList &&
                    ele?.planBenefitItemList?.map((item: any) => (
                      <img
                        key={item?.logoUrl}
                        src={item?.logoUrl}
                        alt=''
                        className='h-6 w-6 rounded-full border border-custom-g2'
                      />
                    ))}
                </div>
              </div>
            ))}
      </div>
      {planDetails && (
        <div className='h-screen bg-black-10 absolute left-0 w-full bg-opacity-50 top-0'>
          <div className='fixed bottom-0 left-0 w-full'>
            <BottomSheet
              heading={planDetails?.planName}
              toggleSupplierModal={() => setPlanDetails(null)}
            >
              <div className='flex flex-col justify-between max-h-[70vh] gap-3 divide-y p-4'>
                <div className='flex flex-col overflow-auto gap-3 h-full divide-y'>
                  <div className='flex justify-between'>
                    <header className='text-2xl font-semibold text-custom-b2'>
                      ₹{planDetails?.amount}
                    </header>
                    <div className='flex items-center gap-2'>
                      {planDetails?.popular ? (
                        <label className='rounded-full bg-custom-blue1 px-2 py-1 text-xxs font-medium text-white-0'>
                          Popular
                        </label>
                      ) : null}
                      {planDetails?.special ? (
                        <label className='rounded-full bg-custom-blue1 px-2 py-1 text-xxs font-medium text-white-0'>
                          Special
                        </label>
                      ) : null}
                    </div>
                  </div>
                  <div className='py-3'>
                    <ul className='list-disc px-4 text-xs font-normal text-black-c1'>
                      {planDetails?.planName && (
                        <li>Plan - {planDetails?.planName}</li>
                      )}
                      <li>Unlimited Calls</li>
                      {planDetails?.dataBenefit && (
                        <li>Data Benefit - {planDetails?.dataBenefit}</li>
                      )}
                      {planDetails?.planDetailItemList?.map(
                        (ele: {
                          key: string;
                          displayName: string;
                          displayValue: string;
                        }) => {
                          if (ele?.displayValue && ele?.displayValue !== '-') {
                            return (
                              <li key={ele?.key}>
                                {ele?.displayName} - {ele?.displayValue}
                              </li>
                            );
                          }
                          return null;
                        }
                      )}
                    </ul>
                  </div>
                  {planDetails?.planDescription && (
                    <div className='py-3'>
                      <header className='text-sm mb-2 font-medium text-custom-b2'>
                        Description
                      </header>
                      <header className='text-xs font-normal text-custom-g3'>
                        <ul className='list-disc px-4 text-xs font-normal text-black-c1'>
                          {planDetails?.planDescription
                            ?.split('\n')
                            ?.map((ele: string) => (
                              <li key={ele}>{ele}</li>
                            ))}
                        </ul>
                      </header>
                    </div>
                  )}
                  {Array.isArray(planDetails?.planBenefitItemList) &&
                    planDetails?.planBenefitItemList?.length > 0 && (
                      <div className='py-3'>
                        <header className='text-sm font-medium text-custom-b2'>
                          Additional Benefits
                        </header>
                        <div className='flex flex-col'>
                          {planDetails?.planBenefitItemList &&
                            planDetails?.planBenefitItemList?.map(
                              (item: any, ind: number) => (
                                <div
                                  key={ind}
                                  className='flex items-center gap-2 py-2'
                                >
                                  <img
                                    src={item?.logoUrl}
                                    alt=''
                                    className='h-6 w-6 rounded-full border border-custom-g2'
                                  />
                                  <header className='text-xs font-normal text-custom-b2'>
                                    {item?.displayName}
                                  </header>
                                </div>
                              )
                            )}
                        </div>
                      </div>
                    )}
                </div>
                <Button
                  btnType='primary'
                  btnName={`PROCEED WITH ₹ ${planDetails?.amount}`}
                  className='!w-full !h-fit !rounded-md !bg-custom-blue1 !px-4 !py-2.5 !text-sm !font-medium !text-white-0'
                  onClick={() => {
                    validatePlan({ ...mobileDetails, ...planDetails });
                  }}
                />
              </div>
            </BottomSheet>
          </div>
        </div>
      )}
    </div>
  );
};

export default Plans;
