'use client';

import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import StatCard from './components/StatCard';
import DataTable from './components/DataTable';
import { Users, BarChart3, Settings, Home } from 'lucide-react';

const mockStats = [
  { title: 'Total Users', value: '12,345', change: '+23%', icon: Users, color: 'text-blue-600' },
  { title: 'Revenue', value: '$45,678', change: '+12%', icon: BarChart3, color: 'text-green-600' },
  { title: 'Orders', value: '1,234', change: '-5%', icon: Home, color: 'text-purple-600' },
  { title: 'Conversion', value: '3.2%', change: '+1.2%', icon: Settings, color: 'text-orange-600' },
];

const mockUsers = [
  { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'Active' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User', status: 'Inactive' },
  { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'Moderator', status: 'Active' },
];

export default function Dashboard() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activeSection, setActiveSection] = useState('dashboard');

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar isOpen={isSidebarOpen} onToggle={() => setIsSidebarOpen(!isSidebarOpen)} activeSection={activeSection} onSectionChange={setActiveSection} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header onSidebarToggle={() => setIsSidebarOpen(!isSidebarOpen)} />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-6">
          {activeSection === 'dashboard' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {mockStats.map((stat, index) => (
                  <StatCard key={index} {...stat} />
                ))}
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-lg shadow p-6">
                  <h2 className="text-xl font-semibold mb-4">Analytics Chart</h2>
                  <div className="h-64 bg-gray-200 rounded flex items-center justify-center">
                    <span className="text-gray-500">Chart Placeholder (e.g., Revenue over time)</span>
                  </div>
                </div>
                <DataTable data={mockUsers} />
              </div>
            </div>
          )}
          {activeSection === 'analytics' && (
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-semibold mb-4">Analytics</h2>
              <p>Detailed analytics content here.</p>
            </div>
          )}
          {activeSection === 'users' && (
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-semibold mb-4">Users Management</h2>
              <DataTable data={mockUsers} />
            </div>
          )}
          {activeSection === 'settings' && (
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-semibold mb-4">Settings</h2>
              <p>Settings content here.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
