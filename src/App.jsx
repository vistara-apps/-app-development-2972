import React, { useState } from 'react';
import AppShell from './components/AppShell';
import EmailList from './components/EmailList';
import EmailView from './components/EmailView';
import RuleBuilder from './components/RuleBuilder';
import { mockRules } from './data/mockEmails';

function App() {
  const [selectedEmail, setSelectedEmail] = useState(null);
  const [showRuleBuilder, setShowRuleBuilder] = useState(false);
  const [rules, setRules] = useState(mockRules);
  const [view, setView] = useState('list'); // 'list' or 'email' for mobile

  const handleEmailSelect = (email) => {
    setSelectedEmail(email);
    setView('email'); // Switch to email view on mobile
  };

  const handleBackToList = () => {
    setView('list');
    setSelectedEmail(null);
  };

  const handleEmailAction = (action, data) => {
    console.log('Email action:', action, data);
    
    switch (action) {
      case 'reply':
        console.log('Replying to email:', selectedEmail.subject);
        break;
      case 'archive':
        console.log('Archiving email:', selectedEmail.subject);
        break;
      case 'delete':
        console.log('Deleting email:', selectedEmail.subject);
        break;
      case 'star':
        console.log('Starring email:', selectedEmail.subject);
        break;
      case 'schedule':
        console.log('Scheduling meeting for:', selectedEmail.subject);
        break;
      case 'task':
        console.log('Creating task for:', selectedEmail.subject);
        break;
      default:
        console.log('Unknown action:', action);
    }
  };

  const handleSaveRule = (rule) => {
    const newRule = {
      ...rule,
      id: rules.length + 1
    };
    setRules(prev => [...prev, newRule]);
    console.log('Saved rule:', newRule);
  };

  return (
    <AppShell selectedEmail={selectedEmail} onEmailSelect={handleEmailSelect}>
      <div className="flex h-full">
        {/* Email List - Hidden on mobile when viewing email */}
        <div className={`${view === 'email' ? 'hidden lg:block' : 'block'} flex-none`}>
          <EmailList 
            selectedEmail={selectedEmail}
            onEmailSelect={handleEmailSelect}
          />
        </div>

        {/* Email View - Hidden on mobile when viewing list */}
        <div className={`${view === 'list' ? 'hidden lg:block' : 'block'} flex-1`}>
          <EmailView 
            email={selectedEmail}
            onBack={handleBackToList}
            onAction={handleEmailAction}
          />
        </div>
      </div>

      {/* Rule Builder Modal */}
      <RuleBuilder 
        isOpen={showRuleBuilder}
        onClose={() => setShowRuleBuilder(false)}
        onSave={handleSaveRule}
      />

      {/* Floating Action Button for Rules (Mobile) */}
      <button
        onClick={() => setShowRuleBuilder(true)}
        className="lg:hidden fixed bottom-6 right-6 w-14 h-14 bg-primary hover:bg-primary/90 rounded-full shadow-lg flex items-center justify-center text-white transition-all hover:scale-105"
      >
        <span className="text-2xl">+</span>
      </button>
    </AppShell>
  );
}

export default App;