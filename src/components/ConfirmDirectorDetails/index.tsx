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
      {!isDesktopView ? (
        <div className="block sm:hidden">
          <div className="mt-4 flex flex-col gap-4">
            {data?.map((card, index: number) => (
              <DirectorCardDetails
                key={index}
                index={index}
                data={card}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}
          </div>
          <div className="flex gap-4 p-4">
            {category !== 'IndividualPromoter' ? (
              <Button
                btnName={'Add More'}
                btnType={'secondary'}
                onClick={addMoreDirector}
              />
            ) : (
              ''
            )}
            <Button
              btnName={'Confirm Details'}
              btnType={'primary'}
              onClick={onSave}
            />
          </div>
        </div>
      ) : (
        <>
          <div className="w-full">
            <p className="mb-3 text-lg font-medium text-black-1000">
              Saved directors
            </p>
            <div className="grid grid-cols-2 gap-8">
              {data?.map((card, index: number) => (
                <DirectorCardDetails
                  key={index}
                  index={index}
                  data={card}
                  onEdit={onEdit}
                  onDelete={onDelete}
                />
              ))}
            </div>
            {category !== 'IndividualPromoter' ? (
              <Button
                btnName={'Add more (Optional)'}
                btnType={'secondary'}
                btnImg={PlusIcon}
                className="mt-4 flex !w-64 items-center justify-center !rounded-lg border-blue-100 text-blue-100"
                onClick={addMoreDirector}
              />
            ) : (
              ''
            )}
          </div>
          <div className="float-end mt-4 flex w-1/2">
            <Button
              btnName={'Confirm Details'}
              btnType={'primary'}
              onClick={onSave}
            />
          </div>
        </>
      )}
    </>
  );
};

export default ConfirmDirectorDetails;
