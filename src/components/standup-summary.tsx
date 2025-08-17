
'use client';

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import type { StandupEntry } from '@/ai/flows/get-standup-summary';
import { AlertTriangle, ListCollapse, Ticket } from 'lucide-react';

interface StandupSummaryProps {
  data: StandupEntry[];
  isLoading: boolean;
  jiraUrl: string;
}

export function StandupSummary({ data, isLoading, jiraUrl }: StandupSummaryProps) {
  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="space-y-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex items-center space-x-4 p-2">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-24" />
            </div>
          ))}
        </div>
      );
    }

    if (data.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center text-center h-48">
          <ListCollapse className="h-12 w-12 text-muted-foreground" />
          <p className="mt-4 text-sm text-muted-foreground">No standup entries found in the spreadsheet.</p>
        </div>
      );
    }

    // Sort data by date, most recent first
    const sortedData = [...data].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    return (
      <ScrollArea className="h-[400px]">
        <Table>
          <TableHeader className="sticky top-0 bg-muted">
            <TableRow>
              <TableHead className="w-[120px]">Date</TableHead>
              <TableHead className="w-[150px]">Name</TableHead>
              <TableHead>Update</TableHead>
              <TableHead className="w-[150px]">Blocker</TableHead>
              <TableHead className="w-[150px]">Jira Tickets</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedData.map((entry, index) => (
              <TableRow key={index}>
                <TableCell className="font-medium">{new Date(entry.date).toLocaleDateString()}</TableCell>
                <TableCell>{entry.name}</TableCell>
                <TableCell>{entry.update}</TableCell>
                <TableCell>
                  {entry.blocker.toLowerCase() === 'none' ? (
                    <Badge variant="secondary">None</Badge>
                  ) : (
                    <Badge variant="destructive" className="flex items-center gap-1">
                      <AlertTriangle className="h-3 w-3" />
                      {entry.blocker}
                    </Badge>
                  )}
                </TableCell>
                <TableCell>
                  {entry.mentionedKeys ? (
                    <div className="flex flex-wrap gap-1">
                      {entry.mentionedKeys.split(',').map(key => key.trim()).filter(Boolean).map(key => (
                        <a 
                          key={key}
                          href={`${jiraUrl}/browse/${key}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Badge variant="outline" className="hover:bg-accent">
                            <Ticket className="h-3 w-3 mr-1"/>
                            {key}
                          </Badge>
                        </a>
                      ))}
                    </div>
                  ) : (
                    <span className="text-xs text-muted-foreground">None</span>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </ScrollArea>
    );
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Standup Summary</CardTitle>
        <CardDescription>A log of all updates from the connected Google Sheet.</CardDescription>
      </CardHeader>
      <CardContent>
        {renderContent()}
      </CardContent>
    </Card>
  );
}
