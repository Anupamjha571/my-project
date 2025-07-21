import Image from 'next/image';
import React from 'react';

import CloseButtonSvg from '../../../public/closebtn.svg';
import Button from '../button';
import Loader from '../loader';

const onClickModal = ({ setModal, onClick, loader, disabled, btnName, message, type }) => {
  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto overflow-x-hidden rounded outline-none focus:outline-none">
        <div className="my-6 mx-auto min-w-[30%] max-h-[90%] w-auto max-w-3xl overflow-y-auto rounded	bg-white-0">
          <div className="relative flex w-full flex-col items-center rounded border-0 bg-white-0 py-6 px-9 outline-none focus:outline-none">
            <div className="flex w-[25vw] justify-between rounded w-full">
              <h3 className="text-xl font-bold text-black">
                {btnName
                  ? btnName.charAt(0).toUpperCase() + btnName.slice(1)
                  : 'Cancel'}
              </h3>
              <button onClick={() => setModal(false)}>
                <Image src={CloseButtonSvg} alt="CloseButtonSvg" />
              </button>
            </div>
            {loader ? (
              <div className={`flex min-h-[30vh] items-center justify-center`}>
                <Loader />
              </div>
            ) : (
              <>
                <div className="mt-4 flex size-24 items-center justify-center rounded-half border-[3px] border-solid border-red-800">
                  <h1 className="text-5xl font-black text-red-800">!</h1>
                </div>

                <div className="mt-10 text-center text-black">
                  <h1 className="text-xl font-bold">Are you sure?</h1>
                  {/* <p className="mt-3 text-base font-normal">
                    You won't be able to revert this!
                  </p> */}
                  {message && (
                    <p className="mt-2 text-sm text-red-100 font-semibold ">
                      {message}
                    </p>
                  )}
                </div>
                <div className="mt-6">
                  <Button
                    btnName={`Yes, ${btnName || 'cancel'} now!`}
                    type={`${
                      btnName && btnName === 'Reset Inventory' ? type : 'button'
                    }`}
                    btnType="Primary"
                    onClick={onClick}
                    disabled={disabled}
                  />
                  {/* <Button
                    btnName={`Cancel`}
                    type="button"
                    btnType="rimary"
                    onClick={()=> setModal(false)}
                    disabled={disabled}
                    width={'w-full'}
                  /> */}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
      <div className="fixed inset-0 z-40 bg-black opacity-25"></div>
    </>
  );
};

export default onClickModal;
