
'use client';

import { processStandupUpdate } from '@/ai/flows/process-standup-update';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Mic, MicOff, Loader2, User, Bot } from 'lucide-react';
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { collection, query, where, orderBy, onSnapshot, Timestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { StandupUpdate } from '@/lib/types';
import { format } from 'date-fns';
import { ScrollArea } from './ui/scroll-area';
import { Badge } from './ui/badge';

interface StandupAssistantTabProps {
  jiraUrl: string;
  jiraEmail: string;
  jiraApiToken: string;
}

type RecordingState = 'idle' | 'recording' | 'processing';

export function StandupAssistantTab({ jiraUrl, jiraEmail, jiraApiToken }: StandupAssistantTabProps) {
  const [participantName, setParticipantName] = useState('');
  const [recordingState, setRecordingState] = useState<RecordingState>('idle');
  const [transcript, setTranscript] = useState('');
  const [generatedSummary, setGeneratedSummary] = useState('');
  const [todaysUpdates, setTodaysUpdates] = useState<StandupUpdate[]>([]);

  const recognitionRef = useRef<any>(null);
  const { toast } = useToast();
  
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
            if (finalTranscript) {
                handleProcessUpdate(finalTranscript.trim());
            }
        };

        recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
            toast({ title: 'Voice recognition error', description: event.error, variant: 'destructive' });
            setRecordingState('idle');
        };
        
        recognition.onend = () => {
             if (recordingState === 'recording') {
                setRecordingState('processing');
             }
        };
    }
  }, [recordingState]); // Rerun if state changes

  const handleProcessUpdate = useCallback(async (text: string) => {
    if (!text) {
        setRecordingState('idle');
        return;
    }
    setRecordingState('processing');
    try {
        const result = await processStandupUpdate({
            participantName,
            updateText: text,
            jiraUrl,
            jiraEmail,
            jiraApiToken,
        });
        setGeneratedSummary(result.summary);
        toast({
            title: 'Update Processed!',
            description: 'AI has generated your one-line summary.',
        });
    } catch(e) {
        const error = e instanceof Error ? e.message : 'An unknown error occurred.';
        toast({ title: 'Processing Failed', description: error, variant: 'destructive' });
    } finally {
        setRecordingState('idle');
    }
  }, [participantName, jiraUrl, jiraEmail, jiraApiToken, toast]);


  const toggleRecording = () => {
    if (!participantName) {
        toast({ title: 'Please enter your name', variant: 'destructive' });
        return;
    }
    if (recordingState === 'recording') {
        recognitionRef.current?.stop();
        setRecordingState('processing');
    } else {
        setTranscript('');
        setGeneratedSummary('');
        recognitionRef.current?.start();
        setRecordingState('recording');
    }
  };


  return (
    <div className="space-y-6 pt-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
                <Card>
                    <CardHeader>
                        <CardTitle>Give Your Update</CardTitle>
                        <CardDescription>Enter your name and click the mic to start your daily update.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="participant-name">Your Name</Label>
                            <Input 
                                id="participant-name"
                                placeholder="e.g., Jane Doe"
                                value={participantName}
                                onChange={(e) => setParticipantName(e.target.value)}
                                disabled={recordingState !== 'idle'}
                            />
                        </div>
                         <Button onClick={toggleRecording} className="w-full" disabled={!participantName || recordingState === 'processing'}>
                            {recordingState === 'processing' && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            {recordingState === 'recording' ? <MicOff className="mr-2" /> : <Mic className="mr-2" />}
                            {recordingState === 'recording' ? 'Stop Recording' : 'Start Recording'}
                        </Button>
                    </CardContent>
                </Card>

                {(transcript || recordingState === 'processing') && (
                    <Card>
                        <CardHeader className="flex-row items-start gap-4 space-y-0">
                            <User className="h-8 w-8 text-muted-foreground mt-1" />
                            <div className="flex-1">
                                <CardTitle>Your Words</CardTitle>
                                <CardDescription>This is what the assistant heard you say.</CardDescription>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-foreground/90 italic">"{transcript}"</p>
                        </CardContent>
                    </Card>
                )}
                 {generatedSummary && (
                    <Card>
                        <CardHeader className="flex-row items-start gap-4 space-y-0">
                            <Bot className="h-8 w-8 text-primary mt-1" />
                            <div className="flex-1">
                                <CardTitle>AI Generated Summary</CardTitle>
                                <CardDescription>Here is your concise, one-line update.</CardDescription>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm font-medium">{generatedSummary}</p>
                        </CardContent>
                    </Card>
                )}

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
    </div>
  );
}
