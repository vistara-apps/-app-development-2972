import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'demo-key',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export class AIService {
  static async generateEmailSummary(emailContent) {
    try {
      if (!import.meta.env.VITE_OPENAI_API_KEY) {
        // Return mock summary for demo
        return {
          summary: "This email discusses budget review meeting with key financial concerns.",
          keyPoints: ["Q4 budget discrepancies", "15% marketing overrun", "Meeting tomorrow 2 PM"],
          actionItems: ["Schedule meeting", "Review budget allocations", "Prepare financial reports"],
          sentiment: "urgent",
          suggestedActions: ["reply", "schedule", "task"]
        };
      }

      const response = await openai.chat.completions.create({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'system',
            content: `You are an AI assistant that analyzes emails to provide concise summaries, key points, action items, and suggested actions. Return JSON format with: summary, keyPoints (array), actionItems (array), sentiment (urgent/important/neutral/low), suggestedActions (array of: reply, schedule, task, archive).`
          },
          {
            role: 'user',
            content: `Analyze this email: ${emailContent}`
          }
        ],
        temperature: 0.3,
        max_tokens: 500
      });

      return JSON.parse(response.choices[0].message.content);
    } catch (error) {
      console.error('AI Service Error:', error);
      return {
        summary: "Unable to generate summary at this time.",
        keyPoints: [],
        actionItems: [],
        sentiment: "neutral",
        suggestedActions: ["reply"]
      };
    }
  }

  static async generateReply(emailContent, replyType = 'professional') {
    try {
      if (!import.meta.env.VITE_OPENAI_API_KEY) {
        return "Thank you for your email. I'll review this and get back to you shortly.";
      }

      const response = await openai.chat.completions.create({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'system',
            content: `Generate a ${replyType} email reply. Keep it concise and appropriate.`
          },
          {
            role: 'user',
            content: `Reply to: ${emailContent}`
          }
        ],
        temperature: 0.7,
        max_tokens: 200
      });

      return response.choices[0].message.content;
    } catch (error) {
      console.error('AI Reply Error:', error);
      return "Thank you for your email. I'll get back to you soon.";
    }
  }

  static calculatePriorityScore(email) {
    let score = 50; // Base score

    // Sender importance
    if (email.from.email.includes('ceo') || email.from.email.includes('director')) {
      score += 20;
    }

    // Subject urgency
    const urgentKeywords = ['urgent', 'asap', 'immediate', 'deadline', 'critical'];
    if (urgentKeywords.some(keyword => email.subject.toLowerCase().includes(keyword))) {
      score += 25;
    }

    // Time sensitivity
    const hoursSinceReceived = (Date.now() - new Date(email.receivedAt).getTime()) / (1000 * 60 * 60);
    if (hoursSinceReceived < 2) {
      score += 15;
    }

    // Attachments
    if (email.hasAttachments) {
      score += 10;
    }

    return Math.min(score, 100);
  }
}