'use client';

import { getTicketDetails } from '@/ai/flows/get-ticket-details-flow';
import type { GetTicketDetailsOutput } from '@/ai/flows/get-ticket-details-flow';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Search } from 'lucide-react';
import React, { useState } from 'react';
import { TicketDetails } from './ticket-details';
import { Skeleton } from './ui/skeleton';

interface TicketFinderTabProps {
  jiraUrl: string;
  jiraEmail: string;
  jiraApiToken: string;
}

export function TicketFinderTab({ jiraUrl, jiraEmail, jiraApiToken }: TicketFinderTabProps) {
  const [issueKey, setIssueKey] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [ticketDetails, setTicketDetails] = useState<GetTicketDetailsOutput | null>(null);
  const { toast } = useToast();

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!issueKey.trim()) {
      toast({
        title: 'Issue Key Required',
        description: 'Please enter a Jira issue key.',
        variant: 'destructive',
      });
      return;
    }
    if (!jiraUrl || !jiraEmail || !jiraApiToken) {
        toast({
            title: 'Configuration Missing',
            description: 'Please set your Jira URL, Email, and API Token in the sidebar.',
            variant: 'destructive',
        });
        return;
    }

    setIsLoading(true);
    setTicketDetails(null);

    try {
      const result = await getTicketDetails({
        issueKey: issueKey.trim(),
        jiraUrl,
        jiraEmail,
        jiraApiToken,
      });
      setTicketDetails(result);
    } catch (error: any) {
      console.error(error);
      toast({
        title: 'Failed to find ticket',
        description: error.message || 'Could not find the specified ticket. Please check the key and your configuration.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6 pt-4">
      <form onSubmit={handleSearch} className="space-y-2">
        <Label htmlFor="issue-key">Jira Issue Key</Label>
        <div className="flex gap-2">
          <Input
            id="issue-key"
            placeholder="e.g., PHOENIX-42"
            value={issueKey}
            onChange={(e) => setIssueKey(e.target.value.toUpperCase())}
            className="font-mono"
          />
          <Button type="submit" disabled={isLoading} className="min-w-[120px]">
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Search className="mr-2 h-4 w-4" />
            )}
            Search
          </Button>
        </div>
      </form>

      {isLoading && (
          <div className="space-y-4 rounded-md border p-4">
              <Skeleton className="h-8 w-1/4" />
              <Skeleton className="h-6 w-3/4" />
              <div className="grid grid-cols-3 gap-4 pt-4">
                  <Skeleton className="h-10 w-full" />
                  <Skeleton className="h-10 w-full" />
                  <Skeleton className="h-10 w-full" />
              </div>
              <Skeleton className="h-24 w-full mt-4" />
          </div>
      )}

      {ticketDetails && <TicketDetails ticket={ticketDetails} />}
    </div>
  );
}
