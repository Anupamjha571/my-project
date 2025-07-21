/* eslint-disable no-nested-ternary */
import React from 'react';

import { FormInput } from '@/components/formInput';

import ReactAsyncSelect from '../asyncSelect';
import FormMultiSelect from '../formMultiSelect';
import { FormTextArea } from '../inputTextarea';
import Select, { SelectUncontrolled } from '../select';
import MultiSelectWithSearch from '../multiSelectWithSearch';
import StateAutocompleteInput from '../stateAutocomplete';
import CityAutocompleteInput from '../cityAutocompleteInput';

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
    selectedStates,
    setSelectedStates,
    selectedCities,
    setSelectedCities,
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
            <div className={item?.span || 'col-span-2'}>
              <MultiSelectWithSearch
                key={index}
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
              // className={`${item?.className} ${
              //   item.span === 'one'
              //     ? 'col-span-6'
              //     : item.span === 'two'
              //     ? 'col-span-3'
              //     : 'col-span-2'
              // }`}
            >
              <div>
                <label
                  htmlFor="states"
                  className="block text-sm font-semibold text-black"
                >
                  {item?.label}
                </label>
                <StateAutocompleteInput
                  name="states"
                  control={control}
                  setValue={setValue}
                  selectedStates={selectedStates}
                  setSelectedStates={setSelectedStates}
                />
              </div>
            </div>
          );
        }
        if (item?.inputType === 'cityAutocomplete') {
          return (
            <div className="col-span-4">
              <label
                htmlFor="cities"
                className="block text-sm font-semibold text-black"
              >
                {item?.label}
              </label>
              <CityAutocompleteInput
                name="cities"
                control={control}
                setValue={setValue}
                selectedCities={selectedCities}
                setSelectedCities={setSelectedCities}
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
