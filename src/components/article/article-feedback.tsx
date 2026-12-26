'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ThumbsDown, ThumbsUp } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';
import { useRouter } from '@/lib/router';
import { Button } from '@/components/ui/button';

export function ArticleFeedback({ slug }: { slug: string }) {
  const { currentPath } = useRouter();
  const [answer, setAnswer] = useState<'yes' | 'no' | null>(null);

  const send = (value: 'yes' | 'no') => {
    setAnswer(value);
    void trackEvent('article_feedback', currentPath, value, { article_slug: slug });
  };

  return (
    <div className="flex min-h-11 flex-wrap items-center gap-3 text-sm" aria-live="polite">
      {answer === null ? (
        <>
          <span className="font-medium text-foreground">Did this answer your question?</span>
          <Button variant="outline" className="min-h-11" onClick={() => send('yes')}>
            <ThumbsUp className="size-4" aria-hidden /> Yes
          </Button>
          <Button variant="outline" className="min-h-11" onClick={() => send('no')}>
            <ThumbsDown className="size-4" aria-hidden /> No
          </Button>
        </>
      ) : answer === 'yes' ? (
        <span className="text-muted-foreground">Thanks for letting us know.</span>
      ) : (
        <span className="text-muted-foreground">
          Sorry about that.{' '}
          <Link href="/contact-us" className="text-blue-700 underline underline-offset-2 dark:text-blue-300">
            Tell us what was missing
          </Link>{' '}
          and we will help.
        </span>
      )}
    </div>
  );
}
