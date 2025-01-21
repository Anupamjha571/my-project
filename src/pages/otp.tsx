import { useCookies } from 'react-cookie';
import { useForm } from 'react-hook-form';

import FormWrapper from '@/components/formWrapper';
import WelcomeSvg from '@/public/welcome.svg';
import WelcomeEclipiseSvg from '@/public/welcome-eclipise.svg';
import { AuthMain } from '@/templates/AuthMain';
import { OtpScreenText } from '@/utils/constants';

const Index = () => {
  const [cookies] = useCookies(['mobile']);
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm();
  return (
    <AuthMain
      img={WelcomeSvg}
      eclipiseSvg={WelcomeEclipiseSvg}
      title={OtpScreenText.title}
      subTitle={OtpScreenText.subTitle}
      headerText={OtpScreenText.headerText}
    >
      <p className="mt-2 text-sm font-normal">
        +91 {cookies?.mobile}{' '}
        <span className="text-blue-100 underline"> Edit</span>{' '}
      </p>
      <div className="mt-6"></div>
      {/* <LoginInput
        {...OtpScreenText.loginForm}
        errors={errors}
        register={register}
      /> */}
      <FormWrapper
        btnText={OtpScreenText.otp}
        form={OtpScreenText.loginForm}
        errors={errors}
        register={register}
        handleSubmit={handleSubmit}
        watch={watch}
      />
    </AuthMain>
  );
};

export default Index;
