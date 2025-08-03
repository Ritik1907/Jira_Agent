
'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { db } from '@/lib/firebase';
import { collection, addDoc, query, orderBy, onSnapshot, serverTimestamp } from 'firebase/firestore';
import type { ChatMessage } from '@/lib/types';
import { useLocalStorage } from './use-local-storage';

// Create a unique session ID for each user/browser tab
const getSessionId = () => {
    if (typeof window !== 'undefined') {
        let sessionId = window.sessionStorage.getItem('chatSessionId');
        if (!sessionId) {
            sessionId = `session_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
            window.sessionStorage.setItem('chatSessionId', sessionId);
        }
        return sessionId;
    }
    return 'default-session';
}

export function useFirestoreChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  
  const sessionId = useMemo(getSessionId, []);
  const collectionPath = `chats/${sessionId}/messages`;

  useEffect(() => {
    try {
        const messagesCollection = collection(db, collectionPath);
        const q = query(messagesCollection, orderBy('timestamp', 'asc'));

        const unsubscribe = onSnapshot(q, (querySnapshot) => {
            const msgs: ChatMessage[] = [];
            querySnapshot.forEach((doc) => {
                msgs.push({ id: doc.id, ...doc.data() } as ChatMessage);
            });
            setMessages(msgs);
            setIsLoading(false);
        }, (err) => {
            console.error("Firestore snapshot error:", err);
            setError(err as Error);
            setIsLoading(false);
        });

        // Cleanup subscription on unmount
        return () => unsubscribe();
    } catch (e) {
        console.error("Error setting up Firestore listener:", e);
        setError(e as Error);
        setIsLoading(false);
    }
  }, [collectionPath]);

  const addMessage = useCallback(async (message: Omit<ChatMessage, 'timestamp' | 'id'>, isLocalOnly = false) => {
    const optimisticMessage: ChatMessage = {
        id: new Date().toISOString(),
        ...message,
        timestamp: new Date(),
    }
    setMessages(prev => [...prev, optimisticMessage]);

    if (isLocalOnly) {
        return;
    }

    try {
      await addDoc(collection(db, collectionPath), {
        ...message,
        timestamp: serverTimestamp(),
      });
    } catch (e) {
      console.error("Error adding document: ", e);
      setError(e as Error);
      // Optionally, handle rollback of optimistic update
    }
  }, [collectionPath]);

  return { messages, addMessage, isLoading, error };
}
