
'use client';

import { getJiraAssignees } from '@/ai/flows/get-jira-assignees';
import { processStandupUpdate } from '@/ai/flows/process-standup-update';
import { runStandupFlow } from '@/ai/flows/start-standup-flow';
import { textToSpeech } from '@/ai/flows/text-to-speech';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { db } from '@/lib/firebase';
import type { JiraAssignee, StandupUpdate } from '@/lib/types';
import { collection, onSnapshot, orderBy, query, Timestamp, where } from 'firebase/firestore';
import { format } from 'date-fns';
import { ArrowLeft, Loader2, Mic, Play, SkipForward, Square, User } from 'lucide-react';
import Link from 'next/link';
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { CountdownCircle } from '@/components/countdown-circle';

type ScrumState = 'idle' | 'starting' | 'listening' | 'processing' | 'finished' | 'speaking';
const COUNTDOWN_SECONDS = 30;

export default function StandupPage() {
  const [jiraUrl] = useLocalStorage('jiraUrl', 'https://rittest.atlassian.net');
  const [jiraEmail] = useLocalStorage('jiraEmail', '');
  const [jiraApiToken] = useLocalStorage('jiraApiToken', '');
  const [jiraProjectKey] = useLocalStorage('jiraProjectKey', 'RIT');

  const [assignees, setAssignees] = useState<JiraAssignee[]>([]);
  const [isLoadingAssignees, setIsLoadingAssignees] = useState(true);

  const [scrumState, setScrumState] = useState<ScrumState>('idle');
  const [transcript, setTranscript] = useState('');
  const [participants, setParticipants] = useState<string[]>([]);
  const [currentUserIndex, setCurrentUserIndex] = useState(0);
  const [todaysUpdates, setTodaysUpdates] = useState<StandupUpdate[]>([]);
  const [timeLeft, setTimeLeft] = useState(COUNTDOWN_SECONDS);
  
  const recognitionRef = useRef<any>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const finalTranscriptRef = useRef('');
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const { toast } = useToast();

  const currentParticipant = participants[currentUserIndex];

  // Fetch assignees on component mount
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
    fetchAssignees();
  }, [jiraProjectKey, jiraUrl, jiraEmail, jiraApiToken, toast]);

  // Fetch today's standup updates from Firestore
  useEffect(() => {
    const today = new Date();
    const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const standupsCollection = collection(db, 'standups');
    const q = query(
      standupsCollection,
      where('timestamp', '>=', startOfToday),
      orderBy('timestamp', 'desc')
    );
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const updates = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as StandupUpdate));
      setTodaysUpdates(updates);
    });
    return () => unsubscribe();
  }, []);

  const playAudio = useCallback((audioDataUri: string, onEndCallback: () => void = () => {}) => {
    if (audioRef.current && audioDataUri && audioDataUri.startsWith('data:audio')) {
      setScrumState('speaking');
      audioRef.current.src = audioDataUri;
      audioRef.current.play().catch(e => {
        console.error("Audio play failed:", e);
        onEndCallback(); // Call callback on error to not block the flow
      });
      audioRef.current.onended = onEndCallback;
    } else {
        // If there is no valid audio, just run the callback to continue the flow.
        onEndCallback();
    }
  }, []);

  const stopListening = useCallback(() => {
    if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
    }
    if (recognitionRef.current) {
        recognitionRef.current.stop();
    }
  }, []);

  const handleNextPerson = useCallback(async (isSkip = false) => {
    stopListening();
    const nextIndex = currentUserIndex + 1;

    if (nextIndex >= participants.length) {
      setScrumState('processing');
      const { audio } = await textToSpeech("That's everyone! Great standup, team.");
      playAudio(audio, () => setScrumState('finished'));
      return;
    }

    setCurrentUserIndex(nextIndex);
    const nextParticipant = participants[nextIndex];
    setTranscript('');
    finalTranscriptRef.current = '';
    setScrumState('processing');

    const textToSay = isSkip
      ? `Okay, skipping for now. Next up is ${nextParticipant}. What's your update?`
      : `Thank you, ${currentParticipant}. Next up is ${nextParticipant}. What's your update?`;

    const { audio } = await textToSpeech(textToSay);
    playAudio(audio, () => setScrumState('listening'));
  }, [currentUserIndex, participants, playAudio, currentParticipant, stopListening]);

  const handleProcessUpdate = useCallback(async (text: string) => {
    if (!text.trim() || !currentParticipant) {
      // If there's no text, just move to the next person without processing.
      handleNextPerson(true);
      return;
    }
    
    // Don't set state to processing, just fire and forget the update.
    // The UI will move to the next person immediately.
    // The `onSnapshot` listener will pick up the new update for the UI.
    processStandupUpdate({
      participantName: currentParticipant,
      updateText: text,
    }).then(result => {
        // Log success or failure silently or with a subtle toast
        console.log(`Update processed for ${currentParticipant}`, result);
    }).catch(e => {
        const error = e instanceof Error ? e.message : 'An unknown error occurred.';
        toast({ title: 'Background Processing Failed', description: error, variant: 'destructive' });
    });

    // Move to the next person right away.
    handleNextPerson(false);

  }, [currentParticipant, toast, handleNextPerson]);
  
  // Initialize and manage Speech Recognition
  useEffect(() => {
    if (typeof window !== 'undefined' && ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window)) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        recognitionRef.current = new SpeechRecognition();
        const recognition = recognitionRef.current;
        recognition.continuous = true; // Listen continuously
        recognition.lang = 'en-US';
        recognition.interimResults = true;

        recognition.onresult = (event: SpeechRecognitionEvent) => {
            let interim = '';
            let final = '';
            for (let i = event.resultIndex; i < event.results.length; ++i) {
                if (event.results[i].isFinal) {
                    final += event.results[i][0].transcript;
                } else {
                    interim += event.results[i][0].transcript;
                }
            }
            if(final) finalTranscriptRef.current += (final + ' ');
            setTranscript(finalTranscriptRef.current + interim);
        };
        
        recognition.onend = () => {
            // Since we now process in the background, this can trigger the processing.
             if (scrumState === 'listening' && finalTranscriptRef.current.trim()) {
                handleProcessUpdate(finalTranscriptRef.current);
             }
             finalTranscriptRef.current = '';
        };

        recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
            if (event.error !== 'no-speech' && event.error !== 'aborted') {
              toast({ title: 'Voice recognition error', description: event.error, variant: 'destructive' });
            }
        };
    }
    return () => {
      stopListening();
      if (recognitionRef.current) {
        recognitionRef.current.onresult = null;
        recognitionRef.current.onend = null;
        recognitionRef.current.onerror = null;
        recognitionRef.current.abort();
      }
    };
  }, [scrumState, handleProcessUpdate, toast, stopListening]);

  // Start listening and timer when state changes to 'listening'
  useEffect(() => {
      if(scrumState === 'listening') {
          if (recognitionRef.current) {
            recognitionRef.current.start();
          }
          setTimeLeft(COUNTDOWN_SECONDS);
          timerRef.current = setInterval(() => {
              setTimeLeft(prev => {
                  if (prev <= 1) {
                      stopListening();
                      return 0;
                  }
                  return prev - 1;
              });
          }, 1000);
      }
      return () => {
        if(timerRef.current) clearInterval(timerRef.current);
      }
  }, [scrumState, stopListening]);

  const startStandup = async () => {
    setScrumState('starting');
    try {
        const result = await runStandupFlow({ jiraProjectKey, jiraUrl, jiraEmail, jiraApiToken });
        if (result.participants.length === 0) {
            toast({ title: 'No Users Found', description: "Couldn't find any assigned users in that project to start the standup.", variant: 'destructive' });
            setScrumState('idle');
            return;
        }
        setParticipants(result.participants);
        setCurrentUserIndex(0);
        setTranscript('');
        finalTranscriptRef.current = '';
        
        playAudio(result.welcomeAudio, () => {
            setScrumState('listening');
        });

    } catch (e) {
        const error = e instanceof Error ? e.message : 'An unknown error occurred.';
        toast({ title: 'Could not start standup', description: error, variant: 'destructive' });
        setScrumState('idle');
    }
  }

  const endStandup = () => {
    stopListening();
    setScrumState('idle');
    setParticipants([]);
    setCurrentUserIndex(0);
    setTranscript('');
    finalTranscriptRef.current = '';
  }
  
  const getStatusText = () => {
    switch(scrumState) {
        case 'idle': return 'Click "Start Scrum" to begin.';
        case 'starting': return 'Getting things ready...';
        case 'listening': return `Listening for ${currentParticipant}'s update...`;
        case 'processing': return `Processing update for ${currentParticipant}...`;
        case 'speaking': return 'Speaking...';
        case 'finished': return "Standup complete! Great job, team.";
        default: return "Ready";
    }
  }
  
  const renderContent = () => {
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
                <CardContent className="flex flex-col items-center justify-center space-y-4 p-4 rounded-lg bg-muted/50 h-[300px]">
                   
                     {(scrumState !== 'idle' && scrumState !== 'finished') && (
                        <>
                            <p className="text-xl font-semibold">Up next: <span className="text-primary">{currentParticipant || '...'}</span></p>
                            <div className="flex items-center space-x-2 text-muted-foreground">
                                {scrumState === 'listening' ? <Mic className="h-6 w-6 text-destructive animate-pulse" /> : <Loader2 className="h-6 w-6 animate-spin" />}
                                <span>{scrumState.charAt(0).toUpperCase() + scrumState.slice(1)}...</span>
                            </div>
                            {transcript && <p className="text-md italic text-center text-foreground/80">"{transcript}"</p>}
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
                    <CardTitle>Today's Updates ({todaysUpdates.length})</CardTitle>
                    <CardDescription>A live summary of all updates given today.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ScrollArea className="h-[300px]">
                        <div className="space-y-4">
                            {todaysUpdates.length === 0 ? (
                                <p className="text-sm text-muted-foreground text-center py-10">No updates yet for today.</p>
                            ) : (
                                todaysUpdates.map(update => (
                                    <div key={update.id} className="space-y-2 p-3 rounded-lg bg-muted/50">
                                        <div className="flex justify-between items-center">
                                            <p className="font-semibold text-sm">{update.participantName}</p>
                                            <p className="text-xs text-muted-foreground">
                                                {update.timestamp ? format(new Date((update.timestamp as Timestamp).seconds * 1000), 'p') : ''}
                                            </p>
                                        </div>
                                        <p className="text-sm text-foreground/90">{update.summary}</p>
                                        {update.blockers && <p className="text-sm text-destructive font-semibold">Blocker: {update.blockers}</p>}
                                        {update.mentionedKeys?.length > 0 && (
                                            <div className="flex flex-wrap gap-2 pt-1">
                                                {update.mentionedKeys.map(key => <Badge key={key} variant="secondary">{key}</Badge>)}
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
       <div className="p-4 md:p-6">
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
              <ScrollArea className="h-[calc(100vh-200px)]">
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
              <div className="flex flex-col items-center justify-center h-[calc(100vh-200px)] text-center">
                <User className="h-16 w-16 text-muted-foreground" />
                <h3 className="mt-4 text-lg font-semibold">No Assignees Found</h3>
                <p className="mt-2 text-sm text-muted-foreground">Could not find any users with assigned tickets in the '{jiraProjectKey}' project.</p>
              </div>
            )}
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
              {scrumState === 'idle' ? 'Jira Assignees' : 'Daily Scrum'}
            </h1>
          </div>
          {scrumState === 'idle' && (
            <Button onClick={startStandup} disabled={isLoadingAssignees || assignees.length === 0}>
                <Play className="mr-2" />
                Start Scrum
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
