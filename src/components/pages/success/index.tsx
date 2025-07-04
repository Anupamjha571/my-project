import Lottie from 'lottie-web';
import Image from 'next/image';
import { useRouter } from 'next/router';
import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
  useState,
} from 'react';
import { useCookies } from 'react-cookie';
import toast from 'react-hot-toast';

import Button from '@/components/Button';
import Header from '@/components/headerForDesktop';
import Loader from '@/components/loader';
import useNewHttp from '@/hooks/useNewHttp';
import useWindowDimensions from '@/hooks/useWindowDimensions';
import SuccessAnimation from '@/public/animations/success.json';
import SuccesSvg from '@/public/success_msg.svg';
import SuccessGradMob from '@/public/success-grad-mob.svg';
import SuccessGrad from '@/public/succsss-gradient.svg';
import { USER_PROFILE_SAVE } from '@/utils/APIConstant';
import { CookieNames, SuccessText } from '@/utils/constants';
import type { OnBoardingProps } from '@/utils/interfaceConstants';

const SuccessCard: React.FC<OnBoardingProps> = ({ data }) => {
  const router = useRouter();
  const lottieContainerRef = useRef<HTMLDivElement | null>(null);
  const { isDesktopView } = useWindowDimensions();
  const [cookies] = useCookies(CookieNames);
  const [errorSendReq, loader, sendPostRequest] = useNewHttp();
  const [isFlutterWebView, setIsFlutterWebView] = useState(false);

  useEffect(() => {
    if (!window.flutter_inappwebview) return;
    if (cookies?.source === 'mobile_app') setIsFlutterWebView(true);
    else setIsFlutterWebView(false);
  }, [cookies?.source]);

  async function getPostRes(apiRes: any) {
    if (apiRes?.payload) {
      if (isDesktopView) {
        await router.push('/');
        return;
      }
      if (!isDesktopView) {
        await router.push('/loans');
        return;
      }
    }
    if (apiRes?.errorMessage) toast.error(apiRes?.errorMessage);
  }

  const submitHandler = useCallback(() => {
    if (loader) return;

    const body = {
      data: null,
      staticPageRes: 'Success',
      pageId: data?.payload?.pageId,
      pageCategory: data?.payload?.page?.category,
      prvPageId: data?.payload?.page?.prvPageId,
    };

    sendPostRequest?.(
      `${USER_PROFILE_SAVE}${cookies?.profileId || cookies?.userId}`,
      'POST',
      body,
      getPostRes
    );
  }, [loader, cookies, isDesktopView]);

  useEffect(() => {
    const anim = Lottie.loadAnimation({
      container: lottieContainerRef.current,
      renderer: 'svg',
      loop: false,
      autoplay: true,
      animationData: SuccessAnimation,
    });

    return () => anim.destroy();
  }, []);

  return (
    <div className="relative">
      {loader && (
        <div className="absolute left-1/2 top-1/2">
          <Loader />
        </div>
      )}
      {!isFlutterWebView ? <Header /> : ''}
      <div
        ref={lottieContainerRef}
        className="absolute inset-x-0 top-0 z-10 h-4/5"
      ></div>
      <div className="relative flex h-screen items-center  justify-center bg-gray-c2">
        <div className=" h-full rounded-md  bg-white-0 text-center sm:h-fit sm:w-1/2">
          <div className="h-fit rounded-md">
            <Image
              src={isDesktopView ? SuccessGrad : SuccessGradMob}
              alt="success-grad"
              className="rounded-md"
              height={600}
            />
          </div>
          <div className="-mt-20 flex h-full flex-col justify-between p-2 sm:px-28 sm:pb-9">
            <div>
              <div className=" mb-10 flex w-full justify-center">
                <Image src={SuccesSvg} alt="icon" className="!z-50" />
              </div>
              <h1 className="mt-32 font-['Inter'] text-base font-medium text-zinc-700 sm:mt-0 sm:text-xl">
                {SuccessText?.heading}
              </h1>
              <h2 className="font-['Inter'] text-sm font-normal leading-snug text-[#868686] sm:text-lg sm:leading-7">
                {SuccessText?.desc}
              </h2>
            </div>
            <div className="z-[799] ml-0 mt-16 flex w-full justify-center">
              <Button
                btnType={'primary'}
                btnName={'Continue'}
                formBtn={true}
                className="!rounded-md"
                onClick={submitHandler}
                loader={Boolean(loader)}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuccessCard;
