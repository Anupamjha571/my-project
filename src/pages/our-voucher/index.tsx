import type { GetServerSidePropsContext } from 'next';

import DynamicLayout from '@/components/dynamicLayout/layout';
import { OUR_VOUCHER } from '@/utils/APIConstant';
import { fetchWithAuth } from '@/utils/helper';
import { attachParams } from '@/utils/urlHelper';

function OurVouchers({ data }: { data: { payload: any } | null }) {
  // const [loader, setLoader] = useState(false);
  // useLayoutEffect(() => {
  //   setLoader(false);
  // }, []);
  // const [cookies] = useCookies(['token']);
  // console.log({ data });

  // const getAllVoucher = async () => {
  //   const url = attachParams(OUR_VOUCHER, {
  //     id: 'PAGE-101',
  //     type: 'VOUCHER',
  //   });

  //   const data = await FetchApi(url.href, 'GET', {
  //     // Authorization: `Bearer ${cookies?.token}`,
  //     Authorization: `Basic b2F1dGhfY2xpZW50X2lkOnNlY3JldC1hcHA=`,
  //     bn: '1',
  //     os: 'WEB',
  //     dt: 'BROWSER',
  //   });
  //   return data;
  // };

  // const {
  //   data: voucherData,
  //   isLoading: voucherDataLoading,
  //   isFetching: voucherDataFetching,
  // } = useFetch({
  //   name: ['getNotification'],
  //   fn: () => getAllVoucher(),
  // });

  // if (loader) {
  //   return (
  //     <div className="flex h-full flex-col gap-6 bg-white-300 p-4">
  //       <VoucherLoader />
  //     </div>
  //   );
  // }
  return (
    <div className={`flex flex-col gap-2`}>
      <DynamicLayout layoutData={data?.payload?.rs || []} />
    </div>
  );

  // return (
  //   <div className="overflow-hidden">
  //     <div className="p-4 ">
  //       <Cardheading />
  //     </div>
  //     {/* <Grid /> */}
  //     <DynamicHomePage
  //       isLoading={voucherDataLoading}
  //       pageData={voucherData}
  //       className="h-full overflow-auto"
  //     />
  //   </div>
  // );
}

export default OurVouchers;

export async function getServerSideProps(context: GetServerSidePropsContext) {
  const body = {
    Authorization: `Basic b2F1dGhfY2xpZW50X2lkOnNlY3JldC1hcHA=`,
    bn: '1',
    os: 'WEB',
    dt: 'BROWSER',
  };

  const url = attachParams(OUR_VOUCHER, {
    id: 'PAGE-101',
    type: 'VOUCHER',
  });

  return fetchWithAuth(url.href, '', context, body);
}
