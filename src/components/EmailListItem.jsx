import React from 'react';
import { Star, Paperclip, Circle, CheckCircle2 } from 'lucide-react';

const EmailListItem = ({ email, isSelected, onClick, variant = 'default' }) => {
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'text-red-400';
      case 'medium': return 'text-yellow-400';
      case 'low': return 'text-green-400';
      default: return 'text-text-secondary';
    }
  };

  const formatTime = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffHours = (now - date) / (1000 * 60 * 60);
    
    if (diffHours < 1) {
      return `${Math.floor(diffHours * 60)}m ago`;
    } else if (diffHours < 24) {
      return `${Math.floor(diffHours)}h ago`;
    } else {
      return date.toLocaleDateString();
    }
  };

  return (
    <div 
      className={`p-4 border-b border-gray-700 cursor-pointer transition-all hover:bg-gray-700/50 ${
        isSelected ? 'bg-primary/10 border-l-4 border-l-primary' : ''
      } ${variant === 'highlighted' ? 'bg-accent/5' : ''} ${
        !email.isRead ? 'font-medium' : ''
      }`}
      onClick={() => onClick(email)}
    >
      <div className="flex items-start space-x-3">
        {/* Read Status */}
        <div className="flex-shrink-0 mt-1">
          {email.isRead ? (
            <CheckCircle2 size={16} className="text-text-secondary" />
          ) : (
            <Circle size={16} className="text-primary" />
          )}
        </div>

        {/* Avatar */}
        <div className="flex-shrink-0">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-sm font-medium">
            {email.from.avatar}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center space-x-2">
              <span className={`text-sm ${!email.isRead ? 'font-semibold' : 'font-medium'}`}>
                {email.from.name}
              </span>
              {email.priority === 'high' && (
                <span className="text-xs bg-red-500/20 text-red-400 px-2 py-0.5 rounded-full">
                  High
                </span>
              )}
            </div>
            <div className="flex items-center space-x-2">
              {email.hasAttachments && (
                <Paperclip size={14} className="text-text-secondary" />
              )}
              {email.isFlagged && (
                <Star size={14} className="text-yellow-400 fill-current" />
              )}
              <span className="text-xs text-text-secondary">
                {formatTime(email.receivedAt)}
              </span>
            </div>
          </div>

          <div className="mb-1">
            <h3 className={`text-sm truncate ${!email.isRead ? 'font-semibold' : 'font-medium'}`}>
              {email.subject}
            </h3>
          </div>

          <p className="text-xs text-text-secondary truncate">
            {email.preview}
          </p>

          {/* Priority Score */}
          <div className="flex items-center justify-between mt-2">
            <div className="flex items-center space-x-2">
              <span className="text-xs text-text-secondary">Priority:</span>
              <div className="flex items-center space-x-1">
                <div className={`w-2 h-2 rounded-full ${getPriorityColor(email.priority)}`}></div>
                <span className="text-xs font-medium">{email.priorityScore}</span>
              </div>
            </div>
            <span className="text-xs bg-gray-700 px-2 py-0.5 rounded-full">
              {email.category}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmailListItem;