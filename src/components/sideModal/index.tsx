import React, { useEffect, useRef, useState } from 'react';

import Loader from '../loader';

interface ModalProps {
  setModal: () => void;
  heading?: string;
  width?: string;
  minHeight?: string;
  overflow?: string;
  loader?: boolean;
  children: React.ReactNode;
  zIndex?: string;
  className?: string;
  childrenClass?: string;
  className2?: string;
  open?: boolean;
  closeBtnHidden?: boolean;
  padding?: string | boolean;
}

const SideModal = (props: ModalProps) => {
  const {
    setModal,
    open = false,
    heading,
    children,
    minHeight = '0',
    className = '',
    overflow = 'auto',
    loader,
    zIndex = 'z-50',
    className2 = '',
    childrenClass = '',
    closeBtnHidden,
    padding,
    xpadding,
  } = props;

  const modalRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(open);

  // Handle mounting/unmounting
  useEffect(() => {
    if (open) setIsVisible(true);
  }, [open]);

  // Handle click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        modalRef.current &&
        !modalRef.current.contains(event.target as Node)
      ) {
        setModal();
      }
    };

    if (isVisible) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isVisible, setModal]);

  // After close animation, unmount
  const handleAnimationEnd = () => {
    if (!open) {
      setIsVisible(false);
    }
  };

  if (!isVisible) return null;

  return (
    <>
      <div className="fixed inset-0 z-40 bg-black-1000 opacity-50 duration-300" />
      <div
        className={`fixed inset-0 ${zIndex} flex items-center justify-end`}
        aria-modal="true"
        role="dialog"
      >
        <div
          ref={modalRef}
          onTransitionEnd={handleAnimationEnd}
          className={`mt-0 h-screen w-2/5 overflow-y-auto border-l border-white-0  bg-white-0   pb-0 shadow-[-4px_0px_39px_0px_rgba(194,194,194,0.25)] transition-transform
             duration-300 ease-in-out xl:w-1/3 
            ${open ? 'translate-x-0' : 'translate-x-full'} ${className}`}
          style={{ minHeight, overflow }}
        >
          {loader ? (
            <div className="flex size-full items-center justify-center">
              <Loader />
            </div>
          ) : (
            <div className={`relative flex w-full flex-col ${className2}`}>
              <div className={`flex w-full justify-between px-6 pb-2 pt-4`}>
                <h3
                  className={`w-full text-xl ${
                    !heading && 'hidden'
                  }  font-bold`}
                >
                  {heading}
                </h3>
              </div>
              <hr className={`${!heading && 'hidden'}  mx-5`} />
              <div className={`${padding || 'px-14 py-8'} ${childrenClass}`}>
                {children}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default SideModal;
