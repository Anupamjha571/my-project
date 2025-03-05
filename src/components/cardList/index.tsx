import React from 'react';

const CardList = ({ heading, textList1, textList2, textList3 }) => {
  return (
    <>
      <div className="mt-4 rounded-lg border border-[#D3E8FE] p-3">
        <div className="flex flex-col gap-3">
          {/* <div className="text-sm font-medium text-[#3B3E43]"> hgfd</div> */}
          <div className="rounded-md border border-[#F0F8FF] bg-[#F0F8FF] p-4">
            <div className="flex flex-col gap-4 p-3">
              <div className="text-sm font-medium">{heading}</div>
              <div>
                <ol className="list-disc">
                  <li className="text-sm font-medium">{textList1}</li>
                  <li className="text-sm font-medium">{textList2}</li>
                  <li className="text-sm font-medium">{textList3}</li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CardList;
