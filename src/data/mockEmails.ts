import { Email } from "@/components/ui/email-card"

export const mockEmails: Email[] = [
  {
    id: "1",
    sender: "sarah.johnson@company.com",
    subject: "Urgent Support Request - Cannot Access Dashboard",
    body: "Hi, I'm having critical issues accessing my dashboard for the past 2 hours. This is affecting my team's productivity. Please help immediately as we have a client presentation in 1 hour.",
    timestamp: "2 hours ago",
    priority: "urgent",
    sentiment: "negative",
    aiResponse: "Dear Sarah, I understand the urgency of your situation and apologize for the inconvenience. I'm prioritizing your dashboard access issue and will have our technical team investigate immediately. I'll provide an update within 15 minutes.",
    extracted: {
      contactDetails: "sarah.johnson@company.com",
      requirements: ["Dashboard access", "Technical support", "Immediate resolution"],
      keywords: ["urgent", "critical", "cannot access", "immediately"]
    }
  },
  {
    id: "2", 
    sender: "mike.chen@startup.io",
    subject: "Query About API Integration Documentation",
    body: "Hello, I'm working on integrating your API into our application and need clarification on the authentication flow. The documentation mentions OAuth 2.0 but I'm not sure about the specific implementation steps.",
    timestamp: "4 hours ago",
    priority: "medium",
    sentiment: "neutral",
    aiResponse: "Hi Mike, Thank you for your query about our API integration. I'll be happy to clarify the OAuth 2.0 authentication flow for you. Let me provide you with detailed implementation steps and code examples.",
    extracted: {
      contactDetails: "mike.chen@startup.io",
      requirements: ["API integration", "OAuth 2.0 clarification", "Documentation"],
      keywords: ["API", "authentication", "OAuth", "implementation"]
    }
  },
  {
    id: "3",
    sender: "lisa.wong@enterprise.com", 
    subject: "Request for Additional User Licenses",
    body: "Good morning! We're expanding our team and need to purchase 15 additional user licenses for our current plan. Could you please provide pricing information and help us with the upgrade process?",
    timestamp: "6 hours ago",
    priority: "low",
    sentiment: "positive",
    aiResponse: "Good morning Lisa! It's wonderful to hear about your team expansion. I'd be delighted to help you with additional user licenses. Let me provide you with our current pricing and guide you through the seamless upgrade process.",
    extracted: {
      contactDetails: "lisa.wong@enterprise.com",
      requirements: ["15 additional licenses", "Pricing information", "Upgrade process"],
      keywords: ["expanding", "purchase", "licenses", "upgrade"]
    }
  },
  {
    id: "4",
    sender: "david.rodriguez@tech.com",
    subject: "Help with Data Export Feature",
    body: "Hi team, I'm trying to export our analytics data but the export is failing with an error message. The file seems to be too large. Is there a workaround or alternative method to get our data?",
    timestamp: "8 hours ago", 
    priority: "medium",
    sentiment: "neutral",
    aiResponse: "Hi David, I understand the frustration with the data export issue. For large datasets, we recommend using our batch export feature or filtering the data by date ranges. Let me walk you through the alternative methods.",
    extracted: {
      contactDetails: "david.rodriguez@tech.com",
      requirements: ["Data export", "Large file handling", "Alternative methods"],
      keywords: ["export", "failing", "error", "large file"]
    }
  },
  {
    id: "5",
    sender: "amanda.taylor@nonprofit.org",
    subject: "Support Request - Billing Discrepancy",
    body: "Dear support team, I noticed an unexpected charge on our last invoice. We were charged for premium features that we didn't activate. Could someone please review our billing and help resolve this issue?",
    timestamp: "1 day ago",
    priority: "medium", 
    sentiment: "negative",
    aiResponse: "Dear Amanda, Thank you for bringing this billing discrepancy to our attention. I sincerely apologize for any confusion. I'll immediately review your account and invoice details to resolve this matter promptly.",
    extracted: {
      contactDetails: "amanda.taylor@nonprofit.org", 
      requirements: ["Billing review", "Charge dispute", "Invoice correction"],
      keywords: ["billing", "unexpected charge", "premium features", "resolve"]
    }
  }
]

export const emailStats = {
  totalEmails: 847,
  last24Hours: 23,
  emailsResolved: 19,
  emailsPending: 4,
  averageResponseTime: "12 min",
  satisfactionScore: 4.8
}