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
        className="text-xs text-blue-500 underline decoration-dotted"
      >
        View all
      </Link>
    </div>
  );
};

export default Heading;
