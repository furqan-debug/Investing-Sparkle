import type { Metadata } from 'next';

import { PageHero } from '@/components/PageHero';
import { Section, SectionHeading } from '@/components/ui/Section';
import { ArticleCard } from '@/components/ArticleCard';
import { CTABand } from '@/components/CTABand';
import { publishedArticles } from '@/content/insights';
import { getTool, toolCategories } from '@/content/tools';

export const metadata: Metadata = {
  title: 'Tool guides | Every free calculator, explained',
  description:
    'One plain-English guide for every Investing Sparkle calculator: tax, PSX trading, returns, dividends, valuation and savings. Learn the method before you run the number.',
  alternates: { canonical: '/learn/guides' },
};

/**
 * The tool guide hub.
 *
 * A single crawlable index of every calculator explainer, grouped the same way
 * the tools directory is grouped. Each card links to the article; the article
 * links back to the calculator.
 */
export default function GuidesPage() {
  const guides = publishedArticles.filter((a) => a.category === 'Tool Guides' && a.toolSlug);

  const groups = toolCategories
    .map((category) => ({
      category,
      items: guides.filter((guide) => getTool(guide.toolSlug ?? '')?.category === category.slug),
    }))
    .filter((group) => group.items.length > 0);

  return (
    <>
      <PageHero
        eyebrow="Tool guides"
        title="Every calculator, explained before you use it."
        lede="A calculator gives you a number. A guide tells you what the number means, which input matters most, and when the method should not be used at all. One guide for every free tool."
      />

      {groups.map((group, index) => (
        <Section key={group.category.slug} tone={index % 2 === 0 ? 'paper' : 'white'}>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <SectionHeading
              eyebrow={`${group.items.length} guide${group.items.length === 1 ? '' : 's'}`}
              title={group.category.name}
            />
            <p className="max-w-md text-sm leading-relaxed text-muted">
              {group.category.description}
            </p>
          </div>

          <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {group.items.map((guide) => (
              <li key={guide.slug}>
                <ArticleCard article={guide} />
              </li>
            ))}
          </ul>
        </Section>
      ))}

      <CTABand />
    </>
  );
}
