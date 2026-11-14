import type { Article } from '../types';

/**
 * Tool Guides — Returns & Growth.
 *
 * One guide per return calculator. The theme is measurement: what a number
 * means, what it hides, and which number to use for which decision.
 */

export const toolGuideReturnsArticles: Article[] = [
  {
    slug: 'sip-calculator-pakistan-guide',
    title: 'SIP in Pakistan: the boring habit that beats timing',
    description:
      'How a monthly SIP compounds, what a step-up does to the final value, and why rupee-cost averaging works even when the market does not cooperate.',
    category: 'Tool Guides',
    publishedAt: '2026-11-13',
    readingMinutes: 5,
    author: 'Investing Sparkle',
    toolSlug: 'sip-calculator',
    related: ['sip-investing-in-pakistan', 'lumpsum-investment-guide', 'compounding-guide-pakistan'],
    body: [
      {
        type: 'p',
        text: 'The best time to invest was yesterday. The second best is the fifth of every month, automatically, whether the market is up, down or sideways.',
      },
      {
        type: 'p',
        text: 'A systematic investment plan is not a trick for beating the market. It is a trick for beating your own hesitation. You decide once, and the calendar does the rest.',
      },
      { type: 'h2', text: 'What the calculator actually does' },
      {
        type: 'p',
        text: 'It takes a monthly contribution, an assumed annual return and a number of years, then compounds each contribution for the time it stays invested. The result is a future value, the total you paid in, and the growth. If you add a yearly step-up, the contribution rises each year and the final value rises faster.',
      },
      {
        type: 'p',
        text: 'The assumed return is the fragile input. A 12% assumption is not a promise. It is a planning number. Change it to 8% and then to 16% and look at the range. If the plan only works at the top of the range, it is not a plan.',
      },
      {
        type: 'callout',
        text: 'Rs 10,000 a month at 12% for ten years grows to roughly Rs 23 lakh, of which about Rs 12 lakh is your own money. The growth is real, but it arrives mostly in the later years. The first two years feel pointless. That is the price of the later ones.',
      },
      { type: 'h2', text: 'Why monthly beats waiting for a dip' },
      {
        type: 'p',
        text: 'When you invest monthly, you buy more units when prices are low and fewer when they are high. The average cost per unit ends up below the average price over the period, if the price moves around. This is rupee-cost averaging, and it is arithmetic, not optimism.',
      },
      {
        type: 'p',
        text: 'The catch is that a lump sum invested at the start usually beats a SIP in a rising market, because more money is exposed for longer. A SIP wins on behaviour, not on expected return. It keeps you invested when a lump sum would have kept you waiting.',
      },
      { type: 'h2', text: 'The step-up is the quiet multiplier' },
      {
        type: 'p',
        text: 'A 10% annual step-up on your contribution is easier to absorb than it sounds. If you start at Rs 10,000 a month, year two is Rs 11,000. By year ten, it is about Rs 23,600. The final value can be substantially higher without a single dramatic decision.',
      },
      {
        type: 'ul',
        items: [
          'Automate the contribution on the same date every month.',
          'Increase it once a year, ideally after a raise.',
          'Keep the emergency fund separate. Do not sell investments to fund a bad month.',
          'Review the fund or portfolio annually, not daily.',
        ],
      },
      { type: 'h2', text: 'What a SIP does not fix' },
      {
        type: 'p',
        text: 'It does not fix a bad fund, a high fee, or a portfolio that is wrong for your risk profile. It does not guarantee a positive return over five years. It does not make a concentrated bet safe.',
      },
      {
        type: 'p',
        text: 'It also does not remove the need to rebalance. If one holding grows from 10% to 30% of the portfolio, the SIP keeps adding to the same mix unless you change the allocation. Check the weights once a year.',
      },
      { type: 'h2', text: 'Start smaller than you think' },
      {
        type: 'p',
        text: 'The most common failure is starting with an amount that is impressive in month one and painful by month four. Pick a number you can sustain through a bad month and a boring one. Consistency compounds. Heroism does not.',
      },
      {
        type: 'p',
        text: 'Run the number, then run it again at a lower return. If the lower number is still acceptable, you have a plan. If it is not, increase the contribution or the time horizon, not the assumed return.',
      },
    ],
  },

  {
    slug: 'lumpsum-investment-guide',
    title: 'Lump sum or monthly? Run the arithmetic before the argument',
    description:
      'Future value of a one-time investment, the inflation-adjusted number that actually matters, and how compounding frequency changes the result.',
    category: 'Tool Guides',
    publishedAt: '2026-11-13',
    readingMinutes: 5,
    author: 'Investing Sparkle',
    toolSlug: 'lumpsum-calculator',
    related: ['sip-calculator-pakistan-guide', 'compounding-guide-pakistan', 'inflation-calculator-pakistan-guide'],
    body: [
      {
        type: 'p',
        text: 'A lump sum is a bet on today. A monthly plan is a bet on the process. Most investors argue about which is better without running either number, which makes the argument a matter of temperament rather than arithmetic.',
      },
      {
        type: 'p',
        text: 'The lump-sum calculator is deliberately simple: one amount, one rate, one time period, and an inflation adjustment. The simplicity is useful because it isolates the variable people usually ignore.',
      },
      { type: 'h2', text: 'The future value' },
      {
        type: 'p',
        text: 'Rs 1 million at 12% for ten years becomes about Rs 3.1 million with annual compounding. The growth is Rs 2.1 million. If the rate is 8%, the same million becomes about Rs 2.16 million. The difference between 8% and 12% is not 4% of the final value. It is nearly Rs 1 million.',
      },
      {
        type: 'p',
        text: 'That is the first lesson: over long periods, small differences in return dominate small differences in contribution. The second lesson is less comfortable. The 12% is an assumption, and the future value is only as good as it.',
      },
      {
        type: 'callout',
        text: 'A future value without an inflation adjustment is a number that flatters you. Rs 3.1 million in ten years does not buy what Rs 3.1 million buys today. The real value is the number to plan with.',
      },
      { type: 'h2', text: 'The real value' },
      {
        type: 'p',
        text: 'At 8% inflation, Rs 3.1 million in ten years is worth about Rs 1.44 million in today’s money. The nominal gain looks impressive. The real gain is roughly 44% over a decade, or about 3.7% a year. That is the number that should decide whether the investment is worth the risk.',
      },
      {
        type: 'p',
        text: 'The real return formula is not nominal minus inflation. It is one plus the nominal rate, divided by one plus inflation, minus one. At 12% nominal and 8% inflation, the real return is 3.7%, not 4%. The difference is small here but grows with higher inflation.',
      },
      { type: 'h2', text: 'Compounding frequency' },
      {
        type: 'p',
        text: 'Annual, quarterly and monthly compounding produce different results at the same stated annual rate. The more often interest is added, the higher the effective rate. A 12% annual rate compounded monthly is an effective 12.68%. Over ten years, that difference is real money.',
      },
      {
        type: 'p',
        text: 'For a savings product, check whether the quoted rate is nominal or effective. For an equity investment, the frequency matters less than the underlying return, which is not smooth anyway. The calculator lets you choose the frequency so the comparison is honest.',
      },
      { type: 'h2', text: 'When a lump sum makes sense' },
      {
        type: 'ul',
        items: [
          'You have money you will not need for at least five years.',
          'The emergency fund is already funded.',
          'You can tolerate a drawdown without selling.',
          'You have a plan for the amount, not just an urge to invest it.',
        ],
      },
      {
        type: 'p',
        text: 'If any of those is missing, a monthly plan is usually the better behaviour. Not because it earns more, but because it keeps you in the market when a lump sum would have been sold in a panic.',
      },
      { type: 'h2', text: 'The comparison that matters' },
      {
        type: 'p',
        text: 'Do not compare a lump sum at 12% with a SIP at 12% and declare a winner. The cash flows are different, the risk is different, and the behaviour is different. Compare the real value of each plan at a return you actually believe, then choose the one you can stick with.',
      },
      {
        type: 'p',
        text: 'The best plan is not the one with the highest number on a spreadsheet. It is the one that survives a bad year without being abandoned.',
      },
    ],
  },

  {
    slug: 'compounding-guide-pakistan',
    title: 'Compounding: the eighth wonder has a paperwork problem',
    description:
      'How compounding frequency, regular additions and time interact, why 12% monthly is not 12% a year, and how to read the growth split honestly.',
    category: 'Tool Guides',
    publishedAt: '2026-11-13',
    readingMinutes: 5,
    author: 'Investing Sparkle',
    toolSlug: 'compounding-calculator',
    related: ['lumpsum-investment-guide', 'rule-of-72-guide', 'sip-calculator-pakistan-guide'],
    body: [
      {
        type: 'p',
        text: 'Compounding is not magic. It is a spreadsheet that runs for a long time. The magic is that the spreadsheet does not get tired, and most people do.',
      },
      {
        type: 'p',
        text: 'The calculator lets you compound on any schedule, add money regularly, and see how much of the final value is contributions and how much is growth. That split is the part worth understanding.',
      },
      { type: 'h2', text: 'Frequency is not a detail' },
      {
        type: 'p',
        text: 'A 12% annual rate compounded once a year produces 12% in a year. The same rate compounded monthly produces 12.68%, because each month’s interest starts earning interest sooner. Over ten years, Rs 100,000 becomes about Rs 310,000 annually and about Rs 330,000 monthly.',
      },
      {
        type: 'p',
        text: 'Banks and savings products often quote the nominal rate because it sounds lower than the effective rate. The effective rate is the one that tells you what you earn. Ask for it, or calculate it.',
      },
      {
        type: 'callout',
        text: 'The gap between nominal and effective is small at low rates and large at high ones. At 12%, it is 0.68 percentage points. At 20%, it is 1.88 points. Over decades, that is not a rounding error.',
      },
      { type: 'h2', text: 'Regular additions change the shape' },
      {
        type: 'p',
        text: 'A single amount compounds smoothly. A monthly contribution compounds in overlapping waves, each with its own start date. The later contributions have less time to grow, so the final value is not simply the monthly amount multiplied by the single-amount factor.',
      },
      {
        type: 'p',
        text: 'This is why a SIP calculator and a compounding calculator can give different answers for what looks like the same plan. They are modelling different cash flows. Use the one that matches what you will actually do.',
      },
      { type: 'h2', text: 'The growth split' },
      {
        type: 'p',
        text: 'After ten years of Rs 10,000 a month at 12%, you will have contributed Rs 12 lakh. The final value is roughly Rs 23 lakh. The growth is about Rs 11 lakh, almost as much as your own money. After twenty years, the growth is several times the contributions.',
      },
      {
        type: 'ul',
        items: [
          'In the early years, contributions dominate. Do not judge the plan by the growth.',
          'In the later years, growth dominates. Do not stop contributing just as it starts to work.',
          'A higher contribution is more reliable than a higher assumed return.',
          'Fees compound too, in the wrong direction.',
        ],
      },
      { type: 'h2', text: 'The paperwork problem' },
      {
        type: 'p',
        text: 'Compounding only works if the money stays invested. Taxes, fees, withdrawals and panic selling interrupt it. A 12% return with a 2% annual fee is really a 10% return. A 12% return with a full exit every three years is not a 12% return at all.',
      },
      {
        type: 'p',
        text: 'This is why the boring parts matter: low costs, tax awareness, automatic contributions and a reason not to sell. The arithmetic is easy. The behaviour is the hard part.',
      },
      { type: 'h2', text: 'Run the range, not the point' },
      {
        type: 'p',
        text: 'Put in a low, middle and high return. Look at the final values. If the plan only works at the high end, it is not robust. If it works at the low end, you have a margin of safety.',
      },
      {
        type: 'p',
        text: 'Then forget the spreadsheet for a year. The next useful action is not another calculation. It is the next contribution.',
      },
    ],
  },

  {
    slug: 'cagr-calculator-guide',
    title: 'CAGR: the one number that makes fund returns comparable',
    description:
      'Compound annual growth rate explained with a worked example, what it hides about volatility, and when to use CAGR instead of total return.',
    category: 'Tool Guides',
    publishedAt: '2026-11-13',
    readingMinutes: 5,
    author: 'Investing Sparkle',
    toolSlug: 'cagr-calculator',
    related: ['xirr-calculator-guide', 'roi-calculator-guide', 'compounding-guide-pakistan'],
    body: [
      {
        type: 'p',
        text: 'Two funds both turned Rs 100,000 into Rs 200,000. One took five years, the other took eight. The total return is identical. The annual return is not, and the annual return is what you compare.',
      },
      {
        type: 'p',
        text: 'CAGR, the compound annual growth rate, is the constant yearly rate that would take you from the starting value to the ending value in the time elapsed. It smooths a messy path into one comparable number.',
      },
      { type: 'h2', text: 'The formula' },
      {
        type: 'p',
        text: 'Divide the final value by the initial value, raise it to the power of one divided by the number of years, and subtract one. Doubling in five years is 14.87% a year. Doubling in eight years is 9.05%. Same total, different speed.',
      },
      {
        type: 'p',
        text: 'The calculator also runs the formula backwards. Give it a target CAGR and a number of years, and it tells you the future value. That is useful for checking whether a projection is plausible before you build a plan around it.',
      },
      {
        type: 'callout',
        text: 'CAGR is a smoothing device. A fund that returned 40%, then lost 20%, then returned 10% has a CAGR, but the CAGR is not what any investor experienced. It is an average that ignores the order of returns.',
      },
      { type: 'h2', text: 'What CAGR hides' },
      {
        type: 'p',
        text: 'It hides volatility, drawdowns and cash flows. Two investments with the same CAGR can have very different risk. One may have climbed steadily. The other may have halved and then tripled. The second is harder to hold, even if the endpoint is the same.',
      },
      {
        type: 'p',
        text: 'It also hides the timing of contributions. If you added money along the way, CAGR on the initial and final values is not your return. That is a job for XIRR, which uses the actual dates and amounts.',
      },
      { type: 'h2', text: 'When CAGR is the right tool' },
      {
        type: 'ul',
        items: [
          'Comparing two funds or stocks over the same period with no intermediate cash flows.',
          'Checking whether a long-term projection is realistic.',
          'Measuring the growth of a business metric such as revenue or dividends per share.',
          'Summarising a holding you bought once and never added to.',
        ],
      },
      {
        type: 'p',
        text: 'For a portfolio with regular contributions, use XIRR. For a single holding with dividends reinvested, decide whether the dividends are part of the return and be consistent. Mixing methods is how people accidentally compare a total return with a price return.',
      },
      { type: 'h2', text: 'A useful sanity check' },
      {
        type: 'p',
        text: 'A 20% CAGR doubles money in about 3.8 years. A 12% CAGR doubles it in about 6.1 years. If a fund claims a 20% CAGR over ten years, the ending value should be about 6.2 times the starting value. If the numbers do not reconcile, the claim is probably a different measure dressed up as CAGR.',
      },
      {
        type: 'p',
        text: 'Run the calculation yourself. It takes one line and it protects you from a lot of confident nonsense.',
      },
      { type: 'h2', text: 'The number and the story' },
      {
        type: 'p',
        text: 'CAGR is the headline. The story is in the yearly returns, the drawdown and the fees. Use the headline to compare, then look at the story before you invest. A smooth 12% and a volatile 12% are not the same investment, even though the calculator gives them the same number.',
      },
    ],
  },

  {
    slug: 'xirr-calculator-guide',
    title: 'XIRR: the return number your portfolio deserves',
    description:
      'Why a money-weighted return beats a simple average when you invest at different times, how XIRR works, and how to read it without overconfidence.',
    category: 'Tool Guides',
    publishedAt: '2026-11-13',
    readingMinutes: 5,
    author: 'Investing Sparkle',
    toolSlug: 'xirr-calculator',
    related: ['cagr-calculator-guide', 'roi-calculator-guide', 'sip-calculator-pakistan-guide'],
    body: [
      {
        type: 'p',
        text: 'Your portfolio is not a single investment. It is a series of decisions made on different dates, with different amounts, and sometimes with dividends arriving in between. Averaging the returns of the holdings will not tell you what your money actually earned.',
      },
      {
        type: 'p',
        text: 'XIRR does. It finds the annual rate that makes the present value of all your dated cash flows equal to zero. In plain terms, it accounts for when you put money in and when you took it out.',
      },
      { type: 'h2', text: 'A worked example' },
      {
        type: 'p',
        text: 'Invest Rs 100,000 in January. Invest another Rs 100,000 in July. The portfolio is worth Rs 230,000 at the end of December. The simple profit is Rs 30,000 on Rs 200,000, or 15%. But the second Rs 100,000 was only invested for half the year, so the annualised return is higher, around 20%.',
      },
      {
        type: 'p',
        text: 'XIRR finds that 20% by solving for the rate that discounts each cash flow by its actual date. The first contribution is discounted for a full year, the second for half a year, and the final value is the inflow. The result is money-weighted, not time-weighted.',
      },
      {
        type: 'callout',
        text: 'XIRR is sensitive to the dates. A typo in a date can move the answer by several percentage points. Check the year, not just the day and month. A cash flow entered as 2025 instead of 2026 is a different investment.',
      },
      { type: 'h2', text: 'XIRR versus CAGR' },
      {
        type: 'p',
        text: 'CAGR assumes one amount at the start and one at the end. XIRR handles many amounts at many dates. If you invested once and never added, the two should be close. If you contribute monthly, CAGR on the starting and ending values will overstate or understate your return depending on the market path.',
      },
      {
        type: 'p',
        text: 'XIRR is the better measure for a real portfolio. It is also the one that fund managers dislike, because it reflects the timing of investor money rather than the manager’s stock picks. Both numbers are useful, but they answer different questions.',
      },
      { type: 'h2', text: 'What counts as a cash flow' },
      {
        type: 'ul',
        items: [
          'Money you put into the portfolio is negative.',
          'Money you take out, including dividends and sale proceeds, is positive.',
          'The ending portfolio value is a positive cash flow on the valuation date.',
          'Fees and taxes reduce the cash flow that reaches you, so include them where you can.',
        ],
      },
      {
        type: 'p',
        text: 'Be consistent. If you record a dividend as a cash flow and also leave it in the ending value, you have counted it twice. Decide whether you are measuring the portfolio with or without withdrawals, and stick to it.',
      },
      { type: 'h2', text: 'The limits' },
      {
        type: 'p',
        text: 'XIRR assumes a single constant rate that reconciles the cash flows. Real returns are not constant. A positive XIRR does not mean every year was positive. A negative XIRR does not mean the strategy is broken, especially over a short period.',
      },
      {
        type: 'p',
        text: 'It also needs at least one negative and one positive cash flow. If you have only contributed and never valued the portfolio, there is nothing to solve. Add a valuation date and a current value.',
      },
      { type: 'h2', text: 'Use it once a year' },
      {
        type: 'p',
        text: 'Calculate XIRR annually, not daily. Daily calculation turns noise into anxiety. Annual calculation gives you a number you can compare with a benchmark, a fixed deposit or your own plan.',
      },
      {
        type: 'p',
        text: 'Then ask the useful question: did the timing of my contributions help or hurt? If you added the most money just before a fall, XIRR will show it. That is not a reason to feel bad. It is a reason to automate contributions and stop timing them.',
      },
    ],
  },

  {
    slug: 'inflation-calculator-pakistan-guide',
    title: 'Inflation in Pakistan: what your Rs 100,000 is really worth',
    description:
      'Move an amount forward at a chosen inflation rate, convert between two CPI readings, and calculate the real return that decides whether you are gaining.',
    category: 'Tool Guides',
    publishedAt: '2026-11-13',
    readingMinutes: 5,
    author: 'Investing Sparkle',
    toolSlug: 'inflation-calculator',
    related: ['lumpsum-investment-guide', 'cagr-calculator-guide', 'bank-deposit-guide-pakistan'],
    body: [
      {
        type: 'p',
        text: 'Rs 100,000 in 2015 was a different amount of money. Not because the notes changed, but because the things you buy with them did. Inflation is the quiet tax that applies whether or not you invest.',
      },
      {
        type: 'p',
        text: 'The calculator does two jobs. It moves an amount forward at a rate you choose, and it converts an amount between two CPI index readings. The first is for planning. The second is for checking what actually happened.',
      },
      { type: 'h2', text: 'Forward and backward' },
      {
        type: 'p',
        text: 'At 8% inflation, Rs 100,000 of spending today costs about Rs 216,000 in ten years. Run it backwards, and Rs 100,000 in ten years is worth about Rs 46,300 today. The same arithmetic, in two directions.',
      },
      {
        type: 'p',
        text: 'That backward number is the one people underestimate. A retirement target of Rs 50 million in 2050 sounds generous until you convert it to today’s rupees. The calculator makes the conversion explicit, which is the first step to a realistic plan.',
      },
      {
        type: 'callout',
        text: 'Inflation is not one number for everyone. Your personal basket may be heavier in food, rent or education than the national CPI. Use the official rate as a reference, then adjust for your own spending if the gap is large.',
      },
      { type: 'h2', text: 'The CPI ratio method' },
      {
        type: 'p',
        text: 'The Pakistan Bureau of Statistics publishes a CPI index, not just a percentage. To convert an amount from one period to another, divide the later index by the earlier index and multiply by the amount. If the index rose from 150 to 180, prices rose 20%, and Rs 100,000 becomes Rs 120,000.',
      },
      {
        type: 'p',
        text: 'This is more accurate than applying an annual rate, because it uses the actual index readings for the two dates. The calculator does not bundle a CPI history. You enter the two readings from the PBS release, which keeps the tool honest and current.',
      },
      { type: 'h2', text: 'The real return' },
      {
        type: 'p',
        text: 'If your investment earns 12% and inflation is 8%, your real return is not 4%. It is 3.7%, because the two rates compound. The formula is one plus the nominal return, divided by one plus inflation, minus one.',
      },
      {
        type: 'p',
        text: 'This is the number to compare across investments. A 12% fixed deposit in an 8% inflation year is a 3.7% real return. A 15% equity return in the same year is 6.5% real. The nominal gap is 3 points. The real gap is 2.8 points, and the risk is very different.',
      },
      { type: 'h2', text: 'Three uses' },
      {
        type: 'ul',
        items: [
          'Check whether a salary raise is a real raise or just an inflation catch-up.',
          'Convert a future goal into today’s rupees before deciding how much to save.',
          'Compare a savings rate with inflation to see whether your money is preserving purchasing power.',
        ],
      },
      {
        type: 'p',
        text: 'The third use is the most important for a Pakistani saver. A 10% savings account in a 12% inflation year is losing purchasing power, even though the balance is growing. The statement shows a gain. The shopping basket shows a loss.',
      },
      { type: 'h2', text: 'Do not forecast, scenario' },
      {
        type: 'p',
        text: 'Nobody knows next year’s inflation. Run the calculator at 6%, 8% and 12%. If your plan survives the high case, you have a margin of safety. If it only works at 6%, it is a hope, not a plan.',
      },
      {
        type: 'p',
        text: 'Then check the actual CPI release once a year and update the plan. Inflation is not a one-time calculation. It is a moving baseline.',
      },
    ],
  },

  {
    slug: 'rule-of-72-guide',
    title: 'The rule of 72: mental maths for doubling money',
    description:
      'How long an investment takes to double at a given return, the exact formula behind the shortcut, and why the rule is useful even when it is slightly wrong.',
    category: 'Tool Guides',
    publishedAt: '2026-11-13',
    readingMinutes: 5,
    author: 'Investing Sparkle',
    toolSlug: 'rule-of-72-calculator',
    related: ['compounding-guide-pakistan', 'cagr-calculator-guide', 'inflation-calculator-pakistan-guide'],
    body: [
      {
        type: 'p',
        text: 'The rule of 72 is wrong. At 12%, it says money doubles in six years. The exact answer is 6.12 years. At 8%, it says nine years. The exact answer is 9.01. It is wrong in a way that is close enough to be useful and simple enough to do in your head.',
      },
      {
        type: 'p',
        text: 'Divide 72 by the annual return as a percentage. The result is the approximate number of years to double. That is the whole rule.',
      },
      { type: 'h2', text: 'Why 72' },
      {
        type: 'p',
        text: 'The exact doubling time is the natural logarithm of two divided by the natural logarithm of one plus the rate. The number 72 is a convenient approximation because it has many divisors and because it is close to 100 times the natural log of two, which is about 69.3. For rates between 6% and 12%, 72 is a good compromise.',
      },
      {
        type: 'p',
        text: 'At very low rates, the rule overestimates the time. At very high rates, it underestimates it. For the range most investors care about, the error is small enough to ignore.',
      },
      {
        type: 'callout',
        text: 'The rule works for inflation too. At 8% inflation, prices double in about nine years. That is a useful way to feel what inflation does to a salary that is not growing.',
      },
      { type: 'h2', text: 'The reverse question' },
      {
        type: 'p',
        text: 'If you need to double your money in ten years, what return do you need? Divide 72 by ten and you get 7.2%. The exact answer is 7.18%. If you need to double in five years, the rule says 14.4%, and the exact answer is 14.87%.',
      },
      {
        type: 'p',
        text: 'That reverse question is the more practical one. It turns a goal into a required return, and a required return into a conversation about risk. If the required return is 15%, you are not saving. You are taking risk and hoping.',
      },
      { type: 'h2', text: 'What the rule ignores' },
      {
        type: 'ul',
        items: [
          'Taxes, which reduce the net return and lengthen the doubling time.',
          'Fees, which do the same thing more quietly.',
          'Inflation, which changes what the doubled amount can buy.',
          'Volatility, which can make the path much harder than the endpoint suggests.',
        ],
      },
      {
        type: 'p',
        text: 'A 12% return taxed at 15% is roughly a 10.2% net return. The doubling time rises from 6.1 years to about 7.1 years. Add 2% in fees and it is closer to 8.5 years. The rule is a starting point, not a forecast.',
      },
      { type: 'h2', text: 'Use it to sanity-check a claim' },
      {
        type: 'p',
        text: 'Someone tells you an investment doubles every three years. That implies a return of about 24% a year. Ask where that return comes from and what risk produces it. The rule turns a vague promise into a testable number.',
      },
      {
        type: 'p',
        text: 'Someone tells you a fund returned 200% over fifteen years. That is roughly a 7.6% CAGR, because money doubling in 7.5 years is about 9.6%, and this is slower. The rule gives you a quick way to place the claim before you open a spreadsheet.',
      },
      { type: 'h2', text: 'The best use' },
      {
        type: 'p',
        text: 'Use the rule to build intuition, then use the exact calculator when the decision matters. Mental maths is for rejecting bad ideas quickly. Precision is for committing money.',
      },
      {
        type: 'p',
        text: 'And remember the other side of the rule: a 12% return doubles your money in six years, but a 12% inflation rate doubles prices in six years too. If your money is earning the same as inflation, it is not growing. It is standing still.',
      },
    ],
  },

  {
    slug: 'swp-calculator-guide',
    title: 'Systematic withdrawals: how long your corpus actually lasts',
    description:
      'Model monthly withdrawals from a portfolio, see when the balance runs out, and understand the sequence-of-returns risk that a single average hides.',
    category: 'Tool Guides',
    publishedAt: '2026-11-13',
    readingMinutes: 5,
    author: 'Investing Sparkle',
    toolSlug: 'swp-calculator',
    related: ['sip-calculator-pakistan-guide', 'inflation-calculator-pakistan-guide', 'emergency-fund-before-investing'],
    body: [
      {
        type: 'p',
        text: 'Retirement is a withdrawal problem disguised as an accumulation problem. For thirty years you are told to invest. Then one day the direction reverses, and the same portfolio has to pay you every month without running out.',
      },
      {
        type: 'p',
        text: 'A systematic withdrawal plan models that reversal. You enter a corpus, an expected return and a monthly withdrawal. The calculator shows how long the balance lasts and what is left at the end.',
      },
      { type: 'h2', text: 'A worked example' },
      {
        type: 'p',
        text: 'A Rs 10 million corpus earning 10% a year, with Rs 100,000 withdrawn every month. The monthly return is about 0.8%. The withdrawal is 1% of the starting corpus. The balance does not fall in a straight line, because the return keeps adding to it. At these numbers, the corpus lasts roughly 16 to 17 years.',
      },
      {
        type: 'p',
        text: 'Change one input and the answer moves a lot. At an 8% return, the same corpus lasts about 13 years. At a 12% return, it lasts much longer. The return assumption is doing enormous work, which is why a single number is dangerous.',
      },
      {
        type: 'callout',
        text: 'The calculator assumes a constant return. Real portfolios do not deliver a constant return. A bad first two years can shorten the life of the corpus far more than the average suggests. This is sequence-of-returns risk, and it is the reason retirees hold cash and short-term bonds.',
      },
      { type: 'h2', text: 'The sustainable withdrawal' },
      {
        type: 'p',
        text: 'The tool also solves the inverse problem: given a corpus, a return and a number of years, what monthly withdrawal exactly exhausts it? That is the sustainable amount. If you want the corpus to survive beyond the horizon, withdraw less than that.',
      },
      {
        type: 'p',
        text: 'A common rule of thumb is a 4% annual withdrawal, adjusted for inflation. In a high-inflation market like Pakistan, 4% may be too generous if the portfolio return is not high enough in real terms. The calculator lets you test your own numbers instead of importing a rule from another country.',
      },
      { type: 'h2', text: 'Sequence risk in plain terms' },
      {
        type: 'p',
        text: 'Suppose two portfolios earn the same average return over ten years. The first falls 30% in year one, then recovers. The second rises steadily. If you withdraw the same amount from both, the first runs out sooner, because you sold more units at low prices.',
      },
      {
        type: 'ul',
        items: [
          'Keep one to two years of withdrawals in cash or short-term instruments.',
          'Do not sell equities at the bottom of a drawdown if cash can cover the gap.',
          'Review the withdrawal amount annually, not monthly.',
          'A lower withdrawal rate is the simplest insurance against a bad sequence.',
        ],
      },
      { type: 'h2', text: 'What the model leaves out' },
      {
        type: 'p',
        text: 'It does not include tax, inflation adjustments to the withdrawal, or fund fees. A 10% return with 2% fees is an 8% return. A fixed Rs 100,000 withdrawal loses purchasing power every year. Add those adjustments in a spreadsheet if you need a retirement-grade plan.',
      },
      {
        type: 'p',
        text: 'It also assumes you can earn the return while holding enough liquidity to withdraw. A portfolio of illiquid property or thin stocks is not a withdrawal plan, even if its expected return is high.',
      },
      { type: 'h2', text: 'The number to remember' },
      {
        type: 'p',
        text: 'The corpus is not the goal. The sustainable withdrawal is. A Rs 10 million corpus that supports Rs 60,000 a month is worth more than a Rs 15 million corpus that forces you to sell at the wrong time.',
      },
      {
        type: 'p',
        text: 'Run the plan at a conservative return, add inflation to the withdrawal, and keep a cash buffer. Then the spreadsheet has a chance of surviving contact with a real market.',
      },
    ],
  },

  {
    slug: 'roi-calculator-guide',
    title: 'ROI: the return you actually earned, fees included',
    description:
      'Calculate return on investment with dividends and costs, see why it differs from CAGR, and use it to compare positions without flattering the winner.',
    category: 'Tool Guides',
    publishedAt: '2026-11-13',
    readingMinutes: 5,
    author: 'Investing Sparkle',
    toolSlug: 'roi-calculator',
    related: ['cagr-calculator-guide', 'xirr-calculator-guide', 'psx-trading-costs-guide'],
    body: [
      {
        type: 'p',
        text: 'Your stock went up 20%. Your return is not 20%. There were brokerage charges, maybe a dividend, maybe a tax, and the money was tied up for a period you have not accounted for.',
      },
      {
        type: 'p',
        text: 'ROI is the simple version of the truth: net profit divided by what you put in. It is not annualised, it does not handle multiple cash flows, and it is still the first number you should calculate.',
      },
      { type: 'h2', text: 'The formula with real numbers' },
      {
        type: 'p',
        text: 'Buy shares for Rs 100,000 and pay Rs 1,000 in costs. Receive Rs 5,000 in net dividends. Sell for Rs 120,000 and pay Rs 1,000 in costs. Your net profit is Rs 23,000, and your invested capital is Rs 101,000. ROI is 22.8%.',
      },
      {
        type: 'p',
        text: 'Without the dividends and costs, the headline gain is 20%. The difference is small in this example. On a shorter holding period or a smaller position, costs can turn a gain into a loss.',
      },
      {
        type: 'callout',
        text: 'ROI is not annualised. A 22.8% return over five years is about 4.2% a year. A 22.8% return over one year is 22.8% a year. The same percentage means very different things depending on the holding period.',
      },
      { type: 'h2', text: 'ROI versus CAGR versus XIRR' },
      {
        type: 'ul',
        items: [
          'ROI: total net gain divided by invested capital. Simple, not annualised.',
          'CAGR: the constant annual rate between a starting and ending value. Annualised, single cash flow.',
          'XIRR: the annualised rate for many dated cash flows. The right tool for a portfolio with contributions and withdrawals.',
        ],
      },
      {
        type: 'p',
        text: 'Use ROI when you want to know how much a position made in rupees. Use CAGR or XIRR when you want to compare investments over different time periods. Using ROI to compare a one-year trade with a ten-year holding is how people conclude that short-term trading is more profitable than it is.',
      },
      { type: 'h2', text: 'Include everything that touches the money' },
      {
        type: 'p',
        text: 'Brokerage, sales tax, CGT, withholding on dividends and any account fees all reduce the return. If you ignore them, you are measuring the market’s return, not yours. The difference is usually small per trade and large per year.',
      },
      {
        type: 'p',
        text: 'For a dividend stock, decide whether to include dividends in the numerator and whether to include withholding tax. Be consistent across the positions you compare. A gross comparison against a net comparison is not a comparison.',
      },
      { type: 'h2', text: 'The denominator question' },
      {
        type: 'p',
        text: 'Invested capital can mean the purchase price, the purchase price plus costs, or the average capital employed over the holding period. Each gives a slightly different answer. The most conservative and most useful is purchase price plus all costs, because that is the money you actually committed.',
      },
      {
        type: 'p',
        text: 'If you added to the position over time, a single ROI becomes misleading. Use the weighted average cost and include all the buys, or switch to XIRR with the actual dates.',
      },
      { type: 'h2', text: 'A number to compare, not to brag about' },
      {
        type: 'p',
        text: 'A 50% ROI sounds excellent until you learn it took eight years. An 18% ROI over one year may be better. Always pair the ROI with the holding period and the risk taken.',
      },
      {
        type: 'p',
        text: 'Calculate it once per position per year, write it down, and compare it with your plan. The number is not a score. It is feedback.',
      },
    ],
  },
];
