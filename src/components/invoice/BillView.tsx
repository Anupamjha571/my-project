import moment from 'moment';
import React from 'react';

const BillView = ({ data }: any) => {
  return (
    <div className='w-[1080px]'>
      <div className='flex justify-between'>
        <div className='flex flex-col gap-2'>
          <img className='h-10' src={'/kredmintLogo.png'} alt='' />
          <header>Kredmint Technology Pvt Ltd</header>
          <header>C56, 3rd floorSector - 2, Noida -20130</header>
        </div>
        <img src={'/B_Assured.png'} alt='assured' className='h-20 w-20' />
      </div>
      <div className='mt-6 bg-blue-50'>
        <header className='border-b border-custom-g3 bg-blue-200 py-3 font-semibold text-3xl text-center'>
          Tax Invoice
        </header>
        <div className='flex justify-between gap-8 mt-6 border-b border-custom-g3 pb-6 px-4'>
          <div className='flex-1  flex flex-col gap-3'>
            <header className='text-custom-blue1 font-semibold'>
              Electricity Bill payment for{' '}
              {data?.billData?.billNumber || data?.cn}{' '}
              {data?.opName && `(${data?.opName})`}
            </header>
            <div className='text-custom-g3 font-light text-sm flex justify-between'>
              <header className=' font-semibold'>Transaction Amount</header>
              <header className=' font-semibold'>{data?.amt}</header>
            </div>
            <div className='text-custom-g3 font-light text-sm flex justify-between'>
              <header className=' font-semibold'>
                Total Invoice value including GST
              </header>
              <header className=' font-semibold'>{data?.amt}</header>
            </div>
          </div>
          <div className='flex-1 border border-dashed bg-white-0 border-custom-g3 rounded-lg flex justify-center items-center flex-col gap-4  p-6'>
            <div className='text-custom-g3 font-light text-sm flex justify-between w-full'>
              <header className=' font-semibold'>GSTIN Number</header>
              <header className=' font-semibold'>09AAJCK6298G1ZX</header>
            </div>
            <div className='text-custom-g3 font-light text-sm flex justify-between w-full'>
              <header className=' font-semibold'>PAN Number</header>
              <header className=' font-semibold'>AAJCK6298G</header>
            </div>
          </div>
        </div>
      </div>
      {/* invoice details  */}
      <div className='py-6'>
        <div className='flex justify-between gap-4'>
          <div className='flex-1 border rounded-lg border-custom-g3 p-4'>
            <header className='text-custom-blue1 text-lg font-semibold mb-4'>
              Service Fee Invoice Details
            </header>
            <div className=' flex flex-col gap-3 text-sm text-custom-g3'>
              <div className='flex justify-between'>
                <header>Service Description</header>
                <header className='font-semibold text-black-10'>
                  {data?.subTy || '---'}
                </header>
              </div>
              <div className='flex justify-between'>
                <header>SAC Code</header>
                <header className='font-semibold text-black-10'>
                  {data?.sac || '---'}
                </header>
              </div>
              <div className='flex justify-between'>
                <header>Invoice Number</header>
                <header
                  className='font-semibold text-black-10'
                  id='invoiceId'
                  aria-details={data?.pgResponse?.invoiceId}
                >
                  {data?.pgResponse?.invoiceId || '---'}
                </header>
              </div>
              <div className='flex justify-between'>
                <header>Taxable Value</header>
                <header className='font-semibold text-black-10'>
                  {data?.taxable || '---'}
                </header>
              </div>
              <div className='flex justify-between'>
                <header>CGST(9%)</header>
                <header className='font-semibold text-black-10'>
                  {data?.cgst || '---'}
                </header>
              </div>
              <div className='flex justify-between'>
                <header>SGST(9%)</header>
                <header className='font-semibold text-black-10'>
                  {data?.sgst || '---'}
                </header>
              </div>
              <div className='flex justify-between'>
                <header>SGIGST (18%)</header>
                <header className='font-semibold text-black-10'>
                  {data?.SGIGST || '---'}
                </header>
              </div>
              <div className='flex justify-between'>
                <header>CCF</header>
                <header className='font-semibold text-black-10'>
                  {data?.ccf || '---'}
                </header>
              </div>
              <div className='flex justify-between'>
                <header>Discount (0%)</header>
                <header className='font-semibold text-black-10'>
                  {data?.discount || '---'}
                </header>
              </div>
              <div className='flex justify-between'>
                <header>Tax payble on reverse charge</header>
                <header className='font-semibold text-black-10'>
                  {data?.reverse || 'No'}
                </header>
              </div>
            </div>
          </div>
          <div className='flex-1 text-custom-g3 flex flex-col gap-4'>
            <div className='border text-sm rounded-lg border-custom-g3 p-4 flex flex-col gap-2'>
              <header className='text-custom-blue1 text-lg font-semibold mb-1'>
                Billed To:
              </header>
              <div className='flex justify-between'>
                <header>Name:</header>
                <header className='font-semibold text-sm text-black-10'>
                  {data?.billData?.userName}
                </header>
              </div>
              <div className='flex justify-between'>
                <header>Mobile No.:</header>
                <header className='font-semibold text-sm  text-black-10'>
                  {data?.billData?.mobile || '---'}
                </header>
              </div>
              <div className='flex justify-between'>
                <header>Email ID:</header>
                <header className='font-semibold text-sm  text-black-10'>
                  {data?.billData?.email || '---'}
                </header>
              </div>
              <div className='flex justify-between'>
                <header>POS:</header>
                <header className='font-semibold text-sm  text-black-10'>
                  {data?.billData?.pos || '---'}
                </header>
              </div>
            </div>
            <div className=' flex text-sm  flex-col gap-2 border rounded-lg border-custom-g3 p-4'>
              <header className='text-custom-blue1 text-lg font-semibold mb-1'>
                Transaction Details:
              </header>
              <div className='flex justify-between'>
                <header>Transaction ID:</header>
                <header className='font-semibold text-sm  text-black-10'>
                  {data?.mbTxnId || '---'}
                </header>
              </div>
              <div className='flex justify-between font-semibold text-black-10'>
                <header>Bharat Connect Txn Id:</header>
                <header className='font-bold text-sm  text-black-10'>
                  {data?.bcTxnId || '---'}
                </header>
              </div>
              <div className='flex justify-between'>
                <header>Transaction Date:</header>
                <header className='font-semibold text-sm  text-black-10'>
                  {/* Mon 03 March 2025 05:28 PM */}
                  {moment(data?.creationDate).format(
                    'ddd DD MMMM YYYY hh:mm A'
                  )}
                </header>
              </div>
              <div className='flex justify-between'>
                <header>Invoice Date:</header>
                <header className='font-semibold text-sm  text-black-10'>
                  {/* Mon 03 March 2025 */}
                  {data?.invoiceDate
                    ? moment(data?.invoiceDate).format('ddd DD MMMM YYYY')
                    : '---'}
                </header>
              </div>
              <div className='flex justify-between'>
                <header>Pay Mode:</header>
                <header className='font-semibold text-sm  text-black-10'>
                  {data?.cardType || '---'}
                </header>
              </div>
            </div>
          </div>
        </div>
      </div>

      <header className='text-custom-g3'>
        NOTE : This is computer generated receipt and does not require physical
        signature.
      </header>
    </div>
  );
};

export default BillView;
