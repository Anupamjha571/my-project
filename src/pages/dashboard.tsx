import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

import DashboardLayout from '@/layouts/DashboardLayout';
import ListVocherCreatedSvg from '@/public/list-voucher-created.svg';
import ListVocherExpiredSvg from '@/public/list-voucher-expired.svg';
import ListVocherRedeemedSvg from '@/public/list-voucher-redeemed.svg';
import { AnalyticsCardImage } from '@/utils/constants';

const ListImages = [
  ListVocherRedeemedSvg,
  ListVocherCreatedSvg,
  ListVocherExpiredSvg,
];

interface AnalyticsCardProps {
  index: number;
}

const AnalyticsCard: React.FC<AnalyticsCardProps> = ({ index }) => (
  <div className="grow rounded-[10px] border border-solid border-gray-c19 bg-white-0 p-5 text-black-10">
    <div className="flex items-start justify-between gap-2">
      <p className="flex items-center gap-1 text-xs font-medium opacity-60 xl:text-base">
        Vouchers created
      </p>
      <Image
        src={AnalyticsCardImage[index]}
        alt="TotalVouchersSvg"
        className="size-8 xl:size-12"
      />
    </div>
    <h1 className="sl:text-2xl mb-5 text-lg font-semibold">₹31,24,000</h1>
    <Link href={'#'} className="text-sm font-medium text-blue-c21">
      View More
    </Link>
  </div>
);

interface CompLayoutProps {
  heading: string;
  isFilter: boolean;
  children: React.ReactNode;
}

const CompLayout: React.FC<CompLayoutProps> = ({ heading, children }) => {
  return (
    <div className="mt-14">
      <h6 className="mb-6 text-lg font-semibold text-black-c6">{heading}</h6>
      <div className="rounded-[10px] border border-solid border-gray-c19 bg-white-0 px-6 py-9">
        {children}
      </div>
    </div>
  );
};

const Dashboard = () => {
  return (
    <DashboardLayout>
      <div className="flex justify-between gap-6">
        {[1, 2, 3, 4].map((ele, i) => (
          <AnalyticsCard key={i} index={i} />
        ))}
      </div>

      <CompLayout heading="Recent activity" isFilter={false}>
        <div className="flex flex-col gap-5">
          {[1, 2, 3].map((ele, i) => (
            <div className="flex items-center justify-between" key={i}>
              <div className="flex items-center gap-6">
                <Image
                  src={ListImages[i]}
                  alt="jghcd"
                  className="size-12 xl:size-16"
                />
                <div>
                  <p className="text-xl font-medium text-black-c6">
                    Zepto voucher redeemed
                  </p>
                  <p className="text-base font-normal text-black-c7">
                    User bought ₹500 discount voucher
                  </p>
                </div>
              </div>
              <p className="text-base font-normal text-black-c7">05 mins ago</p>
            </div>
          ))}
        </div>
      </CompLayout>
    </DashboardLayout>
  );
};

export default Dashboard;
