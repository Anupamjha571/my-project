import Select from 'react-select';

import Option from '@/components/multiSelectOption';

const MultiSelect = (props: {
  columnData: any;
  setColumnData?: any;
  selectedColumns: any;
  setSelectedColumns: any;
  placeholder: string;
  selectAll?: boolean;
  isDisabled?: boolean;
}) => {
  const {
    columnData,
    setColumnData,
    placeholder,
    selectedColumns,
    setSelectedColumns,
    selectAll = false,
    setId,
    isDisabled,
  } = props;

  // useEffect(() => {
  //   const selectedOptions = getValueAndLabel(columnData)?.filter(
  //     (option: { value: any }) =>
  //       columnData.some(
  //         (column: { show: any; accessor: any }) =>
  //           column.show && column.accessor === option.value
  //       )
  //   );
  //   setSelectedColumns(selectedOptions);
  // }, []);
  const allVal =
    columnData?.length === 0 ||
    columnData?.every((ele) => typeof ele === 'object')
      ? columnData
      : columnData?.map((ele) => {
          return { label: ele, value: ele };
        });

  const handleMultiSelect = (selectedOptions) => {
    if (selectAll || setId) {
      if (
        selectedOptions &&
        selectedOptions?.some((ele) => ele.value === 'select all')
      ) {
        setSelectedColumns([...allVal]);
      } else {
        setSelectedColumns([...selectedOptions]);
      }
    } else {
      setSelectedColumns([...selectedOptions]);

      const selectedAccessors = selectedOptions.map(({ value }) => value);
      const updatedColumnData = columnData.map((column: { accessor: any }) => {
        if (selectedAccessors.includes(column.accessor)) {
          return { ...column, show: true };
        }
        if ('show' in column) {
          return { ...column, show: false };
        }
        return column;
      });
      setColumnData(updatedColumnData);
    }
  };

  const selectAllOption = { label: 'Select All', value: 'select all' };
  const options = selectAll ? [selectAllOption, ...allVal] : [...allVal];
  return (
    <Select
      menuPortalTarget={document.body}
      menuPosition="fixed"
      menuPlacement="auto"
      placeholder={placeholder || <div>Select columns</div>}
      options={options}
      isDisabled={isDisabled}
      onChange={handleMultiSelect}
      isMulti
      closeMenuOnSelect={false}
      hideSelectedOptions={false}
      components={{
        Option,
      }}
      value={selectedColumns}
      styles={{
        control: (base) => ({
          ...base,
          minHeight: 30,
          borderColor: '#808080',
        }),
        menuPortal: (provided, state) => ({
          ...provided,
          zIndex: 9999,
        }),
        option: (styles, { isFocused, isSelected, isDisabled }) => {
          return {
            ...styles,
            color: isSelected ? '#FFFFFF' : '#000',
            ':active': {
              ...styles[':active'],
              backgroundColor: !isDisabled
                ? isSelected
                  ? '#000'
                  : '#0A4492'
                : undefined,
            },
          };
        },
      }}
    />
  );
};

export default MultiSelect;
