import { useForm } from 'react-hook-form';

import Button from '@/components/Button';
import FormWrapper from '@/components/formWrapper';
import WelcomeSvg from '@/public/welcome.svg';
import WelcomeEclipiseSvg from '@/public/welcome-eclipise.svg';
import { AuthMain } from '@/templates/AuthMain';
import { LoginScreenText } from '@/utils/constants';

const Index = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  return (
    <AuthMain
      img={WelcomeSvg}
      eclipiseSvg={WelcomeEclipiseSvg}
      title={LoginScreenText.title}
      subTitle={LoginScreenText.subTitle}
    >
      <div className="mt-6"></div>
      {/* <LoginInput
        {...LoginScreenText.loginForm}
        errors={errors}
        register={register}
      /> */}
      <FormWrapper
        btnText={LoginScreenText.otp}
        form={LoginScreenText.loginForm}
        errors={errors}
        register={register}
        handleSubmit={handleSubmit}
      />
      <div className="mt-12 flex h-[15vh] flex-col justify-between">
        <div className="flex w-full items-center justify-between">
          <div className="w-1/3 border-t border-solid border-gray-100"></div>
          <span>OR</span>
          <div className="w-1/3 border-t border-solid border-gray-100"></div>
        </div>
        <Button btnName={LoginScreenText.continue} btnType={'secondary'} />
      </div>
    </AuthMain>
  );
};

export default Index;
