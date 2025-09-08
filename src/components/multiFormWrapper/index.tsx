/* eslint-disable no-nested-ternary */
import React from 'react';

import { FormInput } from '@/components/formInput';

import ReactAsyncSelect from '../asyncSelect';
import CityAutocompleteInput from '../cityAutocompleteInput';
import FormMultiSelect from '../formMultiSelect';
import { FormTextArea } from '../inputTextarea';
import MultiSelectWithSearch from '../multiSelectWithSearch';
import Select, { SelectUncontrolled } from '../select';
import StateAutocompleteInput from '../stateAutocomplete';

const MultiFormWrapper = (props) => {
  const {
    formObject,
    onChange,
    stateData,
    register,
    errors,
    companyType,
    disable,
    controlledSelect = true,
    setValue,

    onClick,
    getValues,
    trigger,

    optionsList,
    watch,
    isChecked,
    control,
  } = props;
  return (
    <>
      {formObject?.map((item, index) => {
        const errorById = !!errors[item.id];

        if (item.inputType === 'select') {
          return (
            <div
              key={index}
              className={`${
                item.span === 'one'
                  ? 'col-span-6'
                  : item.span === 'two'
                  ? 'col-span-3'
                  : 'col-span-2'
              }`}
            >
              {controlledSelect ? (
                <Select
                  register={register}
                  {...item}
                  onChange={onChange}
                  stateData={stateData}
                  errors={errors}
                  errorFields={errorById}
                  // selectTagOptions={companyType}
                  companyType={companyType}
                  disable={disable}
                  onClick={onClick}
                  addOn={item?.addOn}
                  addInputId={item?.id}
                  optionsList={optionsList}
                  attType={item?.attType}
                />
              ) : (
                <SelectUncontrolled
                  register={register}
                  {...item}
                  errors={errors}
                  errorFields={errorById}
                  companyType={companyType}
                  disable={disable}
                />
              )}
            </div>
          );
        }

        if (item.inputType === 'multiSelect') {
          return (
            <div
              key={item.id}
              className={`${
                item.span === 'one'
                  ? 'col-span-6'
                  : item.span === 'two'
                  ? 'col-span-3'
                  : 'col-span-2'
              }`}
            >
              <FormMultiSelect
                key={index}
                register={register}
                setValue={setValue}
                getValues={getValues}
                disable={disable}
                trigger={trigger}
                item={item}
                errors={errors}
              />
            </div>
          );
        }
        if (
          item.inputType === 'multiSelectWithSearch' &&
          trigger &&
          setValue &&
          control
        ) {
          return (
            <div key={index} className={item?.span || 'col-span-2'}>
              <MultiSelectWithSearch
                url={item?.url}
                {...item}
                register={register}
                setValue={setValue}
                getValues={getValues}
                errors={errors}
                control={control}
                trigger={trigger}
              />
            </div>
          );
        }
        if (item.inputType === 'asyncSelect' && setValue) {
          return (
            <div
              key={index}
              className={`${
                item.span === 'one'
                  ? 'col-span-6'
                  : item.span === 'two'
                  ? 'col-span-3'
                  : 'col-span-2'
              }`}
            >
              <ReactAsyncSelect
                key={index}
                register={register}
                setValue={setValue}
                // url={url}
                {...item}
                errors={errors}
                control={control}
                trigger={trigger}
              />
            </div>
          );
        }
        if (item.inputType === 'asyncSelect' && setValue) {
          return (
            <div
              key={index}
              className={`${
                item.span === 'one'
                  ? 'col-span-6'
                  : item.span === 'two'
                  ? 'col-span-3'
                  : 'col-span-2'
              }`}
            >
              <ReactAsyncSelect
                key={index}
                register={register}
                setValue={setValue}
                // url={url}
                {...item}
                errors={errors}
                control={control}
                trigger={trigger}
              />
            </div>
          );
        }
        if (item.inputType === 'stateAutoComplete') {
          return (
            <div
              key={index}
              className="col-span-4"

            >
              <div>
                <label
                  htmlFor="states"
                  className="block text-sm font-semibold text-black-10"
                >
                  {item?.label}
                </label>
                <StateAutocompleteInput
                  name="states"
                  control={control}
                  setValue={setValue}
                  disable={disable}
                  {...item}
                />
              </div>
            </div>
          );
        }
        if (item?.inputType === 'cityAutoComplete') {
          return (
            <div className="col-span-4" key={index}>
              <label
                htmlFor="cities"
                className="block text-sm font-semibold text-black-10"
              >
                {item?.label}
              </label>
              <CityAutocompleteInput
                name="cities"
                {...item}
                control={control}
                setValue={setValue}
                disable={disable}

              />
            </div>
          );
        }
        if (item.type === 'textarea') {
          return (
            <div
              key={item.id}
              className={`${
                item.span === 'one'
                  ? 'col-span-6'
                  : item.span === 'two'
                  ? 'col-span-3'
                  : item.span === 'three'
                  ? 'col-span-4'
                  : 'col-span-2'
              }`}
            >
              <FormTextArea
                key={index}
                register={register}
                {...item}
                onChange={onChange}
                stateData={stateData}
                errors={errors}
                errorFields={errorById}
                disable={disable}
              />
            </div>
          );
        }

        return (
          <div
            key={item.id}
            className={`${
              item.span === 'one'
                ? 'col-span-6'
                : item.span === 'two'
                ? 'col-span-3'
                : 'col-span-2'
            }`}
          >
            <FormInput
              key={index}
              register={register}
              {...item}
              onChange={onChange}
              stateData={stateData}
              errors={errors}
              errorFields={errorById}
              getValues={getValues}
              disable={disable}
              watch={watch}
            />
          </div>
        );
      })}
    </>
  );
};

export default MultiFormWrapper;
