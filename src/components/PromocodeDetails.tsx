import moment from 'moment';
import Image from 'next/image';
import router from 'next/router';
import React from 'react';

import CrossIcon from '@/public/cross-icon.svg';

import DirectorDetailsModal from './director-details-modal';

const PromocodeDetails = ({ couponDetails, setDetailsModal }) => {
  return (
    <DirectorDetailsModal
      onClose={() => setDetailsModal(false)}
      className={'max-w-[95vw] p-8  sm:h-[95vh] sm:max-h-[95vh] sm:w-[95vw]'}
    >
      <div className="rounded-t-xl bg-white-0">
        <div className="mb-5 flex items-start justify-between gap-24 border-b-2">
          <div className="flex flex-col gap-2">
            <h1 className="text-2xl font-medium text-black-1000">
              {router?.pathname === '/vouchers'
                ? 'Voucher Details'
                : 'Promocode Details'}
            </h1>
          </div>
          <Image
            src={CrossIcon}
            alt="CrossIcon"
            className="cursor-pointer"
            onClick={() => setDetailsModal(false)}
          />
        </div>
        <div className="flex flex-col gap-6">
          {/* Header Information */}
          <div className="flex gap-10 font-medium text-black-10">
            <div>
              <div className={`text-base  font-semibold`}>Code</div>
              <div>{couponDetails?.code || '---'}</div>
            </div>
            <div>
              <div className={`text-base font-semibold`}>Type</div>
              <div>{couponDetails?.isScheme ? 'Scheme' : 'Coupon'}</div>
            </div>
            {!couponDetails?.isScheme && (
              <div>
                <div className={`text-base font-semibold`}>Auto Apply</div>
                <div>{couponDetails?.autoApply ? 'True' : 'False'}</div>
              </div>
            )}
            <div>
              <div className={`text-base font-semibold`}>Creation Date</div>
              <div>
                {moment(couponDetails?.creationDate).format('DD-MM-YYYY') ||
                  '---'}
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="border-t border-gray-200 pt-4">
            <span className={`mb-1 font-semibold`}>Description: </span>
            <span
              className={`text-sm ${
                couponDetails?.description ? 'text-black-10' : 'text-red-100'
              }`}
            >
              {couponDetails?.description || 'No description available!'}
            </span>
          </div>

          {/* Constraints Section */}
          <div>
            <div className={`mb-1 font-semibold underline`}>Constraints:</div>
            <div className={`flex gap-10`}>
              <div>
                <div className="text-sm font-medium">Max Item</div>
                <div className={`text-sm text-black-10`}>
                  {couponDetails?.constraints?.maxItem || '---'}
                </div>
              </div>
              {!couponDetails?.isScheme && (
                <div>
                  <div className="text-sm font-medium">Max Uses</div>
                  <div className={`text-sm text-black-10`}>
                    {couponDetails?.constraints?.maxUses || '---'}
                  </div>
                </div>
              )}
              <div>
                <div className="text-sm font-medium">Max Value</div>
                <div className={` text-sm text-black-10`}>
                  {couponDetails?.constraints?.maxValue || '---'}
                </div>
              </div>
              <div>
                <div className="text-sm font-medium">Valid From</div>
                <div className={` text-sm text-black-10`}>
                  {moment(couponDetails?.constraints?.validFrom).format(
                    'DD-MM-YYYY'
                  ) || '---'}
                </div>
              </div>
            </div>
          </div>

          {/* Free SKUs */}
          {Object.keys(couponDetails?.freeSkus).length > 0 && (
            <div>
              <div className={`mb-1  text-base font-semibold underline`}>
                Free SKUs:
              </div>
              <div className="flex gap-4">
                {Object.entries(couponDetails?.freeSkus).map(
                  ([sku, value], ind) => (
                    <div
                      key={ind}
                      className="rounded-lg border border-gray-200 p-4"
                    >
                      <div className="text-sm text-black-10">
                        <span className={` font-medium`}>SKU Id:</span>{' '}
                        <span>{sku}</span>
                      </div>
                      <div className={`text-sm text-black-10`}>
                        <span className={`font-medium`}>Qty:</span>{' '}
                        <span>{value || '---'}</span>
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>
          )}
          <div className="w-fit">
            <h3
              className={`mb-1 text-base font-semibold underline ${
                !couponDetails?.cartConstraints && 'hidden'
              }`}
            >
              Cart Constraints:
            </h3>
            <table className="w-full border-collapse text-sm">
              <tbody className="flex gap-8">
                {couponDetails?.cartConstraints &&
                  Object.entries(couponDetails?.cartConstraints)?.map(
                    ([key, value]) => (
                      <tr key={key} className="flex flex-col">
                        <td
                          className={`whitespace-nowrap p-1 font-medium  capitalize`}
                        >
                          {key.replace(/([A-Z])/g, ' $1')}
                        </td>
                        <td className="p-1 text-black-10 ">
                          {Array.isArray(value)
                            ? value.join(', ')
                            : typeof value === 'boolean'
                            ? value
                              ? 'Yes'
                              : 'No'
                            : value}
                        </td>
                      </tr>
                    )
                  )}
              </tbody>
            </table>
          </div>
          <div className="w-fit">
            <h3
              className={`mb-1 text-base font-semibold underline ${
                !couponDetails?.cartConstraints && 'hidden'
              }`}
            >
              Primary Constraints:
            </h3>
            <table className="w-full border-collapse text-sm">
              <tbody className="flex gap-8">
                {couponDetails?.primaryConstraints &&
                  Object.entries(couponDetails?.primaryConstraints)?.map(
                    ([key, value]) => (
                      <tr key={key} className="flex flex-col">
                        <td
                          className={`whitespace-nowrap p-1 font-medium capitalize`}
                        >
                          {key.replace(/([A-Z])/g, ' $1')}
                        </td>
                        <td className="p-1 text-black-10 ">
                          {Array.isArray(value)
                            ? value.join(', ')
                            : typeof value === 'boolean'
                            ? value
                              ? 'Yes'
                              : 'No'
                            : value}
                        </td>
                      </tr>
                    )
                  )}
              </tbody>
            </table>
          </div>

          {/* Rule Config */}
          <div>
            <div className={`mb-1 font-semibold underline`}>Rule Config:</div>
            <div className="space-y-2">
              <div>
                <div className="text-sm font-medium text-black-10">
                  Condition
                </div>
                <div
                  className={`w-fit rounded-sm  bg-blue-c8 px-4 py-2 text-sm text-white-0`}
                >
                  {couponDetails?.ruleConfig?.condition || '---'}
                </div>
              </div>
              <div>
                <div className="text-sm font-medium text-black-10">Action</div>
                <div
                  className={`w-fit rounded-sm bg-blue-c8 px-4 py-2 text-sm text-white-0`}
                >
                  {couponDetails?.ruleConfig?.action || '---'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DirectorDetailsModal>
  );
};

export default PromocodeDetails;
