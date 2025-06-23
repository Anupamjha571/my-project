import moment from 'moment';
import Image from 'next/image';
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';

import Button from '@/components/dynamicLayout/button';
import useWindowDimensions from '@/hooks/useWindowDimensions';
import SuccessCheck from '@/public/success-check.svg';
import DetailsTemplate from '@/templates/DetailsTemplate';
import MainForDesktop from '@/templates/MainForDesktop';
import { formatCurrency } from '@/utils/helper';

const listData = [
  'Our team will verify the details of your gold and assess its value.',
  `Once verified, we'll inform you about the loan approval and terms.`,
  `You can check the status of your application in “Loan tab” in the app.`,
];

const listForMicroLap = [
  'Our team will verify the property details and supporting documents.',
  `Once verified, we'll notify you about the loan approval and terms.`,
  `You can track the status of your application in the “Loan” tab of the app.`,
];

const DetailsCard = ({
  cardDetails,
}: {
  cardDetails: { heading: string; details: any };
}) => {
  return (
    <div className="flex flex-col gap-2 rounded-xl border border-gray-400 bg-gray-50 p-3">
      <header className="text-sm font-semibold text-black-10">
        {cardDetails?.heading}:
      </header>
      <div className="flex flex-col gap-1">
        {Object.keys(cardDetails?.details)?.map((details, ind) => {
          if (cardDetails?.details[details]) {
            return (
              <div key={ind} className="flex justify-between">
                <header className="text-sm font-light capitalize">
                  {details}
                </header>
                <header className="text-sm font-medium">
                  {cardDetails?.details[details]}
                </header>
              </div>
            );
          }
          return null;
        })}
      </div>
    </div>
  );
};
const GoldLoanInProcess = ({ parsedData }: any) => {
  return (
    <div className="mt-12 flex h-full flex-col gap-4 overflow-auto">
      <div className="flex flex-col gap-2 rounded-xl border border-gray-400 bg-gray-50 p-3">
        <div className="flex justify-between">
          <div className="flex items-center gap-1 text-xs text-black-c1">
            <span>Application Id:</span>
            <span className="font-semibold text-blue-900">
              #{parsedData?.id}
            </span>
          </div>
          <span className="rounded-full bg-green-200 px-3 py-1 text-xs text-green-800">
            Active
          </span>
        </div>
        <div>
          <header className="text-lg font-bold">
            ₹ {formatCurrency(parsedData?.reqAmount)}
          </header>
          <header className="text-xs">Requested Amount</header>
        </div>
      </div>
      <DetailsCard
        cardDetails={{
          heading: 'Gold Details',
          details: {
            'Gold Weight': parsedData?.goldWeight
              ? `${parsedData?.goldWeight} grams`
              : '',
          },
        }}
      />
      <DetailsCard
        cardDetails={{
          heading: 'Personal Details',
          details: {
            'Mobile Number': parsedData?.mobile,
            'PAN Number': parsedData?.panNumber,
            Pincode: parsedData?.pincode,
            Gender: parsedData?.gender,
            DOB: moment(parsedData?.dob).format('DD-MM-YYYY'),
          },
        }}
      />
    </div>
  );
};
const MicroLapInProcess = ({ parsedData }: any) => {
  return (
    <div className="flex h-full flex-col gap-4 overflow-auto">
      <div className="flex flex-col gap-2 rounded-xl border border-gray-400 bg-gray-50 p-3">
        <div className="flex justify-between">
          <div className="flex items-center gap-1 text-xs text-black-c1">
            <span>Application Id:</span>
            <span className="font-semibold text-blue-900">
              #{parsedData?.id}
            </span>
          </div>
          <span className="rounded-full bg-green-200 px-3 py-1 text-xs text-green-800">
            Active
          </span>
        </div>
        <div>
          <header className="text-lg font-bold">
            ₹ {formatCurrency(parsedData?.reqAmount)}
          </header>
          <header className="text-xs">Requested Amount</header>
        </div>
      </div>
      <DetailsCard
        cardDetails={{
          heading: 'Personal Details',
          details: {
            'Mobile Number': parsedData?.mobile,
            'PAN Number': parsedData?.panNumber,
            Gender: parsedData?.gender,
            DOB: moment(parsedData?.dob).format('DD-MM-YYYY'),
          },
        }}
      />
      <DetailsCard
        cardDetails={{
          heading: 'Other Details',
          details: {
            'Employment Type': parsedData?.employmentType,
            [parsedData?.employmentType === 'self-employed'
              ? 'Business Name'
              : 'Company Name']: parsedData?.companyName,
            'current City': parsedData?.currentAddress?.city,
            'current Pincode': parsedData?.currentAddress?.pincode,
            'current State': parsedData?.currentAddress?.state,
          },
        }}
      />
      <DetailsCard
        cardDetails={{
          heading: 'Permanent Details',
          details: parsedData?.permanentAddress,
        }}
      />
    </div>
  );
};
const Success = () => {
  const router = useRouter();
  const [parsedData, setParsedData] = useState(null);
  const { isDesktopView } = useWindowDimensions();

  useEffect(() => {
    if (!router?.query?.data) return;
    setParsedData(JSON.parse(router?.query?.data));
  }, [router?.query?.data]);

  const ParsedDetails = () => (
    <div className="flex h-full flex-col justify-between">
      {parsedData?.productType === 'GOLD_LOAN' ? (
        <GoldLoanInProcess parsedData={parsedData} />
      ) : (
        <MicroLapInProcess parsedData={parsedData} />
      )}
      <Button
        onClick={() => router.push('/')}
        btnName="Return to Home"
        btnType="primary"
        className={`!w-full !bg-custom-blue1 !py-3 !text-sm ${
          isDesktopView ? '!my-4' : ''
        }`}
      />
    </div>
  );

  if (parsedData) {
    return (
      <>
        {!isDesktopView ? (
          <DetailsTemplate
            heading={
              parsedData?.productType === 'GOLD_LOAN'
                ? 'Gold Loan Details'
                : 'Micro LAP Details'
            }
            className={'flex flex-col'}
            childrenClass={'!overflow-auto'}
            onClick={() => router.push('/')}
          >
            <ParsedDetails />
          </DetailsTemplate>
        ) : (
          <MainForDesktop
            title={{
              headerText:
                parsedData?.productType === 'GOLD_LOAN'
                  ? 'Gold Loan Details'
                  : 'Micro LAP Details',
              subTitle: '',
            }}
            loader={false}
          >
            <ParsedDetails />
          </MainForDesktop>
        )}
      </>
    );
  }

  return (
    <div className="flex h-screen flex-col p-4">
      <div className="flex h-full flex-col gap-14 pt-24">
        <div className="flex flex-col items-center justify-center gap-3 text-black-c1">
          <Image src={SuccessCheck} alt="success-check" />
          <header className="text-lg font-medium">Congratulations!</header>
          <header className="text-center text-sm font-light leading-6 opacity-60">
            {router?.query?.type === 'micro-lap'
              ? `We’ve successfully received your application for Micro-LAP.`
              : `We’ve successfully received your application for gold loan.`}
          </header>
        </div>
        <div>
          <header className="mb-4 items-stretch text-sm font-medium text-black-c1">
            What happens next?
          </header>
          <div className="rounded-lg bg-[#F4F7FF] p-4">
            <ul className="flex flex-col gap-4 text-xs">
              {(router?.query?.type === 'micro-lap'
                ? listForMicroLap
                : listData
              )?.map((list) => (
                <li className="flex gap-2">
                  <div className="mt-2 aspect-square size-1 rounded-full bg-black-c1" />
                  <header className="font-normal leading-5 text-black-c1">
                    {list}
                  </header>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <Button
        onClick={() => router.push('/')}
        btnName="Return to Home"
        btnType="primary"
        className="!w-full !bg-custom-blue1 !py-3 !text-sm"
      />
    </div>
  );
};

export default Success;
