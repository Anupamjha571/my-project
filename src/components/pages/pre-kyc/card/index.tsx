import React from 'react';

const getStatusColor = (status: string) => {
  const lowerStatus = status?.toLowerCase();
  if (lowerStatus?.includes('verified')) {
    return '#22770D';
  }
  if (lowerStatus?.includes('pending')) {
    return '#B97F14';
  }
  if (lowerStatus?.includes('mismatched')) {
    return '#980C0C';
  }
  return '#B97F14';
};

const Card = ({ setModal }) => {
  const statusColor = getStatusColor('pending');
  const className = `rounded-md border border-solid px-2 py-1 text-xxs font-normal !text-[${statusColor}] !border-[${statusColor}]`;
  return (
    <div className="col-span-1 min-w-[288px] grow">
      <div className="flex items-center justify-between rounded-t-xl border border-solid  border-blue-c4 bg-white-0 px-4 py-[10px]">
        <h6 className="text-xs font-medium text-black-1000">Promoter 1</h6>
        <p className={className}>Verification pending</p>
      </div>
      <div className="rounded-b-xl border border-t-0 border-solid border-blue-c4 bg-blue-c5 px-4  py-[10px]">
        <div className="flex justify-between">
          <p className="text-[11px] font-normal text-gray-c8">
            Full name
            <br />
            <span className="text-xs font-medium text-black-1000">
              Akshay Goyal
            </span>
          </p>
          <p className="text-[11px] font-normal text-gray-c8">
            PAN Number
            <br />
            <span className="text-xs font-medium text-black-1000">
              Akshay Goyal
            </span>
          </p>
        </div>

        <button
          className="mt-4 rounded-md bg-blue-100 p-[10px] text-xxs font-medium text-white-0"
          onClick={() => setModal('jashd')}
        >
          Get Otp
        </button>
      </div>
    </div>
  );
};

export default Card;
