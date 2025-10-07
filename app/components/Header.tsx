'use client';

import { Bell, User, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';

import Link from 'next/link';

interface HeaderProps {
  onSidebarToggle: () => void;
}

export default function Header({ onSidebarToggle }: HeaderProps) {
  return (
    <header className="bg-white shadow-sm border-b px-6 py-4 flex items-center justify-between">
      <Button variant="ghost" size="sm" onClick={onSidebarToggle} className="md:hidden">
        <Bell className="h-5 w-5" />
      </Button>
      <div className="flex items-center space-x-4">
        <Button variant="ghost" size="sm">
          <Bell className="h-5 w-5 mr-2" />
          Notifications
        </Button>
        <div className="flex items-center space-x-2">
          <User className="h-5 w-5" />
          <span>Admin User</span>
        </div>
        <Button variant="ghost" size="sm">
          <LogOut className="h-5 w-5 mr-2" />
          Logout
        </Button>
      </div>
    </header>
  );
}
