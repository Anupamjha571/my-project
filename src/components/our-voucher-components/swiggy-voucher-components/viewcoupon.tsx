import Image from 'next/image';
import React, { useEffect, useState } from 'react';

import BottomSheet from '@/components/bottomSheet';
import CouponButton from '@/components/dynamic-layout/button';
import OfferIcon from '@/public/offerIcon.svg';

type CouponSelection = {
  id: string;
  code: string;
  description: string;
  discountToCustomer?: number;
};

interface Props {
  offersList: CouponSelection[];
  selectedCoupon: CouponSelection | null;
  setSelectedCoupon: React.Dispatch<
    React.SetStateAction<CouponSelection | null>
  >;
  appliedCoupon: CouponSelection | null;
  setAppliedCoupon: React.Dispatch<
    React.SetStateAction<CouponSelection | null>
  >;
  pageData: any;
}

const ViewCoupon = ({
  offersList,
  selectedCoupon,
  setSelectedCoupon,
  appliedCoupon,
  setAppliedCoupon,
}: Props) => {
  const [couponCode, setCouponCode] = useState('');
  const [couponError, setCouponError] = useState('');
  const [showAllCoupon, setShowAllCoupon] = useState(false);

  useEffect(() => {
    if (!showAllCoupon) {
      setCouponError('');
      setCouponCode('');
    }
  }, [showAllCoupon]);

  const applyCouponByCode = (code: string) => {
    const match = offersList.find(
      (coupon) => coupon.code.toLowerCase() === code.toLowerCase()
    );

    if (match) {
      setAppliedCoupon(match);
      setSelectedCoupon(match);
      setShowAllCoupon(false);
    } else {
      setCouponError('Invalid coupon code.');
    }
  };

  const handleApplyToggle = () => {
    if (appliedCoupon) {
      setAppliedCoupon(null);
    } else if (selectedCoupon) {
      setAppliedCoupon(selectedCoupon);
    }
  };

  return (
    <div className="mt-4">
      <div className="mb-4 flex justify-between">
        <header className="text-base font-medium text-custom-b2">
          <b>Coupons</b>
        </header>
        <CouponButton
          btnName="View all coupons"
          btnType="default"
          className="w-fit text-blue-700"
          onClick={() => setShowAllCoupon(true)}
        />
      </div>
      <div className="mt-3 flex items-center justify-between gap-2.5 rounded-xl bg-white-0 p-3">
        <div className="flex items-center gap-2.5">
          <Image src={OfferIcon} alt="offer" className="h-fit" />
          {!appliedCoupon && (
            <div className="flex flex-col gap-2">
              <header className="text-base tracking-[-0.12px]">
                Apply Coupon
              </header>
            </div>
          )}
          {appliedCoupon && (
            <div className="flex flex-col gap-2">
              <header className="text-xs tracking-[-0.12px]">
                {appliedCoupon.code} Applied
              </header>
              <h6 className="text-xs text-green-10">
                Great Pick! Your Deal is Active!
              </h6>
            </div>
          )}
        </div>

        {appliedCoupon ? (
          <CouponButton
            btnName="Remove"
            btnType="secondary"
            className="h-fit border border-[#CE4141] !py-1 !text-[#CE4141]"
            onClick={handleApplyToggle}
          />
        ) : (
          <CouponButton
            btnName={
              <span className="text-2xl font-semibold text-black-100">
                {'>'}
              </span>
            }
            btnType="secondary"
            className="h-fit py-1 text-base"
            onClick={() => setShowAllCoupon(true)}
          />
        )}
      </div>

      {showAllCoupon && (
        <div className="fixed inset-0 z-50 bg-white-0">
          <div className="size-full">
            <BottomSheet
              heading="Coupons"
              toggleSupplierModal={() => setShowAllCoupon(false)}
            >
              <div className="flex h-screen flex-col gap-4 p-4">
                <div className="flex flex-col">
                  <div
                    className={`${
                      couponError ? 'border border-red-100' : ''
                    } flex items-center gap-1 rounded-md bg-gray-c2`}
                  >
                    <input
                      value={couponCode}
                      onChange={(e) => {
                        setCouponCode(e.target.value.trim());
                        setCouponError('');
                      }}
                      type="text"
                      placeholder="Have a coupon code? Type here"
                      className="w-full rounded-md bg-gray-c2 px-4 py-3 text-sm font-medium text-black-10 outline-none placeholder:font-light placeholder:text-gray-0"
                    />
                    <CouponButton
                      btnName="Apply"
                      btnType="default"
                      type="submit"
                      disabled={!!couponError}
                      className={`!h-full !border-none !bg-gray-c2 px-4 text-sm ${
                        couponCode && !couponError ? '!text-blue-950' : ''
                      }`}
                      onClick={() => applyCouponByCode(couponCode)}
                    />
                  </div>
                  {couponError && (
                    <header className="text-xxs text-red-100">
                      {couponError}
                    </header>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  {offersList.map((off) => (
                    <div
                      key={off.id}
                      onClick={() => {
                        setSelectedCoupon(off);
                        setAppliedCoupon(off);
                        setShowAllCoupon(false);
                      }}
                      className="flex cursor-pointer items-center justify-between gap-2.5 rounded-lg bg-gray-c2 p-3"
                    >
                      <div className="flex gap-2.5">
                        <Image src={OfferIcon} alt="offer" className="h-fit" />
                        <div className="flex flex-col gap-1">
                          <header className="text-xs tracking-[-0.12px]">
                            "{off.code}"
                          </header>
                          <header className="text-xxs text-custom-g3">
                            {off.description}
                          </header>
                        </div>
                      </div>
                      <div
                        className={`flex w-20 items-center justify-center rounded-md border px-2 py-1  font-medium ${
                          off.id === appliedCoupon?.id
                            ? 'border-transparent text-base text-green-10'
                            : 'border-blue-950 text-xxs text-blue-950'
                        }`}
                      >
                        {off.id === appliedCoupon?.id ? 'Applied' : 'Apply Now'}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </BottomSheet>
          </div>
        </div>
      )}
    </div>
  );
};

export default ViewCoupon;
