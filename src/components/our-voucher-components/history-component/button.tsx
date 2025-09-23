import { useState } from 'react';

import Historycard from './historycard';

const Voucher = ({ status }: { status: any }) => {
  const [change, setChange] = useState('ALL');
  const category = ['ALL', 'COMPLETED', 'PENDING', 'FAILED', 'EXPIRED'];

  return (
    <div className="rounded-t-2xl bg-white-0 p-5">
      <div className="mt-1 flex size-full gap-3 overflow-x-auto whitespace-nowrap text-xs ">
        {category.map((item, i) => (
          <span
            key={i}
            onClick={() => setChange(item)}
            className={`my-2 cursor-pointer rounded-full px-4 py-2 text-xs shadow ${
              change === item
                ? 'bg-blue-500 text-white-0'
                : 'bg-white-0 text-black-10'
            }`}
          >
            {item}
          </span>
        ))}
      </div>

      <div className="mt-4">
        <Historycard status={status?.payload || []} selectedStatus={change} />
      </div>
    </div>
  );
};

export default Voucher;
