import Image from 'next/image';
import React from 'react';

import CloseButtonSvg from '../../../public/closebtn.svg';
import Button from '../Button';
import Loader from '../loader';

const onClickModal = ({
  setModal,
  onClick,
  loader,
  disabled,
  btnName,
  message,
  type,
}) => {
  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto overflow-x-hidden rounded outline-none focus:outline-none">
        <div className="mx-auto my-6 max-h-[90%] w-auto min-w-[30%] max-w-3xl overflow-y-auto rounded	bg-white-0">
          <div className="relative flex w-full flex-col items-center rounded border-0 bg-white-0 px-9 py-6 outline-none focus:outline-none">
            <div className="flex w-[25vw] w-full justify-between rounded">
              <h3 className="text-xl font-bold text-black-10">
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
                <div className="mt-4 flex size-24 items-center justify-center rounded-[50px] border-[3px] border-solid border-red-800">
                  <h1 className="text-5xl font-black text-red-800">!</h1>
                </div>

                <div className="mt-10 text-center text-black-10">
                  <h1 className="text-xl font-bold">Are you sure?</h1>
                  {/* <p className="mt-3 text-base font-normal">
                    You won't be able to revert this!
                  </p> */}
                  {message && (
                    <p className="mt-2 text-sm font-semibold text-red-100 ">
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
      <div className="fixed inset-0 z-40 bg-black-10 opacity-25"></div>
    </>
  );
};

export default onClickModal;
