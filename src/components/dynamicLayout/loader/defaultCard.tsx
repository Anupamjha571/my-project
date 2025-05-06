import React from 'react';

const DefaultCard = () => {
  return (
    <div className='flex flex-col gap-2'>
      <div className='h-2 w-32 skeleton' />
      <div className='h-2 w-64 skeleton' />
      <div className='skeleton h-28 flex justify-between items-center'></div>
    </div>
  );
};

export default DefaultCard;
