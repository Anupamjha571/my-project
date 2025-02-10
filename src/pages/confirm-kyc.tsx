import React from 'react';

import Button from '@/components/Button';
import CardDetails from '@/components/cardDetails';
import useWindowDimesions from '@/hooks/useWindowDimensions';
import PanScreenSvg from '@/public/PanScreen.svg';
import WelcomeEclipiseSvg from '@/public/welcome-eclipise.svg';
import { AuthMain } from '@/templates/AuthMain';
import { ConfirmKycScreenText } from '@/utils/constants';

const dummyCardDetails = [
  {
    title: ' GST Details',
    subHeading1: 'GST Number',
    subText1: '27AAECS1234F1Z5',
    subHeading2: 'Name as per PAN',
    subText2: 'Kredmint',
  },
  {
    title: ' Pan Details',
    subHeading1: 'Your PAN Number',
    subText1: '27AAECS1234F1Z5',
    subHeading2: 'Name as per PAN',
    subText2: 'Kredmint',
  },
];

const ConfirmKyc = () => {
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
            {dummyCardDetails.map((card, index) => (
              <CardDetails
                key={index}
                title={card.title}
                subHeading1={card.subHeading1}
                subText1={card.subText1}
                subHeading2={card.subHeading2}
                subText2={card.subText2}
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
          {dummyCardDetails.map((card, index) => (
            <CardDetails
              key={index}
              title={card.title}
              subHeading1={card.subHeading1}
              subText1={card.subText1}
              subHeading2={card.subHeading2}
              subText2={card.subText2}
            />
          ))}
          <div className="flex gap-4 p-4">
            <Button btnName={'Edit Details'} btnType={'secondary'} />
            <Button btnName={'Confirm Details'} btnType={'primary'} />
          </div>
        </>
      )}
    </>
  );
};

export default ConfirmKyc;
