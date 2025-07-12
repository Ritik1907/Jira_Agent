
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import type { Query } from '@/lib/types';
import { Star, Trash2 } from 'lucide-react';
import React from 'react';

interface FavoritesTabProps {
  favorites: Query[];
  onToggleFavorite: (query: Query) => void;
}

export function FavoritesTab({ favorites, onToggleFavorite }: FavoritesTabProps) {
  if (favorites.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-muted/50 p-12 text-center h-[300px]">
        <Star className="mx-auto h-12 w-12 text-muted-foreground" />
        <h3 className="mt-4 text-lg font-semibold text-foreground">No Favorite Queries</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          You can save queries from the Converter tab.
        </p>
      </div>
    );
  }

  return (
    <ScrollArea className="h-[300px]">
      <div className="space-y-4 p-1">
        {favorites.map((query, index) => (
          <React.Fragment key={query.id}>
            <div className="flex items-start justify-between gap-4">
                <div className="flex-1 space-y-1">
                    <p className="font-medium">{query.english}</p>
                    <p className="font-mono text-sm text-muted-foreground">{query.jql}</p>
                </div>
                <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => onToggleFavorite(query)}
                    className="shrink-0"
                >
                    <Trash2 className="h-4 w-4" />
                    <span className="sr-only">Remove from favorites</span>
                </Button>
            </div>
            {index < favorites.length - 1 && <Separator />}
          </React.Fragment>
        ))}
      </div>
    </ScrollArea>
  );
}
