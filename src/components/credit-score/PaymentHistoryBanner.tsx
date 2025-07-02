import React from 'react';

const PaymentHistoryBanner = () => {
  return (
    <div className="p-4">
      <div className="inline-flex  w-full flex-col items-start justify-start gap-2.5 rounded-xl bg-white-0 px-4 py-3 shadow-[0px_2px_3.700000047683716px_0px_rgba(179,179,179,0.25)]">
        <div className="flex flex-col items-start justify-start gap-4 self-stretch">
          <div className="inline-flex items-center justify-center gap-2.5 self-stretch">
            <div className="flex-1 justify-start text-sm font-semibold text-blue-950">
              Overall payment history
            </div>
            <div className="flex items-center justify-center gap-2.5 rounded-md bg-green-50 px-2 py-1 outline outline-1 outline-offset-[-1px] outline-green-600">
              <div className="justify-start text-center font-['Inter'] text-xxs font-medium text-green-800">
                Excellent
              </div>
            </div>
          </div>
          <div className="inline-flex items-center justify-between self-stretch">
            <div className="inline-flex flex-col items-start justify-start gap-1">
              <div className="justify-start text-center font-['Inter'] text-xs font-normal text-blue-950 opacity-60">
                Ontime payments
              </div>
              <div className="justify-start self-stretch font-['Inter'] text-xs font-semibold text-blue-950">
                133/143
              </div>
            </div>
            <div className="inline-flex flex-col items-end justify-start gap-1">
              <div className="justify-start text-center font-['Inter'] text-xs font-normal text-blue-950 opacity-60">
                Delayed payments
              </div>
              <div className="justify-start self-stretch text-right font-['Inter'] text-xs font-semibold text-blue-950">
                12
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentHistoryBanner;
