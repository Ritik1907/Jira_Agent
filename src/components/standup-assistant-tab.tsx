
'use client';

import { processStandupUpdate } from '@/ai/flows/process-standup-update';
import { startStandupFlow } from '@/ai/flows/start-standup-flow';
import { textToSpeech } from '@/ai/flows/text-to-speech';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Mic, MicOff, Loader2, User, Bot, Play, SkipForward, Square } from 'lucide-react';
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { collection, query, where, orderBy, onSnapshot, Timestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { StandupUpdate } from '@/lib/types';
import { format } from 'date-fns';
import { ScrollArea } from './ui/scroll-area';
import { Badge } from './ui/badge';
import { useLocalStorage } from '@/hooks/use-local-storage';


interface StandupAssistantTabProps {
  jiraUrl: string;
  jiraEmail: string;
  jiraApiToken: string;
}

type RecordingState = 'idle' | 'starting' | 'listening' | 'processing' | 'finished';

export function StandupAssistantTab({ jiraUrl, jiraEmail, jiraApiToken }: StandupAssistantTabProps) {
  const [jiraProjectKey] = useLocalStorage('jiraProjectKey', 'RIT');
  const [recordingState, setRecordingState] = useState<RecordingState>('idle');
  const [transcript, setTranscript] = useState('');
  const [participants, setParticipants] = useState<string[]>([]);
  const [currentUserIndex, setCurrentUserIndex] = useState(0);
  const [todaysUpdates, setTodaysUpdates] = useState<StandupUpdate[]>([]);
  
  const recognitionRef = useRef<any>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const { toast } = useToast();

  const currentParticipant = participants[currentUserIndex];
  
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

    const unsubscribe = onSnapshot(q, (querySnapshot) => {
        const updates: StandupUpdate[] = [];
        querySnapshot.forEach((doc) => {
            updates.push({ id: doc.id, ...doc.data() } as StandupUpdate);
        });
        setTodaysUpdates(updates);
    }, (err) => {
        console.error("Firestore snapshot error:", err);
        toast({
            title: 'Error fetching updates',
            description: 'Could not retrieve today\'s standup summaries.',
            variant: 'destructive',
        });
    });

    return () => unsubscribe();
  }, [toast]);


  const handleProcessUpdate = useCallback(async (text: string) => {
    if (!text || !currentParticipant) {
        setRecordingState('listening'); // Go back to listening if there was no speech
        return;
    }
    setRecordingState('processing');
    try {
        await processStandupUpdate({
            participantName: currentParticipant,
            updateText: text,
            jiraUrl,
            jiraEmail,
            jiraApiToken,
        });
        toast({
            title: `Update processed for ${currentParticipant}!`,
            description: 'AI has generated their one-line summary.',
        });
    } catch(e) {
        const error = e instanceof Error ? e.message : 'An unknown error occurred.';
        toast({ title: 'Processing Failed', description: error, variant: 'destructive' });
    } finally {
        // Move to next person after processing
        handleNextPerson();
    }
  }, [currentParticipant, jiraUrl, jiraEmail, jiraApiToken, toast]);


  // Initialize Speech Recognition
  useEffect(() => {
    if (typeof window !== 'undefined' && ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window)) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        recognitionRef.current = new SpeechRecognition();
        const recognition = recognitionRef.current;
        recognition.continuous = false;
        recognition.lang = 'en-US';
        recognition.interimResults = true;

        recognition.onresult = (event: SpeechRecognitionEvent) => {
            let interimTranscript = '';
            let finalTranscript = '';
            for (let i = event.resultIndex; i < event.results.length; ++i) {
                if (event.results[i].isFinal) {
                    finalTranscript += event.results[i][0].transcript;
                } else {
                    interimTranscript += event.results[i][0].transcript;
                }
            }
            setTranscript(finalTranscript || interimTranscript);
        };
        
        recognition.onend = () => {
             if (recordingState === 'listening') {
                handleProcessUpdate(transcript);
             }
        };

        recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
            if (event.error !== 'no-speech') {
              toast({ title: 'Voice recognition error', description: event.error, variant: 'destructive' });
            }
            setRecordingState('listening'); // Go back to listening
        };
    }
  }, [recordingState, handleProcessUpdate, transcript]); // Rerun if state changes

  const playAudio = (audioDataUri: string, onEndCallback: () => void) => {
    if (audioRef.current) {
        audioRef.current.src = audioDataUri;
        audioRef.current.play();
        audioRef.current.onended = onEndCallback;
    }
  }

  const startStandup = async () => {
    setRecordingState('starting');
    try {
        const result = await startStandupFlow({ jiraProjectKey, jiraUrl, jiraEmail, jiraApiToken });
        setParticipants(result.participants);
        setCurrentUserIndex(0);
        setTranscript('');
        
        playAudio(result.welcomeAudio, () => {
            setRecordingState('listening');
            recognitionRef.current?.start();
        });

    } catch (e) {
        const error = e instanceof Error ? e.message : 'An unknown error occurred.';
        toast({ title: 'Could not start standup', description: error, variant: 'destructive' });
        setRecordingState('idle');
    }
  }

  const handleNextPerson = async () => {
    recognitionRef.current?.stop();
    const nextIndex = currentUserIndex + 1;

    if (nextIndex >= participants.length) {
        setRecordingState('finished');
        const { audio } = await textToSpeech("That's everyone! Great standup, team.");
        playAudio(audio, () => {});
        return;
    }

    setCurrentUserIndex(nextIndex);
    const nextParticipant = participants[nextIndex];
    setTranscript('');
    setRecordingState('processing'); // "Thinking" of what to say next

    const { audio } = await textToSpeech(`Thank you. Next up is ${nextParticipant}. What's your update?`);
    playAudio(audio, () => {
        setRecordingState('listening');
        recognitionRef.current?.start();
    });
  }

  const endStandup = () => {
    recognitionRef.current?.stop();
    setRecordingState('idle');
    setParticipants([]);
    setCurrentUserIndex(0);
    setTranscript('');
  }

  const getStatusText = () => {
    switch(recordingState) {
        case 'idle': return 'Click below to start the daily standup.';
        case 'starting': return 'Getting things ready...';
        case 'listening': return `Listening for ${currentParticipant}'s update...`;
        case 'processing': return `Processing update for ${currentParticipant}...`;
        case 'finished': return "Standup complete! Great job, team.";
        default: return "Ready";
    }
  }


  return (
    <div className="space-y-6 pt-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
                <Card>
                    <CardHeader>
                        <CardTitle>Standup Conductor</CardTitle>
                        <CardDescription>{getStatusText()}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                       
                         {recordingState === 'idle' && (
                             <Button onClick={startStandup} className="w-full">
                                <Play className="mr-2" />
                                Start Daily Standup
                             </Button>
                         )}

                         {(recordingState === 'listening' || recordingState === 'processing') && (
                            <div className="flex flex-col items-center justify-center space-y-4 p-4 rounded-lg bg-muted/50">
                                <p className="text-lg font-semibold">Up next: <span className="text-primary">{currentParticipant}</span></p>
                                <div className="flex items-center space-x-2 text-muted-foreground">
                                    {recordingState === 'listening' ? <Mic className="h-5 w-5 text-destructive animate-pulse" /> : <Loader2 className="h-5 w-5 animate-spin" />}
                                    <span>{recordingState === 'listening' ? 'Listening...' : 'Processing...'}</span>
                                </div>
                                {transcript && <p className="text-sm italic text-center text-foreground/80">"{transcript}"</p>}
                                <div className="flex gap-4 pt-4">
                                    <Button onClick={handleNextPerson} variant="outline"><SkipForward className="mr-2" />Skip / Next</Button>
                                    <Button onClick={endStandup} variant="destructive"><Square className="mr-2" />End Standup</Button>
                                </div>
                            </div>
                         )}
                          {recordingState === 'finished' && (
                             <Button onClick={endStandup} className="w-full">
                                <Play className="mr-2" />
                                Start Over
                             </Button>
                         )}
                    </CardContent>
                </Card>

            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Today's Standup ({todaysUpdates.length})</CardTitle>
                    <CardDescription>A live summary of all updates given today.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ScrollArea className="h-[400px]">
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
                                        {update.tickets && update.tickets.length > 0 && (
                                            <div className="flex flex-wrap gap-2 pt-1">
                                                {update.tickets.map(ticket => (
                                                    <Badge key={ticket.key} variant="secondary" title={ticket.summary}>{ticket.key}</Badge>
                                                ))}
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
         <audio ref={audioRef} style={{ display: 'none' }} />
    </div>
  );
}
