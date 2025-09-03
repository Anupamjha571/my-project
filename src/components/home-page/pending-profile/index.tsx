import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import React, { useCallback, useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';

import useNewHttp from '@/hooks/useNewHttp';
import { GET_PROFILE_DATA } from '@/utils/APIConstant';
import { CookieNames } from '@/utils/constants';
import { formatCurrency, TitleCaseCapitalize } from '@/utils/helper';

import Heading from '../heading';

interface CardTypes {
  logo: string;
  title: string;
  programName: string;
  requestedLimit: number;
  approvedLimit: number;
  id: string;
  productType: string;
  cta: {
    label: string;
    value: string;
    disable: boolean;
  };
}

const ShimmerProgramCard = () => {
  return (
    <div
      className="animate-pulse rounded-[11px] bg-white-0 p-5"
      style={{
        boxShadow: '0px 2px 5.2px 0px rgba(218, 218, 218, 0.25)',
      }}
    >
      <div className="flex items-center justify-between">
        <div className="flex size-11 items-center justify-center rounded-full border border-[#C8C8C840] bg-gray-200" />
        <div className="h-5 w-20 rounded bg-gray-200" />
      </div>

      <div className="space-y-2 pt-6">
        <div className="h-4 w-36 rounded bg-gray-200" />
        <div className="h-3 w-48 rounded bg-gray-200" />
      </div>

      <div className="mt-6">
        <div className="h-8 w-24 rounded bg-gray-200" />
      </div>
    </div>
  );
};

const PendingProfiles = ({ layout }) => {
  const router = useRouter();
  const [cookies, setCookie] = useCookies(CookieNames);
  const [profilesData, setProfilesData] = useState([]);
  const [
    errorGetPendingProfiles,
    loaderGetPendingProfiles,
    sendPendingProfileReq,
  ] = useNewHttp();

  async function getRes(data: any) {
    setProfilesData(data?.payload?.pendingProfiles);
  }

  const fetchProfilesData = useCallback(() => {
    if (cookies?.accountId || cookies.userId)
      sendPendingProfileReq(
        `${GET_PROFILE_DATA}?accountId=${
          cookies.accountId || cookies.userId || cookies?.profileId
        }`,
        'GET',
        null,
        getRes
      );
  }, [cookies?.accountId, cookies.userId, cookies?.profileId]);

  useEffect(() => {
    fetchProfilesData();
  }, []);

  return (
    <>
      {loaderGetPendingProfiles && (
        <div className="grid grid-cols-2 gap-12">
          {Array(2)
            .fill(0)
            ?.map?.((_, i) => (
              <ShimmerProgramCard key={i} />
            ))}
        </div>
      )}

      {profilesData?.length ? (
        <Heading title={layout?.t} subTitle={layout?.st}>
          <div className="grid grid-cols-2 gap-6 xl:grid-cols-3">
            {profilesData?.map((ele: CardTypes, index: number) => (
              <div
                key={index}
                className="rounded-[11px] bg-white-0  p-5"
                style={{
                  boxShadow: '0px 4px 11.3px 0px rgba(175, 175, 175, 0.25)',
                }}
              >
                <div className="flex items-center justify-between">
                  {/* <div className="flex size-11 items-center justify-center rounded-[50px] border border-solid border-[#C8C8C840]"> */}
                  <Image
                    src={ele?.logo}
                    width={40}
                    height={40}
                    alt="ProductSvg"
                    className="size-10"
                  />
                  {/* </div> */}
                  <label className="flex items-center justify-center whitespace-nowrap rounded-[6px] border border-solid border-[#F5ECCE] bg-yellow-c2 px-2 py-1 text-xs font-normal text-yellow-c3">
                    {ele?.title ? TitleCaseCapitalize(ele?.title) : ''}
                  </label>
                </div>
                <div className="pt-4">
                  <h4 className="text-base font-semibold text-blue-c7">
                    {ele?.programName
                      ? TitleCaseCapitalize(ele?.programName)
                      : ''}
                  </h4>
                  <p className="text-sm font-normal text-gray-c9">
                    {ele?.approvedLimit
                      ? `Approved limit: ${
                          ele?.approvedLimit
                            ? `₹${formatCurrency(ele.approvedLimit)}`
                            : '--'
                        }`
                      : `Capital requested: ${
                          ele?.requestedLimit
                            ? `₹${formatCurrency(ele.requestedLimit)}`
                            : '--'
                        }`}
                  </p>
                </div>
                <div className="mt-5">
                  <Link
                    href={`${
                      ele?.cta?.disable === false ? '/on-boarding' : '#'
                    }`}
                    legacyBehavior
                    passHref
                  >
                    <a
                      onClick={() => {
                        setCookie('profileId', ele?.id, { path: '/' });
                        setCookie('productType', ele?.productType, {
                          path: '/',
                        });
                      }}
                      className={`block w-full rounded-[100px] p-3 text-center !text-xs font-medium ${
                        ele?.cta?.disable
                          ? '!bg-[#E8E8E8] !text-[#94979C]'
                          : '!bg-blue-c5 !text-blue-100'
                      }`}
                    >
                      {`${ele?.cta?.label || ''}`}
                    </a>
                  </Link>

                  {/* <Button
                    btnType="primary"
                    btnName={`${ele?.cta?.label || ''}`}
                    loader={false}
                    className={`!text-xs ${
                      ele?.cta?.disable
                        ? '!bg-[#E8E8E8] !text-[#94979C]'
                        : '!bg-blue-c5 !text-blue-100'
                    }`}
                    onClick={async () => {
                      if (ele?.cta?.disable === false) {
                        setCookie('profileId', ele?.id, { path: '/' });
                        await router?.push('/on-boarding');
                      }
                    }}
                  /> */}
                </div>
              </div>
            ))}
          </div>
        </Heading>
      ) : (
        ''
      )}
    </>
  );
};

export default PendingProfiles;
