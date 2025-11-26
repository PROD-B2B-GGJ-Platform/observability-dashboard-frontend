import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Services from './pages/Services';
import Logs from './pages/Logs';
import Metrics from './pages/Metrics';
import Traces from './pages/Traces';
import Alerts from './pages/Alerts';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <div className="min-h-screen bg-gray-50">
          <nav className="bg-white shadow-sm border-b">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between h-16">
                <div className="flex space-x-8">
                  <a href="/" className="inline-flex items-center px-1 pt-1 text-gray-900 font-medium">
                    Observability Dashboard
                  </a>
                  <a href="/services" className="inline-flex items-center px-1 pt-1 text-gray-500 hover:text-gray-900">
                    Services
                  </a>
                  <a href="/logs" className="inline-flex items-center px-1 pt-1 text-gray-500 hover:text-gray-900">
                    Logs
                  </a>
                  <a href="/metrics" className="inline-flex items-center px-1 pt-1 text-gray-500 hover:text-gray-900">
                    Metrics
                  </a>
                  <a href="/traces" className="inline-flex items-center px-1 pt-1 text-gray-500 hover:text-gray-900">
                    Traces
                  </a>
                  <a href="/alerts" className="inline-flex items-center px-1 pt-1 text-gray-500 hover:text-gray-900">
                    Alerts
                  </a>
                </div>
              </div>
            </div>
          </nav>
          
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/services" element={<Services />} />
            <Route path="/logs" element={<Logs />} />
            <Route path="/metrics" element={<Metrics />} />
            <Route path="/traces" element={<Traces />} />
            <Route path="/alerts" element={<Alerts />} />
          </Routes>
        </div>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;

