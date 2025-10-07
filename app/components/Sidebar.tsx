'use client';

import { useState } from 'react';
import { Home, BarChart3, Users, Settings, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

import Link from 'next/link';

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
  activeSection: string;
  onSectionChange: (section: string) => void;
}

export default function Sidebar({ isOpen, onToggle, activeSection, onSectionChange }: SidebarProps) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <>
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 transition-transform duration-200 ease-in-out`}>
        <div className="flex items-center justify-between p-4 border-b">
          <h1 className="text-xl font-bold text-gray-800">Admin Panel</h1>
          <Button variant="ghost" size="sm" onClick={onToggle} className="md:hidden">
            <X className="h-5 w-5" />
          </Button>
        </div>
        <nav className="mt-6 px-4">
          {navItems.map((item) => (
            <Link
              key={item.id}
              href="#"
              className={`flex items-center px-4 py-2 text-gray-700 rounded-lg mb-2 transition-colors ${activeSection === item.id ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`}
              onClick={(e) => {
                e.preventDefault();
                onSectionChange(item.id);
              }}
            >
              <item.icon className="h-5 w-5 mr-3" />
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
      {!isOpen && (
        <Button
          variant="ghost"
          size="sm"
          onClick={onToggle}
          className="fixed top-4 left-4 z-50 md:hidden"
        >
          <Menu className="h-5 w-5" />
        </Button>
      )}
    </>
  );
}
