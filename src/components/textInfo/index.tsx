import Image from 'next/image';
import React from 'react';

const TextInfo = ({ img, alt, text, classNName }) => {
  return (
    <div
      className={`flex w-1/2 items-center justify-start gap-3 rounded-lg bg-[#F0F7FF] p-2 ${classNName}`}
    >
      <Image src={img} alt={alt} />
      <p className="text-xs">{text}</p>
    </div>
  );
};

export default TextInfo;
