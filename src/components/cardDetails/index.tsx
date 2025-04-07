import React from 'react';

const CardDetails = ({
  title,
  subHeading1,
  subText1,
  subHeading2,
  subText2,
}) => {
  return (
    <>
      <div className="mt-4 rounded-lg border border-[#D3E8FE] p-3">
        <div className="flex flex-col gap-3">
          <div className="text-sm font-medium text-[#3B3E43]"> {title}</div>
          <div className="rounded-md border border-white-400 bg-white-400 p-4">
            <div className="flex flex-col gap-4">
              <div className="flex justify-between">
                <div className="text-xs font-normal text-[#3B3E43]">
                  {subHeading1}
                </div>
                <div className="text-xs font-medium text-[#3B3E43]">
                  {subText1}
                </div>
              </div>
              <div className="flex justify-between">
                <div className="text-xs font-normal text-[#3B3E43]">
                  {subHeading2}
                </div>
                <div className="text-xs font-medium text-[#3B3E43]">
                  {subText2}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CardDetails;
