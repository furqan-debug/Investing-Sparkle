import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MessageCircle, Info, ArrowRight, Calculator } from 'lucide-react';

import { Section, SectionHeading } from '@/components/ui/Section';
import { PageHero } from '@/components/PageHero';
import { LogoMark } from '@/components/Logo';
import { ArticleCard } from '@/components/ArticleCard';
import { Newsletter } from '@/components/Newsletter';
import { articles, getArticle, relatedArticles, type Block } from '@/content/insights';
import { getTool } from '@/content/tools';
import { site } from '@/content/site';
import { whatsappLink, whatsappMessages } from '@/content/whatsapp';
import { formatDate } from '@/lib/format';

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};

  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: `/learn/insights/${article.slug}` },
    openGraph: {
      type: 'article',
      title: article.title,
      description: article.description,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt ?? article.publishedAt,
      authors: [article.author],
    },
  };
}

/** Renders one content block. Keeps the article template free of raw HTML. */
function renderBlock(block: Block, i: number) {
  switch (block.type) {
    case 'h2':
      return <h2 key={i}>{block.text}</h2>;
    case 'h3':
      return <h3 key={i}>{block.text}</h3>;
    case 'ul':
      return (
        <ul key={i}>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case 'ol':
      return (
        <ol key={i}>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      );
    case 'callout':
      return (
        <aside
          key={i}
          className="flex gap-3 rounded-2xl border-l-2 border-sparkle-400/60 bg-sparkle-400/[0.05] px-5 py-4"
        >
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-green-300" aria-hidden />
          <p className="text-sm leading-relaxed text-ink">{block.text}</p>
        </aside>
      );
    default:
      return <p key={i}>{block.text}</p>;
  }
}

export default async function ArticlePage({ params }: Params) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const related = relatedArticles(article);
  const tool = article.toolSlug ? getTool(article.toolSlug) : undefined;

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt ?? article.publishedAt,
    author: { '@type': 'Organization', name: article.author },
    publisher: { '@type': 'Organization', name: site.name, url: site.url },
    mainEntityOfPage: `${site.url}/learn/insights/${article.slug}`,
  };

  return (
    <>
      <article>
        {/* Header */}
        <PageHero
          back={{ href: '/learn/insights', label: 'All insights' }}
          eyebrow={article.category}
          title={article.title}
          lede={article.description}
        >
          <div className="flex flex-wrap items-center gap-3 text-sm text-green-200">
            <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
            <span aria-hidden>·</span>
            <span>{article.readingMinutes} min read</span>
          </div>
        </PageHero>

        {/* Body */}
        <Section tone="paper">
          <div className="prose-article mx-auto max-w-2xl">
            {article.body.map((block, i) => renderBlock(block, i))}
          </div>

          {/* Tool CTA */}
          {tool && tool.status === 'live' && (
            <div className="mx-auto mt-10 max-w-2xl overflow-hidden rounded-2xl border border-sparkle-400/25 bg-sparkle-400/[0.05] p-6">
              <div className="flex items-start gap-4">
                <span
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-sparkle-400/25 bg-sparkle-400/[0.08]"
                  aria-hidden
                >
                  <Calculator className="h-5 w-5 text-sparkle-300" />
                </span>
                <div className="min-w-0">
                  <p className="mono-label text-[10px] text-sparkle-300">Run your own numbers</p>
                  <h2 className="mt-2 font-sans text-lg font-semibold text-ink">{tool.name}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{tool.blurb}</p>
                  <Link
                    href={`/learn/tools/${tool.slug}`}
                    className="btn btn--primary btn--md btn-liquid btn-liquid--primary mt-4"
                  >
                    Open the calculator
                    <ArrowRight aria-hidden />
                  </Link>
                  <p className="mt-3 text-xs text-muted">
                    Free with a Google account. No card, no trial.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Author box */}
          <div className="mx-auto mt-10 flex max-w-2xl gap-4 rounded-2xl border border-line bg-white p-5">
            <span
              className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-green-50"
              aria-hidden
            >
              <LogoMark className="h-7 w-auto" />
            </span>
            <div>
              <p className="font-sans font-semibold text-ink">{article.author}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                We teach Pakistani investors to understand PSX and manage their own money. We do not
                hold client funds, execute trades, or recommend specific stocks.
              </p>
              <Link
                href="/about"
                className="mt-2 inline-block text-sm font-semibold text-green-700 hover:text-green-600"
              >
                About us →
              </Link>
            </div>
          </div>

          {/* Newsletter */}
          <div className="mx-auto mt-5 max-w-2xl rounded-2xl bg-green-900 p-6 text-white">
            <Newsletter variant="dark" />
          </div>

          {/* WhatsApp */}
          <div className="mx-auto mt-5 max-w-2xl">
            <a
              href={whatsappLink(whatsappMessages.articleQuestion(article.title))}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--secondary btn--lg w-full"
            >
              <MessageCircle className="h-4 w-4 text-green-400" aria-hidden />
              Have a question about this article?
            </a>
          </div>
        </Section>
      </article>

      {related.length > 0 && (
        <Section tone="white">
          <SectionHeading eyebrow="Keep reading" title="Related articles." />
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {related.map((a) => (
              <li key={a.slug}>
                <ArticleCard article={a} />
              </li>
            ))}
          </ul>
        </Section>
      )}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
    </>
  );
}
