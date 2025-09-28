import { FormData } from '../types';

const STORAGE_KEY = 'dashboard-data';

export const localStorage = {
  getData: (): FormData[] => {
    try {
      const data = window.localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : getSampleData();
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return getSampleData();
    }
  },

  saveData: (data: FormData[]): void => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
      console.error('Error writing to localStorage:', error);
    }
  },

  addEntry: (entry: Omit<FormData, 'id' | 'createdAt'>): FormData => {
    const newEntry: FormData = {
      ...entry,
      id: generateId(),
      createdAt: new Date().toISOString(),
    };

    const currentData = localStorage.getData();
    const updatedData = [newEntry, ...currentData];
    localStorage.saveData(updatedData);
    return newEntry;
  },

  updateEntry: (id: string, updates: Partial<FormData>): FormData | null => {
    const currentData = localStorage.getData();
    const index = currentData.findIndex(item => item.id === id);
    
    if (index === -1) return null;

    const updatedEntry = { ...currentData[index], ...updates };
    currentData[index] = updatedEntry;
    localStorage.saveData(currentData);
    return updatedEntry;
  },

  deleteEntry: (id: string): boolean => {
    const currentData = localStorage.getData();
    const filteredData = currentData.filter(item => item.id !== id);
    
    if (filteredData.length === currentData.length) return false;
    
    localStorage.saveData(filteredData);
    return true;
  },

  clearAll: (): void => {
    window.localStorage.removeItem(STORAGE_KEY);
  }
};

function generateId(): string {
  return Math.random().toString(36).substr(2, 9) + Date.now().toString(36);
}

function getSampleData(): FormData[] {
  return [
    {
      id: '1',
      name: 'John Smith',
      email: 'john.smith@example.com',
      phone: '+1 (555) 123-4567',
      company: 'Tech Solutions Inc',
      role: 'Senior Developer',
      department: 'Engineering',
      status: 'active',
      createdAt: '2024-01-15T10:30:00Z'
    },
    {
      id: '2',
      name: 'Sarah Johnson',
      email: 'sarah.johnson@example.com',
      phone: '+1 (555) 234-5678',
      company: 'Design Studio',
      role: 'UI/UX Designer',
      department: 'Design',
      status: 'active',
      createdAt: '2024-01-14T14:22:00Z'
    },
    {
      id: '3',
      name: 'Michael Brown',
      email: 'michael.brown@example.com',
      phone: '+1 (555) 345-6789',
      company: 'Marketing Pro',
      role: 'Marketing Manager',
      department: 'Marketing',
      status: 'inactive',
      createdAt: '2024-01-13T09:15:00Z'
    }
  ];
}