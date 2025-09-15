import React, { useState } from 'react';
import { 
  Reply, ReplyAll, Forward, Archive, Trash2, Star, 
  MoreHorizontal, Calendar, CheckSquare, Download,
  ArrowLeft
} from 'lucide-react';
import ActionCard from './ActionCard';
import SummaryView from './SummaryView';
import { AIService } from '../services/aiService';

const EmailView = ({ email, onBack, onAction }) => {
  const [activeTab, setActiveTab] = useState('email');
  const [showReplyBox, setShowReplyBox] = useState(false);
  const [replyContent, setReplyContent] = useState('');
  const [generating, setGenerating] = useState(false);

  if (!email) {
    return (
      <div className="flex-1 flex items-center justify-center text-text-secondary">
        <div className="text-center">
          <p className="text-lg mb-2">No email selected</p>
          <p className="text-sm">Choose an email from the list to view its content</p>
        </div>
      </div>
    );
  }

  const formatDateTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleQuickReply = async () => {
    setGenerating(true);
    try {
      const reply = await AIService.generateReply(email.body);
      setReplyContent(reply);
      setShowReplyBox(true);
    } catch (error) {
      console.error('Error generating reply:', error);
    } finally {
      setGenerating(false);
    }
  };

  const handleSendReply = () => {
    // Simulate sending reply
    onAction('reply', { content: replyContent });
    setShowReplyBox(false);
    setReplyContent('');
  };

  const actionButtons = [
    { icon: Reply, label: 'Reply', onClick: handleQuickReply, disabled: generating },
    { icon: ReplyAll, label: 'Reply All', onClick: () => onAction('replyAll') },
    { icon: Forward, label: 'Forward', onClick: () => onAction('forward') },
    { icon: Archive, label: 'Archive', onClick: () => onAction('archive') },
    { icon: Star, label: 'Star', onClick: () => onAction('star'), active: email.isFlagged },
    { icon: Trash2, label: 'Delete', onClick: () => onAction('delete') },
  ];

  return (
    <div className="flex-1 flex flex-col bg-bg">
      {/* Mobile Header */}
      <div className="lg:hidden bg-surface border-b border-gray-700 p-4">
        <button 
          onClick={onBack}
          className="flex items-center space-x-2 text-text-secondary hover:text-text-primary"
        >
          <ArrowLeft size={20} />
          <span>Back to inbox</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="bg-surface border-b border-gray-700">
        <div className="flex">
          <button
            onClick={() => setActiveTab('email')}
            className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'email' 
                ? 'border-primary text-primary' 
                : 'border-transparent text-text-secondary hover:text-text-primary'
            }`}
          >
            Email Content
          </button>
          <button
            onClick={() => setActiveTab('insights')}
            className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'insights' 
                ? 'border-primary text-primary' 
                : 'border-transparent text-text-secondary hover:text-text-primary'
            }`}
          >
            AI Insights
          </button>
        </div>
      </div>

      {activeTab === 'email' ? (
        <div className="flex-1 overflow-auto">
          {/* Email Header */}
          <div className="bg-surface border-b border-gray-700 p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h1 className="text-xl font-semibold mb-2">{email.subject}</h1>
                <div className="flex items-center space-x-4 text-sm text-text-secondary">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-sm font-medium">
                      {email.from.avatar}
                    </div>
                    <div>
                      <div className="font-medium text-text-primary">{email.from.name}</div>
                      <div>{email.from.email}</div>
                    </div>
                  </div>
                  <div className="text-xs">
                    {formatDateTime(email.receivedAt)}
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                {actionButtons.map((button, index) => (
                  <button
                    key={index}
                    onClick={button.onClick}
                    disabled={button.disabled}
                    className={`p-2 rounded-lg transition-colors ${
                      button.active 
                        ? 'bg-yellow-500/20 text-yellow-400' 
                        : 'hover:bg-gray-700 text-text-secondary hover:text-text-primary'
                    } ${button.disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
                    title={button.label}
                  >
                    <button.icon size={18} />
                  </button>
                ))}
              </div>
            </div>

            {/* Action Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-4">
              <ActionCard variant="reply" onClick={handleQuickReply} disabled={generating} />
              <ActionCard variant="schedule" onClick={() => onAction('schedule')} />
              <ActionCard variant="task" onClick={() => onAction('task')} />
              <ActionCard variant="archive" onClick={() => onAction('archive')} />
            </div>
          </div>

          {/* Email Content */}
          <div className="p-6">
            <div className="prose prose-invert max-w-none">
              <div className="whitespace-pre-wrap text-text-primary leading-relaxed">
                {email.body}
              </div>
            </div>

            {email.hasAttachments && (
              <div className="mt-6 p-4 bg-surface rounded-lg">
                <h4 className="font-medium mb-2 flex items-center">
                  <Download size={16} className="mr-2" />
                  Attachments
                </h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-2 bg-bg rounded">
                    <span className="text-sm">quarterly-report.pdf</span>
                    <button className="text-primary hover:text-accent text-sm">Download</button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Reply Box */}
          {showReplyBox && (
            <div className="border-t border-gray-700 p-6 bg-surface">
              <h4 className="font-medium mb-4">Reply</h4>
              <textarea
                value={replyContent}
                onChange={(e) => setReplyContent(e.target.value)}
                className="w-full h-32 p-3 bg-bg border border-gray-600 rounded-lg focus:outline-none focus:border-primary resize-none text-text-primary"
                placeholder="Type your reply..."
              />
              <div className="flex items-center justify-between mt-4">
                <button
                  onClick={() => setShowReplyBox(false)}
                  className="px-4 py-2 text-text-secondary hover:text-text-primary"
                >
                  Cancel
                </button>
                <div className="space-x-2">
                  <button
                    onClick={handleQuickReply}
                    disabled={generating}
                    className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-sm disabled:opacity-50"
                  >
                    {generating ? 'Generating...' : 'AI Enhance'}
                  </button>
                  <button
                    onClick={handleSendReply}
                    className="px-6 py-2 bg-primary hover:bg-primary/90 rounded-lg text-sm font-medium"
                  >
                    Send Reply
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        <SummaryView email={email} />
      )}
    </div>
  );
};

export default EmailView;