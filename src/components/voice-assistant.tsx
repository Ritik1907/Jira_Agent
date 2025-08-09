
'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Mic, MicOff, Loader2, Bot, User, Check, X, Square, AlertCircle } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { voiceAssistant } from '@/ai/flows/voice-assistant';
import { textToSpeech } from '@/ai/flows/text-to-speech';
import type { ChatMessage } from '@/lib/types';
import { ScrollArea } from './ui/scroll-area';
import { cn } from '@/lib/utils';
import { useFirestoreChat } from '@/hooks/use-firestore-chat';
import { useLocalStorage } from '@/hooks/use-local-storage';

type AssistantStatus = 'idle' | 'listening' | 'processing' | 'speaking' | 'confirming';

const WELCOME_MESSAGE = "Hi Ritik! I’m your smart assistant. You can ask me anything like opening a task, checking updates, or giving design feedback.";

const AssistantAvatar = ({ status }: { status: AssistantStatus }) => {
    const getFaceComponent = () => {
        const baseProps = { className: "w-24 h-24 text-primary transition-all duration-300" };
        switch (status) {
            case 'listening':
                return (
                    <svg {...baseProps} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="50" cy="50" r="45" className="stroke-current" strokeWidth="4"/>
                        <circle cx="35" cy="45" r="5" fill="currentColor"/>
                        <circle cx="65" cy="45" r="5" fill="currentColor"/>
                        <path d="M35 65 Q50 75 65 65" stroke="currentColor" strokeWidth="4" className="transition-all duration-300" />
                        <path d="M85 40 a10 10 0 0 1 0 20" stroke="currentColor" strokeWidth="3" className="opacity-50 animate-pulse" />
                        <path d="M90 35 a15 15 0 0 1 0 30" stroke="currentColor" strokeWidth="2" className="opacity-50 animate-pulse delay-200" />
                    </svg>
                );
            case 'processing':
                return (
                    <svg {...baseProps} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="50" cy="50" r="45" className="stroke-current" strokeWidth="4"/>
                        <path d="M30 45 Q35 40 40 45" stroke="currentColor" strokeWidth="4" />
                        <path d="M60 45 Q65 50 70 45" stroke="currentColor" strokeWidth="4" />
                        <line x1="45" y1="65" x2="55" y2="65" stroke="currentColor" strokeWidth="4" />
                    </svg>
                );
            case 'speaking':
                 return (
                    <svg {...baseProps} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="50" cy="50" r="45" className="stroke-current" strokeWidth="4"/>
                        <circle cx="35" cy="45" r="5" fill="currentColor"/>
                        <circle cx="65" cy="45" r="5" fill="currentColor"/>
                        <ellipse cx="50" cy="70" rx="15" ry="8" fill="currentColor" className="animate-pulse" />
                    </svg>
                );
            case 'confirming':
                return (
                    <svg {...baseProps} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="50" cy="50" r="45" className="stroke-current" strokeWidth="4"/>
                        <circle cx="35" cy="45" r="5" fill="currentColor"/>
                        <circle cx="65" cy="45" r="5" fill="currentColor"/>
                        <path d="M30 35 Q35 30 40 35" stroke="currentColor" strokeWidth="4" className="transition-all duration-300" />
                        <path d="M40 65 Q50 60 60 65" stroke="currentColor" strokeWidth="4" />
                    </svg>
                );
            case 'idle':
            default:
                return (
                    <svg {...baseProps} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="50" cy="50" r="45" className="stroke-current" strokeWidth="4"/>
                        <circle cx="35" cy="45" r="5" fill="currentColor"/>
                        <circle cx="65" cy="45" r="5" fill="currentColor"/>
                        <path d="M35 65 Q50 75 65 65" stroke="currentColor" strokeWidth="4" />
                    </svg>
                );
        }
    };

    return (
        <div className="flex justify-center items-center h-24 mb-4">
            <div
                className={cn(
                    'transition-transform duration-300 ease-in-out',
                    status === 'speaking' && 'scale-110'
                )}
            >
                {getFaceComponent()}
            </div>
        </div>
    );
};


export function VoiceAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [status, setStatus] = useState<AssistantStatus>('idle');
  const [interimTranscript, setInterimTranscript] = useState('');
  const [actionUrl, setActionUrl] = useState<string | null>(null);
  const [audioError, setAudioError] = useState(false);
  
  const { messages, addMessage, isLoading: isChatLoading } = useFirestoreChat();

  const [jiraUrl] = useLocalStorage('jiraUrl', '');
  const [jiraEmail] = useLocalStorage('jiraEmail', '');
  const [jiraApiToken] = useLocalStorage('jiraApiToken', '');

  const recognitionRef = useRef<any>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const wakeUpTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const finalTranscriptRef = useRef('');

  const { toast } = useToast();
  
  const playAudio = useCallback((audioDataUri: string | undefined, onEndCallback: () => void = () => {}) => {
    setAudioError(false);
    if (audioRef.current && audioDataUri) {
        audioRef.current.src = audioDataUri;
        audioRef.current.play().catch(e => {
            console.error("Audio play failed:", e);
            setAudioError(true);
            onEndCallback(); // Ensure callback is called on error too
        });
        audioRef.current.onended = onEndCallback;
    } else {
        // If there's no audio data, just call the onEnd callback immediately.
        if (!audioDataUri) setAudioError(true);
        onEndCallback();
    }
  }, []);

  const stopListening = useCallback(() => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      setStatus('idle');
  }, []);

  const handleConfirmation = useCallback(async (text: string) => {
    let responseText = "Okay, I've cancelled the action.";
    if (text.toLowerCase().trim() === 'yes' && actionUrl) {
        window.open(actionUrl, '_blank');
        responseText = "Great! I've opened that for you.";
    }
    
    setActionUrl(null);
    addMessage({ role: 'assistant', content: responseText });
    setStatus('processing');
    
    const { audio } = await textToSpeech(responseText);
    setStatus('speaking');
    playAudio(audio, () => setStatus('idle'));

  }, [actionUrl, addMessage, playAudio]);

  const handleAiInteraction = useCallback(async (text: string) => {
    if (!text.trim()) {
      setStatus('idle');
      return;
    }

    addMessage({ role: 'user', content: text });
    setStatus('processing');
    setActionUrl(null); // Clear previous action

    try {
      const result = await voiceAssistant({
          query: text,
          jiraUrl,
          jiraEmail,
          jiraApiToken,
      });
      addMessage({ role: 'assistant', content: result.text });
      
      setStatus('speaking');
      playAudio(result.audio, () => {
          if (result.actionUrl) {
              setActionUrl(result.actionUrl);
              setStatus('confirming');
          } else {
              setStatus('idle');
          }
      });

    } catch (e) {
      const error = e instanceof Error ? e.message : 'An unknown error occurred.';
      addMessage({ role: 'assistant', content: `Sorry, I encountered an error: ${error}` });
      const { audio } = await textToSpeech(`I'm sorry, I ran into an error.`);
      playAudio(audio, () => setStatus('idle'));
      toast({
        title: 'AI Assistant Error',
        description: error,
        variant: 'destructive',
      });
    }
  }, [addMessage, toast, jiraUrl, jiraEmail, jiraApiToken, playAudio]);

  useEffect(() => {
    const initializeSpeechRecognition = () => {
        if (!('SpeechRecognition' in window || 'webkitSpeechRecognition' in window)) {
            return;
        }
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        recognitionRef.current = new SpeechRecognition();
        const recognition = recognitionRef.current;
        recognition.continuous = false; // Important: process after each phrase
        recognition.lang = 'en-US';
        recognition.interimResults = true;

        recognition.onresult = (event: SpeechRecognitionEvent) => {
            let currentInterim = '';
            let final = '';
            for (let i = event.resultIndex; i < event.results.length; ++i) {
                if (event.results[i].isFinal) {
                    final += event.results[i][0].transcript;
                } else {
                    currentInterim += event.results[i][0].transcript;
                }
            }
            setInterimTranscript(currentInterim);
            if (final) {
                finalTranscriptRef.current = final;
            }
        };

        recognition.onend = () => {
            const finalTranscript = finalTranscriptRef.current.trim();
            finalTranscriptRef.current = '';
            setInterimTranscript('');

            if (finalTranscript) {
                const correctedTranscript = finalTranscript.replace(/sigma/gi, 'Figma');
                if (status === 'confirming') {
                    handleConfirmation(correctedTranscript);
                } else {
                    handleAiInteraction(correctedTranscript);
                }
            } else {
                 setStatus('idle');
            }
        };
        
        recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
             if (event.error !== 'no-speech' && event.error !== 'aborted') {
                toast({ title: 'Speech Recognition Error', description: event.error, variant: 'destructive' });
             }
            setStatus('idle');
        };
    };
    
    if (isOpen && !recognitionRef.current) {
        initializeSpeechRecognition();
    }
  }, [isOpen, toast, handleAiInteraction, status, handleConfirmation]);
  
  const toggleListening = useCallback(() => {
    if (!recognitionRef.current) return;
    if (status === 'listening' || status === 'confirming') {
        stopListening();
    } else {
        setInterimTranscript('');
        finalTranscriptRef.current = '';
        recognitionRef.current.start();
        setStatus('listening');
    }
  }, [status, stopListening]);


  const playWelcomeMessage = useCallback(async () => {
    setStatus('processing');
    addMessage({ role: 'assistant', content: WELCOME_MESSAGE }, true);
    try {
      const result = await textToSpeech(WELCOME_MESSAGE);
      setStatus('speaking');
      playAudio(result.audio, () => setStatus('idle'));
    } catch(e) {
       console.error("Failed to play welcome message", e);
       toast({
         title: "Welcome Message Failed",
         description: "Could not generate welcome message audio.",
         variant: "destructive",
       });
       setStatus('idle');
    }
  }, [addMessage, toast, playAudio]);


  useEffect(() => {
    if (isOpen) {
      setInterimTranscript('');
      finalTranscriptRef.current = '';
      setAudioError(false);
      if (messages.length === 0) {
          wakeUpTimeoutRef.current = setTimeout(() => {
            playWelcomeMessage();
          }, 500);
      }
    } else {
      stopListening();
      if (wakeUpTimeoutRef.current) clearTimeout(wakeUpTimeoutRef.current);
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = '';
      }
    }
    return () => {
      if (wakeUpTimeoutRef.current) clearTimeout(wakeUpTimeoutRef.current);
    }
  }, [isOpen, playWelcomeMessage, stopListening, messages.length]);

  const getStatusText = () => {
    switch(status) {
        case 'listening': return 'Listening...';
        case 'processing': return 'Thinking...';
        case 'speaking': return 'Speaking...';
        case 'confirming': return 'Awaiting your confirmation... Say "yes" or "no".';
        default: return 'Click the button to start speaking.';
    }
  }

  return (
    <>
      <Button onClick={() => setIsOpen(true)} variant="outline">
        <Mic className="mr-2" />
        Voice Assistant
      </Button>
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-lg md:max-w-xl flex flex-col h-[70vh]">
          <DialogHeader>
            <DialogTitle>Voice Assistant</DialogTitle>
            <DialogDescription>{getStatusText()}</DialogDescription>
          </DialogHeader>
          
          <AssistantAvatar status={status} />
          
          {audioError && (
              <div className="flex items-center justify-center gap-2 text-sm text-destructive-foreground bg-destructive/80 p-2 rounded-md">
                  <AlertCircle className="h-4 w-4" />
                  <span>Audio is unavailable. Check rate limits.</span>
              </div>
          )}

          <ScrollArea className="flex-1 -mx-6 px-6 border-t pt-4">
            <div className="space-y-4 py-4">
              {messages.map((message) => (
                <div key={message.id} className={cn(
                  "flex items-start gap-3",
                  message.role === 'user' ? 'justify-end' : 'justify-start'
                )}>
                  {message.role === 'assistant' && <div className="p-2 rounded-full bg-primary/20"><Bot className="h-5 w-5 text-primary" /></div>}
                  <div className={cn(
                    "max-w-[75%] rounded-lg px-4 py-2 text-sm",
                    message.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'
                  )}>
                    {message.content}
                  </div>
                   {message.role === 'user' && <div className="p-2 rounded-full bg-muted"><User className="h-5 w-5 text-muted-foreground" /></div>}
                </div>
              ))}
              {interimTranscript && (
                 <div className="flex items-start gap-3 justify-end">
                    <div className="max-w-[75%] rounded-lg px-4 py-2 text-sm bg-primary/80 text-primary-foreground opacity-70">
                        {interimTranscript}
                    </div>
                    <div className="p-2 rounded-full bg-muted"><User className="h-5 w-5 text-muted-foreground" /></div>
                </div>
              )}
               {(status === 'processing' || isChatLoading && messages.length > 0) && (
                <div className="flex items-start gap-3 justify-start">
                    <div className="p-2 rounded-full bg-primary/20"><Bot className="h-5 w-5 text-primary" /></div>
                    <div className="max-w-[75%] rounded-lg px-4 py-2 text-sm bg-muted flex items-center gap-2">
                        <Loader2 className="h-4 w-4 animate-spin"/> Thinking...
                    </div>
                </div>
               )}
            </div>
          </ScrollArea>
          
          <DialogFooter className="sm:justify-center border-t -mx-6 px-6 pt-4">
            {status === 'confirming' ? (
                <div className="flex gap-4">
                    <Button size="lg" variant="default" className="w-36 bg-green-600 hover:bg-green-700" onClick={() => handleConfirmation('yes')}>
                        <Check className="mr-2"/> Yes
                    </Button>
                     <Button size="lg" variant="destructive" className="w-36" onClick={() => handleConfirmation('no')}>
                        <X className="mr-2"/> No
                    </Button>
                </div>
            ) : (
              <div className="flex gap-4">
                 <Button
                  size="lg"
                  variant='default'
                  onClick={toggleListening}
                  className="w-48"
                  disabled={status === 'processing' || status === 'speaking' || isChatLoading}
                  >
                  <Mic className="mr-2" />
                  {status === 'listening' ? 'Listening...' : 'Start Listening'}
                </Button>
                <Button 
                    size="lg"
                    variant="destructive"
                    onClick={stopListening}
                    disabled={status !== 'listening' && status !== 'speaking' && status !== 'processing'}
                >
                    <Square className="mr-2" />
                    Stop
                </Button>
              </div>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <audio ref={audioRef} style={{ display: 'none' }} />
    </>
  );
}
