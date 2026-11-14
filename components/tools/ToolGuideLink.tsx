import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { guideForTool } from '@/content/insights';
import { cn } from '@/lib/cn';

/**
 * The bridge from a calculator to its long-form guide.
 *
 * Renders nothing when a tool has no guide yet, so a new calculator can ship
 * before its article without leaving an empty block on the page.
 */
export function ToolGuideLink({
  toolSlug,
  className,
}: {
  toolSlug: string;
  className?: string;
}) {
  const guide = guideForTool(toolSlug);
  if (!guide) return null;

  return (
    <div
      className={cn(
        'flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-white/[0.02] p-5',
        className
      )}
    >
      <div className="min-w-0">
        <p className="mono-label text-[10px] text-sparkle-300">Go deeper</p>
        <p className="mt-1 font-sans text-sm font-semibold text-ink">{guide.title}</p>
        <p className="mt-1 text-xs text-muted">
          {guide.readingMinutes} min read. No sign-in needed.
        </p>
      </div>
      <Link
        href={`/learn/insights/${guide.slug}`}
        className="btn btn--secondary btn--sm shrink-0"
      >
        Read the guide <ArrowRight aria-hidden />
      </Link>
    </div>
  );
}
