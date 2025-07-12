
'use client';

import { createBulkActionPlan } from '@/ai/flows/create-bulk-action-plan';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Skeleton } from '@/components/ui/skeleton';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { searchJira } from '@/lib/actions';
import type { JiraIssue } from '@/lib/types';
import { Bot, FileWarning, Loader2, Send } from 'lucide-react';
import React, { useState } from 'react';
import { JqlSyntaxHighlighter } from './jql-syntax-highlighter';
import { IssuesTab } from './issues-tab';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

interface BulkActionsTabProps {
  jiraUrl: string;
  jiraEmail: string;
  jiraApiToken: string;
}

interface ActionPlan {
    jql: string;
    targetStatus: string;
    reasoning: string;
}

export function BulkActionsTab({ jiraUrl, jiraEmail, jiraApiToken }: BulkActionsTabProps) {
  const [command, setCommand] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [actionPlan, setActionPlan] = useState<ActionPlan | null>(null);
  const [foundIssues, setFoundIssues] = useState<JiraIssue[]>([]);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!command.trim()) return;

    setIsLoading(true);
    setActionPlan(null);
    setFoundIssues([]);

    try {
      const plan = await createBulkActionPlan({ command });
      setActionPlan(plan);

      const issuesResult = await searchJira({
        jql: plan.jql,
        jiraUrl,
        jiraEmail,
        jiraApiToken,
      });
      
      if ('error' in issuesResult) {
        toast({
          title: 'Jira Search Failed',
          description: issuesResult.error,
          variant: 'destructive',
        });
      } else {
        setFoundIssues(issuesResult);
        toast({
            title: 'Plan Generated!',
            description: `Found ${issuesResult.length} issues to update.`,
        });
      }

    } catch (error) {
      console.error(error);
      toast({
        title: 'An error occurred',
        description: 'Could not process your request. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6 pt-4">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="bulk-command">Your command in plain English</Label>
          <div className="relative">
            <Textarea
              id="bulk-command"
              placeholder="e.g., 'Move all stories in sprint Phoenix Q4 to In Progress'"
              value={command}
              onChange={(e) => setCommand(e.target.value)}
              className="pr-12"
              rows={3}
            />
            <Button
              type="submit"
              size="icon"
              className="absolute right-2 top-1/2 -translate-y-1/2"
              disabled={isLoading}
            >
              <Send className="h-5 w-5" />
            </Button>
          </div>
        </div>
        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Generating Plan...
            </>
          ) : (
            'Generate Bulk Action Plan'
          )}
        </Button>
      </form>
      
      {isLoading && !actionPlan && (
        <div className="space-y-4">
            <Card>
                <CardHeader>
                    <CardTitle>Generating Plan...</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                     <Skeleton className="h-4 w-3/4" />
                     <Skeleton className="h-4 w-1/2" />
                </CardContent>
            </Card>
            <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-muted/50 p-12 text-center h-[400px]">
                <Loader2 className="mx-auto h-12 w-12 text-muted-foreground animate-spin" />
                <h3 className="mt-4 text-lg font-semibold text-foreground">Searching Jira...</h3>
            </div>
        </div>
      )}

      {actionPlan && (
        <div className="space-y-6">
            <Card>
                <CardHeader className="flex-row items-start gap-4 space-y-0">
                    <Bot className="h-8 w-8 text-primary mt-1" />
                    <div className="flex-1">
                        <CardTitle>AI Generated Plan</CardTitle>
                        <CardDescription>The AI has interpreted your command and generated the following plan. Review it before proceeding.</CardDescription>
                    </div>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <Label>Reasoning</Label>
                        <p className="text-sm text-muted-foreground">{actionPlan.reasoning}</p>
                    </div>
                    <div>
                        <Label>Generated JQL</Label>
                        <div className="rounded-md bg-secondary p-4 font-mono text-sm">
                            <JqlSyntaxHighlighter jql={actionPlan.jql} />
                        </div>
                    </div>
                    <div>
                        <Label>Target Status</Label>
                        <div><Badge variant="outline">{actionPlan.targetStatus}</Badge></div>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Tickets to be Updated ({foundIssues.length})</CardTitle>
                    <CardDescription>These are the tickets that match the JQL and will be moved to <Badge variant="secondary" className="mx-1">{actionPlan.targetStatus}</Badge>.</CardDescription>
                </CardHeader>
                <CardContent>
                    <IssuesTab issues={foundIssues} jiraUrl={jiraUrl} />

                    {foundIssues.length > 0 && (
                        <>
                            <Alert variant="destructive" className="mt-4">
                                <FileWarning className="h-4 w-4" />
                                <AlertTitle>Action Not Implemented</AlertTitle>
                                <AlertDescription>
                                Executing the bulk update is not yet implemented. This is a preview of the tickets that would be affected.
                                </AlertDescription>
                            </Alert>
                             <Button disabled className="w-full mt-4">Execute Bulk Update (Coming Soon)</Button>
                        </>
                    )}
                </CardContent>
            </Card>

        </div>
      )}

    </div>
  );
}
