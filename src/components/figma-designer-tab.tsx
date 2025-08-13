
'use client';

import { createFigmaDesign } from '@/ai/flows/create-figma-design';
import { addImageToFigma } from '@/ai/flows/add-image-to-figma';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Skeleton } from '@/components/ui/skeleton';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Bot, Loader2, Send, Palette, Download, UploadCloud, ExternalLink } from 'lucide-react';
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import Image from 'next/image';
import { ToastAction } from './ui/toast';

interface DesignResult {
    imageUrl: string;
    description: string;
}

const FALLBACK_IMAGE_URL = 'https://placehold.co/1024x576/3F51B5/FFFFFF.png?text=AI+Design+Studio';

export function FigmaDesignerTab() {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [designResult, setDesignResult] = useState<DesignResult | null>(null);

  const { toast } = useToast();

  const handleGenerateDesign = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setIsGenerating(true);

    try {
      const result = await createFigmaDesign({ 
        prompt,
        baseImageUrl: designResult?.imageUrl || undefined
      });
      setDesignResult(result);
      toast({
        title: designResult ? 'Design Modified!' : 'Design Generated!',
        description: 'Your design description has been updated by the AI.',
      });
      setPrompt(''); // Clear prompt after generation
    } catch (error) {
      console.error(error);
      const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
      toast({
        title: 'Design Generation Failed',
        description: `Could not generate the design. ${errorMessage}`,
        variant: 'destructive',
      });
       // On failure, ensure we still have something to show
      if (!designResult) {
        setDesignResult({
          imageUrl: FALLBACK_IMAGE_URL,
          description: "There was an error generating the design. This is a default placeholder.",
        });
      }
    } finally {
      setIsGenerating(false);
    }
  };
  
  const handleUploadToFigma = async () => {
    if (!designResult?.imageUrl) return;

    setIsUploading(true);
    try {
        // Since we are now using a placeholder URL, we cannot upload it directly.
        // In a real scenario with direct image generation, this would work.
        // For now, we simulate the action and link to the Figma file.
        toast({
            title: 'Action Required',
            description: "Direct upload is not available for placeholder images. You can open Figma to add designs manually.",
            action: (
              <ToastAction altText="Open Figma" onClick={() => window.open(`https://www.figma.com/file/${process.env.NEXT_PUBLIC_FIGMA_FILE_KEY || ''}`, '_blank')}>
                <div className="flex items-center gap-2">
                  <ExternalLink className="h-4 w-4" />
                  Open Figma
                </div>
              </ToastAction>
            ),
        });
    } catch (e) {
        const error = e instanceof Error ? e.message : 'An unknown error occurred';
        toast({
            title: 'Upload Failed',
            description: error,
            variant: 'destructive',
        });
    } finally {
        setIsUploading(false);
    }
  }


  const handleDownload = () => {
    if (!designResult?.imageUrl) return;
    const link = document.createElement('a');
    link.href = designResult.imageUrl;
    link.download = 'figma-design.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  const currentActionActive = isGenerating || isUploading;

  return (
    <div className="space-y-6 pt-4">
      <form onSubmit={handleGenerateDesign} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="design-prompt">
            {designResult ? 'Describe the changes you want to make' : 'Describe the design you want to create'}
          </Label>
          <div className="relative">
            <Textarea
              id="design-prompt"
              placeholder={designResult 
                ? "e.g., 'Change the primary button color to blue'" 
                : "e.g., 'A modern dashboard UI for a financial analytics app, with dark mode and data visualizations'"}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="pr-12"
              rows={4}
              disabled={currentActionActive}
            />
            <Button
              type="submit"
              size="icon"
              className="absolute right-2 top-1/2 -translate-y-1/2"
              disabled={currentActionActive || !prompt.trim()}
            >
              <Send className="h-5 w-5" />
            </Button>
          </div>
        </div>
        <Button type="submit" className="w-full" disabled={currentActionActive || !prompt.trim()}>
          {isGenerating ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              {designResult ? 'Modifying Design...' : 'Generating Design...'}
            </>
          ) : (
            <>
                <Palette className="mr-2 h-4 w-4" />
                {designResult ? 'Modify Design' : 'Generate Design'}
            </>
          )}
        </Button>
      </form>
      
      {(isGenerating || designResult) && (
        <Card>
            <CardHeader className="flex-row items-start gap-4 space-y-0">
                <Bot className="h-8 w-8 text-primary mt-1" />
                <div className="flex-1">
                    <CardTitle>AI Generated Design</CardTitle>
                    <CardDescription>The AI has generated the following design based on your prompt.</CardDescription>
                </div>
                {designResult && (
                  <div className="flex gap-2">
                    <Button variant="outline" size="icon" onClick={handleDownload} disabled={currentActionActive}>
                        <Download className="h-4 w-4" />
                        <span className="sr-only">Download Image</span>
                    </Button>
                    <Button variant="outline" size="icon" onClick={handleUploadToFigma} disabled={currentActionActive}>
                        {isUploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <UploadCloud className="h-4 w-4" />}
                        <span className="sr-only">Upload to Figma</span>
                    </Button>
                  </div>
                )}
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center p-4 gap-4">
                {isGenerating && !designResult ? (
                    <div className="w-full aspect-video flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-muted/50 p-12 text-center">
                        <Loader2 className="mx-auto h-12 w-12 text-muted-foreground animate-spin" />
                        <p className="mt-4 text-sm text-muted-foreground">Generating design, this may take a moment...</p>
                    </div>
                ) : designResult ? (
                    <>
                        <Image 
                            src={designResult.imageUrl || FALLBACK_IMAGE_URL} 
                            alt="Generated Figma Design Placeholder" 
                            width={1024} 
                            height={576}
                            className="rounded-lg border"
                            data-ai-hint="design mockup"
                            onError={(e) => (e.currentTarget.src = FALLBACK_IMAGE_URL)}
                        />
                        <p className="text-sm text-muted-foreground italic text-center p-2 bg-muted/50 rounded-md">{designResult.description}</p>
                    </>
                ) : null}
            </CardContent>
        </Card>
      )}
    </div>
  );
}
