import Image from 'next/image';
import React from 'react';

import InfoSvg from '@/public/info.svg';

interface LabelProps {
  details: string;
}

const Label: React.FC<LabelProps> = ({ details }) => {
  return (
    <div className="mb-6 flex items-center gap-3 rounded-lg bg-yellow-c2 p-3">
      <Image src={InfoSvg} alt="InfoSvg" />
      <p className="text-xs font-medium">
        <span className="text-yellow-c1">Note: </span>
        {details}.
      </p>
    </div>
  );
};

export default Label;
