
'use client';

import React, { useState } from 'react';
import { Bot, Ticket, FileCode2, Loader2, ExternalLink, Users, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { JqlConverterTab } from '@/components/jql-converter-tab';
import { JqlExplainerTab } from '@/components/jql-explainer-tab';
import { FavoritesTab } from '@/components/favorites-tab';
import { HistoryTab } from '@/components/history-tab';
import { BulkActionsTab } from '@/components/bulk-actions-tab';
import { CreateTicketDialog } from '@/components/create-ticket-dialog';
import { useLocalStorage } from '@/hooks/use-local-storage';
import type { Query } from '@/lib/types';
import { Sidebar } from '@/components/sidebar';
import { ThemeToggle } from '@/components/theme-toggle';
import { checkFigmaAndCreateTicket } from '@/ai/flows/check-figma-file';
import type { FigmaCheckAndCreateOutput } from '@/ai/flows/check-figma-file';
import { useToast } from '@/hooks/use-toast';
import { ToastAction } from '@/components/ui/toast';
import { FigmaDesignerTab } from '@/components/figma-designer-tab';
import { VoiceAssistant } from '@/components/voice-assistant';
import { StandupAssistantTab } from '@/components/standup-assistant-tab';
import Link from 'next/link';

export default function Home() {
  const [jiraUrl, setJiraUrl] = useLocalStorage('jiraUrl', 'https://rittest.atlassian.net');
  const [jiraEmail, setJiraEmail] = useLocalStorage('jiraEmail', '');
  const [jiraApiToken, setJiraApiToken] = useLocalStorage('jiraApiToken', '');
  const [jiraProjectKey, setJiraProjectKey] = useLocalStorage('jiraProjectKey', 'RIT');
  const [history, setHistory] = useLocalStorage<Query[]>('jqlHistory', []);
  const [favorites, setFavorites] = useLocalStorage<Query[]>('jqlFavorites', []);
  const [isCreateTicketDialogOpen, setIsCreateTicketDialogOpen] = useState(false);
  
  const [isCheckingFigma, setIsCheckingFigma] = useState(false);

  const { toast } = useToast();

  const addQueryToHistory = (query: Query) => {
    setHistory(prev => [query, ...prev].slice(0, 20));
  };

  const toggleFavorite = (query: Query) => {
    setFavorites(prev => {
      const isFavorite = prev.some(fav => fav.id === query.id);
      if (isFavorite) {
        return prev.filter(fav => fav.id !== query.id);
      } else {
        return [query, ...prev];
      }
    });
  };

  const handleCheckFigmaAndCreateTicket = async () => {
    setIsCheckingFigma(true);
    try {
      const result: FigmaCheckAndCreateOutput = await checkFigmaAndCreateTicket();
      toast({
        title: result.ticketCreated ? 'Update Detected & Ticket Created' : 'Figma Check Complete',
        description: result.message,
        action: result.ticketUrl ? (
          <ToastAction altText="Open Ticket" onClick={() => window.open(result.ticketUrl, '_blank')}>
            <div className="flex items-center gap-2">
              <ExternalLink className="h-4 w-4" />
              Open Ticket
            </div>
          </ToastAction>
        ) : undefined,
      });
    } catch (e) {
      const error = e instanceof Error ? e.message : 'An unknown error occurred';
      toast({
        title: 'Figma Check Failed',
        description: error,
        variant: 'destructive',
      });
    } finally {
      setIsCheckingFigma(false);
    }
  };


  return (
    <>
      <div className="flex min-h-screen bg-background font-body">
        <Sidebar
          jiraUrl={jiraUrl}
          setJiraUrl={setJiraUrl}
          jiraEmail={jiraEmail}
          setJiraEmail={setJiraEmail}
          jiraApiToken={jiraApiToken}
          setJiraApiToken={setJiraApiToken}
          jiraProjectKey={jiraProjectKey}
          setJiraProjectKey={setJiraProjectKey}
        />
        <div className="flex flex-1 flex-col">
          <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur-sm">
            <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
              <div className="flex items-center gap-2">
                <Bot className="h-7 w-7 text-primary" />
                <h1 className="text-xl font-bold tracking-tight transition-all duration-300 hover:text-primary hover:scale-105 cursor-pointer">JQL Agent</h1>
              </div>
              <div className="flex items-center gap-2">
                <VoiceAssistant />
                <Link href="/talk">
                  <Button variant="outline">
                    <MessageSquare className="mr-2" />
                    Talk
                  </Button>
                </Link>
                <Button onClick={handleCheckFigmaAndCreateTicket} variant="outline" disabled={isCheckingFigma}>
                  {isCheckingFigma ? (
                    <Loader2 className="mr-2 animate-spin" />
                  ) : (
                    <FileCode2 className="mr-2" />
                  )}
                  Check Figma & Create Ticket
                </Button>
                <Button onClick={() => setIsCreateTicketDialogOpen(true)}>
                  <Ticket className="mr-2" />
                  Create Jira Ticket
                </Button>
                <ThemeToggle />
              </div>
            </div>
          </header>

          <main className="flex-1 overflow-y-auto">
            <div className="container mx-auto px-4 py-8 md:px-6 md:py-12">
              <div className="mx-auto max-w-4xl">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-2xl">Jira & Figma Tools</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Tabs defaultValue="converter" className="w-full">
                      <TabsList className="grid w-full grid-cols-7">
                        <TabsTrigger value="converter">Converter</TabsTrigger>
                        <TabsTrigger value="explainer">Explainer</TabsTrigger>
                        <TabsTrigger value="bulk-actions">Bulk Actions</TabsTrigger>
                        <TabsTrigger value="designer">Designer</TabsTrigger>
                        <TabsTrigger value="standup">Standup</TabsTrigger>
                        <TabsTrigger value="favorites">Favorites</TabsTrigger>
                        <TabsTrigger value="history">History</TabsTrigger>
                      </TabsList>
                      <TabsContent value="converter">
                        <JqlConverterTab
                          jiraUrl={jiraUrl}
                          jiraEmail={jiraEmail}
                          jiraApiToken={jiraApiToken}
                          onNewQuery={addQueryToHistory}
                          onToggleFavorite={toggleFavorite}
                          favorites={favorites}
                        />
                      </TabsContent>
                      <TabsContent value="explainer">
                        <JqlExplainerTab />
                      </TabsContent>
                      <TabsContent value="bulk-actions">
                        <BulkActionsTab 
                          jiraUrl={jiraUrl}
                          jiraEmail={jiraEmail}
                          jiraApiToken={jiraApiToken}
                        />
                      </TabsContent>
                      <TabsContent value="designer">
                        <FigmaDesignerTab />
                      </TabsContent>
                      <TabsContent value="standup">
                        <StandupAssistantTab 
                           jiraUrl={jiraUrl}
                           jiraEmail={jiraEmail}
                           jiraApiToken={jiraApiToken}
                        />
                      </TabsContent>
                      <TabsContent value="favorites">
                        <FavoritesTab
                          favorites={favorites}
                          onToggleFavorite={toggleFavorite}
                        />
                      </TabsContent>
                      <TabsContent value="history">
                        <HistoryTab history={history} />
                      </TabsContent>
                    </Tabs>
                  </CardContent>
                </Card>
              </div>
            </div>
          </main>

          <CreateTicketDialog
            isOpen={isCreateTicketDialogOpen}
            setIsOpen={setIsCreateTicketDialogOpen}
            jiraUrl={jiraUrl}
            onJiraUrlChange={setJiraUrl}
          />
        </div>
      </div>
    </>
  );
}
