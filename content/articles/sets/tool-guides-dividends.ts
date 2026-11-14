import type { Article } from '../types';

/**
 * Tool Guides — Dividends & Corporate Actions.
 *
 * A dividend is not free money, a bonus is not a gain, and a rights issue is
 * not a discount. These guides explain the mechanics behind each calculator.
 */

export const toolGuideDividendArticles: Article[] = [
  {
    slug: 'dividend-income-guide',
    title: 'Dividend income: what actually lands in your account',
    description:
      'Gross versus net dividends, the withholding rate that applies to your payer, and how to turn an annual payout into a monthly planning number.',
    category: 'Tool Guides',
    publishedAt: '2026-11-13',
    readingMinutes: 5,
    author: 'Investing Sparkle',
    toolSlug: 'dividend-income-calculator',
    related: ['dividend-tax-pakistan-guide', 'dividend-yield-guide', 'dividends-in-pakistan-explained'],
    body: [
      {
        type: 'p',
        text: 'A dividend announcement is a gross number. The amount in your account is a net number. Between the two sits withholding tax, and the size of the gap depends on who paid you and whether you are on the Active Taxpayers List.',
      },
      {
        type: 'p',
        text: 'The dividend income calculator is a reality check. It takes your holdings, the dividend per share, the payer type and your filer status, then shows the gross, the tax and the amount you can actually spend.',
      },
      { type: 'h2', text: 'A simple example' },
      {
        type: 'p',
        text: 'You own 1,000 shares and the company pays Rs 5 per share. The gross dividend is Rs 5,000. As a filer receiving a listed-company dividend, 15% is withheld, so Rs 4,250 reaches you. As a non-filer, 30% is withheld, and Rs 3,500 reaches you.',
      },
      {
        type: 'p',
        text: 'The gross yield is the same for both investors. The income is not. That is why comparing dividend stocks on gross yield alone is misleading, especially for a non-filer.',
      },
      {
        type: 'callout',
        text: 'If a company declares a dividend as a percentage of face value, convert it before entering it. A 150% dividend on a Rs 10 face value is Rs 15 per share. A 150% dividend on a Rs 10 share is not Rs 150.',
      },
      { type: 'h2', text: 'Per payout and per month' },
      {
        type: 'p',
        text: 'Most PSX companies pay once a year. Some pay twice. A few pay quarterly. The calculator lets you set the number of payouts so the per-payout figure matches reality, and it also shows a monthly average.',
      },
      {
        type: 'p',
        text: 'The monthly average is useful for budgeting, but it is not a salary. A dividend can be cut, skipped or delayed. If you rely on it for rent, keep a cash buffer equal to at least one payout.',
      },
      { type: 'h2', text: 'The payer matters' },
      {
        type: 'ul',
        items: [
          'Listed company: 15% filer, 30% non-filer.',
          'Independent power producer: 7.5% filer, 15% non-filer.',
          'Equity mutual fund: 15% filer, 30% non-filer.',
          'Debt mutual fund: 25% filer, 50% non-filer.',
          'REIT special purpose vehicle: 35% filer, 70% non-filer.',
        ],
      },
      {
        type: 'p',
        text: 'The same rupee of dividend can be taxed at 7.5% or 35% depending on its source. A diversified income portfolio therefore has an after-tax yield that is not the weighted average of the headline yields. It is the weighted average of the net yields.',
      },
      { type: 'h2', text: 'What the calculator does not tell you' },
      {
        type: 'p',
        text: 'It does not tell you whether the dividend is sustainable. A company can pay a dividend from cash reserves, from asset sales, or from borrowing. None of those is recurring income.',
      },
      {
        type: 'p',
        text: 'Check the payout ratio, the free cash flow and the dividend history through a bad year. A 10% yield that is cut in half is worse than a 5% yield that grows. The calculator measures the payment, not the quality of the payer.',
      },
      { type: 'h2', text: 'Build the income picture' },
      {
        type: 'p',
        text: 'List every holding, the dividend per share and the payer type. Add them up after tax. Then compare the total with your expenses and with a fixed deposit. The comparison is not close in risk terms, but it is useful in income terms.',
      },
      {
        type: 'p',
        text: 'If the net income is lower than you expected, the gap is either tax or an overestimate of the payout. Both are fixable. The first by filing, the second by checking the company’s cash flow.',
      },
    ],
  },

  {
    slug: 'dividend-yield-guide',
    title: 'Dividend yield: a high number is a question, not an answer',
    description:
      'Current yield versus yield on cost, why a 10% yield can be a warning, and how to judge whether a payout is sustainable before you buy for income.',
    category: 'Tool Guides',
    publishedAt: '2026-11-13',
    readingMinutes: 5,
    author: 'Investing Sparkle',
    toolSlug: 'dividend-yield-calculator',
    related: ['dividend-income-guide', 'dividend-tax-pakistan-guide', 'dividends-in-pakistan-explained'],
    body: [
      {
        type: 'p',
        text: 'A 10% dividend yield looks like a gift. Sometimes it is. Often it is the market telling you that the payout is about to be cut, or that the price has fallen for a reason you have not read yet.',
      },
      {
        type: 'p',
        text: 'Yield is a starting point for a conversation, not a conclusion. The calculator gives you two versions of it, and the difference between them is where the useful questions live.',
      },
      { type: 'h2', text: 'Current yield and yield on cost' },
      {
        type: 'p',
        text: 'Current yield is the annual dividend per share divided by the current price. Yield on cost is the same dividend divided by what you originally paid. If you bought at Rs 60 and the shares now trade at Rs 100 with a Rs 6 dividend, your current yield is 6% and your yield on cost is 10%.',
      },
      {
        type: 'p',
        text: 'Both are true. Current yield tells you what a new buyer gets. Yield on cost tells you what your original decision is producing. For judging a new purchase, use current yield. For reviewing your own portfolio, yield on cost is the more personal number.',
      },
      {
        type: 'callout',
        text: 'A high yield on cost is not a reason to hold. The dividend is paid on the current share count, not on your purchase price. If the business has deteriorated, the yield on cost is a memory, not a return.',
      },
      { type: 'h2', text: 'Why yields rise' },
      {
        type: 'p',
        text: 'Yield rises when the dividend rises or the price falls. Those are very different events. A rising dividend on a stable price is a healthy yield. A falling price on a stable dividend is a warning that the market expects trouble.',
      },
      {
        type: 'ul',
        items: [
          'Check the payout ratio: dividends divided by earnings. Above 80% leaves little room for a bad year.',
          'Check free cash flow. A dividend paid from borrowing is not sustainable.',
          'Check the history. Has the company maintained the dividend through a downturn?',
          'Check the sector. Cyclical companies can have high yields at the top of the cycle and cuts at the bottom.',
        ],
      },
      { type: 'h2', text: 'Total return is the real comparison' },
      {
        type: 'p',
        text: 'A 6% dividend with a flat price is a 6% total return before tax. A 3% dividend with 8% price growth is an 11% total return. The higher yield is not the better investment. It is the one that pays more today.',
      },
      {
        type: 'p',
        text: 'For a long-term investor, total return matters more than income. For someone using dividends to fund expenses, income matters more. Decide which game you are playing before you compare yields.',
      },
      { type: 'h2', text: 'The tax adjustment' },
      {
        type: 'p',
        text: 'A 6% gross yield is 5.1% net for a filer and 4.2% net for a non-filer on a listed-company dividend. If you compare it with a bank deposit, compare the net numbers. The gross comparison flatters the dividend and ignores the deposit’s own withholding.',
      },
      {
        type: 'p',
        text: 'The calculator shows yield before tax. Apply the rate separately, or use the dividend income tool for the net figure.',
      },
      { type: 'h2', text: 'A yield is a question' },
      {
        type: 'p',
        text: 'When you see an unusually high yield, ask three questions. Why is the price low? Can the company afford the dividend? What happens to my income if the payout is cut by half?',
      },
      {
        type: 'p',
        text: 'If the answers are acceptable, the yield may be an opportunity. If they are not, the yield is a warning label. The number itself does not tell you which.',
      },
    ],
  },

  {
    slug: 'drip-investing-guide',
    title: 'DRIP: letting dividends buy more shares',
    description:
      'How reinvesting dividends compounds a PSX holding, why tax reduces the benefit, and how to model dividend growth and price growth separately.',
    category: 'Tool Guides',
    publishedAt: '2026-11-13',
    readingMinutes: 5,
    author: 'Investing Sparkle',
    toolSlug: 'drip-calculator',
    related: ['dividend-income-guide', 'compounding-guide-pakistan', 'dividend-yield-guide'],
    body: [
      {
        type: 'p',
        text: 'A dividend is a choice disguised as an event. You can spend it, or you can buy more shares and let the next dividend be paid on a larger holding. The second option is called a dividend reinvestment plan, or DRIP.',
      },
      {
        type: 'p',
        text: 'On PSX, most investors reinvest manually. There is no universal automatic plan. That makes the calculator useful: it shows what the habit is worth before you commit to doing it by hand.',
      },
      { type: 'h2', text: 'The mechanics' },
      {
        type: 'p',
        text: 'You own 1,000 shares at Rs 100 with a Rs 6 dividend. The gross payout is Rs 6,000. At 15% withholding, Rs 5,100 reaches you. At the current price, that buys 51 shares. Next year, the dividend is paid on 1,051 shares, not 1,000.',
      },
      {
        type: 'p',
        text: 'If the dividend per share also grows, the effect accelerates. A 6% dividend growing at 8% a year, on a share count that grows through reinvestment, produces a rising income stream. That is the compounding people mean when they talk about dividend growth.',
      },
      {
        type: 'callout',
        text: 'Reinvesting is not free. You pay tax on the dividend before you reinvest, and you may pay brokerage when you buy the additional shares. The calculator applies withholding, but you should add dealing costs if they are material.',
      },
      { type: 'h2', text: 'Price growth versus dividend growth' },
      {
        type: 'p',
        text: 'The model has two growth rates: one for the share price and one for the dividend per share. They are not the same thing. A company can grow its dividend faster than its price, or slower. The reinvestment price depends on the price growth, and the income depends on the dividend growth.',
      },
      {
        type: 'p',
        text: 'If you set both to the same number, the model is simpler but less realistic. A mature utility might grow its dividend at 5% and its price at 6%. A growth company might pay a small dividend that grows at 15% while the price is volatile. Use separate assumptions and see how sensitive the result is.',
      },
      { type: 'h2', text: 'The cash comparison' },
      {
        type: 'p',
        text: 'The calculator compares reinvesting with taking the dividends in cash. The difference is the extra shares and the income they generate. It is not a free lunch. The cash investor could have reinvested elsewhere, and the reinvestor took on more concentration risk in the same stock.',
      },
      {
        type: 'ul',
        items: [
          'Reinvesting concentrates more of your portfolio in the same company.',
          'A high-dividend stock may not be the best use of the cash.',
          'Manual reinvestment has a minimum trade size, so small dividends may sit idle.',
          'Reinvesting in a falling stock is averaging down, whether you call it a DRIP or not.',
        ],
      },
      { type: 'h2', text: 'When not to reinvest' },
      {
        type: 'p',
        text: 'If you need the income, take it. If the company’s dividend is unsustainable, reinvesting is buying more of a bad payout. If the position is already too large, reinvesting makes it larger.',
      },
      {
        type: 'p',
        text: 'A sensible middle ground is to pool dividends across holdings and reinvest in the position that is furthest below its target weight. That keeps the portfolio balanced and avoids adding to a winner simply because it paid cash.',
      },
      { type: 'h2', text: 'The habit is the edge' },
      {
        type: 'p',
        text: 'The difference between reinvesting and spending is small in year one and large in year twenty. Run the calculator at a conservative growth rate, then decide whether the extra shares are worth the loss of spending money today.',
      },
      {
        type: 'p',
        text: 'If the answer is yes, automate what you can and schedule the manual buys. A DRIP works best when it is boring.',
      },
    ],
  },

  {
    slug: 'rights-issue-guide',
    title: 'Rights issues: cheap shares are not free money',
    description:
      'Theoretical ex-rights price, the value of the rights, and how to decide whether to subscribe, sell the entitlement or let it lapse.',
    category: 'Tool Guides',
    publishedAt: '2026-11-13',
    readingMinutes: 5,
    author: 'Investing Sparkle',
    toolSlug: 'right-shares-calculator',
    related: ['bonus-shares-stock-split-guide', 'dividend-yield-guide', 'how-to-value-a-stock'],
    body: [
      {
        type: 'p',
        text: 'A company offers you new shares at a discount to the market price. It feels like a reward for being a shareholder. It is actually a financing decision, and the discount is compensation for the fact that the share count is about to rise.',
      },
      {
        type: 'p',
        text: 'A rights issue gives existing holders the right to buy new shares in proportion to their holding, usually at a price below the current market. The arithmetic that matters is the theoretical ex-rights price.',
      },
      { type: 'h2', text: 'A worked example' },
      {
        type: 'p',
        text: 'You own 1,000 shares trading at Rs 100. The company offers one new share for every four held at Rs 80. You are entitled to 250 new shares, costing Rs 20,000. Before the issue, your holding is worth Rs 100,000. After subscribing, you have 1,250 shares and have paid Rs 20,000, so the total value is Rs 120,000. The theoretical ex-rights price is Rs 96.',
      },
      {
        type: 'p',
        text: 'The market price will adjust toward Rs 96 when the shares trade ex-rights. Your 1,000 old shares are worth Rs 96,000, and the rights are worth Rs 4,000. The Rs 4,000 is not a gain. It is the value of the discount you were offered, and it came from the dilution of the shares you already owned.',
      },
      {
        type: 'callout',
        text: 'The theoretical price assumes the market values the old and new shares equally after the issue. Real prices move for other reasons. Use the theoretical price as a reference, not a guarantee.',
      },
      { type: 'h2', text: 'Three choices' },
      {
        type: 'ul',
        items: [
          'Subscribe: pay the subscription price and receive the new shares. Your average cost may fall, but your cash outlay rises.',
          'Sell the rights: the entitlement has value and can usually be sold in the market. You keep your original shares and receive cash.',
          'Do nothing: the rights may lapse and become worthless. This is the option that quietly costs money.',
        ],
      },
      {
        type: 'p',
        text: 'The right answer depends on why the company is raising money. If it is funding a value-creating project, subscribing may be sensible. If it is repairing a balance sheet after losses, the discount may not compensate for the risk.',
      },
      { type: 'h2', text: 'What the discount does and does not mean' },
      {
        type: 'p',
        text: 'A 20% discount to the market price sounds generous. But the market price adjusts after the issue, so the discount is largely mechanical. The value of the rights is the difference between the theoretical ex-rights price and the subscription price, multiplied by the number of new shares.',
      },
      {
        type: 'p',
        text: 'If the subscription price is above the theoretical ex-rights price, the rights are out of the money and may be worthless. That is rare in a standard rights issue, but it can happen if the market falls before the subscription closes.',
      },
      { type: 'h2', text: 'The decision framework' },
      {
        type: 'ol',
        items: [
          'Calculate the theoretical ex-rights price and the value of the rights.',
          'Decide whether you want more exposure to this company at any price.',
          'If yes, check that you can fund the subscription without breaking your position limits.',
          'If no, sell the rights rather than letting them lapse.',
          'Record the new cost base. It changes your future CGT calculation.',
        ],
      },
      {
        type: 'p',
        text: 'The last step is the one people forget. After a rights issue, your average cost per share is not the old average. It is the total cost of the old and new shares divided by the new share count. Without that record, a future sale will be calculated on the wrong basis.',
      },
      { type: 'h2', text: 'The honest summary' },
      {
        type: 'p',
        text: 'A rights issue is not free money. It is an invitation to put more capital into the same company at a price that reflects dilution. Sometimes that is a good opportunity. Sometimes it is a chance to throw good money after bad.',
      },
      {
        type: 'p',
        text: 'Run the numbers, read the purpose of the issue, and decide before the deadline. Letting the rights lapse is a decision too, and usually the worst one.',
      },
    ],
  },

  {
    slug: 'bonus-shares-stock-split-guide',
    title: 'Bonus shares and splits: why your wealth did not change',
    description:
      'What a bonus issue and a stock split do to your share count, price and average cost, and why neither event makes you richer on its own.',
    category: 'Tool Guides',
    publishedAt: '2026-11-13',
    readingMinutes: 5,
    author: 'Investing Sparkle',
    toolSlug: 'bonus-split-calculator',
    related: ['rights-issue-guide', 'dividend-yield-guide', 'understanding-pe-roe-and-other-ratios'],
    body: [
      {
        type: 'p',
        text: 'A company announces a 20% bonus issue. Your 100 shares become 120, and the price falls from Rs 120 to Rs 100. You feel richer because you own more shares. Your total value is exactly the same.',
      },
      {
        type: 'p',
        text: 'A bonus issue and a stock split are both ways of dividing the same pie into more slices. The pie does not grow. What changes is the number of slices, the price per slice and, sometimes, the psychology of the market.',
      },
      { type: 'h2', text: 'The factor' },
      {
        type: 'p',
        text: 'The calculator uses a factor: the number of shares after the event for each share held before it. A one-for-five bonus gives you 1.2 shares for every one you owned, so the factor is 1.2. A two-for-one split gives you two shares for every one, so the factor is 2.',
      },
      {
        type: 'p',
        text: 'The new share count is the old count multiplied by the factor. The adjusted price is the old price divided by the factor. The total value is unchanged by construction. The average cost is the total cost divided by the new share count, so it falls in proportion.',
      },
      {
        type: 'callout',
        text: 'A bonus issue is not a dividend. It does not pay you cash. It gives you more shares, each worth less. A split is not a bonus either. It is the same ownership divided into smaller units.',
      },
      { type: 'h2', text: 'A worked example' },
      {
        type: 'p',
        text: 'You own 100 shares bought at Rs 100, worth Rs 12,000 at the current price of Rs 120. A one-for-five bonus gives you 20 new shares, so you own 120. The price adjusts to Rs 100, and the value is still Rs 12,000. Your average cost falls from Rs 100 to Rs 83.33, but your total cost is still Rs 10,000.',
      },
      {
        type: 'p',
        text: 'The lower average cost is not a gain. It is the same cost spread over more shares. If you sell at Rs 100, you receive Rs 12,000, which is the same value you had before the bonus.',
      },
      { type: 'h2', text: 'Why companies do it' },
      {
        type: 'ul',
        items: [
          'A lower price per share can make the stock feel more accessible to small investors.',
          'A bonus issue can signal confidence and preserve cash while rewarding shareholders.',
          'A split can improve liquidity and reduce the minimum ticket size.',
          'Neither event changes the company’s earnings, assets or cash flow.',
        ],
      },
      {
        type: 'p',
        text: 'The signal is the interesting part. A company that issues bonus shares is usually profitable and confident. But the signal is not a guarantee, and the market often prices it in before the announcement.',
      },
      { type: 'h2', text: 'What to adjust' },
      {
        type: 'p',
        text: 'After a bonus or split, adjust your records: share count, average cost, dividend per share and earnings per share. A dividend of Rs 10 per share before a two-for-one split becomes Rs 5 per share after it. The total dividend may be unchanged, but the per-share number is not.',
      },
      {
        type: 'p',
        text: 'This matters for yield calculations. If you compare a post-split dividend per share with a pre-split price, you will get a yield that is wrong by the factor. Use consistent post-event numbers.',
      },
      { type: 'h2', text: 'The tax angle' },
      {
        type: 'p',
        text: 'A bonus issue is not usually a taxable event at the time it is received. The cost base is spread over the new shares. When you eventually sell, the gain is calculated on the adjusted cost. Keep the announcement and the new share statement.',
      },
      {
        type: 'p',
        text: 'A split is also not a taxable event. It changes the number of units, not the ownership. The tax arises when you sell, on the difference between the sale proceeds and the adjusted cost.',
      },
      { type: 'h2', text: 'The one-line takeaway' },
      {
        type: 'p',
        text: 'More shares at a lower price is not more wealth. It is the same wealth in smaller units. The calculator proves it in seconds, which is useful the next time a bonus announcement makes you feel like you have made money without selling anything.',
      },
    ],
  },
];
