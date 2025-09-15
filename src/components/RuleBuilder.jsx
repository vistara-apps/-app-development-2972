import React, { useState } from 'react';
import { Plus, Trash2, Save, X } from 'lucide-react';

const RuleBuilder = ({ isOpen, onClose, onSave }) => {
  const [rule, setRule] = useState({
    name: '',
    conditions: [{ field: 'from', operator: 'contains', value: '' }],
    action: 'archive',
    isEnabled: true
  });

  const fieldOptions = [
    { value: 'from', label: 'From' },
    { value: 'to', label: 'To' },
    { value: 'subject', label: 'Subject' },
    { value: 'body', label: 'Body' },
  ];

  const operatorOptions = [
    { value: 'contains', label: 'Contains' },
    { value: 'equals', label: 'Equals' },
    { value: 'startsWith', label: 'Starts with' },
    { value: 'endsWith', label: 'Ends with' },
  ];

  const actionOptions = [
    { value: 'archive', label: 'Archive' },
    { value: 'delete', label: 'Delete' },
    { value: 'flag', label: 'Flag as Important' },
    { value: 'markRead', label: 'Mark as Read' },
    { value: 'label', label: 'Apply Label' },
  ];

  const addCondition = () => {
    setRule(prev => ({
      ...prev,
      conditions: [...prev.conditions, { field: 'from', operator: 'contains', value: '' }]
    }));
  };

  const removeCondition = (index) => {
    setRule(prev => ({
      ...prev,
      conditions: prev.conditions.filter((_, i) => i !== index)
    }));
  };

  const updateCondition = (index, field, value) => {
    setRule(prev => ({
      ...prev,
      conditions: prev.conditions.map((condition, i) => 
        i === index ? { ...condition, [field]: value } : condition
      )
    }));
  };

  const handleSave = () => {
    if (rule.name && rule.conditions.every(c => c.value)) {
      onSave(rule);
      onClose();
      setRule({
        name: '',
        conditions: [{ field: 'from', operator: 'contains', value: '' }],
        action: 'archive',
        isEnabled: true
      });
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-surface rounded-lg shadow-modal w-full max-w-2xl max-h-[90vh] overflow-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">Create Automation Rule</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          <div className="space-y-6">
            {/* Rule Name */}
            <div>
              <label className="block text-sm font-medium mb-2">Rule Name</label>
              <input
                type="text"
                value={rule.name}
                onChange={(e) => setRule(prev => ({ ...prev, name: e.target.value }))}
                className="w-full p-3 bg-bg border border-gray-600 rounded-lg focus:outline-none focus:border-primary text-text-primary"
                placeholder="Enter rule name..."
              />
            </div>

            {/* Conditions */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <label className="block text-sm font-medium">Conditions</label>
                <button
                  onClick={addCondition}
                  className="flex items-center space-x-2 px-3 py-1 bg-primary hover:bg-primary/90 rounded-lg text-sm transition-colors"
                >
                  <Plus size={16} />
                  <span>Add Condition</span>
                </button>
              </div>

              <div className="space-y-3">
                {rule.conditions.map((condition, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <select
                      value={condition.field}
                      onChange={(e) => updateCondition(index, 'field', e.target.value)}
                      className="flex-1 p-2 bg-bg border border-gray-600 rounded-lg focus:outline-none focus:border-primary text-text-primary"
                    >
                      {fieldOptions.map(option => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>

                    <select
                      value={condition.operator}
                      onChange={(e) => updateCondition(index, 'operator', e.target.value)}
                      className="flex-1 p-2 bg-bg border border-gray-600 rounded-lg focus:outline-none focus:border-primary text-text-primary"
                    >
                      {operatorOptions.map(option => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>

                    <input
                      type="text"
                      value={condition.value}
                      onChange={(e) => updateCondition(index, 'value', e.target.value)}
                      className="flex-1 p-2 bg-bg border border-gray-600 rounded-lg focus:outline-none focus:border-primary text-text-primary"
                      placeholder="Value..."
                    />

                    {rule.conditions.length > 1 && (
                      <button
                        onClick={() => removeCondition(index)}
                        className="p-2 text-red-400 hover:bg-red-500/20 rounded-lg transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Action */}
            <div>
              <label className="block text-sm font-medium mb-2">Action</label>
              <select
                value={rule.action}
                onChange={(e) => setRule(prev => ({ ...prev, action: e.target.value }))}
                className="w-full p-3 bg-bg border border-gray-600 rounded-lg focus:outline-none focus:border-primary text-text-primary"
              >
                {actionOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Enable Toggle */}
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium">Enable Rule</label>
              <button
                onClick={() => setRule(prev => ({ ...prev, isEnabled: !prev.isEnabled }))}
                className={`relative w-11 h-6 rounded-full transition-colors ${
                  rule.isEnabled ? 'bg-primary' : 'bg-gray-600'
                }`}
              >
                <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                  rule.isEnabled ? 'transform translate-x-5' : ''
                }`} />
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end space-x-3 mt-8 pt-6 border-t border-gray-700">
            <button
              onClick={onClose}
              className="px-4 py-2 text-text-secondary hover:text-text-primary transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={!rule.name || !rule.conditions.every(c => c.value)}
              className="flex items-center space-x-2 px-6 py-2 bg-primary hover:bg-primary/90 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Save size={16} />
              <span>Save Rule</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RuleBuilder;