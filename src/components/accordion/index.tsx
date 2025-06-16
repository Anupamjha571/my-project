import React from 'react';

type AccordinProps = {
  data: { ques: string; answer: string }[] | null;
};

const Accordion: React.FC<AccordinProps> = ({ data }) => {
  return (
    <div
      className="flex flex-col"
      style={{ boxShadow: '0px 2px 8.4px 0px rgba(173, 173, 173, 0.25)' }}
    >
      {data?.map((ele, i) => (
        <div
          className={`collapse collapse-arrow !rounded-b-none border !border-b-0 border-gray-c10 bg-white-0 ${
            i === 0 ? '!rounded-t-lg' : '!rounded-none'
          } ${
            data?.length - 1 === i
              ? '!rounded-b-lg !border-b'
              : '!rounded-none !border-b-0'
          }`}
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
