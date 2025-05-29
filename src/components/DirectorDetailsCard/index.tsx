import Image from 'next/image';
import React, { useState } from 'react';

import elipsis from '@/public/ellipsis.svg';

interface DirectorCardProps {
  onDelete: (index: number) => void;
  onEdit: (data: any) => void;
  data: any;
  index: number;
}

const DirectorCard: React.FC<DirectorCardProps> = ({
  index,
  data,
  onEdit,
  onDelete,
}) => {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div className="relative rounded-lg border border-[#D3E8FE] p-3 sm:w-96">
      <div className="flex flex-col gap-3">
        <div className="flex justify-between">
          <div className="text-sm font-medium text-black-1000">
            {`Detail No. ${index + 1}`}
          </div>

          <div
            className="relative flex items-center"
            onMouseEnter={() => setShowTooltip(true)}
            onMouseLeave={() => setShowTooltip(false)}
          >
            <Image src={elipsis} alt="ellipsis" className="cursor-pointer" />

            {/* Tooltip */}
            {showTooltip && (
              <div className="absolute right-0 top-6 z-10 flex flex-col gap-2 rounded-lg border border-gray-300 bg-white-0 p-2 shadow-md">
                <button
                  className="flex items-center gap-2 rounded px-3 py-1 text-sm text-gray-700 hover:bg-gray-100"
                  onClick={() => onEdit(data)}
                >
                  Edit
                </button>
                <button
                  className="flex items-center gap-2 rounded px-3 py-1 text-sm text-red-600 hover:bg-gray-100"
                  onClick={() => onDelete(index)}
                >
                  Delete
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="rounded-md border border-white-400 bg-white-400 p-4">
          <div className="flex flex-col gap-5">
            <div className="flex justify-between gap-4">
              <div className="flex flex-col">
                <div className="text-xs font-normal text-black-1000">
                  PAN Number
                </div>
                <div className="text-xs font-bold text-black-1000">
                  {data?.pan ? data?.pan?.toUpperCase() : ''}
                </div>
              </div>
              <div className="flex flex-col">
                <div className="text-xs font-normal text-black-1000">
                  Name as per PAN
                </div>
                <div className="text-xs font-bold text-black-1000">
                  {data?.name}
                </div>
              </div>
            </div>
            <div className="flex">
              <div className="flex flex-col justify-between">
                <div className="text-xs font-normal text-black-1000">
                  Address
                </div>
                <div className="text-xs font-bold text-black-1000">
                  {[
                    data?.address?.addressLine1 || data?.addressLine1,
                    data?.address?.addressLine2 || data?.addressLine2,
                    data?.address?.addressLine3 || data?.addressLine3,
                    data?.address?.pincode || data?.pincode,
                    data?.address?.city || data?.city,
                    data?.address?.state || data?.state,
                  ]
                    ?.filter(Boolean) // Removes undefined, null, empty string, etc.
                    ?.join(', ')}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DirectorCard;
