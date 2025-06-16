import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';

import Button from '@/components/Button';
import DirectorDetailsModal from '@/components/director-details-modal';
import Loader from '@/components/loader';
import useNewHttp from '@/hooks/useNewHttp';
import type { OnBoardingProps } from '@/utils/interfaceConstants';

import Card from './card';

const PreKyc: React.FC<OnBoardingProps> = ({ data }) => {
  const [errorSendOtp, loaderSendOtp, sendOtpReq] = useNewHttp();
  const [errorSendReq, loader, sendPostRequest] = useNewHttp();
  const loading = loaderSendOtp || loader;
  const [timeLeft, setTimeLeft] = useState(90);
  const [modal, setModal] = useState('');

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

  return (
    <div className="relative pb-20 sm:pb-10">
      {loading && (
        <div className="absolute left-2/4 top-1/3">
          <Loader />
        </div>
      )}
      <div className="mt-8 flex grid-cols-2 flex-col gap-8 sm:grid sm:flex-row">
        {[1, 2, 3, 4].map((ele, i) => (
          <Card key={i} setModal={setModal} />
        ))}
      </div>
      <Button
        btnName="Proceed"
        btnType="primary"
        onClick={onSubmit}
        loader={Boolean(loader)}
        formBtn={true}
        disabled={true}
      />
      {modal ? (
        <DirectorDetailsModal className={'!h-[40vh] !w-[467px]'}>
          <div className="relative m-auto overflow-y-auto">
            <div className="rounded-t-xl bg-white-0">
              <div className="flex flex-col gap-8">
                <h1 className="text-xl font-medium text-black-1000 sm:text-2xl">
                  Verify mobile number for CKYC
                </h1>
                <h4 className="text-sm font-normal text-black-c1">
                  Enter the 6-digit OTP sent to +91-{modal}
                </h4>
              </div>
            </div>
          </div>
        </DirectorDetailsModal>
      ) : (
        ''
      )}
    </div>
  );
};

export default PreKyc;
