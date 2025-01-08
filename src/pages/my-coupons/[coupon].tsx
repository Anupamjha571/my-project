import Image from 'next/image';
import React, { useEffect, useState } from 'react';

import CopyIcon from '@/public/copy-icon.svg';
// import ShareIcon from '@/public/share-icon.svg';
import DetailsTemplate from '@/templates/DetailsTemplate';
import { GetServerSidePropsContext } from 'next';
import { ALL_MY_COUPON } from '@/utils/APIConstant';
import { fetchWithAuth } from '@/utils/helper';
import { useRouter } from 'next/router';
import moment from 'moment';
import RedeemCard from '@/components/offers-card-components/redeemCard';
import TermsNCondition from '@/components/offers-card-components/terms';

const Coupon = ({ data }) => {
  const [isCopied, setIsCopied] = useState<string>('');
  const [coupons, setCoupons] = useState([]);
  const router = useRouter();

  const [isPinVisible, setIsPinVisible] = useState<number>(0);

  const togglePinVisibility = (pin: number) => {
    setIsPinVisible(pin);
    if (isPinVisible === pin) setIsPinVisible(0);
  };

  const handleCopyClick = (textToCopy: string) => {
    // Create a new textarea element to copy the text
    const textarea = document.createElement('textarea');
    textarea.value = textToCopy;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);

    // Update the copy status
    setIsCopied(textToCopy);
  };

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setIsCopied('');
    }, 1500);

    return () => clearTimeout(timeoutId);
  }, [isCopied]);

  useEffect(() => {
    let filteredData = [];

    if (data?.payload?.length) {
      filteredData = data?.payload?.filter((ele: any) => {
        return ele?.id === router?.query?.coupon;
      });
    }
    if (filteredData?.[0]?.edenredVouchers?.length) {
      setCoupons(filteredData?.[0]);
    } else setCoupons([]);
  }, [data?.payload, router?.isReady]);

  return (
    <DetailsTemplate heading="Order Number">
      <div className="shadow-2xl p-3 rounded-2xl">
        <div>
          <div className="mb-1 text-xl font-bold tracking-[0.2px] text-gray-g11">
            {coupons?.title}
          </div>
          <div className="border border-solid border-gray-0"></div>
          <div className="mt-1 mb-3 flex flex-col items-end">
            <label className="text-xxs font-medium text-gray-0">
              Date of issue
            </label>
            <h6 className="text-xxs font-semibold text-black">
              {moment(coupons?.creationDate).format('DD/MM/YYYY')}
            </h6>
          </div>
        </div>
        <div className="mt-10 pb-10">
          {coupons?.edenredVouchers?.map((ele, i: number) => {
            return (
              <div
                key={i}
                className="mt-3 flex items-center justify-center gap-4"
              >
                <div className="flex w-56 items-center justify-between rounded border border-dashed border-black py-1 px-3">
                  <div>
                    <label className="text-xxs font-normal text-blue-900">
                      Use Code
                    </label>
                    <h3 className="text-xs font-bold text-black">
                      {ele?.viewCode}
                    </h3>
                    <div className="flex flex-col gap-1 rounded bg-gray-g14 px-1">
                      {ele?.voucherRef && (
                        <div className="mt-1 flex gap-1 items-center justify-between">
                          <label className="text-xxs font-normal text-blue-900">
                            Vocuher:
                          </label>
                          <h3 className="text-xs font-bold text-black">
                            {ele?.voucherRef}
                          </h3>
                        </div>
                      )}
                      {ele?.pinCode && (
                        <div className="flex gap-1 items-center justify-between rounded">
                          <label className="text-xxs font-normal text-blue-900">
                            PIN:
                          </label>
                          <h3 className="text-xs font-bold text-black">
                            {ele?.pinCode === isPinVisible
                              ? ele?.pinCode
                              : '*****'}
                          </h3>
                          <label
                            className="cursor-pointer text-[5px] font-bold text-gray-g15"
                            onClick={() => togglePinVisibility(ele?.pinCode)}
                          >
                            View
                          </label>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-2 flex-col items-end">
                    <div
                      className={`${
                        (ele?.pinCode === isCopied ||
                          ele?.voucherRef === isCopied) &&
                        'tooltip tooltip-open tooltip-top'
                      } flex h-6 w-6 cursor-pointer items-center justify-center rounded-[50px] bg-gray-g13`}
                      data-tip={`${
                        ele?.pinCode === isCopied ||
                        ele?.voucherRef === isCopied
                          ? 'Copied'
                          : ''
                      }`}
                    >
                      <Image
                        src={CopyIcon}
                        alt="CopyIcon"
                        onClick={() =>
                          handleCopyClick(
                            ele?.pinCode ? ele?.pinCode : ele?.voucherRef
                          )
                        }
                      />
                    </div>

                    {ele?.edenredUrl && (
                      <a
                        href={ele?.edenredUrl}
                        target="_blank"
                        className="text-xxs font-thin text-blue-900 underline"
                      >
                        Redeem
                      </a>
                    )}
                  </div>
                </div>
                {/* <div className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-[50px] bg-gray-g13">
                  <Image src={ShareIcon} alt="ShareIcon" />
                </div> */}
              </div>
            );
          })}
        </div>
      </div>
      <RedeemCard data={coupons?.redeem?.points} />
      <TermsNCondition data={coupons?.termCondition} />
    </DetailsTemplate>
  );
};

export default Coupon;

export async function getServerSideProps(context: GetServerSidePropsContext) {
  const searchQuery = context.query.query || '';
  const tokenCookie = context.req.cookies.token;

  const url = `${ALL_MY_COUPON}?userId=${context.req.cookies.id}&query=${searchQuery}`;

  return fetchWithAuth(url, tokenCookie, context);
}
