import React, { useState, useMemo } from 'react';
import PropTypes from 'prop-types';
import { SearchBar } from './SearchBar';
import { EmptyState } from './EmptyState';
import { ChevronLeftIcon, ChevronRightIcon, ChevronDownIcon } from './icons';

const SORT_ASC = 'ascending';
const SORT_DESC = 'descending';

export function DataTable({
  columns = [],
  data = [],
  loading = false,
  emptyMessage = 'No records found',
  searchable = false,
  searchPlaceholder = 'Search...',
  actions,
  pageSize: initialPageSize = 10,
  onPageChange,
  totalItems: externalTotal,
  currentPage: externalPage,
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortKey, setSortKey] = useState(null);
  const [sortDir, setSortDir] = useState(SORT_ASC);
  const [internalPage, setInternalPage] = useState(1);
  const [internalPageSize, setInternalPageSize] = useState(initialPageSize);

  const isExternalPagination = externalPage !== undefined && externalPage !== null;
  const currentPage = isExternalPagination ? externalPage : internalPage;
  const pageSize = internalPageSize;

  const filteredData = useMemo(() => {
    if (!searchTerm) return data;
    const lower = searchTerm.toLowerCase();
    return data.filter((row) =>
      columns.some((col) => {
        const val = row[col.key];
        return val !== null && val !== undefined && String(val).toLowerCase().includes(lower);
      })
    );
  }, [data, searchTerm, columns]);

  const sortedData = useMemo(() => {
    if (!sortKey) return filteredData;
    return [...filteredData].sort((a, b) => {
      const aVal = a[sortKey];
      const bVal = b[sortKey];
      if (aVal === bVal) return 0;
      if (aVal === null || aVal === undefined) return 1;
      if (bVal === null || bVal === undefined) return -1;
      const cmp = String(aVal).localeCompare(String(bVal), undefined, { numeric: true });
      return sortDir === SORT_ASC ? cmp : -cmp;
    });
  }, [filteredData, sortKey, sortDir]);

  const totalItems = isExternalPagination
    ? (externalTotal ?? sortedData.length)
    : sortedData.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedData = isExternalPagination
    ? sortedData
    : sortedData.slice((safePage - 1) * pageSize, safePage * pageSize);

  const startItem = totalItems === 0 ? 0 : (safePage - 1) * pageSize + 1;
  const endItem = Math.min(safePage * pageSize, totalItems);

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortDir((prev) => (prev === SORT_ASC ? SORT_DESC : SORT_ASC));
    } else {
      setSortKey(key);
      setSortDir(SORT_ASC);
    }
  };

  const goToPage = (page) => {
    if (isExternalPagination && onPageChange) {
      onPageChange(page);
    } else {
      setInternalPage(page);
    }
  };

  const handlePageSizeChange = (e) => {
    const newSize = Number(e.target.value);
    setInternalPageSize(newSize);
    goToPage(1);
  };

  if (loading) {
    return (
      <div className="w-full">
        {searchable && (
          <div className="mb-4">
            <SearchBar placeholder={searchPlaceholder} className="max-w-xs" />
          </div>
        )}
        <div className="overflow-x-auto rounded-card border border-neutral-200">
          <table className="w-full">
            <thead>
              <tr className="border-b border-neutral-200 bg-neutral-50">
                {columns.map((col) => (
                  <th
                    key={col.key}
                    scope="col"
                    className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-neutral-500"
                  >
                    {col.label}
                  </th>
                ))}
                {actions && (
                  <th
                    scope="col"
                    className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-neutral-500"
                  >
                    Actions
                  </th>
                )}
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: 5 }).map((_, i) => (
                <tr key={i} className="border-b border-neutral-100">
                  {columns.map((col) => (
                    <td key={col.key} className="px-4 py-3">
                      <div className="h-4 w-3/4 animate-pulse rounded bg-neutral-200" />
                    </td>
                  ))}
                  {actions && (
                    <td className="px-4 py-3 text-right">
                      <div className="ml-auto h-4 w-16 animate-pulse rounded bg-neutral-200" />
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (paginatedData.length === 0 && !searchTerm) {
    return (
      <div className="w-full">
        {searchable && (
          <div className="mb-4">
            <SearchBar
              value={searchTerm}
              onChange={setSearchTerm}
              placeholder={searchPlaceholder}
              className="max-w-xs"
            />
          </div>
        )}
        <EmptyState title={emptyMessage} description="There are no records to display." />
      </div>
    );
  }

  if (paginatedData.length === 0 && searchTerm) {
    return (
      <div className="w-full">
        {searchable && (
          <div className="mb-4">
            <SearchBar
              value={searchTerm}
              onChange={setSearchTerm}
              placeholder={searchPlaceholder}
              className="max-w-xs"
            />
          </div>
        )}
        <EmptyState
          title="No matching results"
          description={`No records match "${searchTerm}". Try a different search term.`}
          actionLabel="Clear search"
          onAction={() => setSearchTerm('')}
        />
      </div>
    );
  }

  return (
    <div className="w-full">
      {searchable && (
        <div className="mb-4">
          <SearchBar
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder={searchPlaceholder}
            className="max-w-xs"
          />
        </div>
      )}

      <div className="overflow-x-auto rounded-card border border-neutral-200">
        <table className="w-full">
          <thead>
            <tr className="border-b border-neutral-200 bg-neutral-50">
              {columns.map((col) => (
                <th
                  key={col.key}
                  scope="col"
                  aria-sort={
                    col.sortable && sortKey === col.key ? sortDir : undefined
                  }
                  className={`px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-neutral-500 ${
                    col.sortable ? 'cursor-pointer select-none hover:text-neutral-700' : ''
                  }`}
                  onClick={col.sortable ? () => handleSort(col.key) : undefined}
                >
                  <span className="inline-flex items-center gap-1">
                    {col.label}
                    {col.sortable && sortKey === col.key && (
                      <ChevronDownIcon
                        className={`h-3.5 w-3.5 transition-transform duration-150 ${
                          sortDir === SORT_ASC ? '' : 'rotate-180'
                        }`}
                      />
                    )}
                  </span>
                </th>
              ))}
              {actions && (
                <th
                  scope="col"
                  className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-neutral-500"
                >
                  Actions
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((row, rowIndex) => (
              <tr
                key={row.id ?? rowIndex}
                className="border-b border-neutral-100 transition-colors duration-100 hover:bg-neutral-50"
              >
                {columns.map((col) => (
                  <td key={col.key} className="px-4 py-3 text-sm text-neutral-700">
                    {col.render ? col.render(row[col.key], row) : row[col.key]}
                  </td>
                ))}
                {actions && (
                  <td className="px-4 py-3 text-right text-sm">
                    {actions(row)}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex flex-col items-center justify-between gap-3 sm:flex-row">
        <div className="flex items-center gap-2 text-sm text-neutral-600">
          <span>
            Showing {startItem}-{endItem} of {totalItems}
          </span>
          <span className="text-neutral-300">|</span>
          <label htmlFor="page-size-select" className="sr-only">
            Rows per page
          </label>
          <select
            id="page-size-select"
            value={pageSize}
            onChange={handlePageSizeChange}
            className="rounded-md border border-neutral-300 bg-white px-2 py-1 text-sm text-neutral-700 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/30"
          >
            <option value={10}>10 / page</option>
            <option value={25}>25 / page</option>
            <option value={50}>50 / page</option>
          </select>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => goToPage(safePage - 1)}
            disabled={safePage <= 1}
            className="rounded-lg p-1.5 text-neutral-500 transition-colors duration-150 hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-40 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-1"
            aria-label="Previous page"
          >
            <ChevronLeftIcon className="h-4 w-4" />
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1)
            .filter((page) => {
              if (totalPages <= 7) return true;
              if (page === 1 || page === totalPages) return true;
              if (Math.abs(page - safePage) <= 1) return true;
              return false;
            })
            .reduce((acc, page, idx, arr) => {
              if (idx > 0 && page - arr[idx - 1] > 1) {
                acc.push('ellipsis-' + page);
              }
              acc.push(page);
              return acc;
            }, [])
            .map((item) => {
              if (typeof item === 'string') {
                return (
                  <span key={item} className="px-1 text-neutral-400">
                    &hellip;
                  </span>
                );
              }
              return (
                <button
                  key={item}
                  onClick={() => goToPage(item)}
                  aria-current={item === safePage ? 'page' : undefined}
                  className={`min-w-[2rem] rounded-lg px-2 py-1 text-sm font-medium transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-1 ${
                    item === safePage
                      ? 'bg-primary-600 text-white'
                      : 'text-neutral-600 hover:bg-neutral-100'
                  }`}
                >
                  {item}
                </button>
              );
            })}

          <button
            onClick={() => goToPage(safePage + 1)}
            disabled={safePage >= totalPages}
            className="rounded-lg p-1.5 text-neutral-500 transition-colors duration-150 hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-40 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-1"
            aria-label="Next page"
          >
            <ChevronRightIcon className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

DataTable.propTypes = {
  columns: PropTypes.arrayOf(
    PropTypes.shape({
      key: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      sortable: PropTypes.bool,
      render: PropTypes.func,
    })
  ).isRequired,
  data: PropTypes.array.isRequired,
  loading: PropTypes.bool,
  emptyMessage: PropTypes.string,
  searchable: PropTypes.bool,
  searchPlaceholder: PropTypes.string,
  actions: PropTypes.func,
  pageSize: PropTypes.number,
  onPageChange: PropTypes.func,
  totalItems: PropTypes.number,
  currentPage: PropTypes.number,
};
