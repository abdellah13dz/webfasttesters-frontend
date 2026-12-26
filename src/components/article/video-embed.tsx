'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Play } from 'lucide-react';
import { SITE_VIDEOS, youtubeEmbed, youtubeThumb, type SiteVideoKey } from '@/lib/tutorial-video';
import { useAnalytics } from '@/lib/analytics';
import { cn } from '@/lib/utils';

/** Click-to-play YouTube video. Nothing loads from YouTube's player until the visitor asks for it. */
export function VideoEmbed({ video, className }: { video: SiteVideoKey; className?: string }) {
  const [playing, setPlaying] = useState(false);
  const { trackCta } = useAnalytics();
  const { id, title, summary, durationLabel } = SITE_VIDEOS[video];

  return (
    <figure className={className}>
      <div className="relative aspect-video overflow-hidden rounded-lg border border-border bg-slate-900">
        {playing ? (
          <iframe
            src={`${youtubeEmbed(id)}?autoplay=1&rel=0`}
            title={title}
            className="absolute inset-0 h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => {
              trackCta('article_video', { video_id: id, cta_type: 'video' }, 'youtube_click');
              setPlaying(true);
            }}
            aria-label={`Play video: ${title} (${durationLabel})`}
            className="group absolute inset-0 h-full w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
          >
            <Image
              src={youtubeThumb(id)}
              alt=""
              fill
              unoptimized
              sizes="(max-width: 768px) 100vw, 720px"
              className="object-cover"
            />
            <span className="absolute inset-0 bg-slate-950/20 transition-colors group-hover:bg-slate-950/10" />
            <span className="absolute left-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg transition-colors group-hover:bg-blue-700">
              <Play className="ms-0.5 size-6 fill-current" aria-hidden />
            </span>
            <span className="absolute bottom-3 end-3 rounded bg-slate-950/80 px-2 py-0.5 text-xs font-medium tabular-nums text-white">
              {durationLabel}
            </span>
          </button>
        )}
      </div>
      <figcaption className={cn('mt-2 text-sm text-muted-foreground')}>
        <span className="font-medium text-foreground">{title}.</span> {summary}
      </figcaption>
    </figure>
  );
}
