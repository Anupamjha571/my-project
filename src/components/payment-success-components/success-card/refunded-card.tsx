import moment from 'moment';
import Image from 'next/image';
import React from 'react';

import TickLogo from '@/public/refunded.svg';

const RefundedCard = ({ data }) => {
  return (
    <div className='mb-5 flex flex-col items-center justify-between gap-3 rounded-[9px] border-b-2 border-solid border-[#7900B2] bg-[#FFEAF9] py-4'>
      <div className='flex h-[50px] w-[50px] items-center justify-center rounded-[50px] bg-white-0'>
        <img
          src={`https://static.mobikwik.com/appdata/operator_icons/op${data?.payload?.op}.png `}
          alt='JvnlLogo'
          className='h-[32.75px] w-[32.75px] object-cover'
        />
      </div>
      <p className='text-sm font-normal text-black-c1'>
        {data?.payload?.opName}
      </p>
      <h1 className='text-[28px] font-medium text-black-c1'>
        ₹{data?.payload?.amt}
      </h1>
      <div className='flex items-center gap-3'>
        <Image src={TickLogo} alt='TickLogo' />
        <label className='text-xs font-medium text-[#7900B2]'>Refunded</label>
      </div>
      <p className='text-xs font-normal text-black-c1'>
        Paid on -{' '}
        {moment(data?.payload?.creationDate).format('DD MMM YYYY, h:mm a')}
      </p>
    </div>
  );
};

export default RefundedCard;
