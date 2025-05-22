import Image from 'next/image';
import React, { useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';

import Button from '@/components/Button';
import useNewHttp from '@/hooks/useNewHttp';
import { GET_PROFILE_DATA } from '@/utils/APIConstant';
import { CookieNames } from '@/utils/constants';
import { capitalize } from '@/utils/helper';

import Heading from '../heading';
import { ShimmerCard } from '../shimmer-card';

const PendingProfiles = ({ layout }) => {
  const [cookies] = useCookies([CookieNames]);
  const [profilesData, setProfilesData] = useState([]);
  const [
    errorGetPendingProfiles,
    loaderGetPendingProfiles,
    sendPendingProfileReq,
  ] = useNewHttp();

  async function getRes(data: any) {
    setProfilesData(data?.payload?.pendingProfiles);
  }

  useEffect(() => {
    if (cookies?.accountId) {
      sendPendingProfileReq(
        `${GET_PROFILE_DATA}?accountId=${cookies.accountId || cookies.userId}`,
        'GET',
        null,
        getRes
      );
    }
  }, [cookies?.accountId]);

  return (
    <>
      {loaderGetPendingProfiles && (
        <div className="grid grid-cols-3 gap-5 xl:grid-cols-4">
          {Array(3)
            .fill(0)
            ?.map?.((_, i) => (
              <ShimmerCard key={i} />
            ))}
        </div>
      )}

      {profilesData?.length ? (
        <Heading title={layout?.t} subTitle={layout?.st}>
          <div className="grid grid-cols-3 gap-5 xl:grid-cols-4">
            {profilesData?.map((ele, index) => (
              <div
                key={index}
                className="rounded-[22px] border border-solid border-gray-c10 p-5"
              >
                <div className="flex items-center justify-between">
                  <div className="flex size-11 items-center justify-center rounded-[50px] border border-solid border-[#C8C8C840]">
                    <Image
                      src={ele?.logo}
                      width={30}
                      height={16}
                      alt="ProductSvg"
                      className="h-4 w-7"
                    />
                  </div>
                  <label className="flex h-5 items-center justify-center whitespace-nowrap rounded-lg bg-yellow-c2 px-2 py-1 text-xs font-normal text-yellow-c3">
                    {ele?.title ? capitalize(ele?.title) : ''}
                  </label>
                </div>
                <div className="pt-6">
                  <h4 className="text-base font-medium text-black-c4">
                    Business loan
                  </h4>
                  <p className="text-sm font-normal text-gray-c9">
                    Capital requested: ₹20,00,000
                  </p>
                </div>
                <div className="mt-6">
                  <Button
                    btnType="primary"
                    btnName="Continue to application"
                    loader={false}
                    className={'!bg-blue-c5 !text-blue-100'}
                  />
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
