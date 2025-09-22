import Image from 'next/image';
import React from 'react';

const Popup = ({
  onClose,
  children,
  appliedCoupon,
}: {
  onClose: () => void;
  children: React.ReactNode;
  appliedCoupon?: { name?: string };
}) => {
  return (
    <div className="fixed inset-0 z-10 flex items-center justify-center  bg-black-10 bg-opacity-55 ">
      <div className="relative  max-w-sm rounded-2xl bg-white-0 p-10  shadow-lg">
        <button
          className="absolute right-3 top-3 rounded-full p-1 hover:bg-blue-100"
          onClick={onClose}
        >
          <Image
            src="/cross-icon.svg"
            width={32}
            height={32}
            alt="Close"
            className=" rounded-full border bg-gray-10 p-1"
          />
        </button>

        <div className="mb-4 flex justify-center">
          <Image src="/pop.svg" width={48} height={48} alt="Popup Icon" />
        </div>

        <h6 className="mb-2 text-center font-semibold text-green-600">
          {appliedCoupon?.name} Applied
        </h6>

        <div className="text-center text-sm text-gray-700">{children}</div>
        <h4 className="mt-3 text-center text-blue-500">Wohoo! Thanks</h4>
      </div>
    </div>
  );
};

export default Popup;
