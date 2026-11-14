import type { Article } from '../types';

/**
 * Tool Guides — Planning & Retirement.
 *
 * The risk profile quiz is the front door to every other calculator. This guide
 * explains what the score means, what it does not mean, and how to use it.
 */

export const toolGuidePlanningArticles: Article[] = [
  {
    slug: 'risk-profile-guide',
    title: 'Risk profile: eight questions before your first rupee',
    description:
      'What the risk profile quiz measures, why capacity and tolerance are different, and how to use the result without treating it as a recommendation.',
    category: 'Tool Guides',
    publishedAt: '2026-11-13',
    readingMinutes: 5,
    author: 'Investing Sparkle',
    toolSlug: 'risk-profile',
    related: ['emergency-fund-before-investing', 'position-sizing-and-risk-management', 'how-to-build-your-first-psx-portfolio'],
    body: [
      {
        type: 'p',
        text: 'Most investors learn their risk profile the expensive way: they buy something, it falls, and they discover what they can actually tolerate. The quiz exists to move that lesson earlier and make it cheaper.',
      },
      {
        type: 'p',
        text: 'It asks eight questions about your time horizon, your reaction to a fall, your emergency fund, your experience, your income, the share of savings you are investing, your goal and how you handle a tip. Each answer carries a visible score. Nothing is hidden.',
      },
      { type: 'h2', text: 'Capacity is not tolerance' },
      {
        type: 'p',
        text: 'Capacity is what your finances can afford to lose. Tolerance is what your stomach can handle. They are different, and the lower of the two should set your allocation.',
      },
      {
        type: 'p',
        text: 'A young investor with a stable salary and no dependants may have high capacity but low tolerance. A retired investor with a large portfolio may have high tolerance but low capacity because the money is needed for income. The quiz asks about both, which is why one question alone is never enough.',
      },
      {
        type: 'callout',
        text: 'A high score is not a licence to concentrate. It means you have the foundation and the temperament for more equity exposure. It does not mean any single stock is a good idea.',
      },
      { type: 'h2', text: 'The four profiles' },
      {
        type: 'ul',
        items: [
          'Conservative, not ready yet: the foundation is missing. The quiz suggests a small equity allocation and more time learning.',
          'Cautious beginner: some foundation, but the instinct under pressure is still to sell. Start smaller than you think.',
          'Balanced investor: a reasonable horizon and enough composure to hold through a fall. Diversify and review on a schedule.',
          'Growth-oriented: long horizon, stable income and the temperament to buy when others sell. The main risk is overconfidence.',
        ],
      },
      {
        type: 'p',
        text: 'The allocations shown with each profile are a starting point, not a prescription. They are a way to translate a score into a conversation about cash, equities, gold and funds. Your actual allocation should also reflect your goals, your tax position and any money you need in the next two years.',
      },
      { type: 'h2', text: 'Why the emergency fund question matters so much' },
      {
        type: 'p',
        text: 'An investor with no emergency fund is not really investing. They are borrowing from the future to buy shares today, and the first unexpected expense forces a sale. That is why the quiz scores a missing fund so heavily.',
      },
      {
        type: 'p',
        text: 'Three to six months of expenses in cash is the usual target. If you are self-employed or your income is irregular, lean toward six. The cash drag is real, but the alternative is selling at the worst time.',
      },
      { type: 'h2', text: 'The tip question is a honesty test' },
      {
        type: 'p',
        text: 'Everyone says they do their own research. The quiz asks what actually happens when someone you trust says a stock is about to move. If the honest answer is that you buy, your risk profile is lower than your ambition, and your position sizing should reflect that.',
      },
      {
        type: 'p',
        text: 'This is not a moral judgement. It is a practical one. An investor who acts on tips will end up with a portfolio they cannot explain, and they will not know when to sell.',
      },
      { type: 'h2', text: 'What the quiz cannot see' },
      {
        type: 'p',
        text: 'It cannot see your debt, your family obligations, your tax situation or your actual behaviour in a crash. It cannot see the future. It is a snapshot of your answers on the day you take it.',
      },
      {
        type: 'p',
        text: 'It also cannot tell you which stock to buy. It tells you how much risk to take, not where to take it. Those are separate decisions, and the second one requires research.',
      },
      { type: 'h2', text: 'Retake it after a life change' },
      {
        type: 'p',
        text: 'A new job, a marriage, a child, a mortgage or a retirement date can change your capacity overnight. A market crash can change your tolerance. Retake the quiz when the facts change, not every week.',
      },
      {
        type: 'p',
        text: 'Use the result with the position size calculator and the portfolio guide. The profile sets the size of the risk. The other tools decide how to express it. Neither one replaces a written plan.',
      },
    ],
  },
];
