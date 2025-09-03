import moment from 'moment';
import { useEffect, useMemo, useState } from 'react';
import { useCookies } from 'react-cookie';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

import { VOUCHER_ORDER } from '@/utils/APIConstant';
import {
  CookieNames,
  CreateNewVoucherReq,
  VoucherReqStates,
} from '@/utils/constants';
import FetchApi from '@/utils/FetchApi';
import { dateIntoISO } from '@/utils/helper';

import Button from '../Button';
import CommonModal from '../commonModal';
import FormWrapper from '../formWrapper';
import IndeterminateCheckbox from '../indeterminateCheckbox';
import Table from '../Table';

interface Param {
  categoryId: string;
  status: '';
}

interface CreateSupplierPropsType {
  refetchOrderData: () => void;
}
const NewRequest = ({
  setModal,
  refetchOrderData,
}: CreateSupplierPropsType) => {
  const [cookies] = useCookies(CookieNames);
  const [data, setData] = useState<any[]>([]);
  const [formData, setFormData] = useState(VoucherReqStates);
  const [loader, setLoader] = useState(false);
  const [grandTotal, setGrandTotal] = useState(0);
  const [selectedRowsId, setSelectedRowsId] = useState([]);
  const {
    register,
    handleSubmit,
    setValue,
    clearErrors,
    control,
    setError,
    trigger,
    getValues,
    watch,
    formState: { errors },
  } = useForm();

  const [form, setForm] = useState(CreateNewVoucherReq);
  const category = watch('category');
  useEffect(() => {
    if (category?.value) {
      setValue('sku', '');
      const newFrom = [...CreateNewVoucherReq];
      // const targetObj = newFrom?.find((item) => item?.id === 'sku');
      // if (targetObj) {
      //   // targetObj.params = [
      //   //   { categoryId: category?.value },
      //   //   { status: 'Active' },
      //   // ];
      //   targetObj.url = SKU_SEARCH;
      //   targetObj.disabled = false;
      //   targetObj.selectedList = data?.map((ele) => ele?.sku?.value);
      // }
      setForm(newFrom);
    }
  }, [category?.value]);
  // console.log(getValues())
  // const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  //   console.log(e.target);
  //   setFormData({ ...formData, [e.target.id]: e.target.value });
  // };
  useEffect(() => {
    if (Object.keys(formData).length > 0) {
      Object.entries(formData).forEach(([name, value]: any) =>
        setValue(name, value)
      );
    }
  }, []);

  const onAdd = () => {
    setData([
      ...data,
      {
        // ...formData,
        // ...{
        //   category: {
        //     label: getValues()?.category?.label,
        //     value: getValues()?.category?.value,
        //   },
        // },
        ...{
          sku: {
            label: getValues()?.sku?.label,
            value: getValues()?.sku?.id,
          },
        },
        denomination: getValues()?.denomination,
        quantity: getValues()?.quantity,
        id: Date.now(),
        date: moment(getValues()?.expDate)?.format('DD-MM-YYYY'),
        total:
          Object.keys(getValues()).length > 0 &&
          getValues().denomination * getValues().quantity,
      },
    ]);
    setFormData(VoucherReqStates);
    setValue('sku', '');
    setValue('category', '');
    setValue('denomination', '');
    setValue('quantity', '');
    setValue('expDate', '');
  };
  const onRemove = (id: number) => {
    const newData = data?.filter((ele) => ele?.id !== id);
    setData(newData);
  };
  // table
  const columnData = useMemo(
    () => [
      {
        accessor: 'selection',
        Header: ({ getToggleAllRowsSelectedProps }) => (
          <div className="flex items-center gap-1 text-xs">
            <IndeterminateCheckbox {...getToggleAllRowsSelectedProps()} />
            <label htmlFor="withPin">With pin</label>
          </div>
        ),

        Cell: ({ row, value }) => (
          <div className="flex items-center gap-1 text-xs">
            <IndeterminateCheckbox {...row.getToggleRowSelectedProps()} />
            <label htmlFor="withPin">With pin</label>
          </div>
        ),
      },
      {
        Header: 'Exp. Date',
        accessor: 'date',
        Cell: ({ value }: any) => (
          <div className="whitespace-nowrap">{value ?? '---'}</div>
        ),
      },
      // {
      //   Header: 'Category',
      //   accessor: 'category',
      //   Cell: ({ value }: any) => (
      //     <div className="w-44 truncate whitespace-nowrap">
      //       {value?.label || '---'}
      //     </div>
      //   ),
      // },
      {
        Header: 'Voucher',
        accessor: 'sku',
        Cell: ({ value }: any) => (
          <div className="group relative whitespace-nowrap">
            <div className="pointer-events-none w-44 overflow-hidden truncate">
              {value?.label}
            </div>
            <div className="absolute left-0 top-[-10px] z-50 -ml-2 hidden rounded border border-gray-300 bg-white-200 p-2  group-hover:block">
              {value?.label || '---'}
            </div>
          </div>
        ),
      },
      {
        Header: 'Denomination',
        accessor: 'denomination',
        Cell: ({ value }: any) => (
          <div className="w-44 truncate whitespace-nowrap">
            {value ?? '---'}
          </div>
        ),
      },
      {
        Header: 'Quantity',
        accessor: 'quantity',
        Cell: ({ value }: any) => (
          <div className="whitespace-nowrap">{value ?? '---'}</div>
        ),
      },
      {
        Header: 'Total',
        accessor: 'total',
        Cell: ({ row }: any) => (
          <div className="whitespace-nowrap">{row.original.total}</div>
        ),
      },
      {
        Header: '',
        accessor: 'action',
        Cell: ({ row }: any) => (
          <div
            onClick={() => onRemove(row?.original?.id)}
            className="cursor-pointer text-xl font-semibold text-red-100"
            title="Delete row"
          >
            ✕
          </div>
        ),
      },
    ],
    [data]
  );
  useEffect(() => {
    if (data?.length > 0) {
      const total = data.reduce((acc, curr) => acc + Number(curr.total), 0);
      setGrandTotal(total);
    }
  }, [data]);
  const onSubmit = async () => {
    setLoader(true);
    const body = data?.map((item) => {
      return {
        sku: item?.sku?.value,
        denomination: Number(item?.denomination),
        quantity: Number(item?.quantity),
        expiryDate: dateIntoISO(item?.date),
        withPin: !!selectedRowsId?.map((ele) => ele?.id).includes(item?.id),
      };
    });
    try {
      const resData = await FetchApi(
        VOUCHER_ORDER,
        'POST',
        {
          Authorization: `Bearer ${cookies?.token}`,
          orgId: cookies?.orgId || '',
        },
        body
      );
      if (resData?.payload) {
        toast.success('Created!');
        setFormData(VoucherReqStates);
        refetchOrderData();
        setLoader(false);
        setModal(false);
      } else if (resData?.errorMessage) {
        toast.error(resData?.errorMessage);
        setLoader(false);
      }
    } catch {
      setLoader(false);
    }
  };
  return (
    <CommonModal
      setModal={setModal}
      heading="New Order"
      width="74%"
      height="max-h-[90%] h-full !p-6"
      loader={loader}
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (Object.keys(errors).length === 0) {
            handleSubmit(onAdd)(e);
          }
        }}
      >
        <div className="mt-4 flex justify-between">
          <FormWrapper
            form={form}
            watch={watch}
            stateData={formData}
            // onChange={handleFormChange}
            register={register}
            errors={errors}
            setValue={setValue}
            control={control}
            trigger={trigger}
            hidebtn={true}
            getValues={getValues}
            wrapperCols={'grid-cols-5'}
          />

          <div className="">
            <Button
              btnName={'Add'}
              btnType={'primary'}
              type="submit"
              className="rounded-lg !py-[10px] px-6"
            />
          </div>
        </div>
      </form>

      {data?.length > 0 && (
        <Table
          columns={columnData}
          data={data || []}
          hideSearch={true}
          hide={true}
          hideDownload={true}
          setSelectedRowsId={setSelectedRowsId}
          setSelectedDataId={setSelectedRowsId}
          selectedDataId={selectedRowsId}
          autoResetSelectedRows={false}
        />
      )}
      <div className="mt-8 flex justify-end">
        <div className="mb-6 flex gap-2 rounded-md bg-green-50 px-24 py-4 text-center font-semibold text-green-600">
          <h1>Grand total:</h1>
          <h2>{grandTotal}</h2>
        </div>
      </div>
      {data?.length > 0 && (
        <div className="mt-8 flex w-full justify-end">
          <Button
            btnName="Submit"
            btnType="primary"
            type="button"
            onClick={() => onSubmit()}
            className="!w-fit rounded-lg px-10"
          />
        </div>
      )}
    </CommonModal>
  );
};

export default NewRequest;
