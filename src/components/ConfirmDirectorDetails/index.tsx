import React from 'react';

import Button from '@/components/Button';
import ButtonForUpload from '@/components/ButtonForUpload';
import DirectorCardDetails from '@/components/DirectorDetailsCard';
import useWindowDimesions from '@/hooks/useWindowDimensions';
import PanScreenSvg from '@/public/PanScreen.svg';
import PlusIcon from '@/public/PlusIcon.svg';
import WelcomeEclipiseSvg from '@/public/welcome-eclipise.svg';
import { AuthMain } from '@/templates/AuthMain';
import {
  confirmDirectorDetails,
  ConfirmKycScreenText,
} from '@/utils/constants';

const ConfirmDirectorDetails = () => {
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
            {confirmDirectorDetails.map((card, index) => (
              <DirectorCardDetails
                key={index}
                title={card.title}
                subHeading1={card.subHeading1}
                subText1={card.subText1}
                subHeading2={card.subHeading2}
                subText2={card.subText2}
                subHeading3={undefined}
                subText3={undefined}
              />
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
            {confirmDirectorDetails.map((card, index) => (
              <DirectorCardDetails
                key={index}
                title={card.title}
                subHeading1={card.subHeading1}
                subText1={card.subText1}
                subHeading2={card.subHeading2}
                subText2={card.subText2}
                subHeading3={card.subHeading3}
                subText3={card.subText3}
              />
            ))}
            <ButtonForUpload
              btnName={'Add more (Optional)'}
              btnType="secondary"
              btnImg={PlusIcon}
              className="mt-4"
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
