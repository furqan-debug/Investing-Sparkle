import type { Article } from '../types';

/**
 * Tool Guides — PSX Trading.
 *
 * The arithmetic behind the trading calculators: costs, sizing, stops, pivots
 * and the exchange's price band. These are definitions and conventions, not
 * signals, and every article says so.
 */

export const toolGuidePsxArticles: Article[] = [
  {
    slug: 'psx-trading-costs-guide',
    title: 'The trade that made Rs 10,000 and lost Rs 900 to fees',
    description:
      'Every charge on a PSX round trip, why small trades cost proportionally more, and how to find the sale price that only breaks even.',
    category: 'Tool Guides',
    publishedAt: '2026-11-13',
    readingMinutes: 5,
    author: 'Investing Sparkle',
    toolSlug: 'psx-brokerage-calculator',
    related: ['position-sizing-guide-psx', 'psx-capital-gains-tax-guide', 'how-to-pick-a-psx-broker'],
    body: [
      {
        type: 'p',
        text: 'A trade is not judged by the price on the screen. It is judged by what is left after the broker, the provincial tax authority and the exchange have taken their share. On a small trade, that share can eat most of the profit before you notice.',
      },
      {
        type: 'p',
        text: 'A PSX round trip carries four charges on each side: broker commission, sales tax on that commission, three exchange and regulator levies, and sales tax on those levies. The levies are small. The commission is not, and it has a per-share floor that changes the maths at small sizes.',
      },
      { type: 'h2', text: 'The default schedule, and why it is editable' },
      {
        type: 'ul',
        items: [
          'Broker commission: 0.15% of value, or Rs 0.03 per share, whichever is higher.',
          'Provincial sales tax on commission and levies: 15%.',
          'PSX trading fee: Rs 3.50 per Rs 100,000 of value.',
          'PSX regulatory fee: Rs 0.62084 per Rs 100,000.',
          'SECP levy: Rs 0.65 per Rs 100,000.',
        ],
      },
      {
        type: 'p',
        text: 'These are a common schedule, not a universal contract. Your broker can charge less, and some charge more. The commission is a commercial agreement, which is why every rate in the tool is an input rather than a hidden constant.',
      },
      { type: 'h2', text: 'A worked round trip' },
      {
        type: 'p',
        text: 'Buy 1,000 shares at Rs 100 and sell at Rs 110. The gross profit is Rs 10,000. The buy side costs about Rs 178 and the sell side about Rs 196, so the net profit is roughly Rs 9,626. The charges took 3.7% of the gross gain.',
      },
      {
        type: 'p',
        text: 'Now shrink the trade. Buy 100 shares at Rs 100 and sell at Rs 110. The commission floor applies: 3 paisa a share is Rs 3, but 0.15% of Rs 10,000 is Rs 15, so the proportional charge still wins. At much smaller values, the floor dominates and the percentage cost rises sharply.',
      },
      {
        type: 'callout',
        text: 'The break-even price is not your buy price. You pay to get in and to get out. A stock bought at Rs 100 has to be sold above roughly Rs 100.37 before a 1,000-share trade is flat, and the gap is wider when the commission floor bites.',
      },
      { type: 'h2', text: 'Why the floor punishes small positions' },
      {
        type: 'p',
        text: 'At Rs 0.03 a share, a 100-share trade pays at least Rs 3 in commission. On a Rs 5,000 trade that is 0.06%, which is bearable. On a Rs 500 trade it is 0.6%, and the round trip is suddenly expensive. The same floor that is trivial for an institution is a tax on a beginner’s small position.',
      },
      {
        type: 'p',
        text: 'This is one reason a portfolio of many tiny positions is inefficient. You pay the minimum every time you add or trim. Fewer, slightly larger trades are often cheaper over a year, even if they feel less active.',
      },
      { type: 'h2', text: 'What the calculator does not include' },
      {
        type: 'p',
        text: 'It does not include capital gains tax, because CGT depends on your purchase date and filer status. It does not include the spread between the bid and the ask, which is a real cost that never appears on a contract note. It does not include the cost of your time.',
      },
      {
        type: 'p',
        text: 'Add CGT separately for a full picture. Add the spread by comparing the price you actually got with the mid-market price at the time. The contract note is the starting point, not the whole truth.',
      },
      { type: 'h2', text: 'The habit that saves money' },
      {
        type: 'p',
        text: 'Before you place an order, enter the buy price, the intended sell price and your broker’s actual rates. If the net profit is not worth the risk you are taking, the trade is not worth taking. That is a higher bar than “the price might go up”, and it is the bar professionals use.',
      },
      {
        type: 'p',
        text: 'Check your contract note against the tool once. If the commission rate is different, change the input and keep it. A two-minute reconciliation is the cheapest edge in trading.',
      },
    ],
  },

  {
    slug: 'average-share-price-guide',
    title: 'Averaging down: the maths that stops it becoming a habit',
    description:
      'How weighted average cost works across multiple buys, the share count needed to reach a target average, and when averaging down is a decision rather than a reflex.',
    category: 'Tool Guides',
    publishedAt: '2026-11-13',
    readingMinutes: 5,
    author: 'Investing Sparkle',
    toolSlug: 'stock-average-price-calculator',
    related: ['position-sizing-guide-psx', 'when-to-sell-a-stock', 'psx-trading-costs-guide'],
    body: [
      {
        type: 'p',
        text: 'Averaging down feels like discipline. The price fell, so you buy more and lower your cost. Sometimes that is exactly right. Sometimes it is how a small mistake becomes a large one.',
      },
      {
        type: 'p',
        text: 'The arithmetic is neutral. It does not know whether your thesis is intact. That is the part you have to supply.',
      },
      { type: 'h2', text: 'Weighted average, not simple average' },
      {
        type: 'p',
        text: 'Your average cost is total rupees spent divided by total shares owned. Buy 100 shares at Rs 100 and another 100 at Rs 80, and you own 200 shares for Rs 18,000. The average is Rs 90, not Rs 90 by coincidence, and not Rs 90 because the two prices happened to be equally spaced.',
      },
      {
        type: 'p',
        text: 'The weighting is the whole point. If the second buy is 300 shares at Rs 80, the average falls to Rs 85. A larger buy at the lower price pulls the average down faster. That is useful arithmetic and dangerous psychology.',
      },
      { type: 'h2', text: 'The target-average question' },
      {
        type: 'p',
        text: 'Sometimes the question is the reverse: how many shares do I need to buy at the current price to bring my average down to a specific level? The formula is current shares multiplied by the gap between the current average and the target, divided by the gap between the target and the buy price.',
      },
      {
        type: 'p',
        text: 'If you own 1,000 shares at an average of Rs 120, the price is Rs 90, and you want an average of Rs 100, you need 2,000 more shares at Rs 90. That doubles your position and commits another Rs 180,000. The arithmetic is clean. The risk decision is not.',
      },
      {
        type: 'callout',
        text: 'A lower average is not a better investment. It is a lower cost base on a larger position. If the business has deteriorated, averaging down buys more of a worse outcome.',
      },
      { type: 'h2', text: 'When averaging down makes sense' },
      {
        type: 'ul',
        items: [
          'The original thesis is intact and the price fall is market-wide or temporary.',
          'You have a written reason for the position and a maximum size you will not exceed.',
          'The new buy does not push the position above your portfolio weight limit.',
          'You are not averaging down simply because you dislike the unrealised loss.',
        ],
      },
      {
        type: 'p',
        text: 'The last point is the one that matters. Averaging down to feel better is not a strategy. Averaging down because the expected return has improved is.',
      },
      { type: 'h2', text: 'The position-size trap' },
      {
        type: 'p',
        text: 'Every averaging-down buy increases your exposure to one company. A position that started at 5% of your portfolio can quietly become 15% after three falls. If the stock then drops another 30%, the damage is no longer diversified away.',
      },
      {
        type: 'p',
        text: 'Set a maximum weight before you start. If the next buy would breach it, the answer is no, regardless of how attractive the lower price looks. The calculator can tell you the share count. Your rule tells you whether to use it.',
      },
      { type: 'h2', text: 'Keep the lots visible' },
      {
        type: 'p',
        text: 'A single average hides the history. Keep the individual buys in a simple sheet: date, price, shares and charges. When you review the position, you can see whether you were adding on evidence or on emotion. That record is more valuable than the average itself.',
      },
      {
        type: 'p',
        text: 'Use the calculator for the number, then write one sentence explaining why the next buy is justified. If you cannot write the sentence, you are not averaging down. You are hoping.',
      },
    ],
  },

  {
    slug: 'position-sizing-guide-psx',
    title: 'How many shares? Let your stop decide, not your confidence',
    description:
      'Fixed-fractional position sizing on PSX: turn account size, risk budget and stop distance into a share count, with a worked Rs 500,000 example.',
    category: 'Tool Guides',
    publishedAt: '2026-11-13',
    readingMinutes: 5,
    author: 'Investing Sparkle',
    toolSlug: 'position-size-calculator',
    related: ['risk-reward-ratio-guide', 'position-sizing-and-risk-management', 'average-share-price-guide'],
    body: [
      {
        type: 'p',
        text: 'Most beginners decide how many shares to buy by looking at their cash balance. That answers a different question. The cash balance tells you what you can afford. Position sizing tells you what you can survive.',
      },
      {
        type: 'p',
        text: 'The difference is the stop. Once you know where you will admit the trade is wrong, the number of shares is arithmetic, not intuition.',
      },
      { type: 'h2', text: 'The formula in one line' },
      {
        type: 'p',
        text: 'Risk amount equals account size multiplied by the percentage you are willing to lose on one trade. Shares equal risk amount divided by the distance between entry and stop. Round down, because you cannot buy a fraction of a share on PSX.',
      },
      {
        type: 'p',
        text: 'A Rs 500,000 account risking 1% has Rs 5,000 to lose. Buy at Rs 100 with a stop at Rs 95, and the risk per share is Rs 5. That gives 1,000 shares and a position worth Rs 100,000, or 20% of the account.',
      },
      {
        type: 'p',
        text: 'Notice what happened. The risk is 1%, but the position is 20%. Those are different numbers and both are correct. The stop distance is what connects them.',
      },
      {
        type: 'callout',
        text: 'A tight stop does not make a trade safe. It makes the position larger for the same rupee risk, and a larger position is more sensitive to gaps, liquidity and slippage. Size the position for the risk, then check that you can live with the position.',
      },
      { type: 'h2', text: 'Why the stop must come first' },
      {
        type: 'p',
        text: 'If you pick the share count first, the stop becomes whatever price makes the loss tolerable. That is backwards. The stop should be placed where the chart or the thesis says the idea is invalid, then the size should be calculated from that distance.',
      },
      {
        type: 'p',
        text: 'A stop at Rs 95 because that is a support level is a reason. A stop at Rs 95 because it makes your 1,000-share position risk exactly Rs 5,000 is not a reason. It is a budget pretending to be analysis.',
      },
      { type: 'h2', text: 'The position cap' },
      {
        type: 'p',
        text: 'The formula can produce a position larger than you should own. A 2% risk with a 2% stop distance implies a position equal to your entire account. That is mathematically consistent and practically reckless.',
      },
      {
        type: 'ul',
        items: [
          'Cap any single position at a fixed share of the portfolio, for example 10% or 15%.',
          'Check daily volume. A position you cannot exit in a few days is too large for the stock.',
          'Leave cash. A fully invested account has no room to average down or take a better idea.',
        ],
      },
      { type: 'h2', text: 'Costs and gaps' },
      {
        type: 'p',
        text: 'The calculator uses the stop distance, not the total cost of the trade. Brokerage and taxes make the real loss slightly larger. A gap through the stop can make it much larger. If a stock opens below your stop, you do not get the stop price. You get the opening price.',
      },
      {
        type: 'p',
        text: 'That is why risk per trade is usually kept small. Five consecutive losses at 1% each cost about 5% of the account. Five at 10% each cost 41%, and recovering from that requires a 69% gain. The arithmetic of drawdowns is unforgiving.',
      },
      { type: 'h2', text: 'Write the trade down' },
      {
        type: 'p',
        text: 'Before you buy, record the entry, the stop, the risk amount, the share count and the reason. After the trade, record what happened. Over twenty trades, the record will tell you whether your sizing is working far more honestly than your memory.',
      },
      {
        type: 'p',
        text: 'The calculator takes thirty seconds. The discipline it enforces is worth more than the answer.',
      },
    ],
  },

  {
    slug: 'risk-reward-ratio-guide',
    title: 'Risk to reward: the win rate your trade secretly needs',
    description:
      'How to calculate risk-to-reward, the break-even win rate it implies, and why a 2:1 trade still loses money if you are right less than a third of the time.',
    category: 'Tool Guides',
    publishedAt: '2026-11-13',
    readingMinutes: 5,
    author: 'Investing Sparkle',
    toolSlug: 'risk-reward-calculator',
    related: ['position-sizing-guide-psx', 'when-to-sell-a-stock', 'psx-trading-costs-guide'],
    body: [
      {
        type: 'p',
        text: 'A trade with a 2:1 risk-to-reward ratio sounds like a good trade. It is not, yet. It is a trade with a break-even win rate of 33.3%. Whether it makes money depends on how often you are right.',
      },
      {
        type: 'p',
        text: 'That single number, the break-even win rate, is the most useful thing the risk-reward calculator produces. It turns a vague feeling about a setup into a testable claim.',
      },
      { type: 'h2', text: 'The ratio is simple' },
      {
        type: 'p',
        text: 'Risk per share is entry minus stop. Reward per share is target minus entry. The ratio is reward divided by risk. Buy at Rs 100, stop at Rs 95, target at Rs 115, and you risk Rs 5 to make Rs 15. The ratio is 3:1.',
      },
      {
        type: 'p',
        text: 'The break-even win rate is one divided by one plus the ratio. At 3:1, it is 25%. At 2:1, it is 33.3%. At 1:1, it is 50%. The better the ratio, the fewer times you need to be right, but the harder those wins are to find.',
      },
      {
        type: 'callout',
        text: 'A high ratio is not automatically better. A 10:1 target that almost never gets hit is worse than a 2:1 target that gets hit regularly. The ratio and the win rate have to be considered together.',
      },
      { type: 'h2', text: 'Expectancy is the real test' },
      {
        type: 'p',
        text: 'Expectancy combines the ratio with your actual hit rate. Multiply the win rate by the ratio, then subtract the loss rate. If the result is positive, the setup has an edge at that hit rate. If it is negative, the ratio is not saving you.',
      },
      {
        type: 'p',
        text: 'A 2:1 setup with a 40% win rate has an expectancy of 0.4 times 2 minus 0.6, which is 0.2. In plain terms, you make 0.2 times your risk per trade on average. A 3:1 setup with a 20% win rate has an expectancy of 0.6 minus 0.8, which is negative. The better ratio is losing money.',
      },
      { type: 'h2', text: 'Where the numbers come from' },
      {
        type: 'p',
        text: 'The target should come from something observable: a prior high, a resistance level, a measured move, or a valuation range. The stop should come from where the idea is invalid. If either is chosen to make the ratio look good, the ratio is decoration.',
      },
      {
        type: 'ul',
        items: [
          'Do not move the stop further away to avoid a loss. That changes the trade you agreed to.',
          'Do not move the target closer to lock in a win. That changes the ratio you used to justify the entry.',
          'Include brokerage and tax in the reward, especially on short holding periods.',
          'Use the same time frame for entry, stop and target. A daily chart target with an hourly stop is not one trade.',
        ],
      },
      { type: 'h2', text: 'The win rate you actually have' },
      {
        type: 'p',
        text: 'Most traders overestimate their win rate. The calculator lets you enter your own, but the honest number comes from a trade journal, not from memory. Twenty trades is a small sample. Fifty is better. The point is to replace the story with a count.',
      },
      {
        type: 'p',
        text: 'If you do not have a record yet, start one today. Date, entry, stop, target, exit, reason. Six months from now, the calculator will be able to tell you something true about your trading rather than something flattering.',
      },
      { type: 'h2', text: 'One trade at a time' },
      {
        type: 'p',
        text: 'Risk-reward is a per-trade tool. It does not tell you whether five correlated trades are one big risk. If you buy three banks with the same stop logic, your portfolio risk is not three times 1%. It is closer to 3% on one theme.',
      },
      {
        type: 'p',
        text: 'Use the ratio to reject bad setups, then use position sizing and correlation to build the portfolio. The ratio is a filter, not a portfolio.',
      },
    ],
  },

  {
    slug: 'pivot-points-guide',
    title: 'Pivot points: five formulas, one honest use',
    description:
      'Classic, Fibonacci, Camarilla, Woodie and DeMark pivots from one session of PSX prices, and why a level is a reference rather than a prediction.',
    category: 'Tool Guides',
    publishedAt: '2026-11-13',
    readingMinutes: 5,
    author: 'Investing Sparkle',
    toolSlug: 'pivot-point-calculator',
    related: ['fibonacci-retracement-guide', 'reading-a-stock-chart-basics', 'risk-reward-ratio-guide'],
    body: [
      {
        type: 'p',
        text: 'Pivot points are one of the oldest pieces of technical analysis, and one of the most overclaimed. They are arithmetic derived from yesterday’s high, low and close. They do not know what tomorrow will bring. They simply mark prices that other people may also be watching.',
      },
      {
        type: 'p',
        text: 'That is the honest use: a small set of reference levels, calculated consistently, used to frame a trade rather than to predict one.',
      },
      { type: 'h2', text: 'The classic pivot' },
      {
        type: 'p',
        text: 'The central pivot is the average of high, low and close. Resistance one is twice the pivot minus the low. Support one is twice the pivot minus the high. The second and third levels extend by the day’s range. It is simple enough to do on paper, which is why it survived.',
      },
      {
        type: 'p',
        text: 'Fibonacci pivots use the same central price but place the levels at 38.2%, 61.8% and 100% of the range. Camarilla uses the close as its centre and four levels on each side, with a different spacing. Woodie weights the close more heavily. DeMark uses the open as well as the close, and produces a different central price depending on whether the session closed up or down.',
      },
      {
        type: 'callout',
        text: 'Five methods, five sets of levels, one day of prices. If a level only appears in the method you chose after the fact, it is not confirmation. It is selection bias with a formula.',
      },
      { type: 'h2', text: 'Why PSX needs care' },
      {
        type: 'p',
        text: 'PSX has a lunch break, a closing auction and frequent gaps at the open. A pivot calculated from yesterday’s session may be less relevant if the stock opens 5% away from yesterday’s close. The level is still a level, but the context has changed.',
      },
      {
        type: 'p',
        text: 'Use the previous session’s actual high, low and close, not an adjusted or rounded number. If the stock had a circuit lock, the range is truncated and the pivot is less informative. The tool lets you enter the raw prices and choose the method.',
      },
      { type: 'h2', text: 'A level is not a signal' },
      {
        type: 'p',
        text: 'Price reaching resistance is not a sell signal. It is a place where sellers may appear. Price breaking support is not a crash signal. It is a place where buyers may fail. The level gives you a location; the reaction gives you information.',
      },
      {
        type: 'ul',
        items: [
          'Use the pivot as a reference for where you are in the day’s range.',
          'Use a close beyond a level, not an intraday touch, if you are trading a daily chart.',
          'Combine the level with volume and market context. A breakout on no volume is a trap more often than a trend.',
          'Place stops beyond the level, not exactly on it. Everyone else’s stop is there too.',
        ],
      },
      { type: 'h2', text: 'The one useful habit' },
      {
        type: 'p',
        text: 'Pick one method and use it consistently for a month. Write down the levels before the open, then note which ones mattered and which did not. You will learn more from that record than from switching methods every week.',
      },
      {
        type: 'p',
        text: 'The calculator will give you all five in seconds. The discipline is choosing one, writing the levels down, and letting the market tell you whether they were useful.',
      },
      { type: 'h2', text: 'What pivots cannot do' },
      {
        type: 'p',
        text: 'They cannot value a business, predict news, or tell you whether a stock is cheap. They are a short-horizon tool for people who already have a risk plan. If you are investing for ten years, a pivot level is noise.',
      },
      {
        type: 'p',
        text: 'Use them for what they are: a map of yesterday, drawn on today. Not a forecast of tomorrow.',
      },
    ],
  },

  {
    slug: 'fibonacci-retracement-guide',
    title: 'Fibonacci retracements: geometry, not prophecy',
    description:
      'How retracement and extension levels are calculated between a swing high and low, why direction matters, and how to use confluence without fooling yourself.',
    category: 'Tool Guides',
    publishedAt: '2026-11-13',
    readingMinutes: 5,
    author: 'Investing Sparkle',
    toolSlug: 'fibonacci-retracement-calculator',
    related: ['pivot-points-guide', 'reading-a-stock-chart-basics', 'risk-reward-ratio-guide'],
    body: [
      {
        type: 'p',
        text: 'Fibonacci retracements have a reputation problem. They are either presented as a secret code or dismissed as astrology. The truth is less exciting and more useful: they are a way of dividing a price swing into fixed proportions.',
      },
      {
        type: 'p',
        text: 'The proportions come from a sequence, but the levels do not predict anything. They mark places where a pullback might pause. Whether it does is a question for price, volume and context.',
      },
      { type: 'h2', text: 'The calculation' },
      {
        type: 'p',
        text: 'Take a swing from a low to a high. The range is the high minus the low. A 38.2% retracement is the high minus 38.2% of the range. A 61.8% retracement is the high minus 61.8% of the range. The 50% level is exactly halfway, even though it is not a Fibonacci ratio.',
      },
      {
        type: 'p',
        text: 'For a downward swing, from a high to a low, the levels are measured up from the low. Direction matters. Using the wrong direction puts every level in the wrong place, which is a common and expensive mistake.',
      },
      {
        type: 'callout',
        text: 'The swing is a choice. Two people can look at the same chart and pick different highs and lows. That subjectivity is the weak point of the method. If you have to redraw the swing three times to make the levels fit, you are fitting the story to the price.',
      },
      { type: 'h2', text: 'Retracement versus extension' },
      {
        type: 'p',
        text: 'Retracements are between zero and 100% of the swing. Extensions go beyond the swing, at 127.2%, 161.8%, 200% and 261.8%. A retracement is a pullback within a trend. An extension is a target for where the trend might continue.',
      },
      {
        type: 'p',
        text: 'The tool shows both. Treat the extensions as reference points, not price targets handed down from mathematics. A 161.8% extension is only meaningful if it coincides with something else: a prior high, a round number, a volume shelf.',
      },
      { type: 'h2', text: 'Confluence is the only edge' },
      {
        type: 'p',
        text: 'A single Fibonacci level is weak. Two or three independent reasons for a price to matter is stronger. A 61.8% retracement that also sits at a prior support level and a rising 50-day average is a more interesting place than a 61.8% level in empty space.',
      },
      {
        type: 'ul',
        items: [
          'Mark the swing first, before you look for levels that suit your view.',
          'Use closing prices for the swing, not intraday spikes, unless you trade intraday.',
          'Look for confluence with structure, volume or moving averages.',
          'Place stops beyond the level, not on it, because stops cluster.',
        ],
      },
      { type: 'h2', text: 'The PSX context' },
      {
        type: 'p',
        text: 'PSX stocks can gap on news, freeze at a circuit lock, or trade thin volume for days. A Fibonacci level calculated from a swing that includes a locked session is distorted. Use clean sessions and check that the stock actually trades enough for the level to be testable.',
      },
      {
        type: 'p',
        text: 'For a long-term investor, Fibonacci levels are mostly irrelevant. For a trader, they are one input among several. The danger is treating them as a complete system.',
      },
      { type: 'h2', text: 'A test you can run' },
      {
        type: 'p',
        text: 'Pick ten past swings on a chart. Mark the 38.2%, 50% and 61.8% levels before looking at what happened next. Then count how often price reversed within a reasonable band of each level. That exercise will teach you more about the method’s reliability than any article, including this one.',
      },
      {
        type: 'p',
        text: 'The calculator removes the arithmetic. The judgement about which swing to use, and whether the level matters, remains yours.',
      },
    ],
  },

  {
    slug: 'psx-circuit-breaker-guide',
    title: 'PSX upper and lower locks: why your order will not fill',
    description:
      'How the daily circuit breaker is calculated from the previous close, why cheap stocks can move more than 10%, and what a locked price means for your order.',
    category: 'Tool Guides',
    publishedAt: '2026-11-13',
    readingMinutes: 5,
    author: 'Investing Sparkle',
    toolSlug: 'psx-circuit-lock-calculator',
    related: ['psx-trading-costs-guide', 'reading-a-stock-chart-basics', 'risk-reward-ratio-guide'],
    body: [
      {
        type: 'p',
        text: 'You place a buy order at what looks like a reasonable price. The stock is locked at its upper limit, no one is selling, and your order sits there all day. Nothing is broken. The exchange has simply stopped the price from moving further.',
      },
      {
        type: 'p',
        text: 'PSX applies a scrip-wise circuit breaker, often called the upper and lower lock. It is a percentage band around the previous close, with a rupee floor. Understanding it prevents a lot of confusion and a few bad orders.',
      },
      { type: 'h2', text: 'The band and the floor' },
      {
        type: 'p',
        text: 'The band has been 10% since 22 July 2024, after being raised in half-point steps from 7.5%. The move is calculated from the previous session’s closing price, not from the opening price or your purchase price.',
      },
      {
        type: 'p',
        text: 'There is also a minimum rupee move. The ready market uses a Rs 1 floor, and the odd lot market uses Rs 2. The exchange applies whichever is larger: the percentage move or the floor. Prices are rounded to the nearest paisa.',
      },
      {
        type: 'callout',
        text: 'The floor is why a very cheap stock can move by more than 10%. A Rs 5 stock with a 10% band would move 50 paisa, but the Rs 1 floor applies instead, so the effective band is 20%. The tool shows the applied percentage separately from the nominal one.',
      },
      { type: 'h2', text: 'A worked example' },
      {
        type: 'p',
        text: 'A stock closed at Rs 100. The 10% band is Rs 10, which is larger than the Rs 1 floor. The upper lock is Rs 110 and the lower lock is Rs 90. A stock that closed at Rs 8 has a 10% band of 80 paisa, which is less than the floor. The move becomes Rs 1, so the upper lock is Rs 9 and the lower lock is Rs 7. The applied band is 12.5%, not 10%.',
      },
      {
        type: 'p',
        text: 'That difference matters for order placement. If you assume 10% and the floor applies, your limit order may be outside the permitted range and rejected, or it may sit unfilled while the stock locks.',
      },
      { type: 'h2', text: 'What a lock actually means' },
      {
        type: 'p',
        text: 'A lock is not a halt. Trading can continue at the locked price if there are willing buyers and sellers. What stops is movement beyond the band. If the stock is locked at the upper limit with no sellers, buyers queue and nothing trades. If it is locked at the lower limit with no buyers, sellers queue.',
      },
      {
        type: 'ul',
        items: [
          'A locked stock can stay locked for the rest of the session.',
          'A lock does not guarantee you can buy or sell at that price.',
          'The band resets the next morning against the new previous close.',
          'The exchange can change the band or apply different treatment to some products.',
        ],
      },
      { type: 'h2', text: 'Why this is a risk tool, not a trading signal' },
      {
        type: 'p',
        text: 'A stock hitting its upper lock is not a buy signal. It means demand overwhelmed supply within the permitted range. A stock hitting its lower lock is not a sell signal. It means the opposite. The lock is a constraint on price, not a verdict on value.',
      },
      {
        type: 'p',
        text: 'For a position holder, the lock is a liquidity risk. If you need to sell and the stock is locked down, you may not be able to exit at any price. That is why position sizing and diversification matter more than the exact band.',
      },
      { type: 'h2', text: 'Check the source before the open' },
      {
        type: 'p',
        text: 'Regulation 19.3 of the PSX Regulations sets the circuit breaker, and the exchange issues notices when it changes. The tool uses the published 10% band and the ready or odd-lot floor, and it lets you edit the band if a notice says otherwise.',
      },
      {
        type: 'p',
        text: 'Enter the previous close, choose the market and check the applied percentage. If the number looks larger than 10%, the floor is doing the work. That is not a bug. It is the rule.',
      },
    ],
  },
];
