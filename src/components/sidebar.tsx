
'use client';

import React from 'react';
import { Settings } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';

interface SidebarProps {
  jiraUrl: string;
  setJiraUrl: (value: string) => void;
  jiraEmail: string;
  setJiraEmail: (value: string) => void;
  jiraApiToken: string;
  setJiraApiToken: (value: string) => void;
  jiraProjectKey: string;
  setJiraProjectKey: (value: string) => void;
}

export function Sidebar({
  jiraUrl,
  setJiraUrl,
  jiraEmail,
  setJiraEmail,
  jiraApiToken,
  setJiraApiToken,
  jiraProjectKey,
  setJiraProjectKey,
}: SidebarProps) {
  return (
    <aside className="w-80 border-r bg-muted/40 p-6 flex flex-col gap-6">
      <h2 className="text-lg font-semibold tracking-tight flex items-center gap-2">
        <Settings className="h-5 w-5" />
        Configuration
      </h2>

      <div className="space-y-4">
        <h3 className="text-md font-semibold">Jira Settings</h3>
        <p className="text-xs text-muted-foreground">Used for JQL Converter, Explainer, and Bulk Actions.</p>
        <Separator />
        <div className="space-y-2">
          <Label htmlFor="jira-url">Jira URL</Label>
          <Input
            id="jira-url"
            placeholder="https://your-co.atlassian.net"
            value={jiraUrl}
            onChange={(e) => setJiraUrl(e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="jira-email">Jira Email</Label>
          <Input
            id="jira-email"
            placeholder="your.email@company.com"
            value={jiraEmail}
            onChange={(e) => setJiraEmail(e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="jira-api-token">Jira API Token</Label>
          <Input
            id="jira-api-token"
            type="password"
            placeholder="Your Jira API token"
            value={jiraApiToken}
            onChange={(e) => setJiraApiToken(e.target.value)}
          />
        </div>
         <div className="space-y-2">
          <Label htmlFor="jira-project-key">Default Project Key</Label>
          <Input
            id="jira-project-key"
            placeholder="e.g., PROJ, TEST"
            value={jiraProjectKey}
            onChange={(e) => setJiraProjectKey(e.target.value)}
          />
        </div>
        <p className="text-xs text-muted-foreground pt-4">
          Note: The "Check Figma Changes" feature uses separate credentials configured on the server.
        </p>
      </div>
    </aside>
  );
}
