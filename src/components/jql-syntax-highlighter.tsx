'use client';

import React from 'react';

interface JqlSyntaxHighlighterProps {
  jql: string;
}

export function JqlSyntaxHighlighter({ jql }: JqlSyntaxHighlighterProps) {
  const highlight = (query: string) => {
    const keywords = /\b(AND|OR|NOT|ORDER BY|ASC|DESC)\b/gi;
    const operators = /(=|!=|~|!~|>|>=|<|<=|IN|NOT IN|WAS|WAS IN|WAS NOT IN|CHANGED)\b/gi;
    const functions = /(\w+)\s*\(/g;
    const strings = /(".*?")|('.*?')/g;

    return query
      .replace(keywords, '<span class="text-primary font-bold">$1</span>')
      .replace(operators, '<span class="text-purple-500">$1</span>')
      .replace(functions, '<span class="text-teal-500">$1</span>(')
      .replace(strings, '<span class="text-accent-foreground/80">$1</span>');
  };

  const highlightedJql = highlight(jql);

  return (
    <pre className="whitespace-pre-wrap break-all">
      <code dangerouslySetInnerHTML={{ __html: highlightedJql }} />
    </pre>
  );
}
