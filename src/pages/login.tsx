import type {
  GetServerSidePropsContext,
  GetServerSidePropsContext,
} from 'next';
import { useRouter } from 'next/router';
import { useEffect } from 'react';
import { useCookies } from 'react-cookie';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

import Button from '@/components/Button';
import FormWrapper from '@/components/formWrapper';
import Loader from '@/components/loader';
import useNewHttp from '@/hooks/useNewHttp';
import WelcomeSvg from '@/public/welcome.svg';
import WelcomeEclipiseSvg from '@/public/welcome-eclipise.svg';
import { AuthMain } from '@/templates/AuthMain';
import { CookieNames, LoginScreenText } from '@/utils/constants';
import { parseCookies } from '@/utils/helper';
import { getCurrentURL } from '@/utils/urlHelper';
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
  } = useForm();

  useEffect(() => {
    setFocus('phoneNumber');
  }, []);

  async function getRes(data: { payload: string }) {
    // if (data?.payload === 'Success') {
    if (data?.payload) {
      await router.replace('/otp');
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
    sendPostReq?.(
      // SEND_OTP,
      `${hostUrl}/api/auth/login/?mobile=${data.phoneNumber}`,
      'POST',
      body,
      getRes
    );
    setCookie('mobile', data.phoneNumber, { path: '/' });
  };

  const onContinueWIthEmail = async () => {
    await router.push('/email-login');
  };

  return (
    <AuthMain
      img={WelcomeSvg}
      eclipiseSvg={WelcomeEclipiseSvg}
      title={LoginScreenText.title}
      subTitle={LoginScreenText.subTitle}
      hideHeader={true}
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
            form={LoginScreenText.loginForm}
            errors={errors}
            register={register}
            handleSubmit={handleSubmit}
            watch={watch}
            setFocus={setFocus}
            submitHandler={submitHandler}
          />
          <div className="mt-4 flex flex-col justify-between gap-4">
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
          </div>
        </div>
      </div>
    </AuthMain>
  );
};

export default Login;

export async function getServerSideProps(context: GetServerSidePropsContext) {
  const cookies = parseCookies(context.req);
  const { token, userId } = cookies;

  if (token && userId)
    return {
      redirect: {
        destination: `${process.env.NEXT_PUBLIC_MERCHANT_V1}/auth?token=${cookies?.token}&userId=${cookies?.userId}&version=v2`,
        permanent: false,
      },
    };

  return {
    redirect: {
      destination: '/login',
      permanent: false,
    },
  };
}
