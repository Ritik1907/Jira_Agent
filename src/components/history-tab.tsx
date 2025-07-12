
'use client';

import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import type { Query } from '@/lib/types';
import { History } from 'lucide-react';
import React from 'react';

interface HistoryTabProps {
  history: Query[];
}

export function HistoryTab({ history }: HistoryTabProps) {
  if (history.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-muted/50 p-12 text-center h-[300px]">
        <History className="mx-auto h-12 w-12 text-muted-foreground" />
        <h3 className="mt-4 text-lg font-semibold text-foreground">No Query History</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Your recent conversions will appear here.
        </p>
      </div>
    );
  }

  return (
    <ScrollArea className="h-[300px]">
      <div className="space-y-4 p-1">
        {history.map((query, index) => (
          <React.Fragment key={query.id}>
            <div className="space-y-1">
              <p className="font-medium">{query.english}</p>
              <p className="font-mono text-sm text-muted-foreground">{query.jql}</p>
            </div>
            {index < history.length - 1 && <Separator />}
          </React.Fragment>
        ))}
      </div>
    </ScrollArea>
  );
}
