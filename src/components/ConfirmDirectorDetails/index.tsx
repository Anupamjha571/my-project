import React from 'react';

import Button from '@/components/Button';
import DirectorCardDetails from '@/components/DirectorDetailsCard';
import useWindowDimesions from '@/hooks/useWindowDimensions';
import PlusIcon from '@/public/PlusIcon.svg';

const ConfirmDirectorDetails = ({
  data,
  addMoreDirector,
  onEdit,
  onSave,
  onDelete,
  category,
}) => {
  const { isDesktopView } = useWindowDimesions();
  return (
    <>
      {data?.length > 0 && (
        <div className={isDesktopView ? 'w-full' : 'block sm:hidden'}>
          {isDesktopView && (
            <p className="mb-3 text-lg font-medium text-black-1000">
              Saved directors
            </p>
          )}

          <div
            className={
              isDesktopView
                ? 'grid grid-cols-2 gap-8'
                : 'mt-4 flex flex-col gap-4'
            }
          >
            {data.map((card, index) => (
              <DirectorCardDetails
                key={index}
                index={index}
                data={card}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}
          </div>

          {category !== 'IndividualPromoter' && (
            <Button
              btnName={
                isDesktopView
                  ? 'Add Co-Applicant (Optional)'
                  : 'Add Co-Applicant'
              }
              btnType="secondary"
              btnImg={isDesktopView ? PlusIcon : undefined}
              className={
                isDesktopView
                  ? 'mt-4 flex !w-64 items-center justify-center !rounded-lg border-blue-100 text-blue-100'
                  : 'mt-4'
              }
              onClick={addMoreDirector}
            />
          )}

          <div
            className={
              isDesktopView
                ? 'float-end mt-4 flex w-1/2'
                : 'flex justify-end gap-4 p-4'
            }
          >
            <Button
              btnName="Confirm Details"
              btnType="primary"
              onClick={onSave}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default ConfirmDirectorDetails;
