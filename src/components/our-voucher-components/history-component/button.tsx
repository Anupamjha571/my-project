import { useState } from "react";

import Historycard from "./historycard";

const Voucher = () => {
  const [change, setChange] = useState("");
  return (
    <div className="rounded-t-2xl bg-white-0 p-5">
      <h4>Your Voucher history</h4>

      <div className="mt-5 flex gap-3 whitespace-nowrap text-xs  ">
        {["All ", "Active", "Expire"].map((item, i) => (
          <span
            key={i}
            onClick={() => setChange(item)}
            className={`cursor-pointer rounded-full px-4 py-2 text-sm shadow-sm ${
              change === item
                ? "bg-blue-500 text-white-0"
                : "bg-white-0 text-black-10"
            }`}
          >
            {item}
          </span>
        ))}
      </div>

      <div className="mt-9 ">
        <Historycard />
      </div>
    </div>
  );
};

export default Voucher;
