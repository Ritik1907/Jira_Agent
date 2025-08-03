
'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Mic, MicOff, Loader2, Bot } from 'lucide-react';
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

type AssistantStatus = 'idle' | 'listening' | 'processing' | 'speaking';

export function VoiceAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [status, setStatus] = useState<AssistantStatus>('idle');
  const [transcript, setTranscript] = useState('');
  const [aiResponse, setAiResponse] = useState('');

  const recognitionRef = useRef<any>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const { toast } = useToast();

  useEffect(() => {
    if (typeof window !== 'undefined' && ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window)) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      const recognition = recognitionRef.current;
      recognition.continuous = false;
      recognition.lang = 'en-US';
      recognition.interimResults = true;

      recognition.onresult = (event: any) => {
        let interimTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            const finalTranscript = event.results[i][0].transcript.trim();
            setTranscript(finalTranscript);
            handleAiInteraction(finalTranscript);
            setStatus('processing');
          } else {
            interimTranscript += event.results[i][0].transcript;
          }
        }
        setTranscript(interimTranscript);
      };

      recognition.onerror = (event: any) => {
        toast({
          title: 'Speech Recognition Error',
          description: event.error,
          variant: 'destructive',
        });
        setStatus('idle');
      };

      recognition.onend = () => {
        if (status === 'listening') {
          setStatus('idle');
        }
      };
    } else {
      // Browser doesn't support SpeechRecognition
    }
  }, [status]); // Re-add onend listener if status changes

  const handleAiInteraction = async (text: string) => {
    if (!text) {
        setStatus('idle');
        return;
    };
    
    try {
      const result = await voiceAssistant(text);
      setAiResponse(result.text);
      setStatus('speaking');
      
      if (audioRef.current) {
        audioRef.current.src = result.audio;
        audioRef.current.play();
        audioRef.current.onended = () => {
            setStatus('idle');
        };
      }

    } catch (e) {
      const error = e instanceof Error ? e.message : 'An unknown error occurred.';
      toast({
        title: 'AI Assistant Error',
        description: error,
        variant: 'destructive',
      });
      setStatus('idle');
    }
  }

  const toggleListening = () => {
    if (status === 'listening') {
      recognitionRef.current?.stop();
      setStatus('idle');
    } else {
      setTranscript('');
      setAiResponse('');
      recognitionRef.current?.start();
      setStatus('listening');
    }
  };
  
  const openDialog = () => {
    if (!recognitionRef.current) {
         toast({
          title: 'Unsupported Browser',
          description: 'Voice assistance is not supported by your browser.',
          variant: 'destructive',
        });
        return;
    }
    setIsOpen(true);
    setStatus('idle');
  }

  const getStatusIndicator = () => {
    switch(status) {
        case 'listening':
            return <div className="h-14 w-14 rounded-full bg-primary/20 flex items-center justify-center"><div className="h-10 w-10 rounded-full bg-primary animate-pulse" /></div>
        case 'processing':
            return <Loader2 className="h-14 w-14 text-primary animate-spin" />;
        case 'speaking':
            return <Bot className="h-14 w-14 text-primary" />;
        case 'idle':
        default:
            return <Mic className="h-14 w-14 text-primary" />;
    }
  }
  
  const getStatusText = () => {
    switch(status) {
        case 'listening':
            return 'Listening...';
        case 'processing':
            return 'Thinking...';
        case 'speaking':
            return 'Speaking...';
        case 'idle':
        default:
            return 'Click the button and start speaking.';
    }
  }


  return (
    <>
      <Button onClick={openDialog} variant="outline" size="icon" aria-label="Open Voice Assistant">
        <Mic className="h-4 w-4" />
      </Button>
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Voice Assistant</DialogTitle>
            <DialogDescription>{getStatusText()}</DialogDescription>
          </DialogHeader>
          <div className="flex flex-col items-center justify-center gap-6 py-8">
            <div className="h-14 w-14">
                {getStatusIndicator()}
            </div>
            <p className="min-h-[2.5em] text-center text-lg font-medium text-muted-foreground">
                {transcript || (status === 'idle' ? '...' : '')}
            </p>
             {aiResponse && (
                <div className="w-full rounded-md border bg-muted p-4 text-sm">
                    <strong className="text-primary">Assistant:</strong> {aiResponse}
                </div>
            )}
          </div>
          <DialogFooter className="sm:justify-center">
            <Button
              size="lg"
              variant={status === 'listening' ? 'destructive' : 'default'}
              onClick={toggleListening}
              className="w-48"
              disabled={status === 'processing' || status === 'speaking'}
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
