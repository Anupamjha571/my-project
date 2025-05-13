import Image from 'next/image';

import IntroStrokeSvg from '@/public/intro-stroke.svg';
import { IntroductionScreenConstant } from '@/utils/constants';

const IntroSection = () => (
  <div className="flex flex-col gap-2 text-center">
    <div className="flex flex-col items-center justify-center">
      <label className="text-xs font-normal">Introducing</label>
      <Image src={IntroStrokeSvg} alt="IntroStrokeSvg" />
    </div>
    <h1 className="text-base font-medium">
      {IntroductionScreenConstant.heading}
    </h1>
    <p className="text-xs font-normal">{IntroductionScreenConstant.desc}</p>
  </div>
);

export default IntroSection;
