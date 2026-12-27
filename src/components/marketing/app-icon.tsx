import { appIconUrl } from '@/lib/tested-apps';
import { cn } from '@/lib/utils';

/** Loaded from Google's image server, so it needs no optimisation on ours. */
export function AppIcon({ icon, size, className }: { icon: string; size: number; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={appIconUrl(icon, size * 2)}
      alt=""
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      className={cn('shrink-0 rounded-[22%] bg-muted object-cover', className)}
    />
  );
}
