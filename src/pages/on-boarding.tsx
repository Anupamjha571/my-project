import type { GetServerSidePropsContext } from 'next';
import { useRouter } from 'next/router';
import React, { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

import FormWrapper from '@/components/formWrapper';
import DirectorDetails from '@/components/pages/director-details.tsx';
import useNewHttp from '@/hooks/useNewHttp';
import MainForDesktop from '@/templates/MainForDesktop';
import { GET_PAGE, USER_PROFILE_SAVE } from '@/utils/APIConstant';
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
  const router = useRouter();
  const [fields, setFields] = useState([]);
  const [errorSendReq, loader, sendPostRequest] = useNewHttp();
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
    reset,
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
        return <DirectorDetails />;
      case 'GST':
        return '';
      default:
        return '';
    }
  };

  useEffect(() => {
    const apiFields = data?.payload?.page?.fields;

    if (!apiFields?.length) return;

    const newArr = apiFields.map(({ label, type, fieldId }) => ({
      label,
      type,
      inputType: type,
      id: fieldId,
      placeholder: label,
      form: { required: `${label} is required` },
      span: 'two',
    }));

    setFields(newArr);
  }, [data?.payload?.page?.fields]);

  async function getPostRes(data: any) {
    if (data?.payload?.nextPageId) {
      await router.replace({
        pathname: `/on-boarding`,
        query: { pageId: data?.payload?.nextPageId },
      });
      reset();
      toast.success('Details Submitted Successfully');
    }
  }

  const submitHandler = (data) => {
    if (loader) return;
    const body = {
      data,
      pageId: '67ce901284388f11fa583f86',
    };

    sendPostRequest?.(`${USER_PROFILE_SAVE}user007`, 'POST', body, getPostRes);
  };

  return (
    <MainForDesktop title={headings} loader={Boolean(loader)}>
      {renderComponent() ? (
        renderComponent()
      ) : (
        <div className="mt-5">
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
            btnType={'primary'}
            loader={Boolean(loader)}
          />
        </div>
      )}
    </MainForDesktop>
  );
};

export default Onboarding;

export async function getServerSideProps(context: GetServerSidePropsContext) {
  const url = attachParams(GET_PAGE, {
    userProfileId: 'user007',
    pageId: context.query?.pageId,
  });

  const data = await fetchWithAuth(url.href, '', context);

  return data;
}
