import React from 'react';

import { loanMsgBanner } from '@/utils/constants';

function LoanMsgBanner() {
  return (
    <div className="p-4">
      <header className="text-sm font-semibold text-[#1F3262]">
        Unlock cash from your invoices
      </header>
      <div className="mt-4 rounded-xl border p-4 shadow-sm">
        {loanMsgBanner?.map((item, i) => (
          <div key={i} className="mb-5">
            <div className="flex items-center gap-5">
              <div className="flex h-[21px] min-w-[21px] items-center justify-center rounded-full border border-[#477DFF] px-[6px] text-xxs text-[#477DFF]">
                {i + 1}
              </div>

              <div>
                <h1 className="text-xs font-semibold text-[#1F3262]">
                  {item.heading}
                </h1>
                <p className="!my-1 text-xs text-[#1F3262] opacity-60">
                  {item.msg}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default LoanMsgBanner;
