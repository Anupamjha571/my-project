import Image from 'next/image';
import React from 'react';

import Button from '@/components/Button';
import CircleChart from '@/components/circle-chart';
import Header from '@/components/header';
import ProgressBar from '@/components/progress-bar';
import MotherDairySvg from '@/public/mother-dairy.svg';

const Profiles = () => {
  return (
    <div className="text-black-1000">
      <Header headerText={'Invoice Discounting'} />
      <div className="bg-gray-c2">
        <div className="flex flex-col gap-4 px-4 py-5">
          <div className="flex justify-between">
            <p className="text-xs font-normal opacity-60">
              Overall approved limit
            </p>
            <p className="text-sm font-medium">₹1,00,000</p>
          </div>
          <div className="flex justify-between text-black-1000">
            <p className="text-xs font-normal opacity-60">Overall limit left</p>
            <p className="text-sm font-medium">₹1,00,000</p>
          </div>

          <ProgressBar bgColor={'#477DFFs'} progress={50} />
        </div>
        <div className="flex flex-col gap-3 bg-white-0 px-4 py-6">
          <header className="text-sm font-medium">Ongoing limits (2) </header>
          <div className="flex flex-col gap-2">
            {/* CARD */}
            <div
              className="rounded-xl border border-solid border-gray-c13 p-4"
              style={{ boxShadow: '0px 0px 10.4px 0px #F5F5F5' }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-5">
                  <div className="flex size-9 items-center justify-center rounded-[50px] border border-solid border-gray-c13">
                    <Image src={MotherDairySvg} alt="ProfileImage" />
                  </div>
                  <h6 className="text-xs font-medium">Mother Dairy</h6>
                </div>
                <p className="rounded-2xl bg-[#E2FFDF] px-2 py-1 text-xxs font-medium text-[#184A01]">
                  Active
                </p>
              </div>
              <hr className="my-3" />

              <div className="mb-4 mt-1 flex justify-between">
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-2">
                    <div className="size-3 rounded-[50px] bg-[#D4E0FF]"></div>
                    <div className="flex flex-col gap-2">
                      <p className="text-sm font-medium">₹1,00,000</p>
                      <p className="text-xs font-normal opacity-60">
                        Limit approved{' '}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="size-3 rounded-[50px] bg-[#477DFF]"></div>
                    <div className="flex flex-col gap-2">
                      <p className="text-sm font-medium">₹1,00,000</p>
                      <p className="text-xs font-normal opacity-60">
                        Limit left{' '}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="w-28">
                  <CircleChart seriesNo={[50]} color={`#6290FE`} />
                </div>
              </div>

              <Button
                btnName={'View Details >'}
                btnType="primary"
                loader={false}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profiles;
