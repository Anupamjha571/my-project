import React, { useEffect, useRef } from 'react';

const DirectorDetailsModal = ({ children, onClose, className }) => {
  const topRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    topRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);
  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-black-100 opacity-40"
        onClick={onClose}
      ></div>
      <div
        className={`
          animate-slideUp sm:animate-zoomIn fixed inset-x-0 bottom-0 z-50
          h-[85vh] w-full max-w-3xl overflow-y-auto rounded-t-xl bg-white-0 sm:inset-0
          sm:m-auto sm:h-[80vh] sm:max-h-[90vh] sm:w-[80vw] sm:rounded-xl
          ${className}
        `}
      >
        <div className="relative p-4" ref={topRef}>
          {children}
        </div>
      </div>
    </>
  );
};

export default DirectorDetailsModal;
