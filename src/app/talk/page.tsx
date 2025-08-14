
'use client';

import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { getJiraAssignees } from '@/ai/flows/get-jira-assignees';
import type { JiraAssignee } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function TalkPage() {
  const [jiraUrl] = useLocalStorage('jiraUrl', '');
  const [jiraEmail] = useLocalStorage('jiraEmail', '');
  const [jiraApiToken] = useLocalStorage('jiraApiToken', '');
  const [jiraProjectKey] = useLocalStorage('jiraProjectKey', 'RIT');
  
  const [assignees, setAssignees] = useState<JiraAssignee[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const { toast } = useToast();

  useEffect(() => {
    const fetchAssignees = async () => {
      if (!jiraUrl || !jiraEmail || !jiraApiToken || !jiraProjectKey) {
        setError("Jira configuration is missing. Please set it on the main page.");
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      setError(null);
      
      try {
        const result = await getJiraAssignees({
          jiraUrl,
          jiraEmail,
          jiraApiToken,
          jiraProjectKey,
        });

        if (result.error) {
          setError(result.error);
          toast({
            title: 'Failed to fetch assignees',
            description: result.error,
            variant: 'destructive',
          });
        } else {
          setAssignees(result.assignees);
        }
      } catch (e) {
        const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred';
        setError(errorMessage);
        toast({
          title: 'An unexpected error occurred',
          description: errorMessage,
          variant: 'destructive',
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchAssignees();
  }, [jiraUrl, jiraEmail, jiraApiToken, jiraProjectKey, toast]);

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex h-96 items-center justify-center rounded-lg border-2 border-dashed">
          <div className="flex flex-col items-center gap-2">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            <p className="text-muted-foreground">Fetching Jira Assignees...</p>
          </div>
        </div>
      );
    }
    
    if (error) {
         return (
            <div className="flex h-96 items-center justify-center rounded-lg border-2 border-dashed border-destructive/50 bg-destructive/10 text-destructive">
                <div className="text-center">
                    <h3 className="text-lg font-semibold">Error</h3>
                    <p>{error}</p>
                </div>
            </div>
        );
    }

    if (assignees.length === 0) {
        return (
            <div className="flex h-96 items-center justify-center rounded-lg border-2 border-dashed">
              <p className="text-muted-foreground">No assignees found in the '{jiraProjectKey}' project.</p>
            </div>
        );
    }
    
    return (
       <ScrollArea className="h-96">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 p-4">
                {assignees.map((assignee) => (
                    <div key={assignee.accountId} className="flex flex-col items-center text-center gap-2">
                        <Avatar className="h-16 w-16">
                            <AvatarImage src={assignee.avatarUrls['48x48']} alt={assignee.displayName} />
                            <AvatarFallback>{assignee.displayName.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <span className="text-sm font-medium">{assignee.displayName}</span>
                    </div>
                ))}
            </div>
        </ScrollArea>
    )
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-4xl">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-2xl">Jira Assignees</CardTitle>
              <div className="flex items-center gap-2">
                <Button>Start Scrum</Button>
                <Link href="/" passHref>
                    <Button variant="ghost">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Home
                    </Button>
                </Link>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {renderContent()}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
