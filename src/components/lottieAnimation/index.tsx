import React from 'react';
import Lottie from 'react-lottie';

import animationData from '@/public/animations/otp-main.json';

const MyLottieAnimation = () => {
  const defaultOptions = {
    loop: true,
    autoplay: true,
    animationData,
    rendererSettings: {
      preserveAspectRatio: 'xMidYMid slice',
    },
  };

  return <Lottie options={defaultOptions} width={'86px'} height={'144px'} />;
};

export default MyLottieAnimation;
