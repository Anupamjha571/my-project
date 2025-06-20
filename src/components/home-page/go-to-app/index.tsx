import Image from 'next/image';
import React from 'react';

import AppleSvg from '@/public/app-store.svg';
import DownloadIcon from '@/public/download-app.svg';
import MobileImage from '@/public/mobile.svg';
import PlaySvg from '@/public/play-store.svg';
import QrGif from '@/public/qr.gif';

import CardLayout from '../card-layout';

const GoToApp = () => {
  return (
    <div className="mb-7">
      <CardLayout heading="Download the Kredmint app" img={DownloadIcon}>
        <div className="mt-2 px-2">
          <div className="flex gap-2">
            <h1 className="text-2xl font-medium text-blue-c17">10k+ </h1>
            <p className="text-xs font-medium text-blue-c7 opacity-80">
              Users are already managing their account on the app.
            </p>
          </div>

          <div className="mt-9">
            <p className="!mb-4 text-xs font-normal text-blue-c7 opacity-80">
              Scan to download
            </p>
            <div className="mb-[100%] flex items-center gap-4 xl:mb-[80%]">
              <Image src={QrGif} alt="QrGif" />
              <div className="flex flex-col gap-2">
                <Image src={AppleSvg} alt="AppleSvg" />
                <Image src={PlaySvg} alt="PlaySvg" />
              </div>
            </div>

            <Image
              src={MobileImage}
              alt="MobileImage"
              // style={{ transform: 'translate(45%, 20px)' }}
              className="absolute bottom-0 right-0 mt-5"
              loading="lazy"
            />
          </div>
        </div>
      </CardLayout>
    </div>
  );
};

export default GoToApp;
