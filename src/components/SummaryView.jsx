import React, { useState, useEffect } from 'react';
import { Brain, Clock, CheckCircle, AlertCircle, Lightbulb } from 'lucide-react';
import { AIService } from '../services/aiService';

const SummaryView = ({ email }) => {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (email) {
      generateSummary();
    }
  }, [email]);

  const generateSummary = async () => {
    setLoading(true);
    try {
      const result = await AIService.generateEmailSummary(email.body);
      setSummary(result);
    } catch (error) {
      console.error('Error generating summary:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!email) {
    return (
      <div className="p-6 text-center text-text-secondary">
        <Brain size={48} className="mx-auto mb-4 opacity-50" />
        <p>Select an email to see AI-powered insights</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="p-6 text-center">
        <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
        <p className="text-text-secondary">Generating AI summary...</p>
      </div>
    );
  }

  const getSentimentColor = (sentiment) => {
    switch (sentiment) {
      case 'urgent': return 'text-red-400 bg-red-500/20';
      case 'important': return 'text-yellow-400 bg-yellow-500/20';
      case 'neutral': return 'text-blue-400 bg-blue-500/20';
      case 'low': return 'text-green-400 bg-green-500/20';
      default: return 'text-gray-400 bg-gray-500/20';
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-2 mb-4">
        <Brain className="text-accent" size={20} />
        <h3 className="text-lg font-semibold">AI Insights</h3>
        {summary && (
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSentimentColor(summary.sentiment)}`}>
            {summary.sentiment}
          </span>
        )}
      </div>

      {summary && (
        <>
          {/* Summary */}
          <div className="bg-surface rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Lightbulb size={16} className="text-accent" />
              <h4 className="font-medium">Summary</h4>
            </div>
            <p className="text-text-secondary text-sm leading-relaxed">
              {summary.summary}
            </p>
          </div>

          {/* Key Points */}
          {summary.keyPoints && summary.keyPoints.length > 0 && (
            <div className="bg-surface rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-3">
                <AlertCircle size={16} className="text-yellow-400" />
                <h4 className="font-medium">Key Points</h4>
              </div>
              <ul className="space-y-2">
                {summary.keyPoints.map((point, index) => (
                  <li key={index} className="flex items-start space-x-2 text-sm">
                    <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-text-secondary">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Action Items */}
          {summary.actionItems && summary.actionItems.length > 0 && (
            <div className="bg-surface rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-3">
                <CheckCircle size={16} className="text-green-400" />
                <h4 className="font-medium">Action Items</h4>
              </div>
              <ul className="space-y-2">
                {summary.actionItems.map((item, index) => (
                  <li key={index} className="flex items-start space-x-2 text-sm">
                    <div className="w-4 h-4 border border-green-400 rounded mt-0.5 flex-shrink-0"></div>
                    <span className="text-text-secondary">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Priority Analysis */}
          <div className="bg-surface rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-3">
              <Clock size={16} className="text-primary" />
              <h4 className="font-medium">Priority Analysis</h4>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-text-secondary">Priority Score</span>
                <span className="font-medium">{email.priorityScore}/100</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div 
                  className="h-2 rounded-full bg-gradient-to-r from-green-400 to-red-400"
                  style={{ width: `${email.priorityScore}%` }}
                ></div>
              </div>
              <p className="text-xs text-text-secondary mt-2">
                {email.priorityReason}
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default SummaryView;