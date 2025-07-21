import React, { useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';
import toast from 'react-hot-toast';

import Heading from '@/components/home-page/heading';
import Loader from '@/components/loader';
import useNewHttp from '@/hooks/useNewHttp';
import {
  GET_ANCHOR,
  GET_ANCHOR_LIMIT_DETAILS,
  GET_ANCHOR_STATICS,
  GET_ANCHOR_STATUS,
} from '@/utils/APIConstant';
import { CookieNames } from '@/utils/constants';

import LenderSummary from './lender-summary';
import ProgrammAnalytics from './programm-analytics';
import RetailerSummary from './retailer-summary';
import TypeSummary from './type-wise-summary';

interface AnchorBusinessProps {
  layout: { t: string; st: string };
}

const AnchorBusiness: React.FC<AnchorBusinessProps> = ({ layout }) => {
  const [cookies] = useCookies(CookieNames);
  const [statusData, setStatusData] = useState([]);
  // const [statusDataCount, setStatusDataCount] = useState(0);
  const [anchorRetailerData, setAnchorRetailerData] = useState([]);
  const [anchorLenderData, setAnchorLenderData] = useState([]);
  const [limit, setLimit] = useState({});
  const [anchor, setAnchor] = useState({});
  const [errorAnchorData, loaderAnchorData, sendHttpRequest] = useNewHttp();

  const redirectHandeler = () => {
    const url = `${process.env.NEXT_PUBLIC_MERCHANT_V1}/auth?userId=${
      cookies?.userId || cookies?.accountId
    }&token=${cookies?.token}&route=/&version=${
      cookies?.version
    }&refreshToken=${cookies?.refreshToken}&source=${
      cookies?.source || ''
    }&mobile=${cookies?.mobile || ''}`;

    window.open(url, '_blank');
  };

  useEffect(() => {
    const fetchData = async () => {
      async function getRes(data: { errorMessage: string }) {
        if (data?.errorMessage) {
          toast.error(data?.errorMessage);
        }
      }
      try {
        const fetchDataFromApi = async (
          url: string,
          setterFunction: React.Dispatch<React.SetStateAction<any>>
        ) => {
          try {
            const response = await sendHttpRequest?.(
              url,
              'GET',
              null,
              getRes,
              null,
              `Bearer ${cookies?.token}`,
              null,
              false,
              false
            );
            setterFunction(response?.payload);
          } catch (error) {
            console.error(`Error fetching data from ${url}:`, error);
          } finally {
          }
        };
        const id = cookies?.userId || cookies?.accountId || '';
        const apiRequests = [
          {
            url: `${GET_ANCHOR_STATUS}${id}`,
            setter: setStatusData,
          },
          {
            url: `${GET_ANCHOR_STATICS}?userId=${id}&type=RETAILER_TYPE`,
            setter: setAnchorRetailerData,
          },
          {
            url: `${GET_ANCHOR_STATICS}?userId=${id}&type=LENDER`,
            setter: setAnchorLenderData,
          },
          {
            url: `${GET_ANCHOR_LIMIT_DETAILS}${id}`,
            setter: setLimit,
          },
          {
            url: `${GET_ANCHOR}${id}`,
            setter: setAnchor,
          },
        ];

        await Promise.all(
          apiRequests.map((req) => fetchDataFromApi(req.url, req.setter))
        );
      } catch (error) {
        console.error('Error fetching data:', error);
        // Handle error state if needed
      }
    };

    fetchData();
  }, [cookies]);

  // useEffect(() => {
  //   if (statusData.length) {
  //     const val = statusData.reduce((acc, curr) => {
  //       return (acc += curr?.retailerCount);
  //     }, 0);

  //     console.log({ val });
  //   }
  // }, [statusData]);

  return (
    <div className="relative">
      {loaderAnchorData ? (
        <div className="absolute left-2/4 top-2/4">
          <Loader />
        </div>
      ) : (
        ''
      )}
      <div className={`${loaderAnchorData ? 'opacity-50' : ''}`}>
        <Heading
          title={layout?.t}
          subTitle={layout?.st}
          showBtn={true}
          onClick={redirectHandeler}
        >
          <div
            className="rounded-xl bg-white-0 p-5"
            style={{
              boxShadow: '0px 4px 11.3px 0px rgba(175, 175, 175, 0.25)',
            }}
          >
            <ProgrammAnalytics data={anchor} limit={limit} />
            {statusData?.length ||
            anchorRetailerData?.length ||
            anchorLenderData?.length ? (
              <div className="mt-8 grid animate-fade-in-up grid-cols-3 gap-6 transition-all duration-500 ease-out">
                {statusData?.length ? (
                  <RetailerSummary statusData={statusData} />
                ) : null}
                {anchorRetailerData?.length ? (
                  <TypeSummary anchorRetailerData={anchorRetailerData} />
                ) : null}
                {anchorLenderData?.length ? (
                  <LenderSummary
                    anchorLenderData={anchorLenderData}
                    limit={limit}
                  />
                ) : null}
              </div>
            ) : (
              ''
            )}
          </div>
        </Heading>
      </div>
    </div>
  );
};

export default AnchorBusiness;
