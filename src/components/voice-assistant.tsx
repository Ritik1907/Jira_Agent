
'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Mic, MicOff, Loader2, Bot, User } from 'lucide-react';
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
import type { ChatMessage } from '@/lib/types';
import { ScrollArea } from './ui/scroll-area';
import { cn } from '@/lib/utils';
import { useFirestoreChat } from '@/hooks/use-firestore-chat';

type AssistantStatus = 'idle' | 'listening' | 'processing' | 'speaking';

const WELCOME_MESSAGE = "Hi! I’m your smart assistant. You can ask me anything like opening a task, checking updates, or giving design feedback.";

const AssistantAvatar = ({ status }: { status: AssistantStatus }) => {
  const getAvatarContent = () => {
    switch (status) {
      case 'listening':
        return '👂';
      case 'processing':
        return '🤔';
      case 'speaking':
        return '😄';
      default:
        return '🙂';
    }
  };

  return (
    <div className="flex justify-center items-center h-24 mb-4">
        <div
            className={cn(
                'text-6xl transition-transform duration-300 ease-in-out',
                status === 'listening' && 'animate-pulse',
                status === 'speaking' && 'scale-110'
            )}
        >
            {getAvatarContent()}
        </div>
    </div>
  );
};


export function VoiceAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [status, setStatus] = useState<AssistantStatus>('idle');
  const [interimTranscript, setInterimTranscript] = useState('');
  
  const { messages, addMessage, isLoading: isChatLoading } = useFirestoreChat();

  const recognitionRef = useRef<any>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const wakeUpTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const { toast } = useToast();

  const handleAiInteraction = useCallback(async (text: string) => {
    if (!text) {
      setStatus('idle');
      return;
    }

    addMessage({ role: 'user', content: text });
    setStatus('processing');

    try {
      const result = await voiceAssistant(text);
      addMessage({ role: 'assistant', content: result.text });
      setStatus('speaking');
      
      if (audioRef.current) {
        audioRef.current.src = result.audio;
        audioRef.current.play();
        audioRef.current.onended = () => {
          // After speaking, go back to listening automatically
          setStatus('listening');
          recognitionRef.current?.start();
        };
      }

    } catch (e) {
      const error = e instanceof Error ? e.message : 'An unknown error occurred.';
      addMessage({ role: 'assistant', content: `Sorry, I encountered an error: ${error}` });
      toast({
        title: 'AI Assistant Error',
        description: error,
        variant: 'destructive',
      });
      setStatus('idle');
    }
  }, [addMessage, toast]);
  
  const stopListening = useCallback(() => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      setStatus('idle');
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    if (!recognitionRef.current && typeof window !== 'undefined' && ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window)) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        recognitionRef.current = new SpeechRecognition();
        const recognition = recognitionRef.current;
        recognition.continuous = true; // Keep listening even after a pause
        recognition.lang = 'en-US';
        recognition.interimResults = true;

        recognition.onresult = (event: SpeechRecognitionEvent) => {
            let finalTranscript = '';
            let currentInterim = '';
            for (let i = event.resultIndex; i < event.results.length; ++i) {
                if (event.results[i].isFinal) {
                    finalTranscript += event.results[i][0].transcript;
                } else {
                    currentInterim += event.results[i][0].transcript;
                }
            }
            
            setInterimTranscript(currentInterim);

            if (finalTranscript) {
                const trimmedTranscript = finalTranscript.trim().toLowerCase();
                setInterimTranscript('');
                recognition.stop(); // Stop to process this command

                if (trimmedTranscript === 'stop listening') {
                  stopListening();
                } else {
                  handleAiInteraction(trimmedTranscript);
                }
            }
        };

        recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
            toast({
                title: 'Speech Recognition Error',
                description: event.error,
                variant: 'destructive',
            });
            setStatus('idle');
        };

        recognition.onstart = () => {
            setStatus('listening');
        };

        recognition.onend = () => {
            // This will be called when stop() is invoked or on error.
            // We'll restart it explicitly when needed.
            if (status === 'listening') {
              setStatus('idle');
            }
        };
    }
  }, [isOpen, toast, handleAiInteraction, status, stopListening]);

  // Welcome message logic
  const playWelcomeMessage = useCallback(async () => {
    setStatus('processing');
    try {
      const result = await voiceAssistant("Introduce yourself with a welcome message.");
      addMessage({ role: 'assistant', content: WELCOME_MESSAGE }, true); // Don't save welcome to DB
      setStatus('speaking');

      if (audioRef.current) {
        audioRef.current.src = result.audio;
        audioRef.current.play();
        audioRef.current.onended = () => {
          // After welcome, start listening for the first command
          toggleListening();
        };
      }
    } catch(e) {
       console.error("Failed to play welcome message", e);
       addMessage({ role: 'assistant', content: WELCOME_MESSAGE }, true);
       setStatus('idle');
    }
  }, [addMessage]);


  useEffect(() => {
    if (isOpen) {
      // Clear previous state when dialog opens
      setInterimTranscript('');
      // Use a timeout to allow the dialog to render before playing audio
      wakeUpTimeoutRef.current = setTimeout(() => {
        playWelcomeMessage();
      }, 500);

    } else {
      // Cleanup on close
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
  }, [isOpen, playWelcomeMessage, stopListening]);


  const toggleListening = () => {
    if (status === 'listening') {
      stopListening();
    } else {
      setInterimTranscript('');
      recognitionRef.current?.start();
    }
  };
  
  const getStatusText = () => {
    switch(status) {
        case 'listening': return 'Listening...';
        case 'processing': return 'Thinking...';
        case 'speaking': return 'Speaking...';
        default: return 'Click the button to start speaking.';
    }
  }

  return (
    <>
      <Button onClick={() => setIsOpen(true)} variant="outline" size="icon" aria-label="Open Voice Assistant">
        <Mic className="h-4 w-4" />
      </Button>
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-lg md:max-w-xl flex flex-col h-[70vh]">
          <DialogHeader>
            <DialogTitle>Voice Assistant</DialogTitle>
            <DialogDescription>{getStatusText()}</DialogDescription>
          </DialogHeader>
          
          <AssistantAvatar status={status} />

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
               {status === 'processing' && (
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
            <Button
              size="lg"
              variant={status === 'listening' ? 'destructive' : 'default'}
              onClick={toggleListening}
              className="w-48"
              disabled={status === 'processing' || status === 'speaking' || isChatLoading}
            >
              {status === 'listening' ? <MicOff className="mr-2" /> : <Mic className="mr-2" />}
              {status === 'listening' ? 'Stop Listening' : 'Start Listening'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <audio ref={audioRef} style={{ display: 'none' }} />
    </>
  );
}
