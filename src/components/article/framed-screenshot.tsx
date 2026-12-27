import Image from 'next/image';
import { SCREENSHOTS, type ScreenshotKey } from './screenshot-figure';
import { cn } from '@/lib/utils';

/** Screenshot in a plain window frame, for the side of a hero or a step. */
export function FramedScreenshot({
  name,
  className,
  priority = false,
}: {
  name: ScreenshotKey;
  className?: string;
  priority?: boolean;
}) {
  const { src, width, height, alt } = SCREENSHOTS[name];
  return (
    <div className={cn('overflow-hidden rounded-xl border border-border bg-card shadow-xl shadow-blue-950/10', className)}>
      <div className="flex h-8 items-center gap-1.5 border-b border-border bg-muted px-3" aria-hidden>
        <span className="size-2.5 rounded-full bg-muted-foreground/30" />
        <span className="size-2.5 rounded-full bg-muted-foreground/30" />
        <span className="size-2.5 rounded-full bg-muted-foreground/30" />
      </div>
      <Image
        src={src}
        width={width}
        height={height}
        alt={alt}
        priority={priority}
        sizes="(max-width: 1024px) 100vw, 560px"
        className="h-auto w-full"
      />
    </div>
  );
}
