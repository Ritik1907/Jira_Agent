
'use client';

import { jqlToEnglishConversion } from '@/ai/flows/jql-to-english';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Skeleton } from '@/components/ui/skeleton';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Bot, Loader2 } from 'lucide-react';
import React, { useState } from 'react';

export function JqlExplainerTab() {
  const [jqlQuery, setJqlQuery] = useState('');
  const [englishExplanation, setEnglishExplanation] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!jqlQuery.trim()) return;

    setIsLoading(true);
    setEnglishExplanation('');

    try {
      const result = await jqlToEnglishConversion({ jqlQuery });
      setEnglishExplanation(result.englishExplanation);
    } catch (error) {
      console.error(error);
      toast({
        title: 'An error occurred',
        description: 'Could not explain the JQL query. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6 pt-4">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="jql-query-explainer">
            Paste your JQL query
          </Label>
          <Textarea
            id="jql-query-explainer"
            placeholder='e.g., project = "PHOENIX" AND status = "In Progress" ORDER BY created DESC'
            value={jqlQuery}
            onChange={(e) => setJqlQuery(e.target.value)}
            rows={4}
          />
        </div>
        <Button
          type="submit"
          className="w-full"
          disabled={isLoading || !jqlQuery.trim()}
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Explaining...
            </>
          ) : (
            'Explain JQL'
          )}
        </Button>
      </form>

      {(isLoading || englishExplanation) && (
        <Card>
            <CardHeader className="flex flex-row items-center gap-3 space-y-0">
                <Bot className="h-6 w-6 text-primary" />
                <CardTitle>AI Explanation</CardTitle>
            </CardHeader>
            <CardContent>
            {isLoading ? (
                <div className="space-y-2">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-3/4" />
                </div>
            ) : (
                <p className="text-sm text-foreground/90 leading-relaxed">{englishExplanation}</p>
            )}
            </CardContent>
        </Card>
      )}
    </div>
  );
}
