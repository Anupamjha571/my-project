import Image from 'next/image';
import React from 'react';
import { useCookies } from 'react-cookie';
import { useWatch } from 'react-hook-form';
import { components } from 'react-select';
import AsyncSelect from 'react-select/async';

import LensIcon from '@/public/Lens.svg';
import { CookieNames } from '@/utils/constants';
import FetchApi from '@/utils/FetchApi';
import { attachParams } from '@/utils/urlHelper';

const DropdownIndicator = (props: any) => {
  return (
    <components.DropdownIndicator {...props}>
      <Image src={LensIcon} alt="lens" height={16} />
    </components.DropdownIndicator>
  );
};

interface AsyncSelectInterface {
  id: string;
  placeholder: string;
  form: any;
  labelKey?: string[];
  register: any;
  label: string;
  errors: any;
  disabled?: boolean;
  setValue?: any;
  trigger?: any;
  url?: any;
  margin?: string;
  params?: [];
  filterSelected?: boolean;
  selectedList?: [];
}
const ReactAsyncSelect = ({
  placeholder,
  form,
  register,
  labelKey,
  label,
  errors,
  disabled,
  id,
  control,
  url,
  margin,
  setValue,
  trigger,
  params,
  filterSelected,
  selectedList = [],
  apiFor,
}: AsyncSelectInterface) => {
  const [cookies] = useCookies(CookieNames);
  const selectedValue = useWatch({ control, name: id });

  function getLabels(labelsKey: string[], ele: any): string {
    if (!labelsKey) return '';
    const newLabel = labelsKey?.reduce((acc, curr) => {
      if (ele[curr]) {
        acc += acc ? ` | ${ele[curr]}` : ele[curr];
        return acc;
      }
      return acc;
    }, '');

    return newLabel;
  }
  const fetchData = async (query: string) => {
    const baseParam = {
      query,
    };
    console.log(baseParam);

    if (params && params?.length > 0) {
      params?.forEach((obj: any) => {
        Object.assign(baseParam, obj);
      });
    }

    const anchorUrl = attachParams(url, baseParam);
    const resData = await FetchApi(anchorUrl.href, 'GET', {
      Authorization: `Bearer ${cookies?.token}`,
      orgId: cookies?.orgId || '',
    });
    if (filterSelected && selectedList?.length > 0) {
      const filteredData = resData.payload.content.filter(
        (item: any) => !selectedList?.includes(item?.sku)
      );
      const newData = filteredData?.map((ele: any) => ({
        ...ele,
        label: getLabels(labelKey, ele) || ele?.id,
        value: ele?.id,
      }));

      return newData;
    }
    if (apiFor === 'cartConstraints') {
      const newData = resData?.payload?.sku?.map((ele: any) => {
        // const newLabel = getLabels(labelKey, ele);
        console.log(ele?.sku);
        return { label: `${ele?.name}|${ele?.sku}`, value: ele?.sku };
      });
      return newData;
    }
    if (apiFor === 'cartConstraintsCategory') {
      const newData = resData?.payload?.productCategory?.map((ele: any) => {
        // const newLabel = getLabels(labelKey, ele);

        return { label: ele, value: ele };
      });
      return newData;
    }
    const newData = resData?.payload?.content?.map((ele: any) => {
      const newLabel = getLabels(labelKey, ele);
      return {
        ...ele,
        label: newLabel || ele?.id,
        value: ele?.id,
      };
    });
    return newData;
  };
  return (
    <div className={`w-full ${margin && margin}`}>
      {label && (
        <label className="text-black mb-1 block text-xs font-semibold">
          {label} {form?.required && <span className="text-rose-800">*</span>}
        </label>
      )}
      <AsyncSelect
        // menuPortalTarget={document.body}
        key={`${selectedList?.join(',')}_${
          JSON.stringify(params) || 'default'
        }`}
        loadOptions={fetchData}
        cacheOptions={!params}
        defaultOptions
        components={{ DropdownIndicator }}
        isDisabled={!!disabled}
        placeholder={
          <div className="text-xs font-thin">
            {placeholder || 'Select...'}{' '}
            <span className={`${!form?.required && 'hidden'}`}>*</span>
          </div>
        }
        name={id}
        {...register(id, {
          ...form,
        })}
        value={selectedValue || null}
        onChange={(selectedOptions) => {
          setValue(id, selectedOptions);
          trigger(id);
        }}
        theme={(theme: any) => ({
          ...theme,
        })}
        styles={{
          control: (provided) => ({
            ...provided,
            minHeight: 42,
            borderColor: errors?.[id] ? '#e21616' : '#dadcdd',
            border: errors?.[id] ? '1px' : provided.border,
            borderRadius: '10px',
            ':hover': {
              borderColor: errors?.[id] ? '#e21616' : '#dadcdd',
            },
          }),
          option: (styles) => {
            return {
              ...styles,
              fontSize: '14px',
            };
          },
          menuPortal: (provided) => ({
            ...provided,
            zIndex: 9999,
          }),
        }}
        className={` ${
          errors?.[id]?.message ? 'rounded-lg border border-red-100' : '#dadcdd'
        } text-sm font-medium outline-none ${label && 'w-full'}`}
      />
      <div className="pt-1 text-xs text-red-100">{errors?.[id]?.message}</div>
    </div>
  );
};

export default ReactAsyncSelect;
