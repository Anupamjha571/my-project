import React from 'react';

const Title = ({ title, tColor }: any) => {
  return (
    <div className={`text-sm font-medium ${tColor || 'text-black-10'}`}>{`${
      title || ''
    }`}</div>
  );
};

export default Title;
