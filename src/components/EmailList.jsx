import React, { useState, useEffect } from 'react';
import { ChevronDown, Filter, SortAsc } from 'lucide-react';
import EmailListItem from './EmailListItem';
import { mockEmails } from '../data/mockEmails';
import { AIService } from '../services/aiService';

const EmailList = ({ selectedEmail, onEmailSelect }) => {
  const [emails, setEmails] = useState([]);
  const [sortBy, setSortBy] = useState('date');
  const [filterBy, setFilterBy] = useState('all');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    // Simulate loading and processing emails
    const processedEmails = mockEmails.map(email => ({
      ...email,
      priorityScore: AIService.calculatePriorityScore(email)
    }));
    setEmails(processedEmails);
  }, []);

  const sortedEmails = React.useMemo(() => {
    let filtered = emails;

    // Apply filters
    switch (filterBy) {
      case 'unread':
        filtered = emails.filter(email => !email.isRead);
        break;
      case 'important':
        filtered = emails.filter(email => email.priority === 'high' || email.isFlagged);
        break;
      case 'attachments':
        filtered = emails.filter(email => email.hasAttachments);
        break;
      default:
        filtered = emails;
    }

    // Apply sorting
    return filtered.sort((a, b) => {
      switch (sortBy) {
        case 'priority':
          return b.priorityScore - a.priorityScore;
        case 'sender':
          return a.from.name.localeCompare(b.from.name);
        case 'subject':
          return a.subject.localeCompare(b.subject);
        case 'date':
        default:
          return new Date(b.receivedAt) - new Date(a.receivedAt);
      }
    });
  }, [emails, sortBy, filterBy]);

  const filterOptions = [
    { value: 'all', label: 'All Emails', count: emails.length },
    { value: 'unread', label: 'Unread', count: emails.filter(e => !e.isRead).length },
    { value: 'important', label: 'Important', count: emails.filter(e => e.priority === 'high' || e.isFlagged).length },
    { value: 'attachments', label: 'With Attachments', count: emails.filter(e => e.hasAttachments).length },
  ];

  const sortOptions = [
    { value: 'date', label: 'Date' },
    { value: 'priority', label: 'Priority' },
    { value: 'sender', label: 'Sender' },
    { value: 'subject', label: 'Subject' },
  ];

  return (
    <div className="w-full lg:w-96 bg-surface border-r border-gray-700 flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Inbox</h2>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
            >
              <Filter size={16} />
            </button>
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none bg-bg border border-gray-600 rounded-lg px-3 py-1 text-sm focus:outline-none focus:border-primary pr-8"
              >
                {sortOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <SortAsc className="absolute right-2 top-1/2 transform -translate-y-1/2 text-text-secondary pointer-events-none" size={14} />
            </div>
          </div>
        </div>

        {/* Filters */}
        {showFilters && (
          <div className="space-y-2">
            {filterOptions.map(option => (
              <button
                key={option.value}
                onClick={() => setFilterBy(option.value)}
                className={`w-full flex items-center justify-between p-2 rounded-lg text-sm transition-colors ${
                  filterBy === option.value 
                    ? 'bg-primary/20 text-primary' 
                    : 'hover:bg-gray-700 text-text-secondary'
                }`}
              >
                <span>{option.label}</span>
                <span className="text-xs bg-gray-600 px-2 py-0.5 rounded-full">
                  {option.count}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Email List */}
      <div className="flex-1 overflow-auto scrollbar-thin">
        {sortedEmails.length === 0 ? (
          <div className="p-6 text-center text-text-secondary">
            <p>No emails found</p>
          </div>
        ) : (
          <div>
            {sortedEmails.map((email) => (
              <EmailListItem
                key={email.id}
                email={email}
                isSelected={selectedEmail?.id === email.id}
                onClick={onEmailSelect}
                variant={email.priority === 'high' ? 'highlighted' : 'default'}
              />
            ))}
          </div>
        )}
      </div>

      {/* Stats */}
      <div className="p-4 border-t border-gray-700 bg-bg">
        <div className="text-xs text-text-secondary space-y-1">
          <div className="flex justify-between">
            <span>Total:</span>
            <span>{emails.length}</span>
          </div>
          <div className="flex justify-between">
            <span>Unread:</span>
            <span className="text-primary">{emails.filter(e => !e.isRead).length}</span>
          </div>
          <div className="flex justify-between">
            <span>High Priority:</span>
            <span className="text-red-400">{emails.filter(e => e.priority === 'high').length}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmailList;