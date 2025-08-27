import React, { useState } from "react";

const Tab = ({ redeem }) => {
  const [activeTab, setActiveTab] = useState("Online");

  let redeemList;
  if (activeTab === "Online") {
    if (redeem?.onlineRedeemingStep?.points?.isNotEmpty ?? false) {
      redeemList = redeem?.onlineRedeemingStep?.points;
    } else {
      redeemList = redeem?.points;
    }
  } else if (activeTab === "Offline") {
    if (redeem?.offlineRedeemingStep?.points?.isNotEmpty ?? false) {
      redeemList = redeem?.offlineRedeemingStep?.points;
    } else {
      redeemList = redeem?.points;
    }
  }

  return (
    <div className="flex gap-2 w-44 p-2 mt-3 bg-white-0 rounded-full">
      {["Online", "Offline"].map((item, i) => (
        <span
          key={i}
          onClick={() => setActiveTab(item)}
          className={`rounded-full px-4 py-2 text-sm cursor-pointer  ${
            activeTab === item ? "bg-blue-500 text-white-0" : " text-gray-700"
          }`}
        >
          {item}
        </span>
      ))}
    </div>
  );
};

export default Tab;
