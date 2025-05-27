import type { GetServerSidePropsContext } from 'next';
import { useRouter } from 'next/router';
import React, { useCallback, useEffect, useMemo, useState } from 'react';

// import useNewHttp from '@/hooks/useNewHttp';
import CategoryCard from '@/components/offers-card-components/categoryCard';
import OffersCard from '@/components/offers-card-components/offersCard';
import SearchInput from '@/components/searchInput';
// import BottomSheet from '@/components/bottomSheet';
// import Button from '@/components/button';
import GlobalTemplate from '@/templates/GlobalTemplate';
import { GET_ALL_COUPONS } from '@/utils/APIConstant';
import { capitalize, fetchWithAuth } from '@/utils/helper';
// import { getPath } from '@/utils/urlHelper';

interface OffersProps {
  data: {
    payload: {
      offerPageResponseList: Array<any>;
      basicDetailsProvided: boolean;
    };
  };
}

const Offers: React.FC<OffersProps> = ({ data }) => {
  const router = useRouter();
  const [pageData, setPageData] = useState<Array<any>>([]);
  const [basicDetailsCompleted, setBasicDetailsCompleted] =
    useState<boolean>(true);
  // const [loader, setLoader] = useState<boolean>(false);
  // const [errorGetStep, sendStepReq] = useNewHttp();

  // useEffect(() => {
  //   if (errorGetStep) {
  //     setLoader(false);
  //     return;
  //   }
  // }, [errorGetStep]);

  useEffect(() => {
    if (data?.payload?.basicDetailsProvided !== undefined)
      setBasicDetailsCompleted(data?.payload?.basicDetailsProvided);
    const sortedArray = data?.payload?.offerPageResponseList?.sort(
      (a, b) => a?.sequence - b?.sequence
    );
    setPageData(sortedArray);
  }, [data]);

  const searchHandle = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = e.target.value;
      if (newValue)
        router.replace({
          pathname: router.pathname,
          query: { query: newValue ? capitalize(newValue) : '' },
        });
      else
        router.replace({
          pathname: router.pathname,
        });
    },
    [router]
  );

  // const getResStep = async (data: {
  //   payload: { data: { lenderStepEnable: boolean; pageType: string } };
  // }) => {
  //   setLoader(true);
  //   const apiRes = await data;
  //   if (apiRes?.payload?.data?.lenderStepEnable) {
  //     redirectToExternalWebsite(data);
  //   } else {
  //     const route = getPath(data?.payload?.data?.pageType);
  //     await router.push(route);
  //     setLoader(false);
  //   }
  // };

  // const redirectUser = async () => {
  //   if (loader) return;
  //   setLoader(true);
  //   sendStepReq?.(
  //     `/api/step/${localStorage.getItem('id')}`,
  //     'GET',
  //     null,
  //     getResStep
  //   );
  // };

  const renderContent = useMemo(
    () =>
      pageData?.map((ele, i) => {
        // if (ele?.type === 'banner') {
        //   return (
        //     <div className="flex gap-2 overflow-y-auto" key={i}>
        //       {ele?.contents?.map(
        //         (item: { title: string; description: string }, j: number) => (
        //           <div className="flex items-center min-w-full" key={j}>
        //             <div className="grow basis-[50%] text-black">
        //               <h1 className="text-xl font-bold tracking-[0.2px]">
        //                 {item?.title}
        //               </h1>
        //               <div className="my-0 text-xxs font-normal tracking-[0.1px]">
        //                 {item?.description}
        //               </div>
        //             </div>
        //             <div className="grow bg-cover bg-no-repeat">
        //               <Image src={HeroIcon} alt="HeroIcon" />
        //             </div>
        //           </div>
        //         )
        //       )}
        //     </div>
        //   );
        // }

        // if (ele?.type === 'constant') {
        //   return (
        //     <div className="my-2 flex justify-between" key={i}>
        //       {DiscountCard.map((card, j: number) => (
        //         <div
        //           key={j}
        //           className="flex w-24 cursor-pointer items-center justify-center gap-1 rounded bg-blue-800 py-1 px-3 text-white-0"
        //         >
        //           <Image src={card.logo} alt={card.name} className="h-4 w-4" />
        //           <span className="text-xxs">{card.name}</span>
        //         </div>
        //       ))}
        //     </div>
        //   );
        // }

        if (ele?.type === 'grid') {
          return (
            <div key={i}>
              <h1 className="my-3 text-xs font-semibold text-black-10">
                Top Categories
              </h1>
              <div className="grid grid-cols-4 rounded-xl border border-[#EEE] bg-white-0 px-2 py-3">
                {ele?.contents?.map((item: any, j: number) => (
                  <CategoryCard ele={item} key={j} />
                ))}
              </div>
            </div>
          );
        }

        if (ele?.type === 'default') {
          return (
            <div key={i}>
              <h1 className="my-3 text-xs font-semibold text-black-10">
                Top Offers
              </h1>
              <div className={`grid grid-cols-2 gap-x-3 gap-y-4`}>
                {ele?.contents?.map((item: any, j: number) => (
                  <OffersCard key={j} item={item} />
                ))}
              </div>
            </div>
          );
        }
        return null;
      }),
    [pageData]
  );

  return (
    <GlobalTemplate
      meta={null}
      // tColor={'#000000'}
      pageTitle={'Offers'}
      showHeader={true}
      bodyClassName="!bg-white-300"
    >
      <div className="pb-20">
        <SearchInput
          placeholder={'Please search your categories & coupons.'}
          handleOnChange={searchHandle}
          className="bg-white-c1"
          inputClass="bg-white-c1"
        />
        {renderContent}
      </div>
      {/* {!basicDetailsCompleted && (
        <div
          className={`modal modal-bottom ${
            !basicDetailsCompleted ? 'modal-open' : '
          } sm:modal-middle`}
        >
          <div className="modal-box rounded-t-[30px] px-4 py-5">
            <BottomSheet
              heading={'Complete basic details'}
              hideCloseButton={true}
            >
              <div className={`${loader && 'opacity-50'}`}>
                <p className="text-sm font-light text-red-100 mb-20">
                  Please provide basic details to buy coupon.
                </p>
                <Button
                  position={'sticky'}
                  ctaText={'Complete Profile'}
                  onClick={redirectUser}
                />
              </div>
            </BottomSheet>
          </div>
        </div>
      )} */}
    </GlobalTemplate>
  );
};

export default Offers;

export async function getServerSideProps(context: GetServerSidePropsContext) {
  const searchQuery = context.query.query || '';
  const { token, userId } = context.req.cookies;

  return fetchWithAuth(
    `${GET_ALL_COUPONS}?query=${searchQuery}&userId=${
      userId || context.req.cookies?.accountId
    }`,
    token,
    context
  );
}
