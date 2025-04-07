import React from 'react';

const DirectorDetailsModal = (props) => {
  return (
    <>
      <div className="fixed inset-0 z-50 flex w-full items-center justify-center overflow-y-auto overflow-x-hidden rounded-xl outline-none focus:outline-none">
        <div
          className={`zoom-in mx-auto my-6 h-4/6  w-full max-w-3xl ${props.screenSize} overflow-y-auto rounded	bg-white-0`}
        >
          <div className="relative flex w-full flex-col rounded border-0 bg-white-0 outline-none focus:outline-none">
            <div className="w-full rounded-lg p-4">{props.children}</div>
          </div>
        </div>
      </div>
      <div className="fixed inset-0 z-40 bg-black-10 opacity-25"></div>
    </>
  );
};

export default DirectorDetailsModal;
