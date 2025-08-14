
'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function TalkPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-2xl">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-2xl">Talk</CardTitle>
              <Link href="/" passHref>
                <Button variant="ghost">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Home
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex h-96 items-center justify-center rounded-lg border-2 border-dashed">
              <p className="text-muted-foreground">This is the Talk page.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
