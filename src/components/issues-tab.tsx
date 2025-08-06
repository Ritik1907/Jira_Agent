
'use client';

import React from 'react';
import type { JiraIssue } from '@/lib/types';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Ticket } from 'lucide-react';
import { Button } from './ui/button';

interface IssuesTabProps {
  issues: JiraIssue[];
  jiraUrl: string;
}

const getPriorityBadgeVariant = (priority: string | null): 'destructive' | 'secondary' | 'default' => {
  switch (priority?.toLowerCase()) {
    case 'high':
    case 'highest':
      return 'destructive';
    case 'low':
    case 'lowest':
      return 'secondary';
    default:
      return 'default';
  }
};

export function IssuesTab({ issues, jiraUrl }: IssuesTabProps) {
  if (issues.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-muted/50 p-12 text-center h-[400px]">
        <Ticket className="mx-auto h-12 w-12 text-muted-foreground" />
        <h3 className="mt-4 text-lg font-semibold text-foreground">No Issues Found</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Matching Jira issues will appear here after a successful search.
        </p>
      </div>
    );
  }

  const openTicketInJira = (issueKey: string) => {
    if (jiraUrl) {
      window.open(`${jiraUrl}/browse/${issueKey}`, '_blank');
    }
  };

  return (
    <ScrollArea className="h-[400px]">
      <Table>
        <TableHeader className="sticky top-0 bg-muted">
          <TableRow>
            <TableHead className="w-[100px]">Key</TableHead>
            <TableHead>Summary</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Priority</TableHead>
            <TableHead>Assignee</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {issues.map((issue) => (
            <TableRow key={issue.key} className="cursor-pointer hover:bg-muted/80" onClick={() => openTicketInJira(issue.key)}>
              <TableCell className="font-medium">
                <Button variant="link" className="p-0 h-auto">
                    {issue.key}
                </Button>
              </TableCell>
              <TableCell>{issue.summary}</TableCell>
              <TableCell>
                <Badge variant="outline">{issue.status}</Badge>
              </TableCell>
              <TableCell>
                <Badge variant={getPriorityBadgeVariant(issue.priority)}>
                  {issue.priority || 'None'}
                </Badge>
              </TableCell>
              <TableCell>{issue.assignee ? issue.assignee.displayName : "Unassigned"}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </ScrollArea>
  );
}
