import React, { useState } from 'react';
import { Search, Settings, Menu, User, Bell, Mail, Archive, Trash2, Star, Filter } from 'lucide-react';

const AppShell = ({ children, selectedEmail, onEmailSelect }) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const sidebarItems = [
    { icon: Mail, label: 'Inbox', count: 12, active: true },
    { icon: Star, label: 'Important', count: 3 },
    { icon: Archive, label: 'Archive', count: 0 },
    { icon: Trash2, label: 'Trash', count: 0 },
  ];

  return (
    <div className="flex h-screen bg-bg text-text-primary">
      {/* Sidebar */}
      <div className={`bg-surface border-r border-gray-700 transition-all duration-300 ${
        sidebarCollapsed ? 'w-16' : 'w-64'
      }`}>
        <div className="p-4">
          <div className="flex items-center justify-between mb-8">
            {!sidebarCollapsed && (
              <h1 className="text-xl font-bold text-accent">FocusMail</h1>
            )}
            <button 
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="p-2 hover:bg-gray-700 rounded-md transition-colors"
            >
              <Menu size={20} />
            </button>
          </div>

          <nav className="space-y-2">
            {sidebarItems.map((item, index) => (
              <div key={index} className={`flex items-center justify-between p-3 rounded-lg transition-colors cursor-pointer ${
                item.active ? 'bg-primary/20 text-primary' : 'hover:bg-gray-700'
              }`}>
                <div className="flex items-center">
                  <item.icon size={20} />
                  {!sidebarCollapsed && (
                    <span className="ml-3 font-medium">{item.label}</span>
                  )}
                </div>
                {!sidebarCollapsed && item.count > 0 && (
                  <span className="text-xs bg-gray-600 px-2 py-1 rounded-full">
                    {item.count}
                  </span>
                )}
              </div>
            ))}
          </nav>

          {!sidebarCollapsed && (
            <div className="mt-8 pt-8 border-t border-gray-700">
              <div className="flex items-center p-3 hover:bg-gray-700 rounded-lg transition-colors cursor-pointer">
                <Settings size={20} />
                <span className="ml-3 font-medium">Settings</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-surface border-b border-gray-700 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 flex-1">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary" size={18} />
                <input 
                  type="text" 
                  placeholder="Search emails..." 
                  className="w-full pl-10 pr-4 py-2 bg-bg border border-gray-600 rounded-lg focus:outline-none focus:border-primary text-text-primary"
                />
              </div>
              <button className="p-2 hover:bg-gray-700 rounded-lg transition-colors">
                <Filter size={18} />
              </button>
            </div>
            
            <div className="flex items-center space-x-4">
              <button className="p-2 hover:bg-gray-700 rounded-lg transition-colors relative">
                <Bell size={18} />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-accent rounded-full"></span>
              </button>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <User size={16} />
                </div>
                <span className="font-medium hidden sm:block">Alex Morgan</span>
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-hidden">
          {children}
        </div>
      </div>
    </div>
  );
};

export default AppShell;