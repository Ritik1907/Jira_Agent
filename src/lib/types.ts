
export interface Query {
  id: string;
  english: string;
  jql: string;
}

export interface JiraIssue {
  key: string;
  summary: string;
  status: string;
  assignee: string | null;
  priority: string | null;
}
