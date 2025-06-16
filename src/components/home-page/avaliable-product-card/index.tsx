import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';

import useNewHttp from '@/hooks/useNewHttp';
import RightVector from '@/public/right-vector.svg';
import { CREATE_PROFILE } from '@/utils/APIConstant';
import { CookieNames } from '@/utils/constants';
import { TitleCaseCapitalize } from '@/utils/helper';
import type { AvaliableProductTypes } from '@/utils/interfaceConstants';
import { attachParams } from '@/utils/urlHelper';

import Heading from '../heading';
import { ShimmerCard } from '../shimmer-card';

const AvaliableProductcard: React.FC<AvaliableProductTypes> = ({
  loading,
  allProducts,
  loaderGetProducts,
  layout,
}) => {
  const router = useRouter();
  const [cookies, setCookie] = useCookies(CookieNames);
  const [avaliableProducts, setAvaliableProducts] = useState([]);
  const [renderData, setRenderData] = useState([]);
  const [errorGetProfileReq, loadingGetProfileReq, sendGetProfileReq] =
    useNewHttp();

  useEffect(() => {
    setAvaliableProducts(allProducts?.availableProducts);
  }, [allProducts]);

  useEffect(() => {
    if (avaliableProducts?.length) {
      const merged = avaliableProducts.map((item1) => {
        const match = layout?.cts?.find((item2) => item2.subTy === item1.type);
        return match ? { ...item1, ...match } : item1;
      });

      setRenderData(merged);
    } else {
      setRenderData(layout?.cts);
    }
  }, [avaliableProducts]);

  async function getProfileRes(data) {
    if (data?.payload) {
      setCookie('profileId', data?.payload, { path: '/' });
      await router.push('/on-boarding');
    }
  }

  const onApplyNow = (subTy: string) => {
    if (!subTy) return;
    const url = attachParams(CREATE_PROFILE, {
      accId: cookies?.userId,
      productType: subTy,
    });
    sendGetProfileReq(url.href, 'GET', null, getProfileRes);
  };

  return (
    <>
      {(loading || loaderGetProducts) && (
        <div className={`flex animate-pulse flex-col gap-3 py-8 `}>
          <div className="h-6 w-3/4 rounded-md bg-gray-200" />
          <div className="h-4 w-2/3 rounded-md bg-gray-200" />
        </div>
      )}
      <Heading title={layout?.t} subTitle={layout?.st}>
        <div className="grid grid-cols-2 gap-6 xl:grid-cols-3">
          {loading || loaderGetProducts ? (
            Array(3)
              .fill(0)
              ?.map?.((_, i) => <ShimmerCard key={i} />)
          ) : (
            <>
              {renderData?.map((data, index) => (
                <div
                  key={index}
                  className="rounded-[11px] bg-white-0"
                  style={{
                    boxShadow: '0px 4px 11.3px 0px rgba(175, 175, 175, 0.25)',
                  }}
                >
                  <div className="rounded-[11px] bg-white-0 p-5 pb-0">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <Image
                          src={data?.icon}
                          width={43}
                          height={40}
                          alt="ProductSvg"
                          className="size-9"
                        />{' '}
                        <h4 className="text-base font-semibold text-blue-c7">
                          {data?.t ? TitleCaseCapitalize(data?.t) : ''}
                        </h4>
                      </div>
                      {data?.tag ? (
                        <header className="flex h-5 items-center justify-center whitespace-nowrap rounded-full bg-[#4E7EEF] px-2 py-1 text-xs font-normal text-white-0">
                          {data?.tag || ''}
                        </header>
                      ) : null}
                    </div>
                    <p className="pt-6 text-sm font-normal text-gray-c9">
                      {data?.st}
                    </p>
                  </div>
                  <div className="mt-4 flex gap-6 rounded-b-[11px] bg-blue-c11 px-5 py-4">
                    <button
                      className="rounded-[11px] border-[1.3px] border-solid border-blue-c8 px-3 py-2 text-xs font-medium text-blue-c8"
                      onClick={() => onApplyNow(data?.subTy)}
                    >
                      Apply now
                    </button>

                    <Link
                      href={
                        data?.subTy !== 'GOLD_LOAN'
                          ? `/product-details/${data?.subTy}`
                          : '/loans/gold-loan'
                      }
                      className="flex items-center gap-2 text-xs font-medium text-blue-900"
                    >
                      <span>View more</span>
                      <span>
                        <Image src={RightVector} alt="RightVector" />
                      </span>
                    </Link>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>
      </Heading>
    </>
  );
};

export default AvaliableProductcard;
