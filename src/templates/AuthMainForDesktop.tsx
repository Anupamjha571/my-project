import Image from 'next/image';
import type { ReactNode } from 'react';
import React from 'react';

import NeedHelp from '@/components/need-help';
import BenefitsRightSvg from '@/public/benefits-right.svg';
import KredmintLogo from '@/public/kredmint-logo.svg';
import { KredmintBenefits } from '@/utils/constants';

const AuthBenefits = () => (
  <div className="w-[423px] rounded-l-lg bg-blue-c1 p-8">
    <div>
      <Image src={KredmintLogo} alt="KredmintLogo" />
      <h1 className="mt-8 text-[28px] font-semibold text-blue-100">
        Get
        <span className="ml-2 inline-block bg-[url('/seamless.svg')] bg-cover bg-center px-2">
          seamless
        </span>{' '}
        supply chain loan.
      </h1>
    </div>
    <div className="mt-16 rounded-lg border border-solid border-white-0 bg-blue-c2 p-4">
      {KredmintBenefits.map((ele, i) => (
        <div
          key={i}
          className={`flex items-center gap-5 ${i > 0 ? 'mt-4' : ''}`}
        >
          <Image src={BenefitsRightSvg} alt="BenefitsRightSvg" />
          <div className="flex flex-col gap-2">
            <h3 className="font-medium text-black-1000">{ele.heading}</h3>
            <p className="font-normal text-black-c1">{ele.text}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

type IAuthMainProps = {
  children: ReactNode;
};

const AuthMainForDesktop = (props: IAuthMainProps) => (
  <div className="h-screen bg-gray-c2">
    <div className="flex justify-end p-4">
      <NeedHelp />
    </div>
    <div
      className="flex items-center justify-center"
      style={{ height: 'calc(100vh - 76px)' }}
    >
      <div className="flex justify-center p-3 sm:w-full">
        <AuthBenefits />
        <div className="flex w-[423px] flex-col rounded-r-lg bg-white-0 p-8">
          {/* <h1 className="mb-6 text-3xl font-medium text-black-1000">Sign In</h1> */}
          {props.children}
        </div>
      </div>
    </div>
  </div>
);

export default AuthMainForDesktop;
