import Image from 'next/image';
import React from 'react';

import QuestionMarkSvg from '@/public/question-mark.svg';

const NeedHelp = () => {
  return (
    <div className="flex items-center gap-2 rounded-lg border border-solid border-gray-c1 bg-white-0 p-3">
      <span className="text-xs font-normal underline">Need help?</span>{' '}
      <Image src={QuestionMarkSvg} alt="QuestionMarkSvg" />
    </div>
  );
};

export default NeedHelp;
