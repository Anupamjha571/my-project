import type { GetServerSidePropsContext } from 'next';
import React, { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';

import FormWrapper from '@/components/formWrapper';
import MainForDesktop from '@/templates/MainForDesktop';
import { GET_PAGE } from '@/utils/APIConstant';
import { OnBoardingCardBtnClass } from '@/utils/constants';
import { fetchWithAuth } from '@/utils/helper';
import type { FieldsConstantFromApi } from '@/utils/interfaceConstants';
import { attachParams } from '@/utils/urlHelper';

interface OnBoardingProps {
  data: {
    payload: {
      page: {
        heading: {
          title: string;
          subTitle: string;
        };
        fields: FieldsConstantFromApi[];
        name: string;
      };
    };
  };
}

const Onboarding: React.FC<OnBoardingProps> = ({ data }) => {
  console.log(data?.payload);
  const [fields, setFields] = useState([]);
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = useForm();

  const headings = useMemo(
    () => ({
      headerText: data?.payload?.page?.heading?.title,
      subTitle: data?.payload?.page?.heading?.subTitle,
    }),
    [data]
  );

  const renderComponent = () => {
    switch (data?.payload?.page?.name) {
      case 'PROMOTER':
        return '';
      case 'GST':
        return '';
      default:
        return '';
    }
  };

  useEffect(() => {
    const apiFields = data?.payload?.page?.fields;
    console.log({ apiFields });

    if (!fields?.length) return;

    const newArr = apiFields.map(({ label, type, fieldId }) => ({
      label,
      type,
      inputType: type,
      id: fieldId,
      placeholder: label,
      form: { required: `${label} is required` },
      span: 'two',
    }));

    console.log({ newArr });

    // setFields();
  }, [data?.payload?.page?.fields]);

  const submitHandler = (data) => {
    console.log(data);
  };

  return (
    <MainForDesktop title={headings}>
      {renderComponent()}

      <FormWrapper
        btnText={'Proceed'}
        form={fields}
        errors={errors}
        register={register}
        handleSubmit={handleSubmit}
        watch={watch}
        submitHandler={submitHandler}
        setValue={setValue}
        btnClass={`${OnBoardingCardBtnClass} bottom-[11%]`}
        btnDivClass={'h-[7vh]'}
      />
    </MainForDesktop>
  );
};

export default Onboarding;

export async function getServerSideProps(context: GetServerSidePropsContext) {
  const url = attachParams(GET_PAGE, {
    userProfileId: 'user007',
    pageId: '67ce901284388f11fa583f86',
  });

  const data = await fetchWithAuth(url.href, '', context);

  return data;
}
