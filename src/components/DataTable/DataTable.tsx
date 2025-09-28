import React, { useState, useMemo } from 'react';
import { ChevronUp, ChevronDown, CreditCard as Edit, Trash2, Loader2 } from 'lucide-react';

export interface Column<T> {
  key: string;
  title: string;
  dataIndex: keyof T;
  sortable?: boolean;
}

export interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  loading?: boolean;
  selectable?: boolean;
  onRowSelect?: (selectedRows: T[]) => void;
  onEdit?: (item: T) => void;
  onDelete?: (item: T) => void;
}

export function DataTable<T extends Record<string, any>>({
  data,
  columns,
  loading = false,
  selectable = false,
  onRowSelect,
  onEdit,
  onDelete,
}: DataTableProps<T>) {
  const [sortConfig, setSortConfig] = useState<{
    key: keyof T | null;
    direction: 'asc' | 'desc';
  }>({ key: null, direction: 'asc' });
  const [selectedRows, setSelectedRows] = useState<T[]>([]);

  const sortedData = useMemo(() => {
    if (!sortConfig.key) return data;

    return [...data].sort((a, b) => {
      const aValue = a[sortConfig.key!];
      const bValue = b[sortConfig.key!];

      if (aValue < bValue) {
        return sortConfig.direction === 'asc' ? -1 : 1;
      }
      if (aValue > bValue) {
        return sortConfig.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });
  }, [data, sortConfig]);

  const handleSort = (key: keyof T) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc',
    }));
  };

  const handleRowSelect = (row: T, checked: boolean) => {
    const newSelectedRows = checked
      ? [...selectedRows, row]
      : selectedRows.filter(selectedRow => selectedRow !== row);
    
    setSelectedRows(newSelectedRows);
    onRowSelect?.(newSelectedRows);
  };

  const handleSelectAll = (checked: boolean) => {
    const newSelectedRows = checked ? [...data] : [];
    setSelectedRows(newSelectedRows);
    onRowSelect?.(newSelectedRows);
  };

  const isRowSelected = (row: T) => {
    return selectedRows.some(selectedRow => selectedRow === row);
  };

  if (loading) {
    return (
      <div 
        className="flex items-center justify-center py-12"
        role="status"
        aria-label="Loading table data"
      >
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
        <span className="ml-2 text-gray-600">Loading...</span>
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div 
        className="text-center py-12 text-gray-500"
        role="status"
        aria-label="No data available"
      >
        <p className="text-lg font-medium">No data available</p>
        <p className="text-sm mt-1">There are no records to display</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table 
        className="min-w-full bg-white dark:bg-gray-800 rounded-lg shadow-sm"
        role="table"
        aria-label="Data table"
      >
        <thead className="bg-gray-50 dark:bg-gray-700">
          <tr role="row">
            {selectable && (
              <th 
                className="px-6 py-3 text-left"
                role="columnheader"
                aria-label="Select all rows"
              >
                <input
                  type="checkbox"
                  checked={selectedRows.length === data.length && data.length > 0}
                  onChange={(e) => handleSelectAll(e.target.checked)}
                  className="
                    w-4 h-4 rounded 
                    border-gray-300 dark:border-gray-600 
                    bg-white dark:bg-gray-800
                    text-blue-600 dark:text-blue-400
                    focus:ring-blue-500 dark:focus:ring-blue-400
                    checked:bg-blue-600 dark:checked:bg-blue-500
                  "
                  aria-label="Select all rows"
                />
              </th>
            )}
            {columns.map((column) => (
              <th
                key={column.key}
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider"
                role="columnheader"
                aria-sort={
                  sortConfig.key === column.dataIndex
                    ? sortConfig.direction === 'asc'
                      ? 'ascending'
                      : 'descending'
                    : 'none'
                }
              >
                {column.sortable ? (
                  <button
                    onClick={() => handleSort(column.dataIndex)}
                    className="flex items-center space-x-1 hover:text-gray-700 focus:outline-none focus:text-gray-700"
                    aria-label={`Sort by ${column.title}`}
                  >
                    <span>{column.title}</span>
                    {sortConfig.key === column.dataIndex ? (
                      sortConfig.direction === 'asc' ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )
                    ) : (
                      <div className="w-4 h-4" />
                    )}
                  </button>
                ) : (
                  column.title
                )}
              </th>
            ))}
            {(onEdit || onDelete) && (
              <th 
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider"
                role="columnheader"
                aria-label="Actions"
              >
                Actions
              </th>
            )}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200 dark:bg-gray-700 dark:divide-gray-300">
          {sortedData.map((row, index) => (
            <tr 
              key={index} 
              className={`dark:bg-gray-500 hover:bg-gray-50 dark:hover:bg-gray-500 ${isRowSelected(row) ? 'bg-blue-50 dark:hover:bg-gray-600' : ''}`}
              role="row"
            >
              {selectable && (
                <td className="px-6 py-4" role="gridcell">
                  <input
                    type="checkbox"
                    checked={isRowSelected(row)}
                    onChange={(e) => handleRowSelect(row, e.target.checked)}
                    className="
                      w-4 h-4 rounded 
                      border-gray-300 dark:border-gray-600 
                      bg-white dark:bg-gray-800
                      text-blue-600 dark:text-blue-400
                      focus:ring-blue-500 dark:focus:ring-blue-400
                      checked:bg-blue-600 dark:checked:bg-blue-500
                    "
                    aria-label={`Select row ${index + 1}`}
                  />
                </td>
              )}
              {columns.map((column) => (
                <td 
                  key={column.key} 
                  className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100"
                  role="gridcell"
                >
                  {String(row[column.dataIndex] || '')}
                </td>
              ))}
              {(onEdit || onDelete) && (
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium" role="gridcell">
                  <div className="flex items-center space-x-2">
                    {onEdit && (
                      <button
                        onClick={() => onEdit(row)}
                        className="text-blue-600 hover:text-blue-800 transition-colors p-1 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                        title="Edit entry"
                        aria-label={`Edit row ${index + 1}`}
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                    )}
                    {onDelete && (
                      <button
                        onClick={() => onDelete(row)}
                        className="text-red-600 hover:text-red-800 transition-colors p-1 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
                        title="Delete entry"
                        aria-label={`Delete row ${index + 1}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}