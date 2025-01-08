import moment from 'moment';
import type { GetServerSideProps } from 'next';
import { useRouter } from 'next/router';
import React, { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';

import { ButtonForDesktop } from '@/components/button';
import CommonModal from '@/components/commonModal';
import FormWrapperDesktop from '@/components/formWrapperDesktop';
import Loader from '@/components/loader';
import redirectIfNoToken from '@/components/redirectIfNoToken';
import Table from '@/components/table';
import Toggle from '@/components/toggleButton';
import { useFetch } from '@/hooks/useFetch';
import { VenderApis } from '@/utils/APIConstant';
import { addCardForm, cardStateData } from '@/utils/constants';
import FetchApi from '@/utils/FetchApi';
import { attachParams } from '@/utils/urlHelper';

const Card = () => {
  const router = useRouter();
  const { setValue } = useForm();
  const [pageIndex, setPageIndex] = useState(0);
  const [entries, setEntries] = useState(10);
  const [cardModal, setCardModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [cardState, setCardState] = useState(cardStateData);
  const [loading, isLoading] = useState(false);
  const columnData = useMemo(
    () => [
      {
        Header: 'Merchant Id',
        accessor: 'id',
        Cell: ({ value }: any) => (
          <div className="cursor-pointer whitespace-nowrap hover:underline">
            {value}
          </div>
        ),
      },
      {
        Header: 'Card Holder Name',
        accessor: 'holderName',
        Cell: ({ value }: any) => (
          <div className="cursor-pointer whitespace-nowrap hover:underline">
            {value || '---'}
          </div>
        ),
      },
      {
        Header: 'Card number',
        accessor: 'number',
        Cell: ({ value }: any) => (
          <div className="cursor-pointer whitespace-nowrap hover:underline">
            {value || '---'}
          </div>
        ),
      },
      {
        Header: 'Card Type',
        accessor: 'type',
        Cell: ({ value }: any) => (
          <div className="cursor-pointer whitespace-nowrap hover:underline">
            {value || '---'}
          </div>
        ),
      },
      {
        Header: 'Billing Address',
        accessor: 'address',
        Cell: ({ value }: any) => (
          <div className="group relative cursor-pointer">
            <div className="pointer-events-none w-44 overflow-hidden truncate whitespace-nowrap">
              {value
                ? `${value?.addressLines || ''} ${value?.city || ''} ${
                    value?.state || ''
                  } ${value?.pincode ? ` - ${value?.pincode}` : ''}`
                : '---'}
            </div>
            <div className="absolute top-[-1rem] left-0 z-50 -ml-2 hidden rounded border border-gray-300 bg-white-0 p-2  group-hover:block">
              {value
                ? `${value?.addressLines || ''} ${value?.city || ''} ${
                    value?.state || ''
                  } ${value?.pincode ? ` - ${value?.pincode}` : ''}`
                : '---'}
            </div>
          </div>
        ),
      },
      {
        Header: 'Expiry Date',
        accessor: 'expiryMonthYear',
        Cell: ({ value }: any) => (
          <div className="cursor-pointer whitespace-nowrap hover:underline">
            {value || '---'}
          </div>
        ),
      },
      {
        Header: 'Status',
        accessor: 'status',
        Cell: ({ value }: any) => (
          <div
            className={`whitespace-nowrap ${
              value === 'Active' ? 'text-green-0' : 'text-red-100'
            }`}
          >
            {value}
          </div>
        ),
      },
      {
        Header: 'Action',
        accessor: 'action',
        Cell: ({ row }: any) => (
          <div className="flex gap-2">
            {/* <Image src={DownloadIcon} alt='download' /> */}
            <Toggle
              dataTip={row.original.status === 'Active' ? 'InActive' : 'Active'}
              defaultChecked={row?.original?.status === 'Active'}
              onToggle={handleToggle}
              row={row}
            />
          </div>
        ),
      },
    ],
    []
  );

  const handleToggle = async (row: any): Promise<any> => {
    try {
      const cardUrl = attachParams(VenderApis?.ADD_CARD, {
        userId: row?.createdBy,
        status: row?.status === 'Active' ? 'InActive' : 'Active',
        number: row?.number,
      });
      const retailRes = await FetchApi(cardUrl?.href, 'PATCH', {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      });

      if (retailRes?.payload) {
        refetchCardData();
        setPageIndex(0);
      }
      if (retailRes?.errorMessage) {
        toast.error(retailRes?.errorMessage);
      }
    } catch (error) {
      toast.error(error?.message || 'Something went wrong');
    }
  };

  const fetchData = async (
    pageSize: number,
    page: number,
    query: string,
    userId: string
  ) => {
    if (!router?.isReady) return;
    const invoiceUrl = attachParams(VenderApis?.SEARCH_CREDIT_CARD, {
      size: pageSize,
      page,
      query,
      userId,
      sort: 'creationDate,DESC',
    });
    const resData = await FetchApi(invoiceUrl.href, 'GET', {
      Authorization: `Bearer ${localStorage.getItem('token')}`,
    });

    return resData;
  };

  const {
    data: cardData,
    isLoading: cardDataLoading,
    isFetching: isCardDataFetching,
    isError: isErrorCardData,
    refetch: refetchCardData,
  } = useFetch({
    name: [
      'getCardTableData',
      pageIndex,
      searchQuery,
      entries,
      router?.isReady,
    ],
    fn: () =>
      fetchData(
        entries,
        pageIndex,
        searchQuery,
        (router?.query?.userId || localStorage.getItem('id')) as string
      ),
  });
  const searchHandle = (e) => {
    setSearchQuery(e.target.value?.trim());
  };
  const modalHandler = () => {
    setCardModal(!cardModal);
    setCardState(cardStateData);
  };

  const handleFormChange = (e) => {
    const regex = /^[0-9/]*$/;
    if (e.target.id === 'expiry') {
      const splitValue = e.target.value.split('/');
      if (
        e.target.value.length > 5 ||
        !regex.test(e.target.value) ||
        splitValue[0] > 12 ||
        (splitValue[1]?.length == 2 &&
          splitValue[1] < Number(moment().format('YY')))
      )
        return;
      setCardState((prev) => {
        if (prev.expiry?.length === 1 && e.target.value !== '') {
          return { ...cardState, [e.target.id]: `${e.target.value}/` };
        }
        return { ...cardState, [e.target.id]: e.target.value };
      });
      return;
    }
    if (e.target.id === 'cvv') {
      if (e.target.value.length > 3 || !regex.test(e.target.value)) return;
      setCardState({ ...cardState, [e.target.id]: e.target.value });
      return;
    }
    setCardState({ ...cardState, [e.target.id]: e.target.value });
  };

  useEffect(() => {
    if (cardState) {
      Object.entries(cardState).forEach(([name, value]: any) =>
        setValue(name, value)
      );
    }
  }, [setValue, cardState]);

  const submitFormHandler = async (data) => {
    isLoading(true);
    const body = {
      userId: localStorage.getItem('id') || router?.query?.userId,
      number: data?.cardNumber,
      holderName: data?.name,
      cvv: data?.cvv,
      expiryMonthYear: data?.expiry,
      address: {
        addressLine1: data.addressLine1?.trim(),
        addressLine2: data.addressLine2?.trim(),
        addressLine3: data.addressLine3?.trim(),
        city: data?.city?.trim() || '',
        state: data?.state?.trim() || '',
        pincode: data?.pincode?.trim() || '',
      },
      status: 'Active',
      type: 'VISA',
    };
    try {
      const retailRes = await FetchApi(
        VenderApis?.ADD_CARD,
        'POST',
        {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
        body
      );
      if (retailRes?.payload) {
        refetchCardData();
        setPageIndex(0);
        modalHandler();
      }
    } catch (error) {
      toast.error(error?.message || 'Something went wrong');
    } finally {
      isLoading(false);
    }
  };
  return (
    <>
      <div className="flex flex-col">
        <div className="flex justify-end">
          <ButtonForDesktop
            ctaText="Add Card"
            isDesktopView={true}
            onClick={modalHandler}
          />
        </div>

        <Table
          columns={columnData}
          setPageIndex={setPageIndex}
          loading={cardDataLoading || isCardDataFetching}
          data={cardData?.payload?.content || []}
          pageCount={cardData?.payload?.totalPages}
          totalElements={cardData?.payload?.numberOfElements}
          isError={isErrorCardData}
          totalData={cardData?.payload?.totalElements}
          manualPage={pageIndex}
          searchHandle={searchHandle}
          selectedEntery={entries}
          setSelectedEntry={setEntries}
        />
      </div>
      {cardModal && (
        <CommonModal
          heading="Add Card"
          setModal={modalHandler}
          width="40%"
          minHeight="80%"
        >
          {loading ? (
            <div className="m-auto flex h-[20rem] w-full items-center justify-center">
              <Loader />
            </div>
          ) : (
            <FormWrapperDesktop
              formObject={addCardForm}
              submitForm={submitFormHandler}
              submitCtaText={'Add Card'}
              onChange={handleFormChange}
              stateData={cardState}
              onChangeInput={true}
              isDesktopView={true}
              showAgreement={false}
              setDetails={setCardState}
            />
          )}
        </CommonModal>
      )}
    </>
  );
};

export default Card;

export const getServerSideProps: GetServerSideProps = async (context) => {
  return redirectIfNoToken(context);
};
