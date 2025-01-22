import Image from 'next/image';
import React from 'react';

import Button from '@/components/Button';
import businessIcon from '@/public/business.svg';
import documentSvg from '@/public/document.svg';
import kycInfo from '@/public/kycInfoIcon.svg';
import userIcon from '@/public/user.svg';
import vector from '@/public/Vector.svg';
import WelcomeEclipiseSvg from '@/public/welcome-eclipise.svg';
import { AuthMain } from '@/templates/AuthMain';
import { DocumentReqScreenText } from '@/utils/constants';

const DocumentRequired = () => {
  return (
    <AuthMain
      img={documentSvg}
      eclipiseSvg={WelcomeEclipiseSvg}
      title={DocumentReqScreenText.title}
      subTitle={DocumentReqScreenText.subTitle}
      headerText={DocumentReqScreenText.headerText}
    >
      <div className="mt-7 p-4">
        <div className="relative">
          <div className="flex h-full flex-col gap-4 border-l-2 border-dotted border-[#477DFF] pb-10 pl-4 ">
            <div className="absolute -start-4 mt-1 flex size-6 w-9 items-center justify-center rounded-full   ">
              <Image src={kycInfo} alt="kyc-info" />
            </div>
            <div className="ms-3">
              <h3 className="mb-1 flex items-center text-sm font-medium  text-gray-900">
                KYC Information{' '}
              </h3>

              <p className="mb-4 text-xs font-normal text-[#707070]">
                GST, PAN, Address, Ownership Proof, CIBIL Consent
              </p>
            </div>
          </div>
          <div className="flex h-full flex-col gap-4 border-l-2 border-dotted border-[#477DFF] pb-10 pl-4 ">
            <div className="flex flex-col gap-4">
              <div className="absolute -start-4  mt-1 flex size-6 w-9 items-center justify-center rounded-full   ">
                <Image src={userIcon} alt="user" />
              </div>
              <div className="ms-3">
                <h3 className="mb-1 flex items-center text-sm font-medium  text-gray-900">
                  Director Details{' '}
                </h3>

                <p className="mb-4 text-xs font-normal text-[#707070]">
                  Email address, Aadhaar Card, DOB
                </p>
              </div>
            </div>
          </div>
          <div className=" pb-10 pl-4">
            <div className="flex flex-col gap-4">
              <div className="absolute -start-4  mt-1 flex size-6 w-9 items-center justify-center rounded-full   ">
                <Image src={businessIcon} alt="business" />
              </div>
              <div className="ms-3 flex flex-col gap-2">
                <h3 className=" flex items-center text-sm font-medium  text-gray-900">
                  Financial Details{' '}
                </h3>

                <p className=" text-xs font-normal text-[#707070]">
                  Bank Statements, GST Statement, ITR Details
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-8">
        <Button btnName="Proceed" btnType="primary" />
      </div>

      <div className="mt-2 flex items-center justify-center gap-2">
        <Image src={vector} alt="" />
        <p className="text-xs font-normal">
          Your data is 100% safe and secure.
        </p>
      </div>
    </AuthMain>
  );
};

export default DocumentRequired;
