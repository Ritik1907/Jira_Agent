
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

// This type is now unused as we are not storing updates in Firestore anymore.
// It can be removed or kept for future reference.
export interface StandupUpdate {
  id?: string;
  participantName: string;
  summary?: string;
  transcription: string;
  mentionedKeys?: string[];
  timestamp: any;
}
