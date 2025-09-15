export const mockEmails = [
  {
    id: 1,
    messageId: 'msg_001',
    threadId: 'thread_001',
    from: {
      name: 'Sarah Johnson',
      email: 'sarah@techcorp.com',
      avatar: 'SJ'
    },
    to: ['alex@focusmail.com'],
    subject: 'Urgent: Q4 Budget Review Meeting',
    body: `Hi Alex,

I hope this email finds you well. We need to schedule an urgent meeting to review the Q4 budget allocations. There are several discrepancies that need immediate attention.

Key points to discuss:
- Marketing budget overrun by 15%
- IT infrastructure costs exceeding projections
- Proposed budget reallocation strategy

Could we meet tomorrow at 2 PM? Please let me know if this works for you.

Best regards,
Sarah Johnson
Finance Director`,
    receivedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    isRead: false,
    isFlagged: true,
    priority: 'high',
    priorityScore: 95,
    priorityReason: 'Urgent meeting request from department head',
    category: 'Meeting',
    hasAttachments: false,
    preview: 'Urgent meeting needed for Q4 budget review...'
  },
  {
    id: 2,
    messageId: 'msg_002',
    threadId: 'thread_002',
    from: {
      name: 'Marketing Team',
      email: 'marketing@company.com',
      avatar: 'MT'
    },
    to: ['alex@focusmail.com'],
    subject: 'New Campaign Performance Report',
    body: `Dear Team,

Please find attached the performance report for our latest marketing campaign. The results have been quite promising!

Campaign Highlights:
- 25% increase in conversion rates
- 40% growth in social media engagement
- ROI exceeded targets by 18%

The full report contains detailed analytics and recommendations for future campaigns. Please review and provide feedback by Friday.

Thank you,
Marketing Team`,
    receivedAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    isRead: false,
    isFlagged: false,
    priority: 'medium',
    priorityScore: 70,
    priorityReason: 'Performance report requiring review',
    category: 'Report',
    hasAttachments: true,
    preview: 'Campaign performance report with promising results...'
  },
  {
    id: 3,
    messageId: 'msg_003',
    threadId: 'thread_003',
    from: {
      name: 'David Chen',
      email: 'david@clientcorp.com',
      avatar: 'DC'
    },
    to: ['alex@focusmail.com'],
    subject: 'Project Timeline Discussion',
    body: `Hi Alex,

I wanted to follow up on our project timeline discussion from last week. We've made some adjustments to the scope based on your feedback.

Updated timeline:
- Phase 1: Complete by end of this month
- Phase 2: February completion target
- Phase 3: March final delivery

Let me know if these dates work with your schedule. We're flexible and can adjust if needed.

Looking forward to your response.

Best,
David Chen
Project Manager`,
    receivedAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
    isRead: true,
    isFlagged: false,
    priority: 'medium',
    priorityScore: 65,
    priorityReason: 'Project timeline update from client',
    category: 'Project',
    hasAttachments: false,
    preview: 'Follow-up on project timeline adjustments...'
  },
  {
    id: 4,
    messageId: 'msg_004',
    threadId: 'thread_004',
    from: {
      name: 'Newsletter',
      email: 'news@techdaily.com',
      avatar: 'TD'
    },
    to: ['alex@focusmail.com'],
    subject: 'Weekly Tech Digest - AI Innovations',
    body: `Weekly Tech Digest

This week's highlights:
- New AI breakthroughs in healthcare
- Quantum computing advances
- Cybersecurity trends for 2024

Read the full digest at techdaily.com

Unsubscribe anytime.`,
    receivedAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    isRead: true,
    isFlagged: false,
    priority: 'low',
    priorityScore: 25,
    priorityReason: 'Newsletter subscription',
    category: 'Newsletter',
    hasAttachments: false,
    preview: 'Weekly tech news and innovations...'
  },
  {
    id: 5,
    messageId: 'msg_005',
    threadId: 'thread_005',
    from: {
      name: 'HR Department',
      email: 'hr@company.com',
      avatar: 'HR'
    },
    to: ['alex@focusmail.com'],
    subject: 'Annual Performance Review Reminder',
    body: `Dear Alex,

This is a friendly reminder that your annual performance review is scheduled for next week.

Please prepare:
- Self-evaluation form (attached)
- Goal achievements summary
- Development objectives for next year

The review meeting is scheduled for Tuesday, January 16th at 10:00 AM in Conference Room B.

If you have any questions, please don't hesitate to reach out.

Best regards,
HR Department`,
    receivedAt: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
    isRead: false,
    isFlagged: false,
    priority: 'medium',
    priorityScore: 75,
    priorityReason: 'Performance review reminder',
    category: 'HR',
    hasAttachments: true,
    preview: 'Annual performance review scheduled...'
  }
];

export const mockRules = [
  {
    id: 1,
    name: 'Auto-archive newsletters',
    conditions: [
      { field: 'from', operator: 'contains', value: 'newsletter' },
      { field: 'subject', operator: 'contains', value: 'unsubscribe' }
    ],
    action: 'archive',
    isEnabled: true
  },
  {
    id: 2,
    name: 'Flag urgent emails',
    conditions: [
      { field: 'subject', operator: 'contains', value: 'urgent' }
    ],
    action: 'flag',
    isEnabled: true
  }
];