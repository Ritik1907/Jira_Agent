
'use client';

import React, { useState } from 'react';
import { Bot, Ticket } from 'lucide-react';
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
import type { JiraIssue, Query } from '@/lib/types';
import { Sidebar } from '@/components/sidebar';
import { ThemeToggle } from '@/components/theme-toggle';

export default function Home() {
  const [jiraUrl, setJiraUrl] = useLocalStorage('jiraUrl', 'https://rittest.atlassian.net');
  const [jiraEmail, setJiraEmail] = useLocalStorage('jiraEmail', '');
  const [jiraApiToken, setJiraApiToken] = useLocalStorage('jiraApiToken', 'ATATT3xFfGF0_Xccj7ESjJKoZF8lxpP0YSI9KZ7A0GDh8bGbQMSHJ_o-F-bmieVHb_aK9LVbx6ix0HjI7eU_EJS_xwN0IE_GqIRL6iQTCjJLI5XgAOINrjzr_ffBOxqAuE_HOdnaQKq4fjHQ8XLrEo9FiICP4_0xz4PmAszNMXVWEVpjfyvWy1o=B46FE511');
  const [history, setHistory] = useLocalStorage<Query[]>('jqlHistory', []);
  const [favorites, setFavorites] = useLocalStorage<Query[]>('jqlFavorites', []);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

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

  return (
    <div className="flex min-h-screen bg-background font-body">
      <Sidebar
        jiraUrl={jiraUrl}
        setJiraUrl={setJiraUrl}
        jiraEmail={jiraEmail}
        setJiraEmail={setJiraEmail}
        jiraApiToken={jiraApiToken}
        setJiraApiToken={setJiraApiToken}
      />
      <div className="flex flex-1 flex-col">
        <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur-sm">
          <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
            <div className="flex items-center gap-2">
              <Bot className="h-7 w-7 text-primary" />
              <h1 className="text-xl font-bold tracking-tight">JQL Agent</h1>
            </div>
            <div className="flex items-center gap-2">
              <Button onClick={() => setIsDialogOpen(true)}>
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
                  <CardTitle className="text-2xl">Jira Tools</CardTitle>
                </CardHeader>
                <CardContent>
                  <Tabs defaultValue="converter" className="w-full">
                    <TabsList className="grid w-full grid-cols-5">
                      <TabsTrigger value="converter">Converter</TabsTrigger>
                      <TabsTrigger value="explainer">Explainer</TabsTrigger>
                      <TabsTrigger value="bulk-actions">Bulk Actions</TabsTrigger>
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
          isOpen={isDialogOpen}
          setIsOpen={setIsDialogOpen}
          jiraUrl={jiraUrl}
          onJiraUrlChange={setJiraUrl}
        />
      </div>
    </div>
  );
}
