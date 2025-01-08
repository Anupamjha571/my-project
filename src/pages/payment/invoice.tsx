import moment from 'moment';
import type { GetServerSideProps } from 'next';
import { useRouter } from 'next/router';
import React, { useEffect, useMemo, useState } from 'react';
import { useCookies } from 'react-cookie';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';

import Button from '@/components/button';
import CommonFormWrapper from '@/components/commonFormWrapper';
import CommonModal from '@/components/commonModal';
import IndeterminateCheckbox from '@/components/indeterminateCheckbox';
import Loader from '@/components/loader';
import ModalForInvoiceUpdate from '@/components/modalForUpdateInvoice';
import redirectIfNoToken from '@/components/redirectIfNoToken';
import Table from '@/components/table';
import { useFetch } from '@/hooks/useFetch';
import useEasebuzzLoadScript from '@/hooks/useLoadScript';
import useNewHttp from '@/hooks/useNewHttp';
import {
  APICONSTANT,
  DOC_UPLOAD_URL,
  VenderApis,
  VENDOR_INVOICE_CREATE,
  VENDOR_INVOICE_UPDATE,
  VENDOR_INVOICES,
  VENDOR_PAYMENT_PG,
} from '@/utils/APIConstant';
import { FileUploadApi } from '@/utils/apiUtils';
import { AddVendorInvoiceConstant, VendorState } from '@/utils/constants';
import FetchApi from '@/utils/FetchApi';
import {
  capitalize,
  formatCurrency,
  getStatusColorFromConstant,
} from '@/utils/helper';
import { attachParams } from '@/utils/urlHelper';

const Invoice = () => {
  const router = useRouter();
  useEasebuzzLoadScript(process.env.NEXT_PUBLIC_EASEBUZZ_PG_SCRIPT);
  const [cookies] = useCookies(['user']);
  const [page, setPage] = useState(0);
  const [query, setQuery] = useState('');
  const [entries, setEntries] = useState(10);
  const [showAddInvoice, setShowAddInvoice] = useState(false);
  const [loader, setLoader] = useState(false);
  const [form, setForm] = useState(AddVendorInvoiceConstant);
  const [state, setState] = useState(VendorState);
  const [errorDelete, sendDeleteReq] = useNewHttp();
  const [errorPg, sendPgCouponReq] = useNewHttp();
  const [selectedData, setSelectedData] = useState([]);
  const [errorCouponPatch, sendCopuponPatch] = useNewHttp();
  const [canUpdate, setCanUpdate] = useState(false);
  const [updateModal, setUpdateModal] = useState(false);
  const [pdf, setPdf] = useState({});
  const [details, setDetails] = useState({});

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const toggleUpdateinvoiceModal = () => {
    setUpdateModal(!updateModal);
  };

  const columnData = useMemo(
    () => [
      {
        id: 'selection',
        Header: 'Select',
        Cell: ({ row }) => (
          <IndeterminateCheckbox
            {...row.getToggleRowSelectedProps()}
            disabled={row?.original?.status !== 'APPROVED'}
          />
        ),
      },
      {
        Header: 'Id',
        accessor: 'id',
        Cell: ({ row, value }: any) => (
          <div
            className="cursor-pointer whitespace-nowrap hover:underline"
            onClick={() => {
              setDetails({
                Id: row?.original?.id,
                'Vendor Name': row?.original?.vendorName?.slice(0, 8),
                'Invoice Date': row?.original?.invoiceDate
                  ? moment(row?.original?.invoiceDate).format('MM/DD/YYYY')
                  : '',
                'Payment Date': row?.original?.paymentDate
                  ? moment(row?.original?.invoiceDate).format('MM/DD/YYYY')
                  : '',
                status:
                  row?.original?.status === 'INITIATED'
                    ? 'Pending'
                    : capitalize(row?.original?.status),
                'Invoice Amount': row?.original?.amount,
                'Net Amount': row?.original?.netAmount,
                'Tax (%)': `${row?.original?.taxPercentage} %`,
              });
              setPdf(row?.original?.documents?.[0]);
              toggleUpdateinvoiceModal();
            }}
          >
            {value || '---'}
          </div>
        ),
      },
      {
        Header: 'Vendor Name',
        accessor: 'vendorName',
        Cell: ({ value }: any) => (
          <div className="group relative whitespace-nowrap">
            <div className="pointer-events-none w-32 overflow-hidden truncate">
              {value || '---'}
            </div>
            <div className="absolute top-[-10px] left-0 z-50 -ml-2 hidden rounded border border-gray-300 bg-white-0 p-2  group-hover:block">
              {value || '---'}
            </div>
          </div>
        ),
      },
      {
        Header: 'Invoice Date',
        accessor: 'invoiceDate',
        Cell: ({ value }: any) => (
          <div className="whitespace-nowrap">
            {value ? moment(value).format('MM/DD/YYYY') : '---'}
          </div>
        ),
      },
      {
        Header: 'Payment Date',
        accessor: 'paymentDate',
        Cell: ({ value }: any) => (
          <div className="whitespace-nowrap">
            {value ? moment(value).format('MM/DD/YYYY') : '---'}
          </div>
        ),
      },
      {
        Header: 'Amount',
        accessor: 'amount',
        Cell: ({ value }: any) => (
          <div className="whitespace-nowrap">
            {value ? `Rs. ${formatCurrency(value)}` : '---'}
          </div>
        ),
      },
      {
        Header: 'Net Amount',
        accessor: 'netAmount',
        Cell: ({ value }: any) => (
          <div className="whitespace-nowrap">
            {value ? `Rs. ${formatCurrency(value)}` : '---'}
          </div>
        ),
      },
      {
        Header: 'Status',
        accessor: 'status',
        Cell: ({ value }: any) => (
          <div
            className={`whitespace-nowrap ${
              value ? getStatusColorFromConstant(capitalize(value)) : ''
            }`}
          >
            {value ? capitalize(value) : '---'}
          </div>
        ),
      },
    ],
    []
  );

  const fetchData = async (page: number, size: number, query: string) => {
    if (!router.isReady) return;
    const url = attachParams(VENDOR_INVOICES, {
      userId: router?.query?.userId || localStorage.getItem('id'),
      page,
      size,
      query,
    });
    const resData = await FetchApi(url.href, 'GET', {
      Authorization: `Bearer ${localStorage.getItem('token')}`,
    });

    return resData;
  };

  const fetchVendorData = async () => {
    if (!router.isReady) return;
    const url = attachParams(VenderApis.SEARCH_VENDER, {
      userId: router?.query?.userId || localStorage.getItem('id'),
      size: 5000,
    });
    const resData = await FetchApi(url.href, 'GET', {
      Authorization: `Bearer ${localStorage.getItem('token')}`,
    });
    const allVendorIds = resData?.payload?.content?.reduce((acc, ele) => {
      if (ele.status === 'Approved') {
        acc.push({
          label: ele?.name,
          value: ele?.id,
        });
      }
      return acc;
    }, []);

    if (allVendorIds?.length) {
      const newForm = [...form];
      const FormVendorIds = newForm.map((ele) => {
        if (ele?.id === 'vendorId') {
          return {
            ...ele,
            selectProps: [...ele?.selectProps, ...allVendorIds],
          };
        }
        return { ...ele };
      });
      setForm([...FormVendorIds]);
    }
    return resData?.payload?.content;
  };

  useEffect(() => {
    fetchVendorData();
  }, [router.isReady]);

  useEffect(() => {
    if (cookies?.role?.includes('ROLE_ROLE_USER')) {
      setCanUpdate(true);
    }
  }, []);

  const {
    data: invoicesData,
    isLoading: invoicesDataLoading,
    isFetching: isInvoicesDataFetching,
    isError: isErrorInvoicesData,
    refetch,
  } = useFetch({
    name: ['getinvoicesTableData', page, entries, query, router.isReady],
    fn: () => fetchData(page, entries, query),
  });

  const searchHandle = (e: React.ChangeEvent) => {
    setPage(0);
    setQuery(e.target.value.trim());
  };

  const handleFormChange = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { id, value } = e.target;

    if (id === 'Upload_Invoice') {
      const formData = new FormData();
      formData.append('file', e?.target?.files[0]);
      formData.append('docType', 'VENDOR_INVOICE');
      if (e?.target?.files[0]) {
        const docUploadUrl = attachParams(DOC_UPLOAD_URL, {
          userId: router?.query?.userId || localStorage.getItem('id') || '',
        });
        try {
          const rawRes = FileUploadApi(
            docUploadUrl.href,
            'POST',
            {
              Authorization: `Bearer ${localStorage.getItem('token')}`,
            },
            formData
          );

          const res = await rawRes;
          if (res.status === 401) {
            toast.error('You are not authorized');
            router.replace('/login');
          }
          const jsonRes = await res.json();

          const newFile = {
            id: jsonRes?.payload?.id,
            fileName: jsonRes?.payload?.name,
            url: jsonRes?.payload?.url,
            relativeUrl: jsonRes?.payload?.relativeUrl,
          };
          const newForm = [...form];
          const withInvoice = newForm.map((ele) => {
            if (ele.id === 'Upload_Invoice') {
              return {
                ...ele,
                fileName: jsonRes?.payload?.name,
                fileId: jsonRes?.payload?.id,
                files: [...ele.files, newFile], // Create a new array with the existing files and the new file
              };
            }
            return { ...ele };
          });

          setForm([...withInvoice]);
        } catch (e) {}
      }

      return;
    }

    setState((prevState) => ({ ...prevState, [id]: value }));
  };

  const createNewInvoice = async (data: any) => {
    const newForm = [...form];
    const docId = newForm.find((ele) => ele.id === 'Upload_Invoice')?.fileId;
    const files = newForm.find((ele) => ele.id === 'Upload_Invoice')?.files;

    if (!docId) {
      toast.success('Please Upload Invoice');
      return;
    }
    const body = {
      userId: router.query.userId || localStorage.getItem('id'),
      invoiceNumber: data?.invoiceNum,
      invoiceDate: moment(data?.invoiceDate).valueOf(),
      paymentDate: moment(data?.paymentDate).valueOf(),
      amount: data?.amount,
      invoiceStatus: 'INITIATED',
      vendorId: data?.vendorId,
      taxPercentage: data?.tax,
      documents: [
        {
          id: files?.[0]?.id,
          fileName: files?.[0]?.fileName,
          url: files?.[0]?.url,
          relativeUrl: files?.[0]?.relativeUrl,
        },
      ],
    };

    const res = await FetchApi(
      VENDOR_INVOICE_CREATE,
      'POST',
      {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
      body
    );
    if (res?.errorMessage) toast.error(res?.errorMessage);
    if (res?.payload) {
      refetch();
      setShowAddInvoice(false);
      toast.success('Invoice added successfully');
      setState(VendorState);
    }
  };

  async function getRes() {
    const newForm = [...form];
    const withInvoice = newForm.map((ele) => {
      if (ele.id === 'Upload_Invoice') {
        return {
          ...ele,
          fileName: '',
          fileId: '',
          relativeUrl: '',
          files: [], // Create a new array with the existing files and the new file
        };
      }
      return { ...ele };
    });

    setForm([...withInvoice]);
  }

  const handleDelete = (e: React.SyntheticEvent) => {
    e.preventDefault();
    const newForm = [...form];
    const docId = newForm.find((ele) => ele.id === 'Upload_Invoice')?.fileId;
    if (router?.query?.userId || localStorage.getItem('id')) {
      const stepUrl = attachParams(APICONSTANT.DELETEDOCS, {
        id: docId,
        uid: router?.query?.userId || localStorage.getItem('id'),
      });

      sendDeleteReq?.(stepUrl.href, 'DELETE', null, getRes);
    }
  };

  const onPay = async () => {
    if (!selectedData?.length) return;
    setLoader(true);
    const totalAmount = selectedData.reduce(
      (acc, item) => acc + item?.original?.amount,
      0
    );

    const idArray = selectedData.map((item) => item?.original?.id);
    const body = {
      amount: totalAmount,
      userId: router?.query?.userId || localStorage.getItem('id'),
      sdl: `${process.env.NEXT_PUBLIC_MERCHANT}/payment/invoice`,
      fdl: 'https://www.google.com/',
      paymentType: 'VENDOR_INVOICE_PAYMENT',
      invoiceIds: idArray,
      cardModule: true,
    };

    async function getRes2(res2) {
      if (!res2?.payload) {
        setLoader(false);
        toast.error('OOPS! something went wrong');
        return;
      }
      const key = res2?.payload?.key;
      const env = process.env.NEXT_PUBLIC_EASEBUZZ_ENV;
      if (typeof EasebuzzCheckout === 'undefined') {
        toast.error('OOPS! something went wrong');
        console.error('EasebuzzCheckout is not defined');
        setLoader(false);
        return;
      }
      const easebuzzCheckout = new EasebuzzCheckout(key, env);

      const newBody = {
        transactionId: res2?.payload?.transactionRefId,
        userId: router?.query?.userId || localStorage.getItem('id'),
        sdl: `${process.env.NEXT_PUBLIC_MERCHANT}/payment/invoice`,
        fdl: 'https://www.google.com/',
        invoiceIds: idArray,
        isCardModule: true,
      };

      const options = {
        access_key: res2?.payload?.pgSessionId,
        onResponse: (response) => {
          console.log(response);
          if (response?.payload === null) return;
          async function getPatchRes(data) {
            if (data?.payload === null) {
              setLoader(false);
              refetch();
              toast.success('Invoice paid successfully.');
            } else toast.error('Payment failed. Please try again.');
          }
          if (response?.status === 'success')
            sendCopuponPatch?.(
              VENDOR_PAYMENT_PG,
              'PATCH',
              newBody,
              getPatchRes
            );
          else {
            setLoader(false);
            toast.error('Payment process incomplete. Please try again.');
          }
        },
        theme: '#24091',
      };
      easebuzzCheckout.initiatePayment(options);
    }

    await sendPgCouponReq?.(VENDOR_PAYMENT_PG, 'POST', body, getRes2);
  };

  const onInvoiceUpdate = async (status: string) => {
    const approveStatus = status === 'Initiated' ? 'APPROVED' : 'REJECTED';

    const url = attachParams(`${VENDOR_INVOICE_UPDATE}/${details?.Id}`, {
      status: approveStatus,
    });

    const resData = await FetchApi(url.href, 'PATCH', {
      Authorization: `Bearer ${localStorage.getItem('token')}`,
    });

    if (resData?.errorMessage) {
      toast.error(resData?.errorMessage);
      return;
    }

    if (resData?.payload) {
      refetch();
      toast.success('Invoice updated successfully');
      setUpdateModal(false);
      setDetails({});
    }
  };

  return (
    <div className="relative">
      {loader && (
        <div className="absolute top-1/3 left-1/3">
          <Loader />
        </div>
      )}
      <div
        className={`border border-solid border-gray-g7 py-8 px-6 ${
          loader && 'opacity-50'
        }`}
      >
        <div className="flex justify-end gap-4">
          <Button
            ctaText="Pay"
            position={true}
            className={`w-28 ${
              selectedData?.length
                ? 'cursor-pointer border-green-0 bg-green-0 hover:bg-green-0'
                : 'cursor-not-allowed border-gray-0 bg-gray-0 hover:bg-gray-0'
            }`}
            onClick={onPay}
          />
          <Button
            ctaText="Add Invoice"
            position={true}
            className={'w-48'}
            onClick={() => setShowAddInvoice(true)}
          />
        </div>
        <Table
          columns={columnData}
          setPageIndex={setPage}
          loading={isInvoicesDataFetching || invoicesDataLoading}
          data={invoicesData?.payload?.content || []}
          pageCount={invoicesData?.payload?.totalPages}
          totalElements={invoicesData?.payload?.totalElements}
          isError={isErrorInvoicesData}
          totalData={invoicesData?.payload?.content}
          manualPage={page}
          searchHandle={searchHandle}
          selectedEntery={entries}
          setSelectedEntry={setEntries}
          setSelectedData={setSelectedData}
        />
        {showAddInvoice && (
          <CommonModal
            setModal={() => setShowAddInvoice(false)}
            heading="Add New Invoice"
          >
            <CommonFormWrapper
              register={register}
              handleSubmit={handleSubmit}
              errors={errors}
              formObject={form}
              btnName="Create New Invoice"
              stateData={state}
              onChange={handleFormChange}
              submitForm={createNewInvoice}
              deleteHandeler={handleDelete}
            />
          </CommonModal>
        )}
      </div>
      {updateModal && (
        <div className="flex justify-start">
          <ModalForInvoiceUpdate
            heading="Invoice Details"
            setModal={toggleUpdateinvoiceModal}
            setUpdateModal={setUpdateModal}
            pdf={pdf}
            update={canUpdate}
            details={details}
            onInvoiceUpdate={onInvoiceUpdate}
          />
        </div>
      )}
    </div>
  );
};

export default Invoice;

export const getServerSideProps: GetServerSideProps = async (context) => {
  return redirectIfNoToken(context);
};
