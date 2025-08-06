// src/components/ProductDetails.tsx
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';
import toast from 'react-hot-toast';

import Accordion from '@/components/accordion';
import Button from '@/components/Button';
import MobileHeader from '@/components/header';
import Header from '@/components/headerForDesktop';
import Heading from '@/components/home-page/heading';
import Loader from '@/components/loader';
import BasicRequirements from '@/components/product-details-components/basic-requirements';
import Intro from '@/components/product-details-components/intro';
import BenefitCardList from '@/components/product-details-components/mobile-screen/benefits-card';
import GrowthList from '@/components/product-details-components/mobile-screen/growth-details';
import IntroSection from '@/components/product-details-components/mobile-screen/intro-section';
import RequirementGrid from '@/components/product-details-components/mobile-screen/requirement-card';
import { useFetch } from '@/hooks/useFetch';
import useNewHttp from '@/hooks/useNewHttp';
import useWindowDimensions from '@/hooks/useWindowDimensions';
import SideVectorSvg from '@/public/side-vector.svg';
import DesktopTemplate from '@/templates/DesktopTemplate';
import { CREATE_PROFILE, HOME_PAGE_LAYOUT } from '@/utils/APIConstant';
import {
  CookieNames,
  HomePageSectionNames,
  IntroductionScreenConstant,
  META_TITLE,
} from '@/utils/constants';
import FetchApi from '@/utils/FetchApi';
import { setLocalStorage, TitleCaseCapitalize } from '@/utils/helper';
import { attachParams } from '@/utils/urlHelper';
import Head from 'next/head';

const Title = ({ title }: { title: string }) => (
  <header className="pb-4 pt-6 text-sm font-medium">{title}</header>
);

interface DesktopViewProps {
  data: {
    ty: string;
    t: string;
    st: string;
  }[];
  onApplyNow: () => void;
  productName: string | string[] | undefined;
}

const DesktopView: React.FC<DesktopViewProps> = ({
  data,
  onApplyNow,
  productName,
}) => {
  return (
    <>
      <Header />
      <DesktopTemplate>
        <div className="bg-white-300 px-7 pt-9">
          <div className="mb-6 flex gap-5 text-sm font-medium text-blue-c7">
            <Link href={'/'} className="cursor-pointer text-blue-c7 opacity-60">
              Home
            </Link>
            <Image src={SideVectorSvg} alt="SideVectorSvg" />
            <p>{productName ? TitleCaseCapitalize(productName) : ''}</p>
          </div>
          {data?.map((ele, index: number) => {
            if (ele?.ty === 'HERO')
              return <Intro key={index} ele={ele} onApplyNow={onApplyNow} />;
            if (ele?.ty === 'CARD')
              return <BasicRequirements ele={ele} key={index} />;
            if (ele?.ty === 'FAQ')
              return (
                <Heading
                  key={index}
                  title={ele?.t}
                  subTitle={ele?.st}
                  className={'!py-0 !pt-11'}
                >
                  <Accordion data={HomePageSectionNames.Faq.data} />
                </Heading>
              );
            return null;
          })}
        </div>
      </DesktopTemplate>
    </>
  );
};

interface MobileViewProps {
  data: {
    ty: string;
    t: string;
    st: string;
    cts: {
      icon: string;
      st: string;
      subTy: string;
      t: string;
      ty: string;
    }[];
  }[];
  onApplyNow: () => void;
  showHeader: boolean;
}

const MobileView: React.FC<MobileViewProps> = ({
  data,
  onApplyNow,
  showHeader,
}) => (
  <div className="bg-custom-g1 pb-5">
    {!showHeader ? (
      <MobileHeader headerText={IntroductionScreenConstant.HowWorks.title} />
    ) : (
      ''
    )}
    <div className="mx-4 my-6">
      {data?.map((ele, ind) => {
        if (ele?.ty === 'HERO')
          return (
            <div
              key={ind}
              className="rounded-lg bg-white-0 p-4"
              style={{ boxShadow: '0px 0px 10.4px 0px #EFEFEF' }}
            >
              <IntroSection ele={ele} />
              <GrowthList ele={ele?.cts} />
              <Button
                btnName="Apply Now"
                btnType="primary"
                loader={false}
                className="mt-4"
                onClick={onApplyNow}
              />
            </div>
          );

        if (ele?.ty === 'BENEFITS')
          return (
            <React.Fragment key={ind}>
              <Title title={ele?.t} />
              <div
                className="rounded-lg bg-white-0 p-4"
                style={{ boxShadow: '0px 0px 10.4px 0px #EFEFEF' }}
              >
                <BenefitCardList ele={ele} />
              </div>
            </React.Fragment>
          );

        if (ele?.ty === 'CARD')
          return (
            <React.Fragment key={ind}>
              <Title title={ele?.t} />
              <div
                className="rounded-lg bg-white-0 p-4"
                style={{ boxShadow: '0px 0px 10.4px 0px #EFEFEF' }}
              >
                <h3 className="mb-4 text-xs font-medium text-gray-c15">
                  {ele?.st}
                </h3>
                <RequirementGrid ele={ele} />
              </div>
            </React.Fragment>
          );

        if (ele?.ty === 'FAQ') {
          return (
            <React.Fragment key={ind}>
              <Title title={ele?.t} />
              <Accordion data={HomePageSectionNames.Faq.data} />
            </React.Fragment>
          );
        }

        return null;
      })}
    </div>
  </div>
);

const ProductDetails = () => {
  const { isDesktopView } = useWindowDimensions();
  const [cookies, setCookie] = useCookies(CookieNames);
  const router = useRouter();
  const [errorGetProfileReq, loadingGetProfileReq, sendGetProfileReq] =
    useNewHttp();
  const [loader, setLoader] = useState(false);

  const [isFlutterWebView, setIsFlutterWebView] = useState(false);

  useEffect(() => {
    if (!window.flutter_inappwebview) return;
    if (cookies?.source === 'mobile_app') setIsFlutterWebView(true);
    else setIsFlutterWebView(false);
  }, [cookies?.source]);

  const fetchPageData = async (view: string) => {
    if (typeof window === undefined) return '';
    const now = new Date().getTime();

    const productName = router?.query?.productId;

    const storageData = JSON.parse(localStorage.getItem(productName));
    if (storageData?.value?.payload?.id && now < storageData?.expiry) {
      return storageData?.value;
    }

    const pageData = FetchApi(
      `${HOME_PAGE_LAYOUT}?type=${productName || ''}`,
      'GET',
      {
        Authorization: `Bearer ${cookies?.token}`,
        os: view === 'true' ? 'WEB' : 'MWEB',
        // dt: view === 'true' ? 'BROWSER' : 'MOBILE',
        dt: 'BROWSER',
        bn: isDesktopView ? '2' : '1',
      }
    );
    const jsonData = await pageData;

    const expiry = now + 30 * 60 * 1000;
    setLocalStorage(
      productName,
      JSON.stringify({
        value: jsonData,
        expiry,
      })
    );

    return pageData;
  };

  const {
    data: pageData,
    isLoading: pageDataLoading,
    isFetching: isPageDataFetching,
  } = useFetch({
    name: ['getinvoicesTableData', String(isDesktopView)],
    fn: () => fetchPageData(String(isDesktopView)),
    enabled: !!router?.isReady,
  });

  const isLoading =
    pageDataLoading || isPageDataFetching || loadingGetProfileReq || loader;

  async function getProfileRes(data) {
    setLoader(true);
    if (data?.errorMessage) toast.error(data?.errorMessage);
    if (data?.payload) {
      setCookie('profileId', data?.payload, { path: '/' });
      await router.push('/on-boarding');
    }
    setLoader(false);
  }

  const onApplyNow = async () => {
    if (!router?.query?.productId) return;

    if (router?.query?.productId === 'GOLD_LOAN') {
      await router.push('/loans/gold-loan');
      return;
    }

    const url = attachParams(CREATE_PROFILE, {
      accId: cookies?.userId,
      productType: router?.query?.productId,
    });
    sendGetProfileReq(url.href, 'GET', null, getProfileRes);
  };

  return (
    <div className={`relative ${isLoading && 'h-screen'}`}>
      <Head>
        <title>{META_TITLE.PRODUCT}</title>
      </Head>
      {isLoading && (
        <div className="absolute left-1/2 top-1/2">
          <Loader />
        </div>
      )}
      <div className={`pb-10 ${isLoading ? 'opacity-35' : ''}`}>
        {isDesktopView ? (
          <DesktopView
            data={pageData?.payload?.rs}
            onApplyNow={onApplyNow}
            productName={router?.query?.productId}
          />
        ) : (
          <MobileView
            data={pageData?.payload?.rs}
            onApplyNow={onApplyNow}
            showHeader={isFlutterWebView}
          />
        )}
      </div>
    </div>
  );
};

export default ProductDetails;
