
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

interface CreateTicketDialogProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  jiraUrl: string;
  onJiraUrlChange: (url: string) => void;
}

interface TicketDetails {
  projectKey: string;
  summary: string;
  description: string;
  issueType: string;
  priority?: string;
  assignee?: string;
}

// In a real app, these would be fetched from the Jira API
const AVAILABLE_PROJECTS = ['PHOENIX', 'RIT', 'JIRA', 'PROJ'];
const AVAILABLE_ISSUE_TYPES = ['Task', 'Bug', 'Story', 'Epic'];


export function CreateTicketDialog({ isOpen, setIsOpen, jiraUrl, onJiraUrlChange }: CreateTicketDialogProps) {
  const [prompt, setPrompt] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [ticketDetails, setTicketDetails] = useState<TicketDetails>({
    projectKey: '',
    summary: '',
    description: '',
    issueType: 'Task',
  });
  const { toast } = useToast();

  useEffect(() => {
    if (isOpen) {
        setPrompt('');
        setTicketDetails({
            projectKey: '',
            summary: '',
            description: '',
            issueType: 'Task',
        });
        setIsAnalyzing(false);
    }
  }, [isOpen]);

  const handleAiAnalyze = async () => {
    if (!prompt.trim()) return;

    setIsAnalyzing(true);
    setTicketDetails({
        projectKey: '',
        summary: '',
        description: '',
        issueType: 'Task',
    });

    try {
        const result = await createTicketFromPrompt({ prompt });
        setTicketDetails({
            projectKey: result.projectKey,
            summary: result.summary,
            description: result.description,
            issueType: result.issueType,
            priority: result.priority,
            assignee: result.assignee,
        });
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
    if (!jiraUrl || !ticketDetails.projectKey || !ticketDetails.summary) {
      toast({
        title: 'Missing Information',
        description: 'Please fill in Jira URL, Project, and Summary.',
        variant: 'destructive',
      });
      return;
    }

    // This is a dummy function. A real app would need a mapping or an API call.
    // For now, let's assume a common pattern that might work for some Jira instances.
    const getProjectIdFromKey = (projectKey: string) => {
      // This is a hack. Jira project IDs are numeric and not derivable from the key.
      // For the purpose of the URL, we'll try with a common default project ID like 10000 if the key is 'RIT' as a demo.
      if (projectKey === 'RIT') return '10000';
      // A better fallback is to just not send the PID and rely on other parameters.
      return ''; 
    };
    
    // Basic mapping. A real app might fetch these from Jira's API.
    const getIssueTypeId = (typeName: string) => {
      switch (typeName?.toLowerCase()) {
          case 'story': return '10001';
          case 'bug': return '10004';
          case 'epic': return '10000';
          case 'task':
          default: return '10002';
      }
    }

    // Basic mapping. A real app might fetch these from Jira's API.
    const getPriorityId = (priorityName?: string) => {
        switch (priorityName?.toLowerCase()) {
            case 'highest': return '1';
            case 'high': return '2';
            case 'medium': return '3';
            case 'low': return '4';
            case 'lowest': return '5';
            default: return '3'; // Default to Medium
        }
    }

    const createUrl = new URL(`${jiraUrl}/secure/CreateIssueDetails!init.jspa`);
    const pid = getProjectIdFromKey(ticketDetails.projectKey);
    if(pid) createUrl.searchParams.set('pid', pid);
    createUrl.searchParams.set('projectKey', ticketDetails.projectKey); // Also pass projectKey
    createUrl.searchParams.set('issuetype', getIssueTypeId(ticketDetails.issueType));
    createUrl.searchParams.set('summary', ticketDetails.summary);
    createUrl.searchParams.set('description', ticketDetails.description);
    if (ticketDetails.priority) {
        createUrl.searchParams.set('priority', getPriorityId(ticketDetails.priority));
    }
    if (ticketDetails.assignee) {
        createUrl.searchParams.set('assignee', ticketDetails.assignee === 'me' ? '' : ticketDetails.assignee);
    }

    window.open(createUrl.toString(), '_blank');
    setIsOpen(false);
  };
  

  const handleDetailChange = (field: keyof TicketDetails, value: string) => {
      setTicketDetails(prev => ({ ...prev, [field]: value }));
  }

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
                    Project
                    </Label>
                     <Select value={ticketDetails.projectKey} onValueChange={(value) => handleDetailChange('projectKey', value)}>
                        <SelectTrigger className="col-span-3">
                            <SelectValue placeholder="Select a project" />
                        </SelectTrigger>
                        <SelectContent>
                            {AVAILABLE_PROJECTS.map(proj => (
                                <SelectItem key={proj} value={proj}>{proj}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="issue-type" className="text-right">
                    Issue Type
                    </Label>
                    <Select value={ticketDetails.issueType} onValueChange={(value) => handleDetailChange('issueType', value)}>
                        <SelectTrigger className="col-span-3">
                            <SelectValue placeholder="Select an issue type" />
                        </SelectTrigger>
                        <SelectContent>
                            {AVAILABLE_ISSUE_TYPES.map(type => (
                                <SelectItem key={type} value={type}>{type}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="summary" className="text-right">
                    Summary
                    </Label>
                    <Input
                    id="summary"
                    value={ticketDetails.summary}
                    onChange={(e) => handleDetailChange('summary', e.target.value)}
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
                    value={ticketDetails.description}
                    onChange={(e) => handleDetailChange('description', e.target.value)}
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
