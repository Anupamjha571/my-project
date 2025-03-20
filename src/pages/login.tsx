import { useRouter } from 'next/router';
import { useEffect } from 'react';
import { useCookies } from 'react-cookie';
import { useForm } from 'react-hook-form';

import Button from '@/components/Button';
import FormWrapper from '@/components/formWrapper';
import WelcomeSvg from '@/public/welcome.svg';
import WelcomeEclipiseSvg from '@/public/welcome-eclipise.svg';
import { AuthMain } from '@/templates/AuthMain';
import { LoginScreenText } from '@/utils/constants';

const Login = () => {
  const router = useRouter();
  const [cookies, setCookie] = useCookies(['mobile']);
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

  const submitHandler = async (data: any) => {
    const body = {
      username: data.phoneNumber,
      medium: 'SMS',
      meta: {},
    };
    setCookie('mobile', data.phoneNumber, { path: '/' });

    await router.push('/otp');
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
    </AuthMain>
  );
};

export default Login;
