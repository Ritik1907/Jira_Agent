
'use client';

import { createFigmaDesign } from '@/ai/flows/create-figma-design';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Skeleton } from '@/components/ui/skeleton';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Bot, Loader2, Send, Palette, Download } from 'lucide-react';
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import Image from 'next/image';

export function FigmaDesignerTab() {
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);

  const { toast } = useToast();

  const handleGenerateDesign = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setIsLoading(true);
    setGeneratedImage(null);

    try {
      const result = await createFigmaDesign({ prompt });
      setGeneratedImage(result.imageUrl);
      toast({
        title: 'Design Generated!',
        description: 'Your design has been created by the AI.',
      });
    } catch (error) {
      console.error(error);
      const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
      toast({
        title: 'Design Generation Failed',
        description: `Could not generate the design. ${errorMessage}`,
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = () => {
    if (!generatedImage) return;
    const link = document.createElement('a');
    link.href = generatedImage;
    link.download = 'figma-design.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  return (
    <div className="space-y-6 pt-4">
      <form onSubmit={handleGenerateDesign} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="design-prompt">Describe the design you want to create</Label>
          <div className="relative">
            <Textarea
              id="design-prompt"
              placeholder="e.g., 'A modern dashboard UI for a financial analytics app, with dark mode, data visualizations, and a sidebar navigation'"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="pr-12"
              rows={4}
              disabled={isLoading}
            />
            <Button
              type="submit"
              size="icon"
              className="absolute right-2 top-1/2 -translate-y-1/2"
              disabled={isLoading}
            >
              <Send className="h-5 w-5" />
            </Button>
          </div>
        </div>
        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Generating Design...
            </>
          ) : (
            <>
                <Palette className="mr-2 h-4 w-4" />
                Generate Design
            </>
          )}
        </Button>
      </form>
      
      {(isLoading || generatedImage) && (
        <Card>
            <CardHeader className="flex-row items-start gap-4 space-y-0">
                <Bot className="h-8 w-8 text-primary mt-1" />
                <div className="flex-1">
                    <CardTitle>AI Generated Design</CardTitle>
                    <CardDescription>The AI has generated the following design based on your prompt.</CardDescription>
                </div>
                {generatedImage && (
                    <Button variant="outline" size="icon" onClick={handleDownload}>
                        <Download className="h-4 w-4" />
                        <span className="sr-only">Download Image</span>
                    </Button>
                )}
            </CardHeader>
            <CardContent className="flex items-center justify-center p-4">
                {isLoading && !generatedImage ? (
                    <div className="w-full aspect-video flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-muted/50 p-12 text-center">
                        <Loader2 className="mx-auto h-12 w-12 text-muted-foreground animate-spin" />
                        <p className="mt-4 text-sm text-muted-foreground">Generating image, this may take a moment...</p>
                    </div>
                ) : generatedImage ? (
                    <Image 
                        src={generatedImage} 
                        alt="Generated Figma Design" 
                        width={1024} 
                        height={576}
                        className="rounded-lg border"
                        data-ai-hint="design mockup"
                    />
                ) : null}
            </CardContent>
        </Card>
      )}
    </div>
  );
}
