import { useRouter } from 'next/router';
import React from 'react';

import CongratsUser from '@/components/congratsUser';

const ReviewScreen = () => {
  const router = useRouter();

  const handleClick = async () => {
    await router.push('/');
  };

  return <CongratsUser handleClick={handleClick} />;
};

export default ReviewScreen;
