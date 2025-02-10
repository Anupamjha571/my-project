import React from 'react';

import ToggleButton from '@/components/ToggleBtn';
import useWindowDimesions from '@/hooks/useWindowDimensions';
import BusinessSvg from '@/public/business-img.svg';
import WelcomeEclipiseSvg from '@/public/welcome-eclipise.svg';
import { AuthMain } from '@/templates/AuthMain';
import { BusinessDetailsScreenText } from '@/utils/constants';

const BuisnessDetails = () => {
  const { isDesktopView } = useWindowDimesions();
  return (
    <>
      {!isDesktopView ? (
        <div className="block sm:hidden">
          <AuthMain
            img={BusinessSvg}
            eclipiseSvg={WelcomeEclipiseSvg}
            title={BusinessDetailsScreenText.title}
            subTitle={BusinessDetailsScreenText.subTitle}
            headerText={BusinessDetailsScreenText.headerText}
          >
            <div className="mt-2 flex items-center justify-center gap-2">
              <p className="text-xs font-normal text-[#244CA1]">
                Skip this step
              </p>
            </div>
          </AuthMain>
        </div>
      ) : (
        <ToggleButton />
      )}
    </>
  );
};

export default BuisnessDetails;
