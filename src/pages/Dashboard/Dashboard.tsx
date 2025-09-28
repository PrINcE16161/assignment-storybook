import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { FormPage } from '../Form/Form';
import { TablePage } from '../Table/Table';
import { Navigation } from './Navigation';

export function Dashboard() {
  const [currentPage, setCurrentPage] = useState('form');

  return (
    <Router>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-600">
        <Navigation currentPage={currentPage} setCurrentPage={setCurrentPage} />
        
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Navigate to="/form" replace />} />
            <Route 
              path="/form" 
              element={<FormPage onFormSubmit={() => setCurrentPage('table')} />} 
            />
            <Route path="/table" element={<TablePage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}