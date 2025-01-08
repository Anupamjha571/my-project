import type { GetServerSideProps } from 'next';
import Image from 'next/image';
import { useRouter } from 'next/router';
import React, { useEffect, useMemo, useState } from 'react';
import { useCookies } from 'react-cookie';
import { useForm, useWatch } from 'react-hook-form';
import { toast } from 'react-toastify';

import Button from '@/components/button';
import CommonFormWrapper from '@/components/commonFormWrapper';
import CommonModal from '@/components/commonModal';
import Loader from '@/components/loader';
import redirectIfNoToken from '@/components/redirectIfNoToken';
import Table from '@/components/table';
import UpdateVendor from '@/components/updateVendor';
import { useFetch } from '@/hooks/useFetch';
import useNewHttp from '@/hooks/useNewHttp';
import EditIcon from '@/public/editfield.svg';
import {
  APICONSTANT,
  DOC_UPLOAD_URL,
  VALIDATE_GST,
  VALIDATE_IFSC,
  VALIDATE_PAN,
  VenderApis,
} from '@/utils/APIConstant';
import { FileUploadApi } from '@/utils/apiUtils';
import { AddVendorFormConstant, addVendorState } from '@/utils/constants';
import FetchApi from '@/utils/FetchApi';
import { attachParams } from '@/utils/urlHelper';

const Vendor = () => {
  const [cookies] = useCookies(['user']);
  const router = useRouter();
  const [page, setPage] = useState(0);
  const [query, setQuery] = useState('');
  const [entries, setEntries] = useState(10);
  const [showAddInvoice, setShowAddInvoice] = useState(false);
  const [loader, setLoader] = useState(false);
  const [form, setForm] = useState(AddVendorFormConstant);
  const [state, setState] = useState(addVendorState);
  const [errorDelete, sendDeleteReq] = useNewHttp();
  const [modalLoader, setModalLoader] = useState(false);
  const [showUpdateModal, setShowUpdateModal] = useState('');
  const [updateModal, setUpdateModal] = useState(false);
  const [canUpdate, setCanUpdate] = useState(false);

  const toggleUpdateModal = () => setShowUpdateModal('');

  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
    setError,
    setValue,
    clearErrors,
  } = useForm();
  const gstNumber = useWatch({ control, name: 'gstNumber' });
  const panNumber = useWatch({ control, name: 'panCard' });
  const ifsc = useWatch({ control, name: 'ifsc' });

  const validateGst = async (gstValue: string) => {
    setModalLoader(true);
    const url = attachParams(VALIDATE_GST, {
      gstin: gstValue,
      name: '',
    });

    try {
      const response = await FetchApi(url.href, 'GET', {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      });

      if (response?.payload?.success) {
        setState({
          ...state,
          businessName: response?.payload?.legalNameOfBusiness,
        });
        clearErrors('gstNumber');
      } else {
        setError('gstNumber', { message: 'Invalid GST Number' });
        setState({
          ...state,
          businessName: '',
        });
      }
      return response;
    } catch (error) {
    } finally {
      setModalLoader(false);
    }
  };

  const validatePan = async (panNumber: string) => {
    setModalLoader(true);
    const url = attachParams(VALIDATE_PAN, {
      panNumber,
      name: '',
    });
    try {
      const response = await FetchApi(url.href, 'GET', {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      });

      if (response?.payload?.pan_status === 'VALID') {
        setState({
          ...state,
          name: response?.payload?.name_pan_card || '',
        });
        clearErrors('panCard');
      } else if (response?.payload?.pan_status === 'INVALID') {
        setError('panCard', { message: 'Invalid Pan Card Number' });
        setState({ ...state, name: '' });
      }
      return response;
    } catch (error) {
    } finally {
      setModalLoader(false);
    }
  };

  const validateIfsc = async (ifsc: string) => {
    setModalLoader(true);
    const url = attachParams(VALIDATE_IFSC, {
      ifsc,
    });
    try {
      const response = await FetchApi(url.href, 'GET', {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      });
      if (response?.payload?.status === 'SUCCESS') {
        setState({
          ...state,
          bankName: response?.payload?.data?.bank || '',
          branchName: response?.payload?.data?.branch || '',
        });
        clearErrors('panCard');
      } else {
        setError('ifsc', { message: 'Invalid IFSC code' });
        setState({ ...state, bankName: '', branchName: '' });
      }
      return response;
    } catch (error) {
    } finally {
      setModalLoader(false);
    }
  };

  useEffect(() => {
    if (gstNumber?.length === 15 && gstNumber === gstNumber.toUpperCase()) {
      validateGst(gstNumber);
    } else {
      setState({ ...state, businessName: '' });
    }
  }, [gstNumber]);

  useEffect(() => {
    if (panNumber?.length === 10 && panNumber === panNumber.toUpperCase()) {
      validatePan(panNumber);
    } else {
      setState({ ...state, name: '' });
    }
  }, [panNumber]);

  useEffect(() => {
    if (ifsc?.length === 11 && ifsc === ifsc.toUpperCase()) {
      validateIfsc(ifsc);
    } else {
      setState({
        ...state,
        bankName: '',
        branchName: '',
      });
    }
  }, [ifsc]);

  const handleResetValue = (data) => {
    const newForm = [...form];
    const withInvoice = newForm.map((ele) => {
      if (ele.id === 'documents') {
        return {
          ...ele,
          fileName: data?.documents[0]?.fileName,
          fileId: data?.documents[0]?.id,
          files: [...data?.documents],
        };
      }
      return { ...ele };
    });

    setForm([...withInvoice]);
    setState({
      venderId: data?.id,
      gstNumber: data?.gstNumber || '',
      businessName: data?.businessName || '',
      mobile: data?.mobile || '',
      email: data?.email || '',
      panCard: data?.panCard || '',
      name: data?.name || '',
      accountNumber: data?.accountNumber || '',
      ifsc: data?.ifsc || '',
      bankName: data?.bankName || '',
      branchName: data?.branchName || '',
    });
    setUpdateModal(true);
  };

  const columnData = useMemo(
    () => [
      {
        Header: 'Id',
        accessor: 'id',
        Cell: ({ row, value }: any) => (
          <div
            className="cursor-pointer whitespace-nowrap hover:underline"
            onClick={() => {
              setShowUpdateModal(row?.original);
            }}
          >
            {value || '---'}
          </div>
        ),
      },
      {
        Header: 'Business Name',
        accessor: 'businessName',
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
        Header: 'Name',
        accessor: 'name',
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
        Header: 'GST',
        accessor: 'gstNumber',
        Cell: ({ value }: any) => (
          <div className="whitespace-nowrap">{value || '---'}</div>
        ),
      },
      {
        Header: 'PAN',
        accessor: 'panCard',
        Cell: ({ value }: any) => (
          <div className="whitespace-nowrap">{value || '---'}</div>
        ),
      },
      {
        Header: 'Mobile',
        accessor: 'mobile',
        Cell: ({ value }: any) => (
          <div className="whitespace-nowrap">{value || '---'}</div>
        ),
      },
      {
        Header: 'Email',
        accessor: 'email',
        Cell: ({ value }: any) => (
          <div className="whitespace-nowrap">{value || '---'}</div>
        ),
      },
      {
        Header: 'Status',
        accessor: 'status',
        Cell: ({ value }: any) => (
          <div className="whitespace-nowrap">{value || '---'}</div>
        ),
      },
      {
        Header: 'Action',
        accessor: 'action',
        Cell: ({ row }: any) => (
          <div className="whitespace-nowrap">
            <Image
              src={EditIcon}
              alt="update"
              className="cursor-pointer"
              onClick={() => handleResetValue(row?.original)}
            />
          </div>
        ),
      },
    ],
    []
  );

  const fetchData = async (page: number, size: number, query: string) => {
    if (!router.isReady) return;
    const url = attachParams(VenderApis?.SEARCH_VENDER, {
      userId: router?.query?.userId || localStorage.getItem('id'),
      page,
      size,
      query,
      sort: 'creationDate,AESC',
    });
    const resData = await FetchApi(url.href, 'GET', {
      Authorization: `Bearer ${localStorage.getItem('token')}`,
    });

    if (resData?.message) {
      throw Error(resData?.message);
    }

    return resData;
  };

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

    if (id === 'documents') {
      const formData = new FormData();
      formData.append('file', e?.target?.files[0]);
      formData.append('docType', 'VENDOR_DOCUMENT');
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
            if (ele.id === 'documents') {
              return {
                ...ele,
                fileName: jsonRes?.payload?.name,
                fileId: jsonRes?.payload?.id,
                files: [...ele.files, newFile],
              };
            }
            return { ...ele };
          });

          setForm([...withInvoice]);
        } catch (e) {}
      }

      return;
    }
    if (id === 'panCard' || id === 'gstNumber' || id === 'ifsc') {
      setState((prevState) => ({ ...prevState, [id]: value.toUpperCase() }));
      return;
    }
    setState((prevState) => ({ ...prevState, [id]: value }));
  };

  useEffect(() => {
    if (state) {
      Object.entries(state).forEach(([name, value]: any) =>
        setValue(name, value)
      );
    }
  }, [setValue, state]);

  const createNewVendor = async (data: any) => {
    setModalLoader(true);
    const newForm = [...form];
    const docId = newForm.find((ele) => ele.id === 'documents')?.fileId;
    const files = newForm.find((ele) => ele.id === 'documents')?.files;
    try {
      if (!docId) {
        toast.success('Please Upload Documents');
        return;
      }
      const body = {
        userId: router.query.userId || localStorage.getItem('id'),
        name: data?.name || state?.name || '',
        panCard: data?.panCard,
        mobile: data?.mobile,
        gstNumber: data?.gstNumber,
        documents: [
          {
            id: files?.[0]?.id,
            fileName: files?.[0]?.fileName,
            url: files?.[0]?.url,
            relativeUrl: files?.[0]?.relativeUrl,
          },
        ],
        accountNumber: data?.accountNumber || '',
        ifsc: data?.ifsc || '',
        bankName: state?.bankName || '',
        branchName: state?.branchName || '',
        businessName: data?.businessName || state?.businessName || '',
        email: data?.email,
      };

      const res = await FetchApi(
        VenderApis?.CREATE_VENDER,
        'POST',
        {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
        body
      );
      if (res?.errorMessage) toast.error(res?.errorMessage);
      if (res?.payload) {
        setPage(0);
        refetch();
        setShowAddInvoice(false);
        toast.success('Vendor added successfully');
        setState(addVendorState);
        setForm(AddVendorFormConstant);
      }
    } catch (err) {
    } finally {
      setModalLoader(false);
    }
  };

  const updateVendor = async (data: any) => {
    setModalLoader(true);
    const newForm = [...form];
    const docId = newForm.find((ele) => ele.id === 'documents')?.fileId;
    const files = newForm.find((ele) => ele.id === 'documents')?.files;
    try {
      if (!docId) {
        toast.success('Please Upload Documents');
        return;
      }
      const body = {
        userId: router.query.userId || localStorage.getItem('id'),
        name: data?.name || state?.name || '',
        panCard: data?.panCard,
        mobile: data?.mobile,
        gstNumber: data?.gstNumber,
        documents: [
          {
            id: files?.[0]?.id,
            fileName: files?.[0]?.fileName,
            url: files?.[0]?.url,
            relativeUrl: files?.[0]?.relativeUrl,
          },
        ],
        businessName: data?.businessName || state?.businessName || '',
        accountNumber: data?.accountNumber || '',
        ifsc: data?.ifsc || '',
        bankName: data?.bankName || '',
        branchName: data?.branchName || '',
        email: data?.email,
      };

      const res = await FetchApi(
        `${VenderApis?.CREATE_VENDER}/${data?.venderId}`,
        'PATCH',
        {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
        body
      );
      if (res?.errorMessage) toast.error(res?.errorMessage);
      if (res?.payload) {
        setPage(0);
        refetch();
        setUpdateModal(false);
        toast.success('Vendor updated successfully');
        setState(addVendorState);
        setForm(AddVendorFormConstant);
      }
    } catch (err) {
    } finally {
      setModalLoader(false);
    }
  };

  async function getRes() {
    const newForm = [...form];
    const withInvoice = newForm.map((ele) => {
      if (ele.id === 'documents') {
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
    const docId = newForm.find((ele) => ele.id === 'documents')?.fileId;
    if (router?.query?.userId || localStorage.getItem('id')) {
      const stepUrl = attachParams(APICONSTANT.DELETEDOCS, {
        id: docId,
        uid: router?.query?.userId || localStorage.getItem('id'),
      });

      sendDeleteReq?.(stepUrl.href, 'DELETE', null, getRes);
    }
  };

  useEffect(() => {
    if (cookies?.role?.includes('ROLE_ROLE_USER')) {
      setCanUpdate(true);
    }
  }, []);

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
            ctaText="Add Vendor"
            position={true}
            className={'w-48'}
            onClick={() => setShowAddInvoice(true)}
          />
        </div>
        <Table
          columns={columnData}
          setPageIndex={setPage}
          loading={invoicesDataLoading || isInvoicesDataFetching}
          data={invoicesData?.payload?.content || []}
          pageCount={invoicesData?.payload?.totalPages}
          totalElements={invoicesData?.payload?.totalElements}
          isError={isErrorInvoicesData}
          totalData={invoicesData?.payload?.content}
          manualPage={page}
          searchHandle={searchHandle}
          selectedEntery={entries}
          setSelectedEntry={setEntries}
        />
        {showAddInvoice && (
          <CommonModal
            setModal={() => {
              setShowAddInvoice(false);
              setState(addVendorState);
              setForm(AddVendorFormConstant);
            }}
            heading="Add New Vendor"
            width="50%"
            minHeight="72%"
          >
            {modalLoader ? (
              <div className="flex h-48 items-center justify-center">
                <Loader />
              </div>
            ) : (
              <CommonFormWrapper
                register={register}
                handleSubmit={handleSubmit}
                errors={errors}
                formObject={form}
                btnName="Add New Vendor"
                stateData={state}
                onChange={handleFormChange}
                submitForm={createNewVendor}
                deleteHandeler={handleDelete}
              />
            )}
          </CommonModal>
        )}
        {updateModal && (
          <CommonModal
            setModal={() => {
              setUpdateModal(false);
              setState(addVendorState);
              setForm(AddVendorFormConstant);
            }}
            heading="Update Vendor"
            width="50%"
            minHeight="50%"
          >
            {modalLoader ? (
              <div className="flex h-48 items-center justify-center">
                <Loader />
              </div>
            ) : (
              <CommonFormWrapper
                register={register}
                handleSubmit={handleSubmit}
                errors={errors}
                formObject={form}
                btnName="Update"
                stateData={state}
                onChange={handleFormChange}
                submitForm={updateVendor}
                deleteHandeler={handleDelete}
              />
            )}
          </CommonModal>
        )}
      </div>

      {showUpdateModal && (
        <CommonModal
          setModal={toggleUpdateModal}
          heading="Update Vendor"
          width="1000px"
          minHeight="566px"
        >
          <UpdateVendor
            canUpdate={canUpdate}
            rowData={showUpdateModal}
            setModal={toggleUpdateModal}
            refetch={refetch}
          />
        </CommonModal>
      )}
    </div>
  );
};

export default Vendor;

export const getServerSideProps: GetServerSideProps = async (context) => {
  return redirectIfNoToken(context);
};
