import Image from 'next/image';
import type { ReactNode } from 'react';

type IAuthMainProps = {
  children: ReactNode;
  title: string;
  subTitle: string;
  img: any;
  eclipiseSvg: any;
};

const AuthMain = (props: IAuthMainProps) => (
  <div className={`p-4 text-gray-700 antialiased`}>
    <div className="flex flex-col items-center gap-4 pt-16">
      <Image src={props.img} alt="MainSvg" />
      <Image src={props.eclipiseSvg} alt="ShadowSvg" />
    </div>
    <div className="mt-7 flex flex-col gap-2 text-black-1000">
      <h3 className="text-xl font-medium">{props.title}</h3>
      {props.subTitle ? (
        <h5 className="text-sm font-normal">{props.subTitle}</h5>
      ) : (
        ''
      )}
    </div>
    {props.children}
  </div>
);

export { AuthMain };
