import React from 'react';

import Button from '@/components/Button';
import DirectorCardDetails from '@/components/DirectorDetailsCard';
import useWindowDimesions from '@/hooks/useWindowDimensions';
import PanScreenSvg from '@/public/PanScreen.svg';
import PlusIcon from '@/public/PlusIcon.svg';
import WelcomeEclipiseSvg from '@/public/welcome-eclipise.svg';
import { AuthMain } from '@/templates/AuthMain';
import { ConfirmKycScreenText } from '@/utils/constants';

const ConfirmDirectorDetails = ({ data, addMoreDirector }) => {
  const { isDesktopView } = useWindowDimesions();
  return (
    <>
      {!isDesktopView ? (
        <div className="block sm:hidden">
          <AuthMain
            img={PanScreenSvg}
            eclipiseSvg={WelcomeEclipiseSvg}
            title={ConfirmKycScreenText.title}
            subTitle={ConfirmKycScreenText.subTitle}
            headerText={ConfirmKycScreenText.headerText}
          >
            {data?.map((card, index) => (
              <DirectorCardDetails key={index} index={index} data={card} />
            ))}
            <div className="flex gap-4 p-4">
              <Button btnName={'Edit Details'} btnType={'secondary'} />
              <Button btnName={'Confirm Details'} btnType={'primary'} />
            </div>
          </AuthMain>
        </div>
      ) : (
        <>
          <div className="w-2/3">
            <p>Saved directors</p>
            {data?.map((card, index) => (
              <DirectorCardDetails key={index} index={index} data={card} />
            ))}
            <Button
              btnName={'Add more (Optional)'}
              btnType={'primary'}
              btnImg={PlusIcon}
              className="mt-4 flex items-center justify-center rounded-lg"
              onClick={addMoreDirector}
            />
          </div>
          <div className="float-end mt-4 flex w-1/2">
            <Button btnName={'Confirm Details'} btnType={'primary'} />
          </div>
        </>
      )}
    </>
  );
};

export default ConfirmDirectorDetails;
