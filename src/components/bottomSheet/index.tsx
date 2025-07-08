import Image from 'next/image';
import React from 'react';

import closeBtn from '@/public/closeSquare.svg';

interface BottomSheetProps {
  heading?: string;
  toggleSupplierModal?: () => void;
  hideCloseButton?: boolean;
  children: React.ReactNode;
}

const BottomSheet: React.FC<BottomSheetProps> = ({
  heading,
  toggleSupplierModal,
  hideCloseButton,
  children,
}) => {
  return (
    <div
      className="top-20 w-full overflow-hidden rounded-t-xl bg-white-0"
      // style={{
      //   boxShadow:
      //     'rgba(0, 0, 0, 0.25) 0px 54px 55px, rgba(0, 0, 0, 0.12) 0px -12px 30px, rgba(0, 0, 0, 0.12) 0px 4px 6px, rgba(0, 0, 0, 0.17) 0px 12px 13px, rgba(0, 0, 0, 0.09) 0px -3px 5px',
      // }}
    >
      <div className="flex items-center justify-between  px-4 py-3">
        <h3 className="text-base font-semibold">{heading}</h3>
        {!hideCloseButton && (
          <div className="modal-action mt-0">
            <button onClick={toggleSupplierModal}>
              <Image
                src={closeBtn}
                alt="close"
                className="cursor-pointer"
                width={20}
                height={20}
              />
            </button>
          </div>
        )}
      </div>
      {children}
    </div>
  );
};

export default BottomSheet;
