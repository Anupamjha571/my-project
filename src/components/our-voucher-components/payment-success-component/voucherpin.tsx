import React from 'react';

const Voucher = () => {
  return (
    <div>
      <div className="mt-0">
        <h3 className="text-[16px]">Voucher code and pin</h3>
        {[
          { value: '', code: '', pin: '' },
          { value: '', code: '', pin: '' },
        ].map((voucher, i) => (
          <div
            key={i}
            className="mt-4 rounded-[11px] border border-[#FAFAFA] bg-white-0 shadow-[0_1px_4px_0_rgba(142,142,142,0.25)]  "
          >
            <div className=" mt-1 items-center  justify-between rounded-md p-2">
              <input className="text-black " placeholder="Voucher value" />
            </div>
            <hr></hr>

            <div className="mt-1 flex items-center  justify-between rounded-md p-2">
              <input className="text-black " placeholder="Voucher code" />
              <div className="cursor-pointer  rounded-[12px] bg-[#F2F5FF] p-[8px] text-[12px] text-blue-600">
                Copy code
              </div>
            </div>

            <hr></hr>
            <div className=" mt-1 items-center  justify-between rounded-md p-2 pb-5">
              <input className="text-black " placeholder="Voucher PIN" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Voucher;
