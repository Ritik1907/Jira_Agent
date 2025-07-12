
'use client';

import { englishToJqlConversion } from '@/ai/flows/english-to-jql';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Skeleton } from '@/components/ui/skeleton';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { searchJira } from '@/lib/actions';
import type { JiraIssue, Query } from '@/lib/types';
import { Copy, ExternalLink, Mic, Send, Star, Loader2 } from 'lucide-react';
import React, { useState, useRef, useEffect } from 'react';
import { JqlSyntaxHighlighter } from './jql-syntax-highlighter';
import { IssuesTab } from './issues-tab';

interface JqlConverterTabProps {
  jiraUrl: string;
  jiraEmail: string;
  jiraApiToken: string;
  onNewQuery: (query: Query) => void;
  onToggleFavorite: (query: Query) => void;
  favorites: Query[];
}

export function JqlConverterTab({ jiraUrl, jiraEmail, jiraApiToken, onNewQuery, onToggleFavorite, favorites }: JqlConverterTabProps) {
  const [englishQuery, setEnglishQuery] = useState('');
  const [jqlQuery, setJqlQuery] = useState('');
  const [currentQueryId, setCurrentQueryId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [foundIssues, setFoundIssues] = useState<JiraIssue[]>([]);
  const { toast } = useToast();
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window)) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        recognitionRef.current = new SpeechRecognition();
        const recognition = recognitionRef.current;
        recognition.continuous = false;
        recognition.lang = 'en-US';
        recognition.interimResults = false;

        recognition.onresult = (event: any) => {
            const transcript = event.results[0][0].transcript;
            setEnglishQuery(transcript);
            setIsRecording(false);
        };
        recognition.onerror = (event: any) => {
            toast({
                title: 'Voice search error',
                description: event.error,
                variant: 'destructive',
            });
            setIsRecording(false);
        };
        recognition.onend = () => {
          setIsRecording(false);
        };
    }
  }, [toast]);
  
  const handleVoiceSearch = () => {
      if (isRecording) {
          recognitionRef.current?.stop();
          setIsRecording(false);
      } else {
          if (recognitionRef.current) {
              recognitionRef.current.start();
              setIsRecording(true);
          } else {
              toast({
                  title: 'Unsupported Browser',
                  description: 'Voice search is not supported by your browser.',
                  variant: 'destructive',
              });
          }
      }
  };


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!englishQuery.trim()) return;

    setIsLoading(true);
    setJqlQuery('');
    setFoundIssues([]);
    
    try {
      const result = await englishToJqlConversion({ englishQuery });
      const newJqlQuery = result.jqlQuery;
      setJqlQuery(newJqlQuery);
      
      const newQueryObject = {
        id: new Date().toISOString(),
        english: englishQuery,
        jql: newJqlQuery,
      };
      setCurrentQueryId(newQueryObject.id);
      onNewQuery(newQueryObject);

      const issuesResult = await searchJira({
        jql: newJqlQuery,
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
            title: 'Success!',
            description: `Found ${issuesResult.length} issues matching your query.`,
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

  const handleCopy = () => {
    navigator.clipboard.writeText(jqlQuery);
    toast({ title: 'Copied to clipboard!' });
  };
  
  const handleOpenInJira = () => {
      if (!jiraUrl) {
          toast({
              title: 'Jira URL not set',
              description: 'Please set your Jira base URL first.',
              variant: 'destructive',
          });
          return;
      }
      const url = `${jiraUrl}/issues/?jql=${encodeURIComponent(jqlQuery)}`;
      window.open(url, '_blank');
  };
  
  const handleToggleFavorite = () => {
      if (!englishQuery || !jqlQuery || !currentQueryId) return;
      onToggleFavorite({ id: currentQueryId, english: englishQuery, jql: jqlQuery });
  };

  const isCurrentFavorite = currentQueryId ? favorites.some(fav => fav.id === currentQueryId) : false;

  return (
    <div className="space-y-6 pt-4">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
            <Label htmlFor="english-query">Your request in plain English</Label>
            <div className="relative">
                <Textarea
                    id="english-query"
                    placeholder="e.g., 'all high priority bugs in the 'Phoenix' project assigned to me'"
                    value={englishQuery}
                    onChange={(e) => setEnglishQuery(e.target.value)}
                    className="pr-20"
                    rows={3}
                />
                <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={handleVoiceSearch}
                    className="absolute right-11 top-1/2 -translate-y-1/2"
                >
                    <Mic className={`h-5 w-5 ${isRecording ? 'text-destructive' : ''}`} />
                </Button>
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
        <Button type="submit" className="w-full gradient-bg" disabled={isLoading}>
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Converting & Searching...
            </>
          ) : (
            'Convert to JQL & Search'
          )}
        </Button>
      </form>

      {(isLoading || jqlQuery) && (
        <div className="space-y-4 rounded-md border p-4">
          <Label htmlFor="jql-query">Generated JQL</Label>
          {isLoading && !jqlQuery ? (
            <div className="space-y-2">
              <Skeleton className="h-24 w-full" />
              <div className="flex justify-end gap-2">
                <Skeleton className="h-10 w-24" />
                <Skeleton className="h-10 w-36" />
                <Skeleton className="h-10 w-10" />
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="relative rounded-md bg-secondary p-4 font-mono text-sm">
                <JqlSyntaxHighlighter jql={jqlQuery} />
              </div>
              <div className="flex items-center justify-end gap-2">
                <Button variant="outline" onClick={handleCopy}>
                  <Copy className="mr-2" /> Copy
                </Button>
                <Button variant="outline" onClick={handleOpenInJira}>
                  <ExternalLink className="mr-2" /> Open in Jira
                </Button>
                <Button variant="ghost" size="icon" onClick={handleToggleFavorite}>
                  <Star className={`h-5 w-5 ${isCurrentFavorite ? 'fill-yellow-400 text-yellow-500' : ''}`} />
                </Button>
              </div>
            </div>
          )}
        </div>
      )}

      {(isLoading || foundIssues.length > 0) && (
        <div className="space-y-4 rounded-md border p-4">
            <Label>Found Issues ({foundIssues.length})</Label>
            {isLoading && foundIssues.length === 0 ? (
                 <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-muted/50 p-12 text-center h-[400px]">
                    <Loader2 className="mx-auto h-12 w-12 text-muted-foreground animate-spin" />
                    <h3 className="mt-4 text-lg font-semibold text-foreground">Searching Jira...</h3>
                 </div>
            ) : (
                <IssuesTab issues={foundIssues} jiraUrl={jiraUrl} />
            )}
        </div>
      )}
    </div>
  );
}
