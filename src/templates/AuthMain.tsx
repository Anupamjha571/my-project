import type { ReactNode } from 'react';

import Progressheader from '@/components/progressHeader';

type IMainProps = {
  meta: ReactNode;
  children: ReactNode;
  title: string;
  subHeading: string;
  showStepper?: boolean;
  subHeadingChild?: string;
  stepper?: boolean;
  stepperPaths?: any;
  n?: number;
  isDesktopView?: boolean;
  childrenClass?: string;
};

const Main = (props: IMainProps) => (
  <div className={`text-gray-700 antialiased ${props.isDesktopView && 'w-96'}`}>
    {props.meta}
    <div className="mx-auto max-w-screen-md">
      <Progressheader
        subHeadingChild={props.subHeadingChild}
        title={props.title}
        subHeading={props.subHeading}
        showStepper={props.showStepper}
        stepper={props.stepper}
        stepperPaths={props.stepperPaths}
        n={props.n}
      />
      <div className={`content mx-4 py-5 text-xl ${props.childrenClass}`}>
        {props.children}
      </div>
    </div>
  </div>
);

export { Main };
