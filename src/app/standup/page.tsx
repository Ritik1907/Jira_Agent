
'use client';

import { getJiraAssignees } from '@/ai/flows/get-jira-assignees';
import { runStandupFlow } from '@/ai/flows/start-standup-flow';
import { textToSpeech } from '@/ai/flows/text-to-speech';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { useLocalStorage } from '@/hooks/use-local-storage';
import type { JiraAssignee, JiraIssue } from '@/lib/types';
import { ArrowLeft, Loader2, Mic, Play, SkipForward, Square, User, AlertTriangle, CheckCircle2, Send, Ticket } from 'lucide-react';
import Link from 'next/link';
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { CountdownCircle } from '@/components/countdown-circle';
import { processStandupUpdate } from '@/ai/flows/process-standup-update';
import { Badge } from '@/components/ui/badge';
import { addStandupUpdateToSheet } from '@/ai/flows/add-standup-update-to-sheet';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { getStandupSummary } from '@/ai/flows/get-standup-summary';
import type { StandupEntry } from '@/ai/flows/get-standup-summary';
import { StandupSummary } from '@/components/standup-summary';
import { searchJira } from '@/lib/actions';


type ScrumState = 'idle' | 'starting' | 'listening' | 'processing' | 'finished' | 'speaking';
const COUNTDOWN_SECONDS = 30;

interface ProcessedUpdate {
    participantName: string;
    update: string;
    blocker: string;
    transcription: string;
    mentionedKeys?: string[];
    mentionedIssues?: JiraIssue[];
}

export default function StandupPage() {
  const [jiraUrl] = useLocalStorage('jiraUrl', 'https://rittest.atlassian.net');
  const [jiraEmail] = useLocalStorage('jiraEmail', '');
  const [jiraApiToken] = useLocalStorage('jiraApiToken', '');
  const [jiraProjectKey, setJiraProjectKey] = useLocalStorage('jiraProjectKey', 'RIT');
  const [isMounted, setIsMounted] = useState(false);

  const [assignees, setAssignees] = useState<JiraAssignee[]>([]);
  const [isLoadingAssignees, setIsLoadingAssignees] = useState(true);
  const [summaryData, setSummaryData] = useState<StandupEntry[]>([]);
  const [isLoadingSummary, setIsLoadingSummary] = useState(true);

  const [scrumState, setScrumState] = useState<ScrumState>('idle');
  const [participants, setParticipants] = useState<string[]>([]);
  const [currentUserIndex, setCurrentUserIndex] = useState(0);
  const [processedUpdates, setProcessedUpdates] = useState<ProcessedUpdate[]>([]);
  const [timeLeft, setTimeLeft] = useState(COUNTDOWN_SECONDS);
  const [liveTranscript, setLiveTranscript] = useState('');
  const [typedUpdate, setTypedUpdate] = useState('');

  // For the async text form
  const [asyncUpdateName, setAsyncUpdateName] = useState('');
  const [asyncUpdateText, setAsyncUpdateText] = useState('');
  const [isSubmittingAsync, setIsSubmittingAsync] = useState(false);
  
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const finalTranscriptRef = useRef('');
  const processingRef = useRef(false); // Ref to prevent double processing
  const { toast } = useToast();

  const currentParticipant = participants[currentUserIndex];

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const fetchSummary = useCallback(async () => {
    setIsLoadingSummary(true);
    const result = await getStandupSummary();
    if (result.summary) {
      setSummaryData(result.summary);
    }
    if (result.error) {
      toast({
        title: 'Could not fetch standup summary',
        description: result.error,
        variant: 'destructive',
      });
    }
    setIsLoadingSummary(false);
  }, [toast]);

  useEffect(() => {
    async function fetchAssignees() {
      if (!jiraUrl || !jiraEmail || !jiraApiToken || !jiraProjectKey) {
        setIsLoadingAssignees(false);
        return;
      }
      setIsLoadingAssignees(true);
      const result = await getJiraAssignees({
        jiraProjectKey,
        jiraUrl,
        jiraEmail,
        jiraApiToken,
      });
      if (result.assignees) {
        setAssignees(result.assignees);
      }
      if (result.error) {
        toast({
          title: 'Could not fetch assignees',
          description: result.error,
          variant: 'destructive',
        });
      }
      setIsLoadingAssignees(false);
    }
    if (isMounted) {
      fetchAssignees();
      fetchSummary();
    }
  }, [isMounted, jiraProjectKey, jiraUrl, jiraEmail, jiraApiToken, toast, fetchSummary]);

  const playAudio = useCallback((audioDataUri: string, onEndCallback: () => void = () => {}) => {
    if (audioRef.current && audioDataUri && audioDataUri.startsWith('data:audio')) {
      setScrumState('speaking');
      audioRef.current.src = audioDataUri;
      audioRef.current.play().catch(e => {
        console.error("Audio play failed:", e);
        onEndCallback();
      });
      audioRef.current.onended = onEndCallback;
    } else {
        onEndCallback();
    }
  }, []);

  const startListening = useCallback(() => {
    if (!recognitionRef.current || scrumState === 'listening') return;
    processingRef.current = false;
    finalTranscriptRef.current = '';
    setLiveTranscript('');
    setTypedUpdate(''); // Clear typed update as well
    recognitionRef.current.start();
    setScrumState('listening');
    
    setTimeLeft(COUNTDOWN_SECONDS);
    if(timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
        setTimeLeft(prev => {
            if (prev <= 1) {
                if (timerRef.current) clearInterval(timerRef.current);
                if (recognitionRef.current && !processingRef.current) {
                    recognitionRef.current.stop();
                }
                return 0;
            }
            return prev - 1;
        });
    }, 1000);
  }, [scrumState]);

  const handleNextPerson = useCallback(async (isSkip = false) => {
      const nextIndex = currentUserIndex + 1;

      let textToSay = '';
      if (nextIndex >= participants.length) {
          textToSay = "That's everyone! Great standup, team.";
      } else {
          const nextParticipant = participants[nextIndex];
          const actionText = isSkip ? `Okay, skipping ${currentParticipant}.` : `Thank you, ${currentParticipant}.`;
          textToSay = `${actionText} Next up is ${nextParticipant}. What did you do, what's next, and are there any blockers?`;
      }
      
      setScrumState('processing');
      const { audio } = await textToSpeech(textToSay);
      
      playAudio(audio, () => {
          if (nextIndex >= participants.length) {
              setScrumState('finished');
              fetchSummary(); // Refresh summary at the end
          } else {
              setCurrentUserIndex(nextIndex);
              startListening();
          }
      });
  }, [currentUserIndex, participants, currentParticipant, playAudio, startListening, fetchSummary]);

  const processTranscript = useCallback(async (transcript: string) => {
    if (processingRef.current) return;
    processingRef.current = true;
    
    if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
    }
    
    setScrumState('processing');
    try {
      if (currentParticipant && transcript.trim()) {
        const structuredResult = await processStandupUpdate({
          participantName: currentParticipant,
          updateText: transcript,
        });

        // Send the structured data to the sheet first
        const sheetResult = await addStandupUpdateToSheet({
            name: structuredResult.participantName,
            update: structuredResult.update,
            blocker: structuredResult.blocker,
            mentionedKeys: structuredResult.mentionedKeys,
        });

        if (sheetResult.success) {
            toast({
                title: 'Update Saved!',
                description: `Successfully saved ${structuredResult.participantName}'s update to the Google Sheet.`,
                action: ( <div className="p-1 rounded-full bg-green-500 text-white"><CheckCircle2 className="h-4 w-4" /></div> )
            });
        } else {
             toast({
                title: 'Failed to Save Update',
                description: sheetResult.message,
                variant: 'destructive',
            });
        }

        let mentionedIssues: JiraIssue[] = [];
        if (structuredResult.mentionedKeys && structuredResult.mentionedKeys.length > 0) {
            const issuesResult = await searchJira({
                jql: `issueKey in (${structuredResult.mentionedKeys.join(',')})`,
                jiraUrl,
                jiraEmail,
                jiraApiToken,
            });
            if (!('error' in issuesResult)) {
                mentionedIssues = issuesResult;
            }
        }
        
        const finalUpdate = { ...structuredResult, mentionedIssues };
        setProcessedUpdates(prev => [...prev, finalUpdate]);
      }
    } catch (e) {
      const error = e instanceof Error ? e.message : 'An unknown error occurred.';
      console.error("Error processing standup update:", e);
      toast({
        title: 'Transcript Processing Failed',
        description: error,
        variant: 'destructive',
      });
    } finally {
      handleNextPerson(transcript.trim().length === 0);
    }
  }, [currentParticipant, toast, handleNextPerson, jiraUrl, jiraEmail, jiraApiToken]);
  
  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
    // Directly process transcript if listening was active to avoid getting stuck
    if (scrumState === 'listening' && !processingRef.current) {
      processTranscript(finalTranscriptRef.current || liveTranscript);
    }
  }, [scrumState, liveTranscript, processTranscript]);

  const handleTypedSubmit = () => {
    if (!typedUpdate.trim()) return;
    if (recognitionRef.current) {
        recognitionRef.current.stop();
    }
    if (!processingRef.current) {
        processTranscript(typedUpdate);
    }
  };

  const handleAsyncSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!asyncUpdateName.trim() || !asyncUpdateText.trim()) {
      toast({ title: 'Missing Information', description: 'Please provide a name and an update.', variant: 'destructive' });
      return;
    }

    setIsSubmittingAsync(true);
    try {
      const structuredResult = await processStandupUpdate({
        participantName: asyncUpdateName,
        updateText: asyncUpdateText,
      });

      const sheetResult = await addStandupUpdateToSheet({
        name: structuredResult.participantName,
        update: structuredResult.update,
        blocker: structuredResult.blocker,
        mentionedKeys: structuredResult.mentionedKeys,
      });

      if (sheetResult.success) {
        toast({
          title: 'Update Submitted!',
          description: `Successfully saved update for ${asyncUpdateName}.`,
        });
        setAsyncUpdateName('');
        setAsyncUpdateText('');
        fetchSummary(); // Refresh summary after submission
      } else {
        toast({
          title: 'Submission Failed',
          description: sheetResult.message,
          variant: 'destructive',
        });
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
      toast({
        title: 'Error',
        description: errorMessage,
        variant: 'destructive',
      });
    } finally {
      setIsSubmittingAsync(false);
    }
  };
  
  useEffect(() => {
      if (typeof window !== 'undefined' && ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window)) {
          const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
          recognitionRef.current = new SpeechRecognition();
          const recognition = recognitionRef.current;
          recognition.continuous = true;
          recognition.interimResults = true;
          recognition.lang = 'en-US';

          recognition.onresult = (event: SpeechRecognitionEvent) => {
              let interimTranscript = '';
              let finalSinceLastResult = '';
              for (let i = event.resultIndex; i < event.results.length; ++i) {
                  if (event.results[i].isFinal) {
                      finalSinceLastResult += event.results[i][0].transcript + ' ';
                  } else {
                      interimTranscript += event.results[i][0].transcript;
                  }
              }
              if (finalSinceLastResult) {
                finalTranscriptRef.current += finalSinceLastResult;
              }
              setLiveTranscript(finalTranscriptRef.current + interimTranscript);
          };

          recognition.onend = () => {
             if (!processingRef.current && scrumState === 'listening') {
                 processTranscript(finalTranscriptRef.current || liveTranscript);
             }
          };

          recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
              if (event.error !== 'no-speech' && event.error !== 'aborted') {
                  toast({ title: 'Speech Recognition Error', description: event.error, variant: 'destructive' });
              }
              if (!processingRef.current) {
                processTranscript(''); 
              }
          };
      }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); 


  const startStandup = async () => {
    setScrumState('starting');
    setProcessedUpdates([]);
    try {
        const result = await runStandupFlow({ jiraProjectKey, jiraUrl, jiraEmail, jiraApiToken });
        if (result.participants.length === 0) {
            toast({ title: 'No Users Found', description: "Couldn't find any assigned users in that project to start the standup.", variant: 'destructive' });
            setScrumState('idle');
            return;
        }
        setParticipants(result.participants);
        setCurrentUserIndex(0);
        
        playAudio(result.welcomeAudio, () => {
            startListening();
        });

    } catch (e) {
        const error = e instanceof Error ? e.message : 'An unknown error occurred.';
        toast({ title: 'Could not start standup', description: error, variant: 'destructive' });
        setScrumState('idle');
    }
  }

  const endStandup = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (recognitionRef.current) {
      recognitionRef.current.abort();
    }
    setScrumState('idle');
    setParticipants([]);
    setCurrentUserIndex(0);
  }
  
  const getStatusText = () => {
    switch(scrumState) {
        case 'idle': return 'Click "Start Scrum" to begin.';
        case 'starting': return 'Getting things ready...';
        case 'listening': return `Recording ${currentParticipant}'s update...`;
        case 'processing': return `Processing and saving for ${currentParticipant}...`;
        case 'speaking': return 'Speaking...';
        case 'finished': return "Standup complete! Great job, team.";
        default: return "Ready";
    }
  }
  
  const renderContent = () => {
    if (!isMounted) {
      return (
        <div className="p-4 md:p-6 space-y-6">
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-48 w-full" />
          <Skeleton className="h-64 w-full" />
        </div>
      );
    }
    
    if (scrumState !== 'idle') {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4 md:p-6">
            <Card>
                <CardHeader className="relative">
                    <CardTitle>Daily Scrum Agent</CardTitle>
                    <CardDescription>{getStatusText()}</CardDescription>
                     {scrumState === 'listening' && (
                        <div className="absolute top-4 right-4">
                            <CountdownCircle timeLeft={timeLeft} totalTime={COUNTDOWN_SECONDS} />
                        </div>
                    )}
                </CardHeader>
                <CardContent className="flex flex-col items-center justify-center space-y-4 p-4 rounded-lg bg-muted/50 h-[380px]">
                   
                     {(scrumState !== 'idle' && scrumState !== 'finished') && (
                        <>
                            <p className="text-xl font-semibold">Up next: <span className="text-primary">{currentParticipant || '...'}</span></p>
                            <div className="flex items-center space-x-2 text-muted-foreground">
                                {scrumState === 'listening' ? <Mic className="h-6 w-6 text-destructive animate-pulse" /> : <Loader2 className="h-6 w-6 animate-spin" />}
                                <span>{scrumState.charAt(0).toUpperCase() + scrumState.slice(1)}...</span>
                            </div>
                             {liveTranscript && (
                                <p className="text-sm text-center text-muted-foreground p-2 bg-background/50 rounded-md max-h-24 overflow-y-auto">{liveTranscript}</p>
                            )}

                            {scrumState === 'listening' && (
                                <div className="w-full space-y-2 pt-2">
                                    <Label htmlFor="typed-update">Or type your update</Label>
                                    <div className="relative">
                                        <Textarea
                                            id="typed-update"
                                            placeholder={`Type update for ${currentParticipant}...`}
                                            value={typedUpdate}
                                            onChange={(e) => setTypedUpdate(e.target.value)}
                                            rows={3}
                                            className="pr-12"
                                        />
                                        <Button
                                            size="icon"
                                            className="absolute right-2 top-1/2 -translate-y-1/2"
                                            onClick={handleTypedSubmit}
                                            disabled={!typedUpdate.trim()}
                                        >
                                            <Send className="h-5 w-5" />
                                        </Button>
                                    </div>
                                </div>
                            )}

                            <div className="flex gap-4 pt-4">
                                <Button onClick={() => handleNextPerson(true)} variant="outline" disabled={scrumState !== 'listening'}><SkipForward className="mr-2" />Skip / Next</Button>
                                <Button onClick={endStandup} variant="destructive"><Square className="mr-2" />End Standup</Button>
                            </div>
                        </>
                     )}
                      {scrumState === 'finished' && (
                         <Button onClick={endStandup} size="lg">
                            <Play className="mr-2" />
                            Start Over
                         </Button>
                     )}
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle>Today's Updates ({processedUpdates.length})</CardTitle>
                    <CardDescription>AI-processed updates, saved to your spreadsheet.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ScrollArea className="h-[380px]">
                        <div className="space-y-4">
                            {processedUpdates.length === 0 ? (
                                <p className="text-sm text-muted-foreground text-center py-10">No updates yet for today.</p>
                            ) : (
                                processedUpdates.map((update, index) => (
                                    <div key={index} className="space-y-2 p-3 rounded-lg bg-muted/50 relative group">
                                        <p className="font-semibold text-sm">{update.participantName}</p>
                                        <p className="text-sm text-foreground/90"><span className="font-medium">Update:</span> {update.update}</p>
                                        <div className="flex items-center gap-2">
                                            <p className="text-sm font-medium">Blocker:</p>
                                            {update.blocker.toLowerCase() === 'none' ? (
                                                <Badge variant="secondary">None</Badge>
                                            ) : (
                                                <Badge variant="destructive" className="flex items-center gap-1">
                                                    <AlertTriangle className="h-3 w-3" /> {update.blocker}
                                                </Badge>
                                            )}
                                        </div>
                                        {update.mentionedIssues && update.mentionedIssues.length > 0 && (
                                            <div className="pt-2">
                                                <p className="text-xs font-semibold mb-1">Mentioned Tickets:</p>
                                                <div className="flex flex-wrap gap-2">
                                                    {update.mentionedIssues.map(issue => (
                                                        <a 
                                                            key={issue.key}
                                                            href={`${jiraUrl}/browse/${issue.key}`}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                        >
                                                            <Badge variant="outline" className="hover:bg-accent">
                                                                <Ticket className="h-3 w-3 mr-1"/>
                                                                {issue.key}
                                                            </Badge>
                                                        </a>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                ))
                            )}
                        </div>
                    </ScrollArea>
                </CardContent>
            </Card>
        </div>
      );
    }

    return (
       <div className="p-4 md:p-6 space-y-6">
            <div>
              <CardHeader className="px-0">
                  <CardTitle>Team Members</CardTitle>
                  <CardDescription>These are the active members in the '{jiraProjectKey}' project.</CardDescription>
              </CardHeader>
              {isLoadingAssignees ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                  {Array.from({ length: 12 }).map((_, i) => (
                    <div key={i} className="flex flex-col items-center gap-2">
                      <Skeleton className="h-20 w-20 rounded-full" />
                      <Skeleton className="h-4 w-24" />
                    </div>
                  ))}
                </div>
              ) : assignees.length > 0 ? (
                <ScrollArea className="h-[200px]">
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
                    {assignees.map((assignee) => (
                      <div key={assignee.accountId} className="flex flex-col items-center text-center gap-2">
                        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-muted border-2 border-primary/50 text-4xl" data-ai-hint="person emoji">
                          <span>👤</span>
                        </div>
                        <p className="text-sm font-medium">{assignee.displayName}</p>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              ) : (
                <div className="flex flex-col items-center justify-center h-[200px] text-center">
                  <User className="h-16 w-16 text-muted-foreground" />
                  <h3 className="mt-4 text-lg font-semibold">No Assignees Found</h3>
                  <p className="mt-2 text-sm text-muted-foreground">Could not find any users with assigned tickets in the '{jiraProjectKey}' project.</p>
                </div>
              )}
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Submit a Written Standup Update</CardTitle>
                <CardDescription>If you prefer to type, you can submit your standup notes here.</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleAsyncSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-2 sm:col-span-1">
                      <Label htmlFor="async-name">Your Name</Label>
                      <Input 
                        id="async-name"
                        placeholder="Enter your name"
                        value={asyncUpdateName}
                        onChange={(e) => setAsyncUpdateName(e.target.value)}
                        disabled={isSubmittingAsync}
                      />
                    </div>
                    <div className="space-y-2 sm:col-span-2">
                      <Label htmlFor="async-update">Your Update</Label>
                      <Textarea 
                        id="async-update"
                        placeholder="What did you do yesterday? What are you doing today? Any blockers?"
                        value={asyncUpdateText}
                        onChange={(e) => setAsyncUpdateText(e.target.value)}
                        rows={3}
                        disabled={isSubmittingAsync}
                      />
                    </div>
                  </div>
                  <Button type="submit" className="w-full sm:w-auto" disabled={isSubmittingAsync}>
                    {isSubmittingAsync ? (
                      <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Submitting...</>
                    ) : (
                      'Submit Update'
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>

            <StandupSummary data={summaryData} isLoading={isLoadingSummary} jiraUrl={jiraUrl} />
        </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-background">
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-4">
            <Button variant="outline" size="icon" asChild>
              <Link href="/">
                <ArrowLeft />
              </Link>
            </Button>
            <h1 className="text-xl font-bold tracking-tight">
              {scrumState === 'idle' ? 'Daily Standup' : 'Live Standup Agent'}
            </h1>
          </div>
          {scrumState === 'idle' && (
            <Button onClick={startStandup} disabled={isLoadingAssignees || assignees.length === 0}>
                <Play className="mr-2" />
                Start Live Standup
            </Button>
          )}
        </div>
      </header>
      <main className="flex-1 overflow-y-auto">
        {renderContent()}
      </main>
      <audio ref={audioRef} style={{ display: 'none' }} />
    </div>
  );
}
