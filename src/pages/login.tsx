import Head from 'next/head';
import { useRouter } from 'next/router';
import { useEffect } from 'react';
import { useCookies } from 'react-cookie';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

import FormWrapper from '@/components/formWrapper';
import Loader from '@/components/loader';
import useNewHttp from '@/hooks/useNewHttp';
import WelcomeSvg from '@/public/login.svg';
import Logo from '@/public/login_logo.svg';
import { AuthMain } from '@/templates/AuthMain';
import { CookieNames, LoginScreenText, META_TITLE } from '@/utils/constants';
import { getCurrentURL } from '@/utils/urlHelper';

// privacy RBI secure2
// import { SEND_OTP } from '@/utils/APIConstant';

const Login = () => {
  const router = useRouter();
  const hostUrl = getCurrentURL();
  const [cookies, setCookie, removeCookie] = useCookies(CookieNames);
  const [_, loading, sendPostReq] = useNewHttp();
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setFocus,
    getValues,
    clearErrors,
  } = useForm();

  useEffect(() => {
    // CookieNames.forEach((cookie) => {
    //   removeCookie(cookie, { path: '/' });
    // });

    // if (window.flutter_inappwebview) {
    //   callFlutterHandlers({
    //     logout: true,
    //   });
    //   return;
    // }

    setFocus('phoneNumber');
  }, []);

  async function getRes(data: { payload: string }) {
    // if (data?.payload === 'Success') {
    if (data?.payload) {
      await router.push('/otp');
    }
    if (data?.errorMessage) toast.error(data?.errorMessage);
  }

  const submitHandler = async (data: any) => {
    CookieNames.forEach((cookie) => {
      removeCookie(cookie, { path: '/' });
    });
    const body = {
      username: data.phoneNumber,
      medium: 'SMS',
      meta: {},
    };

    if (router.query?.programId)
      setCookie('programId', router.query?.programId, { path: '/' });
    setCookie('sourceBy', router.query?.sourceBy || '', { path: '/' });
    setCookie('sourceType', router.query?.sourceType || '', { path: '/' });
    sendPostReq?.(
      // SEND_OTP,
      `${hostUrl}/api/auth/login/?mobile=${data.phoneNumber}&partnerId=${
        router?.query?.partnerId || ''
      }&productType=${router?.query?.product || ''}&clientToken=${
        router?.query?.clientToken || ''
      }&programId=${router.query?.programId || ''}&sourceBy=${
        router.query?.sourceBy || ''
      }&sourceType=${router.query?.sourceType || ''}`,
      'POST',
      body,
      getRes,
      null,
      router?.query?.clientToken || ''
    );
    setCookie('mobile', data.phoneNumber, { path: '/' });
  };

  const onContinueWIthEmail = async () => {
    await router.push('/email-login');
  };

  return (
    <div>
      <Head>
        <title>{META_TITLE.LOGIN}</title>
      </Head>

      <AuthMain
        img={WelcomeSvg}
        logo={Logo}
        // eclipiseSvg={WelcomeEclipiseSvg}
        title={LoginScreenText.title}
        subTitle={LoginScreenText.subTitle}
        subTitle2={LoginScreenText.subTitle2}
        hideHeader={true}
        isLoginPage={LoginScreenText?.secureConstants}
      >
        <div className="relative">
          {loading && (
            <div className="absolute left-2/4 top-2/4">
              <Loader />
            </div>
          )}

          <div className={`${loading && 'opacity-45'}`}>
            <div className="mt-6"></div>
            {/* <h1 className="text-3xl font-medium text-black-1000 sm:block">Sign In</h1> */}
            <p className="mb-6 hidden text-3xl font-medium text-black-1000 sm:block">
              Sign In{' '}
            </p>
            <p className="mb-4 hidden text-base font-medium sm:block">
              Sign in with phone number{' '}
            </p>
            <FormWrapper
              btnText={LoginScreenText.otp}
              btnType={'primary'}
              form={LoginScreenText.loginForm}
              errors={errors}
              register={register}
              handleSubmit={handleSubmit}
              watch={watch}
              setFocus={setFocus}
              submitHandler={submitHandler}
              clearErrors={clearErrors}
              getValues={getValues}
            />
            {/* <div className="mt-4 flex flex-col justify-between gap-4">
            <div className="flex w-full items-center justify-between">
              <div className="w-1/3 border-t border-solid border-gray-100"></div>
              <span>OR</span>
              <div className="w-1/3 border-t border-solid border-gray-100"></div>
            </div>
            <Button
              btnName={LoginScreenText.continue}
              btnType={'secondary'}
              onClick={onContinueWIthEmail}
            />
          </div> */}
          </div>
        </div>
      </AuthMain>
    </div>
  );
};

export default Login;
