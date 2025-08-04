import 'react-responsive-pagination/themes/classic.css';

import type { FC } from 'react';
import React from 'react';
import ResponsivePagination from 'react-responsive-pagination';

interface TablePaginationType {
  pageCount: number;
  activePage: number;
  totalElements: number;
  itemsPerPage: number;
  onPageChange: (n: number) => void;
}

const TablePagination: FC<TablePaginationType> = ({
  pageCount,
  totalElements,
  activePage,
  itemsPerPage,
  onPageChange,
  numberOfElements,
  paginationClassName,
}: TablePaginationType) => {
  const startItem =
    activePage *
      (activePage + 1 === pageCount ? itemsPerPage : numberOfElements) +
    1;
  const endItem = Math.min(
    (activePage + 1) *
      (activePage + 1 === pageCount ? itemsPerPage : numberOfElements),
    totalElements
  );

  const handlePageClick = (event) => {
    onPageChange(event - 1);
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-y-2 ">
      <div
        className={`text-base font-medium text-gray-0 ${paginationClassName}`}
      >
        Showing {`${startItem} to ${endItem} of ${totalElements}`} entries
      </div>{' '}
      <div className="flex w-1/4 justify-end">
        <ResponsivePagination
          total={pageCount}
          current={activePage + 1}
          onPageChange={(page) => handlePageClick(page)}
          className="m-0 flex w-fit list-none justify-between pl-0"
          activeItemClassName={`h-6 min-w-[1.5rem] !w-fit rounded-full flex justify-center item-center  mx-1   border border-blue-900 !text-white-0`}
          pageItemClassName="mx-1"
          navClassName={`font-bold`}
          previousLabel={activePage === 0 ? ' ' : 'Previous'}
          nextLabel={activePage + 1 === pageCount ? ' ' : 'Next'}
        />
      </div>
    </div>
  );
};

export default TablePagination;
