
'use client';

import { createBulkActionPlan } from '@/ai/flows/create-bulk-action-plan';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Skeleton } from '@/components/ui/skeleton';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { searchJira, bulkUpdateJiraIssues } from '@/lib/actions';
import type { JiraIssue } from '@/lib/types';
import { Bot, FileWarning, Loader2, Send, Copy } from 'lucide-react';
import React, { useState } from 'react';
import { JqlSyntaxHighlighter } from './jql-syntax-highlighter';
import { IssuesTab } from './issues-tab';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { Progress } from './ui/progress';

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

type UpdateState = 'idle' | 'in-progress' | 'success' | 'error';
type UpdateError = {key: string, error: string};

export function BulkActionsTab({ jiraUrl, jiraEmail, jiraApiToken }: BulkActionsTabProps) {
  const [command, setCommand] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [actionPlan, setActionPlan] = useState<ActionPlan | null>(null);
  const [foundIssues, setFoundIssues] = useState<JiraIssue[]>([]);
  
  const [updateState, setUpdateState] = useState<UpdateState>('idle');
  const [updateProgress, setUpdateProgress] = useState(0);
  const [updateErrors, setUpdateErrors] = useState<UpdateError[]>([]);


  const { toast } = useToast();

  const handleGeneratePlan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!command.trim()) return;

    setIsLoading(true);
    setActionPlan(null);
    setFoundIssues([]);
    setUpdateState('idle');
    setUpdateErrors([]);
    setUpdateProgress(0);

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

  const handleExecuteUpdate = async () => {
    if (!actionPlan || foundIssues.length === 0) return;

    setUpdateState('in-progress');
    setUpdateErrors([]);
    setUpdateProgress(0);

    const issueKeys = foundIssues.map(i => i.key);
    const total = issueKeys.length;

    // We can't use the result of bulkUpdateJiraIssues to show progress
    // so we'll simulate it. This is not ideal but good for UX.
    const progressInterval = setInterval(() => {
        setUpdateProgress(prev => Math.min(prev + 100/total, 95));
    }, 500);

    const result = await bulkUpdateJiraIssues({
        issueKeys,
        targetStatus: actionPlan.targetStatus,
        jiraUrl,
        jiraEmail,
        jiraApiToken,
    });

    clearInterval(progressInterval);
    setUpdateProgress(100);

    if(result.errors.length > 0) {
        setUpdateState('error');
        setUpdateErrors(result.errors);
        toast({
            title: 'Bulk Update Finished with Errors',
            description: `${result.successCount} issues updated. ${result.errors.length} failed.`,
            variant: 'destructive',
        });
    } else {
        setUpdateState('success');
        toast({
            title: 'Bulk Update Successful!',
            description: `Successfully updated ${result.successCount} issues.`,
        });
        // Refresh issues list
        const refreshedIssues = await searchJira({ jql: actionPlan.jql, jiraUrl, jiraEmail, jiraApiToken });
        if (!('error' in refreshedIssues)) {
            setFoundIssues(refreshedIssues);
        }
    }
  };

  const handleCopyErrors = () => {
    const errorString = updateErrors.map(err => `${err.key}: ${err.error}`).join('\n');
    navigator.clipboard.writeText(errorString);
    toast({ title: 'Errors copied to clipboard!' });
  }

  return (
    <div className="space-y-6 pt-4">
      <form onSubmit={handleGeneratePlan} className="space-y-4">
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
              disabled={isLoading || updateState === 'in-progress'}
            />
            <Button
              type="submit"
              size="icon"
              className="absolute right-2 top-1/2 -translate-y-1/2"
              disabled={isLoading || updateState === 'in-progress'}
            >
              <Send className="h-5 w-5" />
            </Button>
          </div>
        </div>
        <Button type="submit" className="w-full" disabled={isLoading || updateState === 'in-progress'}>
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
                        <div className="mt-4 space-y-4">
                            {updateState === 'in-progress' && (
                                <div className="space-y-2">
                                    <Label>Updating...</Label>
                                    <Progress value={updateProgress} />
                                    <p className="text-sm text-muted-foreground text-center">{Math.round(updateProgress)}% complete</p>
                                </div>
                            )}

                            {updateState === 'error' && updateErrors.length > 0 && (
                                 <Alert variant="destructive">
                                    <FileWarning className="h-4 w-4" />
                                    <div className="flex justify-between items-start">
                                      <div>
                                        <AlertTitle>Update Errors</AlertTitle>
                                        <AlertDescription>
                                            <ul className="list-disc pl-5 text-xs max-h-40 overflow-y-auto">
                                                {updateErrors.map(err => <li key={err.key}><strong>{err.key}:</strong> {err.error}</li>)}
                                            </ul>
                                        </AlertDescription>
                                      </div>
                                      <Button variant="ghost" size="icon" onClick={handleCopyErrors}>
                                        <Copy className="h-4 w-4" />
                                        <span className="sr-only">Copy Errors</span>
                                      </Button>
                                    </div>
                                </Alert>
                            )}

                            {updateState === 'success' && (
                                 <Alert>
                                    <AlertTitle>Update Complete!</AlertTitle>
                                    <AlertDescription>
                                        All tickets were processed. Check the issue list above for updated statuses.
                                    </AlertDescription>
                                </Alert>
                            )}
                            
                             <Button 
                                onClick={handleExecuteUpdate}
                                className="w-full"
                                disabled={updateState === 'in-progress'}
                            >
                                {updateState === 'in-progress' ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        Executing...
                                    </>
                                ) : (
                                    `Execute Bulk Update (${foundIssues.length} issues)`
                                )}
                            </Button>
                        </div>
                    )}
                </CardContent>
            </Card>

        </div>
      )}

    </div>
  );
}
