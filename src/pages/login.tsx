import { useRouter } from 'next/router';
import { useEffect } from 'react';
import { useCookies } from 'react-cookie';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

import FormWrapper from '@/components/formWrapper';
import Loader from '@/components/loader';
import useNewHttp from '@/hooks/useNewHttp';
import WelcomeSvg from '@/public/login.svg';
import { AuthMain } from '@/templates/AuthMain';
import { CookieNames, LoginScreenText } from '@/utils/constants';
import { getCurrentURL } from '@/utils/urlHelper';
import Logo from '@/public/login_logo.svg';
import Image from 'next/image';
import PrivacySvg from '@/public/privacy.svg';
import RbiSvg from '@/public/RBI.svg';
import SecureSvg from '@/public/secure2.svg';

//privacy RBI secure2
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
      logo={Logo}
      // eclipiseSvg={WelcomeEclipiseSvg}
      title={LoginScreenText.title}
      subTitle={LoginScreenText.subTitle}
      subTitle2={LoginScreenText.subTitle2}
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
            btnType={'primary'}
            form={LoginScreenText.loginForm}
            errors={errors}
            register={register}
            handleSubmit={handleSubmit}
            watch={watch}
            setFocus={setFocus}
            submitHandler={submitHandler}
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

      <div className="fixed w-[92%] bottom-6 items-center flex justify-between p-4 sm:hidden">
        <div className="flex flex-col items-center">
          <Image src={SecureSvg} alt="SecureSvg" className='mb-2' />
          <h3 className="text-[7px] text-[#767676] font-thin">AES 256-BIT</h3>
          <h3 className="text-[9px] text-black font-thin">SSL Secured</h3>
        </div>
        <div className="flex flex-col items-center">
          <Image src={PrivacySvg} alt="SecureSvg" className='mb-2' />

          <h3 className="text-[7px] text-[#767676] font-thin">100% Data Privacy</h3>
          <h3 className="text-[9px] text-black font-thin">With leading protocols</h3>
        </div>
        <div className="flex flex-col items-center">
          <Image src={RbiSvg} alt="RbiSvg" className='mb-2' />

          <h3 className="text-[7px] text-[#767676] font-thin">RBI Registered NBFC’s</h3>
          <h3 className="text-[9px] text-black font-thin">RBI Licensed</h3>
        </div>
      </div>
    </AuthMain>
  );
};

export default Login;
