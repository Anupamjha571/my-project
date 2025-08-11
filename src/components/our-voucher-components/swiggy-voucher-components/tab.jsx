import React from "react";

const Tab = () => {
  return (
    <div className="flex  gap-2 w-44 p-2 mt-3   bg-white-0 rounded-full ">
      {["Online", "Offline"].map((item, i) => (
        <span
          key={i}
          className="rounded-full px-4 py-2 text-sm cursor-pointer shadow"
        >
          {item}
        </span>
      ))}
    </div>
  );
};

export default Tab;
