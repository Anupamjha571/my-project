import Image from 'next/image';
import { useRouter } from 'next/router';
import React from 'react';
import { useCookies } from 'react-cookie';

import Button from '@/components/Button';
import CircleChart from '@/components/circle-chart';
import useWindowDimensions from '@/hooks/useWindowDimensions';
import { CookieNames } from '@/utils/constants';
import { capitalize, formatCurrency } from '@/utils/helper';

interface CardProps {
  data: {
    id: string;
    logo: string;
    programName: string;
    wallet: {
      creditLimit: number;
      availableCredit: number;
    };
  }[];
}

const Card: React.FC<CardProps> = ({ data }) => {
  const { isDesktopView } = useWindowDimensions();
  const [cookies, setCookie] = useCookies(CookieNames);
  const router = useRouter();
  return (
    <>
      {data?.map((d, i: number) => (
        <div
          key={i}
          className="mb-4 rounded-xl border border-solid border-gray-c13 p-4"
          style={{ boxShadow: '0px 0px 10.4px 0px #F5F5F5' }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex size-9 items-center justify-center rounded-[50px] border border-solid border-gray-c13">
                <Image src={d?.logo} alt="ProfileImage" width={16} height={8} />
              </div>
              <h6 className="text-xs font-medium">
                {d?.programName ? capitalize(d?.programName) : ''}
              </h6>
            </div>
            <p className="rounded-2xl bg-[#E2FFDF] px-2 py-1 text-xxs font-medium text-[#184A01]">
              Active
            </p>
          </div>
          <hr className="my-3" />

          <div className="mb-4 mt-1 flex justify-between">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <div className="size-3 rounded-[50px] bg-custom-b1"></div>
                <div className="flex flex-col gap-2">
                  <p className="!m-0 text-sm font-medium">
                    ₹{formatCurrency(d?.wallet?.creditLimit) ?? '--'}
                  </p>
                  <p className="!m-0 text-xs font-normal opacity-60">
                    Limit approved{' '}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="size-3 rounded-[50px] bg-[#D4E0FF]"></div>
                <div className="flex flex-col gap-2">
                  <p className="!m-0 text-sm  font-medium">
                    {' '}
                    ₹{formatCurrency(d?.wallet?.availableCredit) ?? '--'}
                  </p>
                  <p className="!m-0 text-xs font-normal opacity-60">
                    Limit left{' '}
                  </p>
                </div>
              </div>
            </div>

            <div className="w-28">
              <CircleChart
                seriesNo={[
                  ((d?.wallet?.availableCredit || 0) /
                    (d?.wallet?.creditLimit || 0)) *
                    100,
                ]}
                color={`#6290FE`}
              />
            </div>
          </div>

          <Button
            btnName={'Access >'}
            btnType="primary"
            loader={false}
            onClick={() => {
              setCookie('profileId', d?.id, { path: '/' });
              const route = isDesktopView ? '/' : 'loans';
              router.push(
                `${process.env.NEXT_PUBLIC_MERCHANT_V1}/auth?userId=${
                  d?.id
                }&token=${cookies?.token}&route=${route}&version=${
                  cookies?.version
                }&refreshToken=${cookies?.refreshToken}&source=${
                  cookies?.source || ''
                }&mobile=${cookies?.mobile}`
              );
            }}
          />
        </div>
      ))}
    </>
  );
};

export default Card;
