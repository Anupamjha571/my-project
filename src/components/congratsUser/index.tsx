import React from 'react';

import Button from '@/components/Button';
import CardList from '@/components/cardList';
import useWindowDimesions from '@/hooks/useWindowDimensions';
import { ReviewScreenText } from '@/utils/constants';

const CongratsUser = ({ handleClick }) => {
  const { isDesktopView } = useWindowDimesions();
  const FormSection = () => (
    <div className="mt-8 overflow-y-auto">
      <CardList
        heading={ReviewScreenText.heading}
        textList1={ReviewScreenText.textList1}
        textList2={ReviewScreenText.textList2}
        textList3={ReviewScreenText.textList3}
      />
      <div className="float-end mt-10">
        <Button
          btnName={ReviewScreenText.btnName}
          btnType={ReviewScreenText.btnType}
          onClick={handleClick}
          className={'!w-full'}
        />
      </div>
    </div>
  );
  return (
    <>
      {!isDesktopView ? (
        <div className="block sm:hidden">
          <FormSection />
        </div>
      ) : (
        <>
          <FormSection />
        </>
      )}
    </>
  );
};

export default CongratsUser;
