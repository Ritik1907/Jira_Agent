
'use client';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import React, { useState, useEffect } from 'react';

interface CreateTicketDialogProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  jiraUrl: string;
  onJiraUrlChange: (url: string) => void;
}

export function CreateTicketDialog({ isOpen, setIsOpen, jiraUrl, onJiraUrlChange }: CreateTicketDialogProps) {
  const [projectKey, setProjectKey] = useState('');
  const [summary, setSummary] = useState('');
  const [description, setDescription] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    if (isOpen) {
        setProjectKey('');
        setSummary('');
        setDescription('');
    }
  }, [isOpen]);

  const handleCreateTicket = () => {
    if (!jiraUrl || !projectKey || !summary) {
      toast({
        title: 'Missing Information',
        description: 'Please fill in Jira URL, Project Key, and Summary.',
        variant: 'destructive',
      });
      return;
    }

    const createUrl = new URL(`${jiraUrl}/secure/CreateIssueDetails!init.jspa`);
    createUrl.searchParams.set('projectKey', projectKey);
    createUrl.searchParams.set('summary', summary);
    createUrl.searchParams.set('description', description);

    window.open(createUrl.toString(), '_blank');
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Create Jira Ticket</DialogTitle>
          <DialogDescription>
            Fill in the details below to create a new ticket in Jira. This will open in a new tab.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="dialog-jira-url" className="text-right">
              Jira URL
            </Label>
            <Input
              id="dialog-jira-url"
              value={jiraUrl}
              onChange={(e) => onJiraUrlChange(e.target.value)}
              className="col-span-3"
              placeholder="https://your-co.atlassian.net"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="project-key" className="text-right">
              Project Key
            </Label>
            <Input
              id="project-key"
              value={projectKey}
              onChange={(e) => setProjectKey(e.target.value)}
              className="col-span-3"
              placeholder="e.g., PHOENIX"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="summary" className="text-right">
              Summary
            </Label>
            <Input
              id="summary"
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              className="col-span-3"
              placeholder="Ticket summary"
            />
          </div>
          <div className="grid grid-cols-4 items-start gap-4">
            <Label htmlFor="description" className="text-right pt-2">
              Description
            </Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="col-span-3"
              placeholder="Optional ticket description"
              rows={4}
            />
          </div>
        </div>
        <DialogFooter>
          <Button onClick={handleCreateTicket}>Create Ticket</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
