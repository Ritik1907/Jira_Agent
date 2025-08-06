
export interface Query {
  id: string;
  english: string;
  jql: string;
}

export interface JiraIssue {
  key: string;
  summary: string;
  status: string;
  assignee: { displayName: string; } | null;
  priority: string | null;
}

export interface ChatMessage {
  id?: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp?: any;
}

export interface StandupUpdate {
  id?: string;
  participantName: string;
  summary: string;
  tickets: { key: string; summary: string }[];
  timestamp: any;
}
