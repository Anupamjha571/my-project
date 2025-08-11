import Link from "next/link";
import React from "react";

const Heading = ({ heading }) => {
  return (
    <div className="flex items-center justify-between">
      <h4>{heading}</h4>
      <Link
        href="#"
        className="text-[#477DFF] text-[12px] underline decoration-dotted"
      >
        View More
      </Link>
    </div>
  );
};

export default Heading;
