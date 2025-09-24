import React from 'react';

const Voucher = ({ status }: { status: any }) => {
  const handleCopy = () => {
    navigator.clipboard.writeText(status.productCode);
  };

  return (
    <div className="mt-0">
      <h3 className="text-base font-bold">Voucher code and value</h3>

      <div className="mt-4 rounded-xl border border-gray-50 bg-white-0 shadow-sm">
        <div className="mt-1 flex gap-3  p-2 text-black-1000">
          Voucher Value :<div> ₹{status?.price}</div>
        </div>
        <hr />

        <div className="mt-1 flex items-center justify-between p-2 text-black-1000">
          <h6>Voucher Code : {status?.productCode || ''}</h6>
          <div className="tooltip" data-tip="copied">
            <button
              onClick={handleCopy}
              className="btn cursor-pointer rounded-xl bg-indigo-50 p-2 text-xs text-blue-600"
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
