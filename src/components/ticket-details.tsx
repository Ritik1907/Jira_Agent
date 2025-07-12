'use client';

import React from 'react';
import type { GetTicketDetailsOutput } from '@/ai/flows/get-ticket-details-flow';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Button } from './ui/button';
import { ExternalLink } from 'lucide-react';

interface TicketDetailsProps {
  ticket: GetTicketDetailsOutput;
}

export function TicketDetails({ ticket }: TicketDetailsProps) {
  const handleOpenInJira = () => {
    window.open(ticket.url, '_blank');
  };

  return (
    <Card className="mt-6">
      <CardHeader>
        <div className="flex justify-between items-start">
            <div>
                <CardDescription>{ticket.key}</CardDescription>
                <CardTitle className="text-xl">{ticket.summary}</CardTitle>
            </div>
            <Button variant="outline" size="sm" onClick={handleOpenInJira}>
                <ExternalLink className="mr-2 h-4 w-4" />
                Open in Jira
            </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-3 gap-4 mb-4 text-sm">
          <div>
            <p className="text-muted-foreground">Status</p>
            <Badge variant="secondary">{ticket.status}</Badge>
          </div>
          <div>
            <p className="text-muted-foreground">Assignee</p>
            <p className="font-medium">{ticket.assignee}</p>
          </div>
          <div>
            <p className="text-muted-foreground">Reporter</p>
            <p className="font-medium">{ticket.reporter}</p>
          </div>
        </div>
        <Separator />
        <div className="mt-4">
          <h4 className="font-semibold mb-2">Description</h4>
          <div className="prose prose-sm dark:prose-invert max-w-none text-muted-foreground whitespace-pre-wrap">
            {ticket.description}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
