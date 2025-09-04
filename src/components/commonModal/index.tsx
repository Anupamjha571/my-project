import Image from 'next/image';
import React from 'react';

import Loader from '@/components/loader';
import CloseButtonSvg from '@/public/closebtn.svg';

interface ModalProps {
  setModal: () => void;
  heading: string;
  width?: string;
  minHeight?: string;
  overflow?: boolean;
  maxWidth?: string;
  height?: string;
  children: any;
  className?: string;
  headingClass?: string;
  loader?: boolean;
}

const CommonModal = (props: ModalProps) => {
  const {
    setModal,
    heading,
    children,
    width,
    minHeight = 0,
    overflow = true,
    maxWidth,
    height,
    className,
    headingClass,
    loader,
  } = props;

  const modalClass = `my-6 mx-auto ${
    height || 'max-h-[66.6%]'
  } w-auto overflow-y-auto rounded	bg-white-0`;

  return (
    <>
      <div className="absolute  inset-0 flex items-center justify-center overflow-y-auto overflow-x-hidden rounded outline-none focus:outline-none ">
        <div
          className={`${modalClass} ${className || ''} bg-white-0`}
          style={{
            minWidth: width || 0,
            minHeight,
            overflowY: overflow,
            maxWidth,
          }}
        >
          <div
            className="relative flex  size-full flex-col rounded border-0 bg-white-0 outline-none focus:outline-none"
            style={{ zIndex: 99999 }}
          >
            <div className="flex w-full justify-between rounded px-6 pt-6">
              <h3 className={`text-black text-xl font-bold ${headingClass}`}>
                {heading}
              </h3>
              <button onClick={setModal}>
                <Image src={CloseButtonSvg} alt="CloseButtonSvg" />
              </button>
            </div>
            {loader ? (
              <div className="flex h-full items-center justify-center">
                <Loader />
              </div>
            ) : (
              <div className="h-full px-6 pb-6">{children}</div>
            )}
          </div>
        </div>
      </div>
      <div className="bg-black fixed inset-0 z-40 opacity-25"></div>
    </>
  );
};

export default CommonModal;
