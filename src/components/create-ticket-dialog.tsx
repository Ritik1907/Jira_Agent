
'use client';

import { createTicketFromPrompt } from '@/ai/flows/create-ticket-from-prompt';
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
import { Skeleton } from '@/components/ui/skeleton';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Sparkles } from 'lucide-react';
import React, { useState, useEffect } from 'react';

interface CreateTicketDialogProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  jiraUrl: string;
  onJiraUrlChange: (url: string) => void;
}

export function CreateTicketDialog({ isOpen, setIsOpen, jiraUrl, onJiraUrlChange }: CreateTicketDialogProps) {
  const [prompt, setPrompt] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [projectKey, setProjectKey] = useState('');
  const [summary, setSummary] = useState('');
  const [description, setDescription] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    if (isOpen) {
        setPrompt('');
        setProjectKey('');
        setSummary('');
        setDescription('');
        setIsAnalyzing(false);
    }
  }, [isOpen]);

  const handleAiAnalyze = async () => {
    if (!prompt.trim()) return;

    setIsAnalyzing(true);
    setProjectKey('');
    setSummary('');
    setDescription('');

    try {
        const result = await createTicketFromPrompt({ prompt });
        setProjectKey(result.projectKey);
        setSummary(result.summary);
        setDescription(result.description);
        toast({
            title: "Analysis Complete",
            description: "Ticket details have been populated below."
        })
    } catch(error) {
        console.error(error);
        toast({
            title: "Analysis Failed",
            description: "Could not generate ticket details from the prompt.",
            variant: "destructive"
        });
    } finally {
        setIsAnalyzing(false);
    }
  };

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
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Create Jira Ticket</DialogTitle>
          <DialogDescription>
            Describe the ticket you want to create in plain English, or fill out the fields manually.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
            <div className="space-y-2">
                <Label htmlFor="ai-prompt">Describe your ticket</Label>
                <Textarea
                    id="ai-prompt"
                    placeholder="e.g., Create a bug in PHOENIX for the broken login button"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    rows={3}
                />
            </div>
            <Button onClick={handleAiAnalyze} disabled={isAnalyzing || !prompt.trim()}>
                {isAnalyzing ? <Loader2 className="mr-2 animate-spin" /> : <Sparkles className="mr-2" />}
                Analyze with AI
            </Button>
            
            <div className="relative my-2">
                <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-background px-2 text-muted-foreground">
                    Ticket Details
                    </span>
                </div>
            </div>

            {isAnalyzing ? (
                <div className="space-y-4">
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-24 w-full" />
                </div>
            ) : (
                <>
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
                </>
            )}
        </div>
        <DialogFooter>
          <Button onClick={handleCreateTicket} disabled={isAnalyzing}>Create Ticket</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
