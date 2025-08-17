
export interface Query {
  id: string;
  english: string;
  jql: string;
}

export interface JiraAssignee {
    accountId: string;
    displayName: string;
    avatarUrls: Record<string, string>;
}

export interface JiraIssue {
  key: string;
  summary: string;
  status: string;
  assignee: JiraAssignee | null;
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
  update: string;
  blocker: string;
  transcription: string;
  mentionedIssues?: JiraIssue[];
  timestamp: any;
}
