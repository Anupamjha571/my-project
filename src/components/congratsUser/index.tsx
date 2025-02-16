import React from 'react';

import Button from '@/components/Button';
import CardList from '@/components/cardList';
import useWindowDimesions from '@/hooks/useWindowDimensions';
import PanScreenSvg from '@/public/PanScreen.svg';
import WelcomeEclipiseSvg from '@/public/welcome-eclipise.svg';
import { AuthMain } from '@/templates/AuthMain';
import { CongratsUserScreenText } from '@/utils/constants';

const CongratsUser = ({ handleClick }) => {
  const { isDesktopView } = useWindowDimesions();
  const FormSection = () => (
    <div className="mt-8">
      <CardList
        heading={'What’s Next:'}
        textList1={
          'Our team is now reviewing your application to ensure everything is correct.'
        }
        textList2={'Your application will be processed within 12 hours.'}
        textList3={
          'You can check the status of your application anytime in “Loan” tab in the app.'
        }
      />
      <div className="float-end mt-3 w-1/3">
        <Button
          btnName={'Proceed to dashboard'}
          btnType={'primary'}
          handleClick={handleClick}
        />
      </div>
    </div>
  );
  return (
    <>
      {!isDesktopView ? (
        <div className="block sm:hidden">
          <AuthMain
            img={PanScreenSvg}
            eclipiseSvg={WelcomeEclipiseSvg}
            title={CongratsUserScreenText.title}
            subTitle={CongratsUserScreenText.subTitle}
            headerText={CongratsUserScreenText.headerText}
          >
            <CardList
              heading={'What’s Next:'}
              textList1={
                'Our team is now reviewing your application to ensure everything is correct.'
              }
              textList2={'Your application will be processed within 12 hours.'}
              textList3={
                'You can check the status of your application anytime in “Loan” tab in the app.'
              }
            />
            <div className=" mt-3">
              <Button
                btnName={'Proceed to dashboard'}
                btnType={'primary'}
                handleClick={handleClick}
              />
            </div>
          </AuthMain>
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
