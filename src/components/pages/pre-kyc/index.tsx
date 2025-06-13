import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';

import Loader from '@/components/loader';
import useNewHttp from '@/hooks/useNewHttp';
import type { OnBoardingProps } from '@/utils/interfaceConstants';

const PreKyc: React.FC<OnBoardingProps> = ({ data }) => {
  const [errorSendOtp, loaderSendOtp, sendOtpReq] = useNewHttp();
  const [errorSendReq, loader, sendPostRequest] = useNewHttp();
  const loading = loaderSendOtp || loader;
  const [timeLeft, setTimeLeft] = useState(90);

  const { register, handleSubmit, getValues, setValue, setFocus } = useForm();

  useEffect(() => {
    setTimeout(() => {
      setFocus('pin[0]');
    }, 0);
  }, [setFocus]);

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

  const onSubmit = () => {};

  console.log({ timeLeft });

  return (
    <div className="relative">
      {loading && (
        <div className="absolute left-2/4 top-1/3">
          <Loader />
        </div>
      )}

      <p className="mt-5 text-sm font-normal text-[#000]">
        Enter the 6-digit OTP sent to +91-
      </p>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="mt-6 flex items-center justify-start gap-3">
          {[0, 1, 2, 3, 4, 5].map((i) => (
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
              className="size-10 rounded-lg border border-solid border-gray-0 text-center text-base outline-[#8CB4FB] sm:size-11"
            />
          ))}
        </div>

        {timeLeft >= 0 ? (
          <>
            <p className="mt-3 text-xs font-normal text-blue-100 underline opacity-80 sm:mt-3">
              Resend OTP
            </p>
          </>
        ) : (
          <p className="mt-3 text-xs font-normal opacity-80 sm:mt-3">
            Didn&apos;t receive the OTP? Retry in <b>{timeLeft}</b> seconds via:
          </p>
        )}
      </form>
    </div>
  );
};

export default PreKyc;
