// import { DataOptions } from '@/utils/constants';
// import SearchInput from '../input';
// import TablePagination from '@/components/tablePagination';
import { useRouter } from 'next/router';
// import Papa from 'papaparse';
import type { FC } from 'react';
import React, { useEffect } from 'react';
import {
  useFilters,
  usePagination,
  useRowSelect,
  useSortBy,
  useTable,
} from 'react-table';

import Button from '@/components/Button';
import Loader from '@/components/loader';

// import TextSelect from '@/components/select';
// import DownloadIcon from '@/public/download.svg';
import SearchInput from './searchInput';
import TablePagination from './TablePagination';

interface TableProps {
  columns: {
    Header: string;
    accessor?: string;
    cell?: () => JSX.Element;
  }[];
  data: any;
  totalData?: any;
  loading?: boolean;
  pageCount?: number;
  totalElements?: number;
  setPageIndex?: React.Dispatch<React.SetStateAction<number>>;
  isError?: boolean;
  hiddenColumns?: string[];
  manualPage?: any;
  searchHandle?: () => void;
  setSelectedData?: React.Dispatch<React.SetStateAction<string>>;
  selectedData?: number;
  hide?: boolean;
  toggleColumn?: () => void;
  showToggleColumn?: boolean;
  setSelectedDataId?: React.Dispatch<React.SetStateAction<string[]>>;
  isFilter?: boolean;
  showTableSearch?: boolean;
  headerAlignment?: string;
  selectedDataId?: string;
  filterOptions?: (
    | { label: string; value: string }
    | { label: string; value: boolean }
  )[];
  selectedFilter?: string | boolean;
  numberOfElements?: number;
  searchPlaceholder?: string;
  className?: string;
  thClassName?: string;
  tdClassName?: string;
  paginationClassName?: string;
  handleFilterChange?: any;
  tableMaxHight?: string;
  autoResetSelectedRows?: boolean;
}

const Table: FC<TableProps> = ({
  columns,
  data,
  loading,
  pageCount: controlledPageCount,
  totalElements = 0,
  setPageIndex,
  manualPage,
  isError,
  hiddenColumns = [],
  searchHandle,
  setSelectedData,
  selectedData,
  hide,
  totalData,
  toggleColumn,
  showToggleColumn,
  setSelectedDataId,
  selectedDataId,
  isFilter = false,
  filterOptions,
  handleFilterChange,
  selectedFilter,
  showTableSearch = true,
  numberOfElements,
  searchPlaceholder,
  className,
  thClassName,
  tdClassName,
  paginationClassName,
  headerAlignment,
  tableMaxHight,
  autoResetSelectedRows,
}: TableProps) => {
  const router = useRouter();
  const currentDate = new Date();
  const day = currentDate.getDate();
  const month = currentDate.getMonth() + 1;
  const year = currentDate.getFullYear();

  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    prepareRow,
    page,
    gotoPage,
    state: { pageSize },
    setHiddenColumns,
    selectedFlatRows,
  } = useTable(
    {
      columns,
      data,
      manualPagination: true,
      pageCount: controlledPageCount,
      autoResetSelectedRows: autoResetSelectedRows || false,
    },
    useFilters,
    useSortBy,
    usePagination,
    useRowSelect
  );

  useEffect(() => {
    if (hiddenColumns?.length > 0) {
      setHiddenColumns(hiddenColumns);
    }
  }, [hiddenColumns]);

  useEffect(() => {
    if (manualPage === 0) {
      (setPageIndex as React.Dispatch<React.SetStateAction<number>>)(0);
      gotoPage(0);
    }
  }, [manualPage]);

  useEffect(() => {
    if (router?.isReady && selectedDataId) {
      const newData = selectedFlatRows?.map((row) => row?.original);
      setSelectedDataId([...newData]);
    }
  }, [router?.isReady, selectedFlatRows?.length]);

  if (isError) {
    return (
      <div className="py-32 text-center text-xl font-medium text-red-100">
        Oops! Something went wrong.
      </div>
    );
  }

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedData(e.target.value);
    if (manualPage !== 0) {
      setPageIndex(0);
      gotoPage(0);
    }
  };

  // function downloadCSV(downloadData: any[], filename: string) {
  //   const csv = Papa.unparse(downloadData);
  //   const blob = new Blob([csv], { type: 'text/csv' });
  //   const url = URL.createObjectURL(blob);
  //   const a = document.createElement('a');
  //   a.href = url;
  //   a.download = filename;
  //   document.body.appendChild(a);
  //   a.click();
  //   URL.revokeObjectURL(url);
  //   document.body.removeChild(a);
  // }

  return (
    <div className="relative pt-4">
      <div
        className={`flex items-center gap-4 rounded-md  border-x border-t ${
          !showTableSearch ? 'hidden' : 'block'
        }`}
      >
        <div className="grow">
          <SearchInput
            placeholder={searchPlaceholder || 'Search....'}
            handleOnChange={(e) => {
              if (manualPage !== 0 && setPageIndex) {
                setPageIndex(0);
                gotoPage(0);
              }
              if(searchHandle){
                searchHandle(e);
              }
            }}
          />
        </div>
        {showToggleColumn && (
          <Button
            btnType="Primary"
            btnName="Column Visibility"
            className="mt-5 bg-slate-900 hover:bg-slate-900"
            onClick={toggleColumn}
          />
        )}
        {/* {isFilter && (
            <TextSelect
              options={filterOptions}
              handleSelectChange={(e) => {
                if (manualPage !== 0) {
                  setPageIndex(0);
                  gotoPage(0);
                }
                handleFilterChange(e);
              }}
              value={selectedFilter}
            />
          )} */}
        {/* <div
            className="border-black mt-5 hidden cursor-pointer rounded border border-solid p-2"
            onClick={() =>
              downloadCSV(
                totalData,
                `${router?.pathname || 'dashboard'}-${day}-${year}-${month}.csv`
              )
            }
          >
            <Image src={DownloadIcon} alt="DownloadIcon" />
          </div> */}
        {/* {!hide && (
            <TextSelect
              placeholder="Status"
              options={DataOptions}
              handleSelectChange={handleSelectChange}
              value={selectedData}
            />
          )} */}
      </div>

      <div className="rounded-b-lg border">
        <div className={`${tableMaxHight} overflow-x-auto overflow-y-scroll`}>
          {loading && (
            <div className="absolute left-2/4 top-2/4 flex items-center justify-center">
              <Loader />
            </div>
          )}
          <table
            {...getTableProps()}
            className={`${className} w-full border-spacing-0 ${
              loading && 'opacity-50'
            }`}
          >
            <thead
              className={`sticky top-0  bg-white-0 shadow-sm ${
                headerAlignment || 'text-left'
              }`}
              style={{ zIndex: 5 }}
            >
              {headerGroups.map((headerGroup, i: number) => (
                <tr {...headerGroup.getHeaderGroupProps()} key={i}>
                  {headerGroup.headers.map((column, index: number) => (
                    <th
                      className={`m-0 whitespace-nowrap border-b border-solid border-[#E7E7E7] px-2 pb-2 pt-4 text-sm font-medium text-[#808080] ${thClassName}`}
                      {...column.getHeaderProps()}
                      key={index}
                    >
                      {column.render('Header')}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody {...getTableBodyProps()}>
              {page.length > 0 && !loading ? (
                page.map((row, i: number) => {
                  prepareRow(row);
                  return (
                    <tr {...row.getRowProps()} key={i}>
                      {row.cells.map((cell, index: number) => (
                        <td
                          className={`${tdClassName} m-0 border-b border-solid border-[#E7E7E7] px-2 py-3 text-[13px] font-medium leading-5 text-black-10`}
                          {...cell.getCellProps()}
                          key={index}
                        >
                          {cell.render('Cell')}
                        </td>
                      ))}
                    </tr>
                  );
                })
              ) : (
                <tr
                  className={
                    router.pathname !== '/customer-order' ? 'h-96' : 'h-24'
                  }
                >
                  {!loading && (
                    <td
                      colSpan={columns.length - (hiddenColumns?.length || 0)}
                      className="text-center text-2xl font-medium text-black-10"
                    >
                      No data found
                    </td>
                  )}
                </tr>
              )}
            </tbody>
          </table>
        </div>
        {controlledPageCount && controlledPageCount > 1 && (
          <div
            className={`z-10 bg-white-0 p-4 pb-1 ${
              loading && 'opacity-50'
            } ${paginationClassName}`}
          >
            <TablePagination
              pageCount={controlledPageCount}
              itemsPerPage={pageSize}
              onPageChange={(pageNum) => {
                setPageIndex(pageNum);
                gotoPage(pageNum);
              }}
              totalElements={totalElements}
              activePage={manualPage}
              numberOfElements={numberOfElements}
              paginationClassName={paginationClassName}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default Table;
