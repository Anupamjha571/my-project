import Image from 'next/image';

import IntroStrokeSvg from '@/public/intro-stroke.svg';

interface IntroSectionProps {
  ele: {
    t: string;
    st: string;
  };
}

const IntroSection: React.FC<IntroSectionProps> = ({ ele }) => (
  <div className="flex flex-col gap-2 text-center">
    <div className="flex flex-col items-center justify-center">
      <label className="text-xs font-normal">Introducing</label>
      <Image src={IntroStrokeSvg} alt="IntroStrokeSvg" />
    </div>
    <h1 className="text-base font-medium">{ele?.t}</h1>
    <p className="text-xs font-normal">{ele?.st}</p>
  </div>
);

export default IntroSection;
