import React, { useState } from 'react';
import { useCookies } from 'react-cookie';
import { useForm } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import CrossIcon from '@/public/cross-icon.svg';
import Image from 'next/image';
import FormWrapper from '@/components/formWrapper';
import {
  CookieNames,
  CreateProductConst,
  // CreateProductStates,
} from '@/utils/constants';
import FetchApi from '@/utils/FetchApi';
import DirectorDetailsModal from '../director-details-modal';
import { CREATE_VOUCHER_PRODUCT } from '@/utils/APIConstant';

interface ProductProps {
  setModal: () => void;
  refetchProductData: () => void;
}
const CreateProduct: React.FC<ProductProps> = ({
  setModal,
  refetchProductData,
}) => {
  const [cookies] = useCookies(CookieNames);
  const {
    formState: { errors },
    register,
    getValues,
    setValue,
    trigger,
    handleSubmit,
    watch,
    setFocus,
    control,
  } = useForm();
  // const [stateData, setStateData] = useState(CreateProductStates);
  const [loader, setLoader] = useState(false);

  // const handleFormChange = (e) => {
  //   if (e.target.id !== 'categories') {
  //     setStateData({ ...stateData, [e.target.id]: e.target.value });
  //   }
  // };
  // useEffect(() => {
  //   if (!stateData?.categories) {
  //     Object.entries(stateData).forEach(([key, val]) => setValue(key, val));
  //   }
  // }, [stateData]);

  const onSubmit = async (data: any) => {
    setLoader(true);
    const body = {
      sku: data?.sku,
      name: data?.name,
      brand: data?.brandName,
      mrp: data?.mrp,
      category: data?.categories,
      sellingPrice: data?.sellingPrice,
      // description: data?.description || null,
      // min: data?.min,
      // max: data?.max,
      // // categories: data?.categories?.map((cat) => cat?.value),
      // termsAndConditions: data?.termsAndConditions || null,
      // discountType: data?.discountType,
      // discountValue: data?.discountValue,
      // usageLimitPerUser: data?.usageLimitPerUser,
      // startDate: data?.startDate,
      // expiryDate: data?.expiryDate || null,
      // validDaysOfWeek: data?.validDaysOfWeek?.map((d)=> d?.value).join(',') || null,
      // userSegment: data?.userSegment,
      // redemptionMode: data?.redemptionMode,
      // redemptionChannel: data?.redemptionChannel,
      // allowedPaymentModes: data?.allowedPaymentModes?.map((m)=> m?.value).join(',') || null,
    };
    console.log(data);
    try {
      const res = await FetchApi(
        CREATE_VOUCHER_PRODUCT,
        'POST',
        {
          Authorization: `Bearer ${cookies?.token}`,
          orgId: cookies?.orgId || ""
        },
        body
      );
      if (res?.payload) {
        toast.success('Created successfully!');
        refetchProductData();
        setModal();
        // setStateData(CreateProductStates);
      } else {
        toast.error('Something went wrong!');
      }
    } catch (error) {
      toast.error(error);
    } finally {
      setLoader(false);
    }
  };
  return (
    <DirectorDetailsModal
          onClose={()=>setModal()}
          className={
            'max-w-[90vw] p-8  sm:w-[90vw] sm:h-[95vh] sm:max-h-fit'
          }
        >
          <div className="mb-5 flex items-start justify-between gap-24 border-b-2">
              <div className="flex flex-col gap-2">
                <h1 className="text-2xl font-medium text-black-1000">
               Create
                </h1>
              </div>
              <Image
                src={CrossIcon}
                alt="CrossIcon"
                className="cursor-pointer"
                onClick={()=>setModal()}
              />
            </div>
      <FormWrapper
        form={CreateProductConst}
        btnName="Create product"
        // stateData={stateData}
        // onChange={handleFormChange}
        // formBtn={true}
        register={register}
        getValues={getValues}
        setValue={setValue}
        trigger={trigger}
        submitHandler={onSubmit}
        errors={errors}
        watch={watch}
        // cols={4}
        btnType={'primary'}
        btnText={'Create'}
        controlledSelect={true}
        control={control}
        submitForm={onSubmit}
        handleSubmit={handleSubmit}
        setFocus={setFocus}
        // customErrorMessage={errorMessage}
      />
    </DirectorDetailsModal>
  );
};

export default CreateProduct;
