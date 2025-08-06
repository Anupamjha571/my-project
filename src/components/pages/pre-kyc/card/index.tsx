import Image from 'next/image';
import React, { useMemo } from 'react';

import Button from '@/components/Button';
import MismatchSvg from '@/public/mismatch.svg';

interface MismatchDetailsProps {
  data: {
    matched: boolean;
    fieldName: string;
  };
}

const MismatchDetails: React.FC<MismatchDetailsProps> = ({ data }) => (
  <>
    {!data?.matched ? (
      <div className="flex gap-4">
        <Image src={MismatchSvg} alt="Mismatchsvg" />
        <span className="text-xs font-medium text-black-1000">
          {data?.fieldName}
        </span>
      </div>
    ) : (
      ''
    )}
  </>
);

const Card = ({ ele, onGetOtp, setPromoterData, ind, handleDigioSubmit }) => {
  const className = `rounded-md border border-solid px-2 py-1 text-xxs font-normal ${
    ele?.otpVerified || ele?.digitalKycDone || ele?.manualKycDone
      ? 'text-green-c2 border-green-c2'
      : 'text-yellow-c5 border-yellow-c5'
  } ${
    !ele?.allMatched && ele?.otpVerified && ele?.fieldSummaries?.length
      ? 'text-red-c1 border-red-c1'
      : ''
  }`;

  const btnName = useMemo(
    () => (!ele?.otpVerified && ele?.ckycEnable ? 'Get OTP' : 'Proceed KYC'),
    [ele]
  );

  const getKycStatus = (ele) => {
    if (!ele?.allMatched && ele?.otpVerified && ele?.fieldSummaries?.length) {
      return 'Mismatch detected';
    }
    if (ele?.digitalKycDone || ele?.manualKycDone) {
      return 'KYC done';
    }
    if (ele?.otpVerified) {
      return 'Verified';
    }
    return 'Verification pending';
  };

  const btnClassName =
    'mt-4 !w-24 rounded-md bg-blue-100 p-[10px] text-xxs font-medium text-white-0';

  return (
    <div className="col-span-1 min-w-[288px] grow">
      <div className="flex items-center justify-between rounded-t-xl border border-solid  border-blue-c4 bg-white-0 px-4 py-[10px]">
        <h6 className="text-xs font-medium text-black-1000">
          Promoter {ind + 1}
        </h6>
        <p className={className}>{getKycStatus(ele)}</p>
      </div>
      <div className="rounded-b-xl border border-t-0 border-solid border-blue-c4 bg-blue-c5 px-4  py-[10px]">
        {!ele?.allMatched && ele?.otpVerified && ele?.fieldSummaries?.length ? (
          <>
            <div className="mb-4 flex justify-between">
              <p className="text-[11px] font-normal text-gray-c17">
                Full name
                <br />
                <span className="text-xs font-medium text-black-1000">
                  {ele?.promoterName}
                </span>
              </p>
              <p className="text-[11px] font-normal text-gray-c17">
                PAN Number
                <br />
                <span className="text-xs font-medium text-black-1000">
                  {ele?.promoterPan}
                </span>
              </p>
            </div>
            <div className="flex flex-col gap-4">
              {ele?.fieldSummaries?.map((item, index: number) => (
                <MismatchDetails data={item} key={index} />
              ))}
            </div>
          </>
        ) : (
          <div className="flex justify-between">
            <p className="text-[11px] font-normal text-gray-c17">
              Full name
              <br />
              <span className="text-xs font-medium text-black-1000">
                {ele?.promoterName}
              </span>
            </p>
            <p className="text-[11px] font-normal text-gray-c17">
              PAN Number
              <br />
              <span className="text-xs font-medium text-black-1000">
                {ele?.promoterPan}
              </span>
            </p>
          </div>
        )}
        {!ele?.otpVerified && ele?.ckycEnable ? (
          <Button
            btnName={btnName}
            btnType="primary"
            onClick={() => {
              setPromoterData(ele);
              onGetOtp(ele, false);
            }}
            className={btnClassName}
            loader={false}
          />
        ) : (
          ''
        )}

        {(ele?.digitalKycEnable || ele?.manualKycEnable) &&
        !ele?.digitalKycDone &&
        !ele?.manualKycDone &&
        ((ele?.otpVerified && ele?.ckycEnable) ||
          (ele?.otpVerified && ele?.manualKycEnable) ||
          (!ele?.ckycEnable && !ele?.otpVerified)) ? (
          <Button
            btnName={btnName}
            btnType="primary"
            onClick={() => {
              setPromoterData(ele);
              handleDigioSubmit(
                ele?.digioKycInitResponse,
                ele?.promoterPan,
                ele?.manualKycEnable,
                ele?.manualKycDocs
              );
            }}
            className={btnClassName}
            loader={false}
          />
        ) : (
          ''
        )}
      </div>
    </div>
  );
};

export default Card;
