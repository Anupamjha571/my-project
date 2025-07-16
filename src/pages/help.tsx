import moment from 'moment';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

import Button from '@/components/Button';
import DirectorDetailsModal from '@/components/director-details-modal';
import Loader from '@/components/loader';
import useNewHttp from '@/hooks/useNewHttp';
import BillFetchSvg from '@/public/bill-fetch.svg';
import CrossIcon from '@/public/cross-icon.svg';
import SelectedIssueSvg from '@/public/selected-issue.svg';
import DetailsTemplate from '@/templates/DetailsTemplate';
import { REGISTER_COMPLAINT } from '@/utils/APIConstant';
import { CookieNames, HelpFormConstants, HelpOptions } from '@/utils/constants';

import { Input } from './details-to-fetch-bills';

const HelpCenter = () => {
  const [cookies] = useCookies(CookieNames);
  const [selectedIssue, setSelectedIssue] = useState('');
  const [loader, setLoader] = useState(false);
  const [buttonError, setButtonError] = useState('');
  const [errorSendReq, loadComplainReq, sendComplaintReq] = useNewHttp();
  const [localData, setLocalData] = useState({});
  const [modal, setModal] = useState(null);
  useEffect(() => {
    if (errorSendReq) setLoader(false);
  }, [errorSendReq]);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    reset,
  } = useForm();

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const parsedData = JSON.parse(localStorage.getItem('paymentHistoryData'));
      setLocalData(parsedData);

      reset({
        cn: parsedData?.cn || '',
        date: moment().format('YYYY-MM-DD'),
      });
    }
  }, []);

  async function getRes(data: any) {
    if (data?.errorMessage) {
      toast.error(data?.errorMessage);
      setLoader(false);
      return;
    }
    setModal(data?.payload);
    setSelectedIssue('');
    toast.success('Complaint registered successfully');
    setLoader(false);
  }

  const submitHandler = async (data: any) => {
    if (!selectedIssue) {
      toast.error('Please select an issue');
      setLoader(false);
      return;
    }
    setButtonError('');
    if (loader) return;
    setLoader(true);

    const body = {
      category: selectedIssue,
      comment: data?.moreDetails,
      cn: localData?.cn,
      date: localData?.creationDate,
      txnId: localData?.pgTxnId,
    };
    sendComplaintReq?.(
      `${REGISTER_COMPLAINT}/${
        cookies?.userId || cookies?.accountId || ''
      }/bill/complaint`,
      'POST',
      body,
      getRes
    );
  };

  return (
    <DetailsTemplate
      heading="Help Centre"
      className="flex flex-col pb-5"
      img={BillFetchSvg}
      childrenClass={'overflow-auto pb-20'}
    >
      <div className="relative">
        {loader && (
          <div className="absolute left-2/4 top-2/4">
            <Loader />
          </div>
        )}
        <div className={`${loader && 'opacity-25'}`}>
          {HelpOptions?.map((ele, i) => (
            <div key={i} className={`cursor-pointer ${i !== 0 ? 'mt-6' : ''}`}>
              <div
                className="mb-6 flex items-center justify-between gap-2"
                onClick={() => {
                  setSelectedIssue(ele);
                  setButtonError('');
                }}
              >
                <p className="text-sm font-medium text-black-10">{ele}</p>
                {selectedIssue === ele ? (
                  <Image
                    src={SelectedIssueSvg}
                    alt="SelectedIssueSvg"
                    className="h-[12px] w-[17px]"
                  />
                ) : null}
              </div>
              <div className="border border-solid border-[#E8E8E8]"></div>
            </div>
          ))}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (Object.keys(errors).length === 0) {
                handleSubmit(submitHandler)(e);
              }
            }}
            className="mt-6"
          >
            <div className="grid w-full grid-cols-1 gap-x-4">
              {HelpFormConstants?.map((item, index: number) => {
                const errorById = !!errors[item.id];
                if (item?.inputType !== 'option') {
                  return (
                    <Input
                      key={index}
                      register={register}
                      {...item}
                      errors={errors}
                      errorFields={errorById}
                      watch={watch}
                    />
                  );
                }
                return '';
              })}
            </div>
            <Button
              btnName={'Submit'}
              btnType={'primary'}
              type="submit"
              buttonError={buttonError}
            />
          </form>
        </div>
      </div>
      {modal ? (
        <DirectorDetailsModal className={'!h-[30vh]'}>
          <div className="mb-5 flex items-start justify-between gap-24">
            <div className="flex flex-col gap-2">
              <h1 className="text-2xl font-medium text-black-1000">Alert</h1>
            </div>
            <Image
              src={CrossIcon}
              alt="CrossIcon"
              className="cursor-pointer"
              onClick={() => setModal(null)}
            />
          </div>

          <div className="mb-2 flex flex-col gap-2 text-sm font-medium text-black-10">
            <div>
              <header>Mobile Number:</header>
              <header className="text-xs font-normal">{modal?.cn}</header>
            </div>
            <div>
              <header>Date:</header>
              <header className="text-xs font-normal">
                {moment(modal?.date).format('DD-MM-YYYY')}
              </header>
            </div>
            <div>
              <header>comment:</header>
              <header className="text-xs font-normal">{modal?.comment}</header>
            </div>
          </div>
          <h1 className="text-xs font-normal text-black-10">
            Complain Submitted Successfully
          </h1>
          <p className="!m-0 text-sm font-normal text-black-10">
            Ticket Id: {modal?.id}
          </p>
        </DirectorDetailsModal>
      ) : null}
    </DetailsTemplate>
  );
};

export default HelpCenter;
