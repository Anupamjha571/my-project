import React from 'react';

const Voucher = ({ status }: { status: any }) => {
  const handleCopy = () => {
    navigator.clipboard.writeText(status.productCode);
  };

  return (
    <div className="mt-0">
      <h3 className="text-base font-bold">Voucher code and value</h3>

      <div className="mt-4 rounded-xl border border-[#FAFAFA] bg-white-0 shadow-[0_1px_4px_0_rgba(142,142,142,0.25)]">
        <div className="mt-1 flex gap-3  p-2 text-black-1000">
          Voucher Value :<div> ₹{status?.price}</div>
        </div>
        <hr />

        <div className="mt-1 flex items-center justify-between p-2 text-black-1000">
          <h6>Voucher Code : {status?.productCode || ''}</h6>
          <div className="tooltip" data-tip="copied">
            <button
              onClick={handleCopy}
              className="btn cursor-pointer rounded-xl bg-[#F2F5FF] p-2 text-xs text-blue-600"
            >
              Copy code
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Voucher;
