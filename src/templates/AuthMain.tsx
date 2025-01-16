// import type { ReactNode } from 'react';

// import LottieAnimation from '@/components/lottieAnimation';

// type IAuthMainProps = {
//   children: ReactNode;
//   title: string;
//   subTitle: string;
//   img: any;
//   eclipiseSvg: any;
// };

// const AuthMain = (props: IAuthMainProps) => (
//   <div className={`p-4 text-gray-700 antialiased`}>
//     <div className="flex flex-col items-center gap-2 pt-16">
//       {/* <Image src={props.img} alt="MainSvg" />
//       <Image src={props.eclipiseSvg} alt="ShadowSvg" /> */}

//       <LottieAnimation
//         loop={true}
//         autoplay={true}
//         speed={1}
//         width="86px"
//         height="144px"
//       />
//     </div>
//     <div className="mt-7 flex flex-col gap-2 text-black-1000">
//       <h3 className="text-xl font-medium">{props.title}</h3>
//       {props.subTitle ? (
//         <h5 className="text-sm font-normal">{props.subTitle}</h5>
//       ) : (
//         ''
//       )}
//     </div>
//     {props.children}
//   </div>
// );

// export { AuthMain };

import Image from 'next/image';
import type { ReactNode } from 'react';

import BackIcon from '@/public/BackIcon.svg';
import HeadphoneIcon from '@/public/HeadphoneIcon.svg';

type IAuthMainProps = {
  children: ReactNode;
  title: string;
  subTitle: string;
  img: any;
  eclipiseSvg: any;
  headerText: string;
};

const AuthMain = (props: IAuthMainProps) => (
  <div className=" h-screen  gap-8 overflow-auto p-4">
    <div className="flex flex-col gap-8 ">
      <div className="flex items-center justify-between bg-white-0 px-4 py-3 shadow-sm">
        <Image src={BackIcon} alt="MainSvg" />
        <header className="text-sm font-medium text-black-1000">
          {props.headerText}
        </header>
        <Image src={HeadphoneIcon} alt="ShadowSvg" />
      </div>
      <div className={` text-gray-700 antialiased`}>
        <div className="flex flex-col items-center gap-2  pt-16">
          <Image src={props.img} alt="MainSvg" />
          <Image src={props.eclipiseSvg} alt="ShadowSvg" />

          {/* <LottieAnimation
        loop={true}
        autoplay={true}
        speed={1}
        width="86px"
        height="144px"
      /> */}
        </div>
        <div className="mt-7 flex flex-col gap-2 text-black-1000">
          <h3 className="text-xl font-medium tracking-[0.08px]">
            {props.title}
          </h3>
          {props.subTitle ? (
            <h5 className="text-sm font-normal tracking-[0.07px] opacity-80">
              {props.subTitle}
            </h5>
          ) : (
            ''
          )}
        </div>
      </div>
    </div>
    {props.children}
  </div>
);

export { AuthMain };
