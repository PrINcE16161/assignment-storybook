import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { InputField } from '../../components/InputField/InputField';
import { localStorage } from '../../utils/localStorage';
import { CheckCircle, Save } from 'lucide-react';

interface FormPageProps {
  onFormSubmit: () => void;
}

export function FormPage({ onFormSubmit }: FormPageProps) {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    company: '',
    role: '',
    department: '',
    status: 'active' as 'active' | 'inactive',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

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
    } else if (!/^[+]?[(]?[\d\s\-()]{10,}$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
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

  const handleInputChange = (field: keyof typeof formData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData(prev => ({
      ...prev,
      [field]: e.target.value,
    }));

    // Clear error when user starts typing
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
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      localStorage.addEntry(formData);
      
      setShowSuccess(true);
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        password: '',
        company: '',
        role: '',
        department: '',
        status: 'active',
      });

      // Show success message for 2 seconds, then navigate
      setTimeout(() => {
        setShowSuccess(false);
        onFormSubmit();
        navigate('/table');
      }, 2000);

    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      password: '',
      company: '',
      role: '',
      department: '',
      status: 'active',
    });
    setErrors({});
  };

  if (showSuccess) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-8 text-center">
          <div className="flex justify-center mb-4">
            <CheckCircle className="w-16 h-16 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">Success!</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Your entry has been successfully added to the database.
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Redirecting to data table...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">Add New Entry</h2>
          <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
            Fill out the form below to add a new entry to the database
          </p>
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
            />

            <InputField
              label="Password"
              type="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleInputChange('password')}
              invalid={!!errors.password}
              errorMessage={errors.password}
              showPasswordToggle
              required
              showClear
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
            />

            <div className="md:col-span-2">
              <label htmlFor="status" className="block text-sm font-medium text-gray-700 dark:text-gray-100 mb-2">
                Status <span className="text-red-500">*</span>
              </label>
              <select
                id="status"
                value={formData.status}
                onChange={handleInputChange('status')}
                className="w-full px-4 py-3 rounded-lg border-2 outline-none transition-colors
              border-gray-300 bg-white text-gray-900
              focus:ring-2 focus:ring-blue-500 focus:border-blue-500
              dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100
              dark:focus:border-blue-400 dark:focus:ring-blue-400"
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>

          <div className="flex items-center justify-between pt-6 border-t border-gray-200 dark:border-gray-700">
            <button
              type="button"
              onClick={handleReset}
              disabled={isSubmitting}
              className="px-6 py-2 text-sm font-medium text-gray-700 dark:border-gray-300 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Reset Form
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center px-6 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 mr-2 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  Submit Entry
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}