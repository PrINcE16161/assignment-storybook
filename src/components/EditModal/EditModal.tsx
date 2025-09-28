import React, { useState, useEffect } from 'react';
import { X, Save } from 'lucide-react';
import { InputField } from '../InputField/InputField';
import { FormData } from '../../types';

interface EditModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: FormData) => void;
  data: FormData | null;
}

export function EditModal({ isOpen, onClose, onSave, data }: EditModalProps) {
  const [formData, setFormData] = useState<FormData>({
    id: '',
    name: '',
    email: '',
    phone: '',
    company: '',
    role: '',
    department: '',
    status: 'active',
    createdAt: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (data) {
      setFormData(data);
    }
  }, [data]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    }

    if (!formData.company.trim()) {
      newErrors.company = 'Company is required';
    }

    if (!formData.role.trim()) {
      newErrors.role = 'Role is required';
    }

    if (!formData.department.trim()) {
      newErrors.department = 'Department is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field: keyof FormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData(prev => ({
      ...prev,
      [field]: e.target.value,
    }));

    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: '',
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      onSave(formData);
      onClose();
    } catch (error) {
      console.error('Error updating entry:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setErrors({});
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-modal-title"
    >
      <div className="bg-white dark:bg-gray-700 rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 id="edit-modal-title" className="text-xl font-semibold text-gray-900 dark:text-gray-300">
            Edit Entry
          </h2>
          <button
            onClick={handleClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <InputField
                label="Full Name"
                placeholder="Enter full name"
                value={formData.name}
                onChange={handleInputChange('name')}
                invalid={!!errors.name}
                errorMessage={errors.name}
                required
                showClear
                aria-describedby={errors.name ? 'name-error' : undefined}
              />
            </div>

            <InputField
              label="Email Address"
              type="email"
              placeholder="Enter email address"
              value={formData.email}
              onChange={handleInputChange('email')}
              invalid={!!errors.email}
              errorMessage={errors.email}
              required
              showClear
              aria-describedby={errors.email ? 'email-error' : undefined}
            />

            <InputField
              label="Phone Number"
              type="tel"
              placeholder="Enter phone number"
              value={formData.phone}
              onChange={handleInputChange('phone')}
              invalid={!!errors.phone}
              errorMessage={errors.phone}
              required
              showClear
              aria-describedby={errors.phone ? 'phone-error' : undefined}
            />

            <InputField
              label="Company"
              placeholder="Enter company name"
              value={formData.company}
              onChange={handleInputChange('company')}
              invalid={!!errors.company}
              errorMessage={errors.company}
              required
              showClear
              aria-describedby={errors.company ? 'company-error' : undefined}
            />

            <InputField
              label="Role"
              placeholder="Enter job role"
              value={formData.role}
              onChange={handleInputChange('role')}
              invalid={!!errors.role}
              errorMessage={errors.role}
              required
              showClear
              aria-describedby={errors.role ? 'role-error' : undefined}
            />

            <InputField
              label="Department"
              placeholder="Enter department"
              value={formData.department}
              onChange={handleInputChange('department')}
              invalid={!!errors.department}
              errorMessage={errors.department}
              required
              showClear
              aria-describedby={errors.department ? 'department-error' : undefined}
            />

            <div>
              <label htmlFor="status" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Status <span className="text-red-500">*</span>
              </label>
              <select
                id="status"
                value={formData.status}
                onChange={handleInputChange('status')}
                className="
                    w-full px-4 py-3 border-2 rounded-lg
                    border-gray-300 dark:border-gray-600
                    bg-white dark:bg-gray-800
                    text-gray-900 dark:text-gray-100
                    focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none
                    transition-colors
                "
                aria-label="Select status"
                >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                </select>
            </div>
          </div>

          <div className="flex items-center justify-end space-x-4 pt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={handleClose}
              disabled={isSubmitting}
              className="px-6 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              aria-label="Cancel editing"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center px-6 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              aria-label="Save changes"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 mr-2 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  Save Changes
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}