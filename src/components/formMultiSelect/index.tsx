import React from 'react';
import { default as MultiSelect } from 'react-select';

const FormMultiSelect = (props) => {
  const {
    register,
    setValue,
    trigger,
    item,
    errors,
    getValues,
    disable,
    errorFields,
    watch,
  } = props;

  const val = getValues();
  const value = watch(item?.id);

  return (
    <div className={item?.className || ''}>
      <div
        className={`relative flex w-full rounded-lg border bg-white-0 text-base text-black outline-none ${
          errorFields ? 'border-[#FF0000]' : 'border-gray-100'
        } ${item?.disabled ? 'opacity-80' : ''}`}
      >
        <div className={`flex w-full flex-col justify-center px-3 pt-1`}>
          <span
            className={`text-xxs text-gray-c7 ${
              val[item?.id]?.length>0?'block' : 'hidden'
            }`}
          >
            {item?.placeholder}
            {item?.form?.required && <span className="text-red-100"> *</span>}
          </span>

          <MultiSelect
            options={item.selectProps || []}
            placeholder={item?.placeholder || 'Select options...'}
            isMulti
            isDisabled={disable}
            name={item?.id}
            {...register(item?.id, { ...item?.form })}
            onChange={(selectedOptions) => {
              const selectedValues = selectedOptions?.map((option) => option);
              setValue(item?.id, selectedValues);
              trigger(item?.id);
            }}
            value={val[item?.id]}
            styles={{
              control: (base) => ({
                ...base,
                minHeight: 30,
                maxHeight: 35,
                overflowX: 'auto',
                overflowY: 'auto',
                display: 'flex',
                alignItems: 'center',
                border: 'none',
                boxShadow: 'none',
                backgroundColor: 'transparent',
              }),
              valueContainer: (base) => ({
                ...base,
                overflowX: 'auto',
                overflowY: 'auto',
                scrollbarWidth: 'none',
                msOverflowStyle: 'none',
                alignItems: 'center',
              }),
              multiValue: (base) => ({
                ...base,
                backgroundColor: '#f0f0f0',
              }),
              multiValueLabel: (base) => ({
                ...base,
                fontSize: 9,
                width: '100%',
                overflow: 'auto',
                textOverflow: 'auto',
                whiteSpace: 'nowrap',
              }),
              multiValueRemove: (base) => ({
                ...base,
                cursor: 'pointer',
              }),
              indicatorsContainer: (base) => ({
                ...base,
                height: 30,
                alignItems: 'center',
              }),
              dropdownIndicator: (base) => ({
                ...base,
                // padding: 4,
              }),
              menuPortal: (base) => ({
                ...base,
                zIndex: 9999,
              }),
              placeholder: (base) => ({
                ...base,
                fontSize: 13,
                color: 'gray',
              }),
            }}
            menuPortalTarget={document.body}
            menuPosition="absolute"
          />
        </div>
      </div>

      <div className="pt-1 text-xs text-red-100">
        {errors?.[item.id]?.message}
      </div>
    </div>
  );
};

export default FormMultiSelect;
