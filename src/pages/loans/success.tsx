import Button from '@/components/dynamicLayout/button';
import React, { useEffect, useState } from 'react';
import SuccessCheck from '@/public/success-check.svg';
import Image from 'next/image';
import { useRouter } from 'next/router';
import { formatCurrency } from '@/utils/helper';
import moment from 'moment';
import DetailsTemplate from '@/templates/DetailsTemplate';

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
    <div className='border border-gray-400 bg-gray-50 rounded-xl p-3 flex flex-col gap-2'>
      <header className='font-semibold text-sm text-black-10'>
        {cardDetails?.heading}:
      </header>
      <div className='flex flex-col gap-1'>
        {Object.keys(cardDetails?.details)?.map((details, ind) => {
          if (cardDetails?.details[details]) {
            return (
              <div key={ind} className='flex justify-between'>
                <header className='text-sm font-light capitalize'>
                  {details}
                </header>
                <header className='text-sm font-medium'>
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
    <div className='h-full flex flex-col gap-4 mt-12 overflow-auto'>
      <div className='border border-gray-400 bg-gray-50 rounded-xl p-3 flex flex-col gap-2'>
        <div className='flex justify-between'>
          <div className='text-xs text-black-c1 flex items-center gap-1'>
            <span>Application Id:</span>
            <span className='text-blue-900 font-semibold'>
              #{parsedData?.id}
            </span>
          </div>
          <span className='text-green-800 bg-green-200 px-3 text-xs py-1 rounded-full'>
            Active
          </span>
        </div>
        <div>
          <header className='text-lg font-bold'>
            ₹ {formatCurrency(parsedData?.reqAmount)}
          </header>
          <header className='text-xs'>Requested Amount</header>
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
    <div className='h-full flex flex-col gap-4 overflow-auto'>
      <div className='border border-gray-400 bg-gray-50 rounded-xl p-3 flex flex-col gap-2'>
        <div className='flex justify-between'>
          <div className='text-xs text-black-c1 flex items-center gap-1'>
            <span>Application Id:</span>
            <span className='text-blue-900 font-semibold'>
              #{parsedData?.id}
            </span>
          </div>
          <span className='text-green-800 bg-green-200 px-3 text-xs py-1 rounded-full'>
            Active
          </span>
        </div>
        <div>
          <header className='text-lg font-bold'>
            ₹ {formatCurrency(parsedData?.reqAmount)}
          </header>
          <header className='text-xs'>Requested Amount</header>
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
  console.log('parsedData', parsedData);

  useEffect(() => {
    if (!router?.query?.data) return;
    setParsedData(JSON.parse(router?.query?.data));
  }, [router?.query?.data]);

  if (parsedData) {
    return (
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
        <div className='flex flex-col justify-between h-full'>
          {parsedData?.productType === 'GOLD_LOAN' ? (
            <GoldLoanInProcess parsedData={parsedData} />
          ) : (
            <MicroLapInProcess parsedData={parsedData} />
          )}
          <Button
            onClick={() => router.push('/')}
            btnName='Return to Home'
            btnType='primary'
            className='!w-full !bg-custom-blue1 !py-3 !text-sm'
          />
        </div>
      </DetailsTemplate>
    );
  }

  return (
    <div className='h-screen p-4 flex flex-col'>
      <div className='h-full pt-24 flex flex-col gap-14'>
        <div className='flex justify-center items-center flex-col gap-3 text-black-c1'>
          <Image src={SuccessCheck} alt='success-check' />
          <header className='text-lg font-medium'>Congratulations!</header>
          <header className='text-center leading-6 text-sm font-light opacity-60'>
            {router?.query?.type === 'micro-lap'
              ? `We’ve successfully received your application for Micro-LAP.`
              : `We’ve successfully received your application for gold loan.`}
          </header>
        </div>
        <div>
          <header className='items-stretch font-medium text-sm text-black-c1 mb-4'>
            What happens next?
          </header>
          <div className='p-4 bg-[#F4F7FF] rounded-lg'>
            <ul className='text-xs flex flex-col gap-4'>
              {(router?.query?.type === 'micro-lap'
                ? listForMicroLap
                : listData
              )?.map((list) => (
                <li className='flex gap-2'>
                  <div className='h-1 w-1 aspect-square mt-2 rounded-full bg-black-c1' />
                  <header className='leading-5 text-black-c1 font-normal'>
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
        btnName='Return to Home'
        btnType='primary'
        className='!w-full !bg-custom-blue1 !py-3 !text-sm'
      />
    </div>
  );
};

export default Success;
