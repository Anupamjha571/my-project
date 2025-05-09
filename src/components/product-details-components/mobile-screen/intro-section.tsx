import { IntroductionScreenConstant } from '@/utils/constants';
import Image from 'next/image';

import IntroStrokeSvg from '@/public/intro-stroke.svg';

const IntroSection = () => (
  <div className="text-center flex flex-col gap-2">
    <div className="flex justify-center flex-col items-center">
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
