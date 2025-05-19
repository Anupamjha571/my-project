import Image from 'next/image';
import React, { useCallback } from 'react';
import { useCookies } from 'react-cookie';
import toast from 'react-hot-toast';

import Button from '@/components/Button';
import Loader from '@/components/loader';
import useNewHttp from '@/hooks/useNewHttp';
import useWindowDimensions from '@/hooks/useWindowDimensions';
import SuccesSvg from '@/public/success_msg.svg';
import SuccessGrad from '@/public/succsss-gradient.svg';
import { USER_PROFILE_SAVE } from '@/utils/APIConstant';
import { CookieNames } from '@/utils/constants';
import type { OnBoardingProps } from '@/utils/interfaceConstants';

const SuccessCard: React.FC<OnBoardingProps> = ({ data }) => {
  const { isDesktopView } = useWindowDimensions();
  const [cookies] = useCookies(CookieNames);
  const [errorSendReq, loader, sendPostRequest] = useNewHttp();

  async function getPostRes(apiRes: any) {
    if (apiRes?.payload) {
      const route = isDesktopView ? '/' : '/loans';
      window.location.href = `${process.env.NEXT_PUBLIC_MERCHANT_V1}${route}`;
      return;
    }
    if (apiRes?.errorMessage) toast.error(apiRes?.errorMessage);
  }

  const submitHandler = useCallback(() => {
    if (loader) return;

    const body = {
      data: null,
      staticPageRes: 'Success',
      pageId: data?.payload?.pageId,
      pageCategory: data?.payload?.page?.category,
      prvPageId: data?.payload?.page?.prvPageId,
    };

    sendPostRequest?.(
      `${USER_PROFILE_SAVE}${cookies?.userId}`,
      'POST',
      body,
      getPostRes
    );
  }, [loader, cookies]);

  return (
    <div className="relative">
      {loader && (
        <div className="absolute left-1/2 top-1/2">
          <Loader />
        </div>
      )}

      <div
        className={`relative flex h-[95vh] items-center justify-center bg-gray-c2 ${
          loader && 'opacity-50'
        }`}
      >
        <div className="h-fit w-1/2  rounded-md bg-white-0 text-center">
          <div className="rounded-md">
            <Image
              src={SuccessGrad}
              alt="success-grad"
              className="w-full rounded-md"
            />
          </div>
          <div className="-mt-20 flex flex-col justify-between px-28 pb-9">
            <div>
              <div className=" mb-10 flex w-full justify-center">
                <Image src={SuccesSvg} alt="icon" className="!z-50" />
              </div>
              <h1 className="font-['Inter'] text-xl font-medium text-zinc-700">
                Congratulations! You're Ready to Go!
              </h1>
              <h2 className="font-['Inter'] text-lg font-normal leading-7 text-zinc-500">
                Loan onboarding is successfully completed, and you can now use
                your credit limit.
              </h2>
            </div>

            <Button
              btnType={'primary'}
              btnName={'Continue'}
              className="mt-16 !rounded-md"
              onClick={submitHandler}
              loader={Boolean(loader)}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuccessCard;
