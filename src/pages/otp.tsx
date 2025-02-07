import Image from 'next/image';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';
import { useForm } from 'react-hook-form';

import Button from '@/components/Button';
import BackArrow from '@/public/BackArrow.svg';
import SMSSVG from '@/public/sms.svg';
import WelcomeSvg from '@/public/welcome.svg';
import WelcomeEclipiseSvg from '@/public/welcome-eclipise.svg';
import WhatsappSvg from '@/public/whatsapp.svg';
import { AuthMain } from '@/templates/AuthMain';
import { OtpScreenText } from '@/utils/constants';

const Index = () => {
  const router = useRouter();
  const [cookies] = useCookies(['mobile']);
  const [mobileNum, setMobileNum] = useState('');
  const [timeLeft, setTimeLeft] = useState(60);
  const { register, handleSubmit, setValue, setFocus, getValues, watch } =
    useForm();

  const watchedFields = watch(['pin[0]', 'pin[1]', 'pin[2]', 'pin[3]']);

  useEffect(() => {
    if (cookies?.mobile) {
      setMobileNum(cookies.mobile);
    }
  }, [cookies?.mobile]);

  useEffect(() => {
    if (timeLeft === 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prevTime) => prevTime - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const onSubmit = async (data) => {};

  // useEffect(() => {
  //   console.log(watchedFields);
  // }, [watchedFields]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number
  ) => {
    const { value, id } = e.target;
    console.log(id);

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

  return (
    <AuthMain
      img={WelcomeSvg}
      eclipiseSvg={WelcomeEclipiseSvg}
      title={OtpScreenText.title}
      subTitle={OtpScreenText.subTitle}
      headerText={OtpScreenText.headerText}
    >
      <div className="flex flex-col gap-12">
        <div className=" flex items-center gap-3">
          <Image
            src={BackArrow}
            alt="BackIcon"
            className="hidden cursor-pointer sm:block"
            onClick={() => router.back()}
          />
          <p className=" hidden text-base font-medium sm:block">Go back </p>
        </div>

        <p className=" hidden text-base font-medium sm:block">
          Enter the 4 digit OTP you received on{' '}
        </p>
      </div>
      <p className="mt-2 text-sm font-normal">
        +91 {mobileNum}{' '}
        <span
          className="text-blue-100 underline"
          onClick={async () => router.push('/login')}
        >
          {' '}
          Edit
        </span>{' '}
      </p>
      <div className="mt-6"></div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="mt-6 flex items-center justify-start gap-3">
          {[0, 1, 2, 3].map((i) => (
            <input
              key={i}
              type="number"
              id={`pin[${i}]`}
              maxLength={1}
              {...register(`pin[${i}]`, { required: true })}
              onChange={(e) => handleChange(e, i)}
              onKeyDown={(e) => handleKeyDown(e, i)}
              placeholder="-"
              className="size-11 rounded-lg border border-solid border-gray-0 text-center text-base outline-[#8CB4FB]"
            />
          ))}
        </div>
        <p className="mt-14 text-xs font-normal opacity-80 sm:mt-48">
          Didn&apos;t receive the OTP? Retry in <b>{timeLeft}</b> seconds via:
        </p>
        <div className="mt-4 flex w-[84%] items-center justify-between gap-4">
          <Button
            btnImg={SMSSVG}
            btnName={OtpScreenText.sms}
            className="flex items-center gap-1 border-yellow-10 bg-yellow-10 text-xs font-normal text-yellow-c1"
          />
          <p className="text-xs font-normal opacity-60">OR</p>
          <Button
            btnImg={WhatsappSvg}
            btnName={OtpScreenText.whatsApp}
            className="flex items-center gap-1 border-green-0 bg-green-0 text-xs font-normal text-green-10"
          />
        </div>
      </form>
    </AuthMain>
  );
};

export default Index;
