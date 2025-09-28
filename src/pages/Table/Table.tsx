import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { DataTable } from '../../components/DataTable/DataTable';
import { EditModal } from '../../components/EditModal/EditModal';
import { localStorage } from '../../utils/localStorage';
import { FormData, Column } from '../../types';
import { Plus, Trash2, CreditCard as Edit, RefreshCw } from 'lucide-react';

export function TablePage() {
  const [data, setData] = useState<FormData[]>([]);
  const [selectedRows, setSelectedRows] = useState<FormData[]>([]);
  const [loading, setLoading] = useState(true);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<FormData | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      // Simulate loading delay
      await new Promise(resolve => setTimeout(resolve, 500));
      const entries = localStorage.getData();
      setData(entries);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = () => {
    loadData();
  };

  const handleDeleteSelected = () => {
    if (selectedRows.length === 0) return;

    const confirmDelete = window.confirm(
      `Are you sure you want to delete ${selectedRows.length} entry(ies)? This action cannot be undone.`
    );

    if (confirmDelete) {
      selectedRows.forEach(row => {
        localStorage.deleteEntry(row.id);
      });
      loadData();
      setSelectedRows([]);
    }
  };

  const handleRowSelect = (selected: FormData[]) => {
    setSelectedRows(selected);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const columns: Column<FormData>[] = [
    {
      key: 'name',
      title: 'Name',
      dataIndex: 'name',
      sortable: true,
      width: '200px',
      render: (value: string, record: FormData) => (
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
            <span className="text-blue-600 font-medium text-sm">
              {value.charAt(0).toUpperCase()}
            </span>
          </div>
          <div>
            <div className="font-medium text-gray-900">{value}</div>
            <div className="text-sm text-gray-500">{record.email}</div>
          </div>
        </div>
      ),
    },
    {
      key: 'company',
      title: 'Company',
      dataIndex: 'company',
      sortable: true,
      width: '180px',
      render: (value: string, record: FormData) => (
        <div>
          <div className="font-medium text-gray-900">{value}</div>
          <div className="text-sm text-gray-500">{record.department}</div>
        </div>
      ),
    },
    {
      key: 'role',
      title: 'Role',
      dataIndex: 'role',
      sortable: true,
      width: '150px',
    },
    {
      key: 'phone',
      title: 'Phone',
      dataIndex: 'phone',
      sortable: false,
      width: '140px',
    },
    {
      key: 'status',
      title: 'Status',
      dataIndex: 'status',
      sortable: true,
      width: '120px',
      render: (value: string) => (
        <span
          className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
            value === 'active'
              ? 'bg-green-100 text-green-800'
              : 'bg-red-100 text-red-800'
          }`}
        >
          {value === 'active' ? 'Active' : 'Inactive'}
        </span>
      ),
    },
    {
      key: 'createdAt',
      title: 'Created',
      dataIndex: 'createdAt',
      sortable: true,
      width: '140px',
      render: (value: string) => (
        <span className="text-sm text-gray-600">{formatDate(value)}</span>
      ),
    },
  ];

  const handleEdit = (record: FormData) => {
    setEditingRecord(record);
    setEditModalOpen(true);
  };

  const handleSaveEdit = (updatedData: FormData) => {
    localStorage.updateEntry(updatedData.id, updatedData);
    loadData();
    setEditModalOpen(false);
    setEditingRecord(null);
  };

  const handleCloseEdit = () => {
    setEditModalOpen(false);
    setEditingRecord(null);
  };

  const handleDelete = (record: FormData) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete ${record.name}? This action cannot be undone.`
    );

    if (confirmDelete) {
      localStorage.deleteEntry(record.id);
      loadData();
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-300">Database Entries</h2>
            <p className="text-sm text-gray-600 dark:text-gray-100 mt-1">
              Manage and view all database entries
            </p>
          </div>
          
          <div className="flex items-center space-x-3">
            <button
              onClick={handleRefresh}
              disabled={loading}
              className="flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 transition-colors"
            >
              <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
            
            <Link
              to="/form"
              className="flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Entry
            </Link>
          </div>
        </div>

        {/* Selection Actions */}
        {selectedRows.length > 0 && (
          <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-center justify-between">
              <span className="text-sm text-blue-800">
                {selectedRows.length} entry(ies) selected
              </span>
              <button
                onClick={handleDeleteSelected}
                className="flex items-center px-3 py-1.5 text-sm font-medium text-red-700 bg-red-100 border border-red-200 rounded hover:bg-red-200 focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors"
              >
                <Trash2 className="w-4 h-4 mr-1" />
                Delete Selected
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Data Table */}
      <div className="bg-gray-100 dark:bg-gray-600 rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <DataTable
          data={data}
          columns={columns}
          loading={loading}
          selectable={true}
          multiSelect={true}
          onRowSelect={handleRowSelect}
          onEdit={handleEdit}
          onDelete={handleDelete}
          emptyMessage="No entries found. Add your first entry to get started."
          pageSize={8}
        />
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gray-100 dark:bg-gray-700 rounded-lg shadow-sm p-6">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Plus className="w-6 h-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-300">Total Entries</h3>
              <p className="text-2xl font-semibold text-gray-900 dark:text-gray-100">{data.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-gray-100 dark:bg-gray-700 rounded-lg shadow-sm p-6">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <div className="w-6 h-6 bg-green-600 rounded-full" />
            </div>
            <div className="ml-4">
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-300">Active</h3>
              <p className="text-2xl font-semibold text-gray-900 dark:text-gray-100">
                {data.filter(item => item.status === 'active').length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-gray-100 dark:bg-gray-700 rounded-lg shadow-sm p-6">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <div className="w-6 h-6 bg-red-600 rounded-full" />
            </div>
            <div className="ml-4">
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-300">Inactive</h3>
              <p className="text-2xl font-semibold text-gray-900 dark:text-gray-100">
                {data.filter(item => item.status === 'inactive').length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Modal */}
      <EditModal
        isOpen={editModalOpen}
        onClose={handleCloseEdit}
        onSave={handleSaveEdit}
        data={editingRecord}
      />
    </div>
  );
}