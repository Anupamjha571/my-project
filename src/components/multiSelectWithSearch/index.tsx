// import { useCookies } from 'react-cookie';
import React, { useEffect, useState } from 'react';
import { Controller } from 'react-hook-form';
import Select from 'react-select';
import { toast } from 'react-hot-toast';

import FetchApi from '@/utils/FetchApi';
import { useCookies } from 'react-cookie';
import { CookieNames } from '@/utils/constants';

const MultiSelectWithSearch = ({
  id,
  url,
  optionLabel,
  optionValue,
  errors,
  control,
  trigger,
  label,
  form,
  placeholder,
  getValues,
  selectProps,
  topLabel,
  borderRadius = 8,
  borderColor = '#dadcdd',
}) => {
  const [cookies] = useCookies(CookieNames);
  const getVal = getValues();
  
  const [availableOptions, setAvailableOptions] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  useEffect(() => {
    const fetchOptions = async () => {
      if (!url) return;
      setIsLoading(true);
      try {
        const res = await FetchApi(`${url}?query=${searchQuery}`, 'GET', {
          Authorization: `Bearer ${cookies?.token}`,
        });
        const data = res?.payload?.content;
        const options = data?.map((ele: any) => {
          return {
            label: `${ele[optionLabel]} | ${ele[optionValue]}`,
            value: ele[optionValue],
          };
        });
        setAvailableOptions(options);
      } catch (error: any) {
        toast.error('Error fetching options:', error);
      } finally {
        setIsLoading(false);
      }
    };
    const handler = setTimeout(() => {
      fetchOptions();
    }, 500);

    return () => {
      clearTimeout(handler);
    };
  }, [searchQuery]);
  const handleInputChange = (inputValue: any) => {
    setSearchQuery(inputValue);
  };

  return (
    <div className={`relative w-full`}>
      {topLabel ? (
        <label
          htmlFor={id}
          className="text-black mb-1 block text-xs font-semibold"
        >
          {label} {form?.required && <span className="text-rose-800">*</span>}
        </label>
      ) : (
        <label
          className={`absolute left-3 px-1  transition-all text-gray-1000 bg-white z-10 
${getVal[id]?.length > 0 || searchQuery ? 'text-xxs top-1' : 'hidden'}
`}
        >
          {placeholder}
          {form?.required && <span className="text-red-100"> *</span>}
        </label>
      )}

      <Controller
        name={id}
        control={control}
        rules={{ ...form }}
        render={({ field }) => (
          <Select
            {...field}
            onInputChange={handleInputChange}
            options={url ? availableOptions : selectProps}
            isMulti
            isLoading={url && isLoading}
            placeholder={form?.required ? `${placeholder} *` : placeholder}
            onChange={(selectedOptions) => {
              field.onChange(selectedOptions);
              trigger(id);
            }}
            value={field.value}
            menuPortalTarget={document.body}
            menuPosition="absolute"
            theme={(theme) => ({ ...theme })}
            styles={{
              control: (provided, state) => ({
                ...provided,
                minHeight: topLabel ? 30 : 41,
                maxHeight: topLabel ? 36 : 70,
                overflow: 'auto',
                borderRadius: borderRadius,
                border: `${
                  errors?.[id] ? '#e21616' : borderColor
                } 1px solid !important`,
                borderWidth: 1,
                boxShadow: 'none',
                backgroundColor: 'white',
                ':hover': {
                  border: `1px solid ${errors?.[id] ? '#e21616' : borderColor}`,
                },
                paddingTop: field?.value?.length && !topLabel ? 12 : 0,
              }),
              input: (base) => ({
                ...base,
                fontSize: '13px',
                paddingTop: topLabel ? '0px' : '8px',
              }),
              placeholder: (base) => {
                return {
                  ...base,
                  left: 12,
                  fontSize: 12,
                  fontWeight: 'normal',
                  color: '#636566',
                  zIndex: 1,
                  pointerEvents: 'none',
                };
              },

              valueContainer: (base) => ({
                ...base,
                flexWrap: 'nowrap',
                overflowX: 'auto',
              }),
              multiValue: (base) => ({
                ...base,
                backgroundColor: '#f0f0f0',
                marginRight: 4,
                display: 'flex',
                alignItems: 'center',
                flexShrink: 0,
                maxWidth: 'fit-content',
              }),
              multiValueLabel: (base) => ({
                ...base,
                fontSize: 12,
              }),
              multiValueRemove: (base) => ({
                ...base,
                cursor: 'pointer',
              }),
              option: (styles) => ({
                ...styles,
                fontSize: '12px',
              }),
              menuPortal: (provided) => ({
                ...provided,
                zIndex: 9999,
              }),
            }}
            classNamePrefix={null}
          />
        )}
      />
      {errors?.[id]?.message && (
        <div className="pt-1 text-xs text-red-100">{errors?.[id]?.message}</div>
      )}
    </div>
  );
};

export default MultiSelectWithSearch;
