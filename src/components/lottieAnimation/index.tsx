import React, { useMemo } from 'react';
import Lottie from 'react-lottie';

const LottieAnimation = ({
  loop = false,
  width = '100%',
  height = '100%',
  animationData,
}: {
  loop?: boolean;
  width?: string;
  height?: string;
  animationData: any;
}) => {
  const defaultOptions = useMemo(
    () => ({
      loop,
      autoplay: true,
      animationData,
      rendererSettings: {
        preserveAspectRatio: 'xMidYMid slice',
      },
    }),
    [loop, animationData]
  );

  return (
    <Lottie
      options={defaultOptions}
      width={width}
      height={height}
      style={{ pointerEvents: 'none' }}
    />
  );
};

export default LottieAnimation;
