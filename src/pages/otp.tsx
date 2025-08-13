import Image from 'next/image';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

import Button from '@/components/Button';
import Loader from '@/components/loader';
import useNewHttp from '@/hooks/useNewHttp';
import BackArrow from '@/public/BackArrow.svg';
import SMSSVG from '@/public/sms.svg';
import WelcomeSvg from '@/public/welcome.svg';
import WelcomeEclipiseSvg from '@/public/welcome-eclipise.svg';
import WhatsappSvg from '@/public/whatsapp.svg';
import { AuthMain } from '@/templates/AuthMain';
import { GET_PROFILE_DATA } from '@/utils/APIConstant';
import { CookieNames, META_TITLE, OtpScreenText } from '@/utils/constants';
import { getCurrentURL } from '@/utils/urlHelper';
import Head from 'next/head';

const Index = () => {
  const router = useRouter();
  const hostUrl = getCurrentURL();
  const [cookies, setCookie] = useCookies(CookieNames);
  const [mobileNum, setMobileNum] = useState('');
  const [timeLeft, setTimeLeft] = useState(30);
  const { register, handleSubmit, setValue, setFocus, getValues, watch } =
    useForm();
  const [_, loading, sendPostReq] = useNewHttp();
  const [error, loader, sendOtpReq] = useNewHttp();
  const [errorMsg, loadingAccReq, sendCheckAccountReq] = useNewHttp();
  const [errorProfiles, loadingProfiles, sendPofilesReq] = useNewHttp();

  const watchedFields = watch(['pin[0]', 'pin[1]', 'pin[2]', 'pin[3]']);

  useEffect(() => {
    if (router.isReady) {
      setCookie(
        'programId',
        router.query?.programId || cookies?.programId || '',
        { path: '/' }
      );
      if (router.query?.mobile || cookies?.mobile) {
        setMobileNum(router.query?.mobile || cookies.mobile);
      }
    }
  }, [router.isReady, cookies?.mobile, cookies?.programId]);

  useEffect(() => {
    if (timeLeft === 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prevTime) => prevTime - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // async function getAccRes(data: any) {
  //   if (data?.payload?.name) {
  //     // await router.replace({
  //     //   pathname: `/on-boarding`,
  //     //   query: { pageId: '' },
  //     // });
  //     await router.push({
  //       pathname: `${process.env.NEXT_PUBLIC_MERCHANT_V1}/auth`,
  //       query: {
  //         token: cookies?.token,
  //         userId: cookies?.userId,
  //         version: cookies?.version,
  //       },
  //     });
  //   } else {
  //     await router.push('/name-screen');
  //   }
  // }

  async function getOtpRes(data: any) {
    // if (data?.accountId) {
    //   sendCheckAccountReq?.(
    //     `${CHECK_ACCOUNT}?accountId=${data?.accountId}`,
    //     'GET',
    //     null,
    //     async (res: { payload: any }) => {
    //       async (res: { payload: { name: string } }) => {
    //       if (res?.payload?.name) {
    //         await router.replace({
    //           pathname: `/on-boarding`,
    //           query: { pageId: '' },
    //         });
    //         await router.push({
    //           pathname: `${process.env.NEXT_PUBLIC_MERCHANT_V1}/auth`,
    //           query: {
    //             token: data?.access_token,
    //             userId: data?.profiles?.[0]?.id,
    //             version: data?.version,
    //           },
    //         });
    //       } else {
    //         await router.replace('/name-screen');
    //       // }
    //       if (res)
    //         await router.replace({
    //           pathname: `/on-boarding`,
    //           query: { pageId: '' },
    //         });
    //       await router.push({
    //         pathname: `${process.env.NEXT_PUBLIC_MERCHANT_V1}/auth`,
    //         query: {
    //           token: data?.access_token,
    //           userId: data?.profiles?.[0]?.id,
    //           version: data?.version,
    //         },
    //       });
    //     },
    //     null,
    //     `Bearer ${data?.access_token}` // For V1 API's
    //   );

    //   // setCookie('userId', data?.payload?.userProfiles?.[0], { path: '/' });
    //   // setCookie('accountId', data?.payload?.accountId, { path: '/' });
    //   // setCookie('token', data?.payload?.token, { path: '/' });
    //   // setCookie('refreshToken', data?.payload?.refreshToken, { path: '/' });

    //   if (data?.version === 'v1') {
    //     await router.replace({
    //       pathname: process.env.NEXT_PUBLIC_MERCHANT_V1,
    //       query: {
    //         token: data?.access_token,
    //         userId: data?.profiles?.[0]?.id,
    //         version: data?.version,
    //       },
    //     });
    //   }

    //   setCookie('userId', data?.profiles?.[0]?.id, { path: '/' });
    //   setCookie('accountId', data?.accountId, { path: '/' });
    //   setCookie('token', data?.access_token, { path: '/' });
    //   setCookie('refreshToken', data?.refresh_token, { path: '/' });
    //   setCookie('version', data?.version, { path: '/' });

    //   // toast.success('OTP verified successfully');
    // } else

    setCookie(
      'userId',
      data?.accountId || data?.profiles?.[0]?.id || data?.id,
      { path: '/' }
    );
    setCookie('accountId', data?.accountId, { path: '/' });

    setCookie('token', data?.access_token, { path: '/' });
    setCookie('refreshToken', data?.refresh_token, { path: '/' });
    setCookie('version', data?.version, { path: '/' });
    setCookie('orgId', data?.orgId, { path: '/' });

    // router.replace('/');
    // return;
    if (data?.error) {
      toast.error(data?.error_description);
      return;
    }

    async function getProfileRes(data: any) {
      const profileId = data?.payload?.pendingProfiles?.filter(
        (ele) => ele?.pcId === cookies?.programId
      );

      if (profileId?.length) {
        setCookie('profileId', profileId?.[0]?.id || '', { path: '/' });

        await router.replace('/on-boarding');
      } else {
        await router.replace('/');
      }
    }
    if (data?.version === 'v2' && cookies?.programId) {
      setCookie('userId', data?.accountId || data?.profiles?.[0]?.id, {
        path: '/',
      });
      sendPofilesReq(
        `${GET_PROFILE_DATA}?accountId=${
          data?.accountId || data?.profiles?.[0]?.id
        }`,
        'GET',
        null,
        getProfileRes,
        null,
        `Bearer ${data?.access_token}`
      );

      return;
    }

    if (data?.version === 'v2') {
      // await router.replace({
      //   pathname: `${process.env.NEXT_PUBLIC_MERCHANT_V1}/auth`,
      //   query: {
      //     token: data?.access_token,
      //     userId: data?.accountId,
      //     version: data?.version,
      //     mobile: mobileNum,
      //   },
      // });

      await router.replace('/');

      // await router.replace({
      //   pathname: `/on-boarding`,
      //   query: { pageId: '' },
      // });
    } else {
      await router.replace({
        pathname: `${process.env.NEXT_PUBLIC_MERCHANT_V1}/auth`,
        query: {
          token: data?.access_token,
          userId: data?.id,
          version: data?.version,
          mobile: mobileNum,
          refreshToken: data?.refresh_token,
        },
      });
    }

    if (data?.errorMessage) toast.error(data?.errorMessage);
  }

  const onSubmit = async (data: string) => {
    // const body = {
    //   username: mobileNum,
    //   password: data,
    //   grantType: 'OTP',
    //   meta: '',
    // };

    const body = {
      grant_type: 'password',
      username: `${mobileNum}`,
      password: `${data}`,
    };

    sendOtpReq?.(
      '/api/auth/otp',
      // `${process.env.NEXT_PUBLIC_AUTH_V1}/oauth/token`,
      'POST',
      body,
      getOtpRes
    );
  };

  const otp = watchedFields.join('');
  useEffect(() => {
    if (otp.length === 4) {
      onSubmit(otp);
    }
  }, [otp]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number
  ) => {
    const { value } = e.target;
    if (!/^[a-zA-Z0-9]?$/.test(value)) {
      e.target.value = '';
      setValue(`pin.${index}`, '');
      return;
    }

    setValue(`pin.${index}`, value);

    if (value.length === 1 && index < 3) {
      setFocus(`pin.${index + 1}`);
    }
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number
  ) => {
    if (e.key === 'Backspace') {
      if (!getValues(`pin.${index}`) && index > 0) {
        // Move to the previous input if current is empty
        setFocus(`pin.${index - 1}`);
      }
    }
  };

  async function getRes(data: { payload: string }) {
    if (data?.payload) {
      setTimeLeft(30);
      toast.success('OTP send successfully');
    }
  }

  const resendOtp = (medium: String) => {
    const body = {
      username: mobileNum,
      medium,
      meta: {},
    };
    sendPostReq?.(
      `${hostUrl}/api/auth/login/?mobile=${mobileNum}&medium=${medium}`,
      'POST',
      body,
      getRes
    );
  };

  useEffect(() => {
    setTimeout(() => {
      setFocus('pin[0]');
    }, 0);
  }, [setFocus]);

  return (
    <div>
      <Head>
        <title>{META_TITLE.OTP}</title>
      </Head>
      <AuthMain
        img={WelcomeSvg}
        eclipiseSvg={WelcomeEclipiseSvg}
        title={OtpScreenText.title}
        subTitle={OtpScreenText.subTitle}
        headerText={OtpScreenText.headerText}
        className={'!opacity-100'}
      >
        <div className="relative">
          {(loading || loader || loadingAccReq || loadingProfiles) && (
            <div className="absolute left-2/4 top-2/4">
              <Loader />
            </div>
          )}

          <div
            className={`${
              (loading || loader || loadingAccReq || loadingProfiles) &&
              'opacity-45'
            }`}
          >
            <div className="flex flex-col gap-12">
              <div className=" flex items-center gap-3">
                <Image
                  src={BackArrow}
                  alt="BackIcon"
                  className="hidden cursor-pointer sm:block"
                  onClick={() => router.back()}
                />
                <p className=" hidden text-base font-medium sm:block">
                  Go back{' '}
                </p>
              </div>

              <p className=" hidden text-base font-medium sm:block">
                Enter the 4 digit OTP you received on{' '}
              </p>
            </div>
            <p className="mt-2 text-sm font-normal">
              +91 {mobileNum}{' '}
              <span
                className="cursor-pointer text-blue-100 underline"
                onClick={async () =>
                  router.push(
                    `/login?programId=${
                      router.query?.programId || cookies?.programId || ''
                    }`
                  )
                }
              >
                {' '}
                Edit
              </span>{' '}
            </p>
            <div className="mt-6"></div>
            {/* <form onSubmit={handleSubmit(onSubmit)}> */}
            <form onSubmit={(e) => e.preventDefault()}>
              <div className="mt-6 flex items-center justify-start gap-3">
                {[0, 1, 2, 3].map((i) => (
                  <input
                    key={i}
                    type="number"
                    id={`pin[${i}]`}
                    maxLength={1}
                    autoFocus
                    {...register(`pin[${i}]`, { required: true })}
                    onChange={(e) => handleChange(e, i)}
                    onKeyDown={(e) => handleKeyDown(e, i)}
                    placeholder="-"
                    className="size-11 rounded-lg border border-solid border-gray-0 text-center text-base outline-[#8CB4FB]"
                  />
                ))}
              </div>

              {timeLeft <= 0 ? (
                <>
                  <p className="mt-14 text-xs font-normal opacity-80 sm:mt-14">
                    Resend OTP via WhatsApp or SMS
                  </p>

                  <div className="mt-4 flex w-[84%] items-center justify-between gap-4">
                    <Button
                      btnImg={SMSSVG}
                      btnName={OtpScreenText.sms}
                      onClick={() => resendOtp('SMS')}
                      className="flex items-center gap-1 border-yellow-10 bg-yellow-10 text-xs font-normal text-yellow-c1"
                    />
                    <p className="text-xs font-normal opacity-60">OR</p>
                    <Button
                      btnImg={WhatsappSvg}
                      onClick={() => resendOtp('WHATSAPP')}
                      btnName={OtpScreenText.whatsApp}
                      className="flex items-center gap-1 border-green-0 bg-green-0 text-xs font-normal text-green-10"
                    />
                  </div>
                </>
              ) : (
                <p className="mt-14 text-xs font-normal opacity-80 sm:mt-14">
                  Didn&apos;t receive the OTP? Retry in <b>{timeLeft}</b>{' '}
                  seconds via:
                </p>
              )}
            </form>
          </div>
        </div>
      </AuthMain>
    </div>
  );
};

export default Index;

// export async function getServerSideProps(context: GetServerSidePropsContext) {
//   const cookies = parseCookies(context.req);
//   const { token, userId } = cookies;

//   if (token && userId)
//     return {
//       redirect: {
//         destination: `${process.env.NEXT_PUBLIC_MERCHANT_V1}/auth?token=${cookies?.token}&userId=${cookies?.userId}&version=v2`,
//         permanent: false,
//       },
//     };

//   return {
//     redirect: {
//       destination: '/login',
//       permanent: false,
//     },
//   };
// }
