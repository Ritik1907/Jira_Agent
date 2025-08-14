
'use client';

import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import React from 'react';

export default function TalkPage() {
  return (
    <div className="flex flex-col h-screen bg-background">
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-4">
            <Button variant="outline" size="icon" asChild>
              <Link href="/">
                <ArrowLeft />
              </Link>
            </Button>
            <h1 className="text-xl font-bold tracking-tight">
              Talk
            </h1>
          </div>
        </div>
      </header>
      <main className="flex-1 overflow-y-auto">
        <div className="p-4 md:p-6">
          {/* Content for the talk page will go here */}
          <p>This is the talk page. It is separate from the standup feature.</p>
        </div>
      </main>
    </div>
  );
}
