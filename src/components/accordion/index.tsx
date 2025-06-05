import React from 'react';

type AccordinProps = {
  data: { ques: string; answer: string }[] | null;
};

const Accordion: React.FC<AccordinProps> = ({ data }) => {
  return (
    <div className="flex flex-col gap-5">
      {data?.map((ele, i) => (
        <div
          className="collapse collapse-arrow rounded-lg border border-gray-c10 bg-white-0"
          key={i}
        >
          <input
            type="checkbox"
            name="my-accordion-2"
            defaultChecked={i === 0}
          />
          <div className="collapse-title text-sm font-normal text-black-1000 sm:text-base">
            {ele?.ques}
          </div>
          <div className="collapse-content text-xs font-normal text-gray-c9 sm:text-sm">
            {ele?.answer}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Accordion;
