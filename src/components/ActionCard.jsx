import React from 'react';
import { Reply, Calendar, CheckSquare, Archive, Star, Trash2 } from 'lucide-react';

const ActionCard = ({ variant, onClick, disabled = false }) => {
  const getActionConfig = (variant) => {
    switch (variant) {
      case 'reply':
        return {
          icon: Reply,
          title: 'Quick Reply',
          description: 'Send a smart response',
          color: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
          hoverColor: 'hover:bg-blue-500/30'
        };
      case 'schedule':
        return {
          icon: Calendar,
          title: 'Schedule Meeting',
          description: 'Create calendar event',
          color: 'bg-green-500/20 text-green-400 border-green-500/30',
          hoverColor: 'hover:bg-green-500/30'
        };
      case 'task':
        return {
          icon: CheckSquare,
          title: 'Create Task',
          description: 'Add to task list',
          color: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
          hoverColor: 'hover:bg-purple-500/30'
        };
      case 'archive':
        return {
          icon: Archive,
          title: 'Archive',
          description: 'Move to archive',
          color: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
          hoverColor: 'hover:bg-gray-500/30'
        };
      case 'star':
        return {
          icon: Star,
          title: 'Star',
          description: 'Mark as important',
          color: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
          hoverColor: 'hover:bg-yellow-500/30'
        };
      case 'delete':
        return {
          icon: Trash2,
          title: 'Delete',
          description: 'Move to trash',
          color: 'bg-red-500/20 text-red-400 border-red-500/30',
          hoverColor: 'hover:bg-red-500/30'
        };
      default:
        return {
          icon: Reply,
          title: 'Action',
          description: 'Perform action',
          color: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
          hoverColor: 'hover:bg-gray-500/30'
        };
    }
  };

  const config = getActionConfig(variant);
  const Icon = config.icon;

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        w-full p-4 rounded-lg border transition-all duration-200
        ${config.color} ${config.hoverColor}
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        hover:scale-105 active:scale-95
      `}
    >
      <div className="flex items-center space-x-3">
        <div className="flex-shrink-0">
          <Icon size={20} />
        </div>
        <div className="flex-1 text-left">
          <h4 className="font-medium text-sm">{config.title}</h4>
          <p className="text-xs opacity-80 mt-0.5">{config.description}</p>
        </div>
      </div>
    </button>
  );
};

export default ActionCard;