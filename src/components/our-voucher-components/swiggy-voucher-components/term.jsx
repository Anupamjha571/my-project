import React from "react";
import Tab from "./tab";

const Term = ({ heading, data, showTab }) => {
  return (
    <>
      <div className="mt-0.5">
        <h4 className="font-bold text-gray-800">{heading}</h4>
        {showTab ? <Tab /> : null}

        <div className="rounded-[11px] border border-[#FAFAFA] bg-white-0 shadow-[0_1px_4px_0_rgba(142,142,142,0.25)] mt-2">
          <ol className=" list-decimal p-4 mt-2 text-gray-600 space-y-1 text-sm pl-7">
            {data?.map((ele) => (
              <li className="align-middle"> {ele}</li>
            ))}
          </ol>
        </div>
      </div>
    </>
  );
};

export default Term;
