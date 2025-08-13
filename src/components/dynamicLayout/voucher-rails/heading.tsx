import Link from 'next/link';
import React from 'react';

const Heading = ({
  heading,
  redirection,
}: {
  heading: string;
  redirection: URL;
}) => {
  return (
    <div className="flex items-center justify-between">
      <h4>{heading}</h4>
      <Link
        href={`${redirection || '#'}`}
        className="text-[12px] text-[#477DFF] underline decoration-dotted"
      >
        View all
      </Link>
    </div>
  );
};

export default Heading;
