import moment from 'moment';
import Image from 'next/image';
import React, { useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';

import Loader from '@/components/loader';
import useNewHttp from '@/hooks/useNewHttp';
import ListVocherCreatedSvg from '@/public/list-voucher-created.svg';
import ListVocherExpiredSvg from '@/public/list-voucher-expired.svg';
import ListVocherRedeemedSvg from '@/public/list-voucher-redeemed.svg';
import {
  GET_DASHBOARD_ANALYTICS,
  GET_DASHBOARD_TABLE,
} from '@/utils/APIConstant';
import { AnalyticsCardImage, CookieNames } from '@/utils/constants';
import { formatCurrency } from '@/utils/helper';

const ListImages = [
  ListVocherRedeemedSvg,
  ListVocherCreatedSvg,
  ListVocherExpiredSvg,
];

interface AnalyticsCardProps {
  index: number;
  value: number;
  heading: string;
}

const AnalyticsCard: React.FC<AnalyticsCardProps> = ({
  index,
  heading,
  value,
}) => (
  <div className="grow rounded-[10px] border border-solid border-gray-c19 bg-white-0 p-5 text-black-10">
    <div className="flex items-start justify-between gap-2">
      <p className="flex items-center gap-1 text-xs font-medium opacity-60 xl:text-base">
        {heading}
      </p>
      <Image
        src={AnalyticsCardImage[index]}
        alt="TotalVouchersSvg"
        className="size-8 xl:size-12"
      />
    </div>
    <h1 className="sl:text-2xl mb-5 text-lg font-semibold">
      ₹ {value ? formatCurrency(value) : 0}
    </h1>
    {/* <Link href={'#'} className="text-sm font-medium text-blue-c21">
      View More
    </Link> */}
  </div>
);

interface CompLayoutProps {
  heading: string;
  isFilter: boolean;
  children: React.ReactNode;
}

const CompLayout: React.FC<CompLayoutProps> = ({ heading, children }) => {
  return (
    <div className="mt-14 basis-1/2">
      <h6 className="mb-6 text-lg font-semibold text-black-c6">{heading}</h6>
      <div className="rounded-[10px] border border-solid border-gray-c19 bg-white-0 px-6 py-9">
        {children}
      </div>
    </div>
  );
};

const Dashboard = () => {
  const [cookies] = useCookies(CookieNames);
  const [errorAnalytics, loaderAnalytics, sendGetAnalyticsReq] = useNewHttp();
  const [errorTable, loaderTableData, sendTableGetReq] = useNewHttp();
  const [voucherData, setVoucherData] = useState({});
  const [tableData, setTableData] = useState([]);

  function formatTimeAgo(timestamp: number) {
    const minutesAgo = moment().diff(moment(timestamp), 'minutes');
    return `${String(minutesAgo).padStart(2, '0')} mins ago`;
  }

  useEffect(() => {
    sendGetAnalyticsReq(
      GET_DASHBOARD_ANALYTICS,
      'GET',
      null,
      (data) => setVoucherData(data?.payload ?? {}),
      {
        orgId: cookies?.orgId || '',
      }
    );
    sendTableGetReq(
      GET_DASHBOARD_TABLE,
      'GET',
      null,
      (data) => setTableData(data?.payload?.content ?? []),
      {
        orgId: cookies?.orgId || '',
      }
    );
  }, []);

  const loading = loaderTableData || loaderAnalytics;

  return (
    <div className="relative">
      {loading && (
        <div className="absolute left-2/4 top-2/4">
          <Loader />
        </div>
      )}
      <div className={`${loading ? 'opacity-50' : ''}`}>
        <div className="flex justify-between gap-6">
          <AnalyticsCard
            index={0}
            heading={'Voucher created'}
            value={voucherData?.voucherCreated}
          />

          <AnalyticsCard
            index={1}
            heading={'Redeemed voucher'}
            value={voucherData?.redeemedVouchers}
          />

          <AnalyticsCard
            index={2}
            heading={'Voucher expired'}
            value={voucherData?.expiredVoucher}
          />

          <AnalyticsCard
            index={3}
            heading={'Voucher redeemers'}
            value={voucherData?.voucherRedeemers}
          />
        </div>

        {/* <div className="flex justify-between gap-5">
        <CompLayout heading="Voucher sales overview" isFilter={false}>
          <MultilineChart
            categories={['CT-1', 'CT-2', 'CT-3']}
            series={[
              {
                name: 'Transacation',
                data: [2000, 7000, 100],
              },
            ]}
            // date={dateRange?.endDate}
          />
        </CompLayout>
        <CompLayout heading="Channel wise usage" isFilter={false}>
          <div className="">
            <PieChart
              series={[3000, 4000, 5000, 40000]}
              labels={['Others', 'Others', 'Others', 'Others']}
              colors={RetailerPieChartColor}
              className={'!w-2/5'}
            />
          </div>
        </CompLayout>
      </div> */}

        <CompLayout heading="Recent activity" isFilter={false}>
          <div className="flex flex-col gap-5">
            {tableData?.length ? (
              <>
                {tableData?.map((ele, i) => (
                  <div className="flex items-center justify-between" key={i}>
                    <div className="flex items-center gap-6">
                      <Image
                        src={ele?.logo || ListImages[i] || ListImages[0]}
                        alt="jghcd"
                        className="size-12 xl:size-16"
                      />
                      <div>
                        <p className="text-base font-medium text-black-c6 xl:text-xl">
                          {ele?.customerName || ele?.redeemedBy}
                        </p>
                        <p className="text-sm font-normal text-black-c7 xl:text-base">
                          User bought ₹{' '}
                          {ele?.discountAmount
                            ? formatCurrency(ele?.discountAmount)
                            : 0}{' '}
                          discount voucher
                        </p>
                      </div>
                    </div>
                    <p className="text-sm font-normal text-black-c7 xl:text-base">
                      {ele?.redemptionDate
                        ? formatTimeAgo(ele?.redemptionDate)
                        : ''}
                    </p>
                  </div>
                ))}
              </>
            ) : (
              <p className="flex items-center justify-center text-base font-normal">
                No data found!
              </p>
            )}
          </div>
        </CompLayout>
      </div>
    </div>
  );
};

export default Dashboard;
