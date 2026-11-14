import type { Article } from '../types';

/**
 * Tool Guides — Stock Valuation.
 *
 * Valuation is an argument, not an answer. Each guide explains the model, the
 * assumption that matters most, and the cases where the model should not be
 * used at all.
 */

export const toolGuideValuationArticles: Article[] = [
  {
    slug: 'dcf-valuation-guide',
    title: 'DCF: a valuation model that shows its assumptions',
    description:
      'How discounted cash flow values a PSX stock, why terminal value dominates the answer, and how to use a margin of safety without pretending to be precise.',
    category: 'Tool Guides',
    publishedAt: '2026-11-13',
    readingMinutes: 5,
    author: 'Investing Sparkle',
    toolSlug: 'dcf-calculator',
    related: ['how-to-value-a-stock', 'graham-number-guide', 'dividend-discount-model-guide'],
    body: [
      {
        type: 'p',
        text: 'A discounted cash flow model is not a price target. It is an argument with numbers. You are saying that the business will generate a certain amount of cash, that the cash is worth less the further away it is, and that the sum of those discounted amounts is what the equity is worth today.',
      },
      {
        type: 'p',
        text: 'The model is only as good as its inputs. That is not a reason to avoid it. It is a reason to show the inputs, change them, and see which one the answer depends on.',
      },
      { type: 'h2', text: 'The mechanics' },
      {
        type: 'p',
        text: 'The calculator starts with free cash flow to the firm, grows it for a forecast period, and discounts each year at the cost of capital. After the forecast, it calculates a terminal value using a stable growth rate. The present value of the forecast plus the present value of the terminal value gives enterprise value.',
      },
      {
        type: 'p',
        text: 'Subtract net debt to get equity value, then divide by the share count to get value per share. If net debt is negative, the company holds more cash than it owes, which adds to equity value. The tool also shows the upside or downside against the current price and the margin of safety.',
      },
      {
        type: 'callout',
        text: 'The terminal value often accounts for most of the answer. If it is 80% of enterprise value, the model is mostly a bet on the stable growth rate, not on the five-year forecast. Treat that as a warning, not a detail.',
      },
      { type: 'h2', text: 'The inputs that matter' },
      {
        type: 'ul',
        items: [
          'Free cash flow: start from a normalised figure, not a one-off peak or a loss year.',
          'Growth: a five-year path you can explain, not a straight line to infinity.',
          'Discount rate: the cost of capital, reflecting the risk of the business and the market.',
          'Terminal growth: usually close to long-run inflation or nominal GDP growth, not the forecast growth rate.',
          'Net debt and share count: use the latest balance sheet, and adjust for dilution if it is material.',
        ],
      },
      {
        type: 'p',
        text: 'The discount rate is where most arguments happen. A higher rate lowers the value. If you use a rate that is too low, every stock looks cheap. If you use one that is too high, nothing does. Write down why you chose the rate.',
      },
      { type: 'h2', text: 'A margin of safety is not a discount' },
      {
        type: 'p',
        text: 'If the model says a share is worth Rs 200 and it trades at Rs 150, the upside is 33% and the margin of safety is 25%. Those are different numbers because they use different denominators. The margin of safety asks how much the value can fall before you lose money at today’s price.',
      },
      {
        type: 'p',
        text: 'A 25% margin of safety sounds large until you remember that the model is an estimate. A small change in the discount rate or the terminal growth rate can move the value by more than 25%. The margin is protection against your own error, not just the market’s.',
      },
      { type: 'h2', text: 'When not to use a DCF' },
      {
        type: 'p',
        text: 'Do not use it for a bank or an insurer, where debt is part of the business model and free cash flow to the firm is not meaningful. Do not use it for a pre-revenue company, a commodity producer at a cycle peak, or a business whose cash flow you cannot forecast with any confidence.',
      },
      {
        type: 'p',
        text: 'For those cases, use a relative valuation, a dividend model, or a book value approach. The right model depends on the business, not on your familiarity with the spreadsheet.',
      },
      { type: 'h2', text: 'Sensitivity is the real output' },
      {
        type: 'p',
        text: 'Run the model with the discount rate two points higher and two points lower. Run it with terminal growth at 3% and 6%. If the value ranges from Rs 120 to Rs 280, the model is telling you that it does not know. That is useful information.',
      },
      {
        type: 'p',
        text: 'Then compare the current price with the range, not with the midpoint. If the price is below the low end, you may have a margin of safety. If it is inside the range, you have a fair price and a lot of assumptions. If it is above the high end, you need a very good reason to buy.',
      },
      { type: 'h2', text: 'The discipline' },
      {
        type: 'p',
        text: 'A DCF forces you to state what you believe about growth, risk and cash. That is its value, even when the final number is wrong. The spreadsheet does not remove uncertainty. It makes the uncertainty visible.',
      },
      {
        type: 'p',
        text: 'Use it as one input, write down the assumptions, and revisit them when the company reports. A model you never update is a story you have stopped listening to.',
      },
    ],
  },

  {
    slug: 'graham-number-guide',
    title: 'The Graham number: a ceiling, not a price target',
    description:
      'Benjamin Graham’s fair value formula from EPS and book value, a worked example, and why it works better as a screen than as a valuation.',
    category: 'Tool Guides',
    publishedAt: '2026-11-13',
    readingMinutes: 5,
    author: 'Investing Sparkle',
    toolSlug: 'graham-number-calculator',
    related: ['dcf-valuation-guide', 'pe-ratio-guide', 'how-to-value-a-stock'],
    body: [
      {
        type: 'p',
        text: 'Benjamin Graham died in 1976. His formula still rejects most of the stocks people get excited about, which is either a feature or a bug depending on what you are trying to do.',
      },
      {
        type: 'p',
        text: 'The Graham number is the square root of 22.5 times earnings per share times book value per share. The 22.5 comes from 15 times earnings and 1.5 times book, the ceilings Graham used for a defensive investor. It is a rough fair value for a defensive, asset-backed business.',
      },
      { type: 'h2', text: 'A worked example' },
      {
        type: 'p',
        text: 'A company earns Rs 20 per share and has a book value of Rs 100 per share. Fifteen times earnings is Rs 300. One and a half times book is Rs 150. Multiply them and take the square root: Rs 212.13. If the share trades at Rs 150, it is below the Graham number. If it trades at Rs 300, it is above it.',
      },
      {
        type: 'p',
        text: 'The formula deliberately balances earnings and assets. A company with high earnings but little book value gets a lower number. A company with a large book but low earnings also gets a lower number. It rewards businesses that are profitable and asset-backed at the same time.',
      },
      {
        type: 'callout',
        text: 'The Graham number is a ceiling for a defensive buyer, not a fair value for every business. A high-quality compounder can trade above it for years and still be a good investment. A cheap-looking industrial can trade below it and still be a value trap.',
      },
      { type: 'h2', text: 'Where it works' },
      {
        type: 'ul',
        items: [
          'Asset-heavy businesses with stable earnings: manufacturing, utilities, some consumer staples.',
          'A first screen for a diversified portfolio of inexpensive stocks.',
          'A sanity check against a more complex valuation model.',
          'A way to avoid paying any price for a cyclical peak in earnings.',
        ],
      },
      {
        type: 'p',
        text: 'It is less useful for banks and insurers, where book value is the business but the formula’s earnings multiple may not reflect risk. It is close to useless for asset-light software or brand businesses, where book value misses the most valuable assets.',
      },
      { type: 'h2', text: 'The quality of the inputs' },
      {
        type: 'p',
        text: 'Use normalised earnings, not a one-off year. If the company sold a building and booked a gain, the EPS is inflated. If it wrote down inventory, the EPS is depressed. The Graham number will faithfully calculate a misleading value from a misleading input.',
      },
      {
        type: 'p',
        text: 'Book value has the same problem. Goodwill from an acquisition inflates book value without adding a tangible asset. A company with a lot of goodwill can look cheaper than it is. Check the tangible book value if the difference is large.',
      },
      { type: 'h2', text: 'A screen, not a verdict' },
      {
        type: 'p',
        text: 'The useful workflow is to screen for stocks below their Graham number, then investigate why. Some will be cheap because the market is pessimistic and the business is fine. Others will be cheap because the business is deteriorating. The formula cannot tell the difference.',
      },
      {
        type: 'p',
        text: 'Look at the trend in earnings, the debt, the cash flow and the industry. A stock that passes the screen and fails the business test is not a bargain. It is a statistic.',
      },
      { type: 'h2', text: 'The margin of safety' },
      {
        type: 'p',
        text: 'Graham’s own approach was to buy at a discount to intrinsic value, not at the value itself. If the Graham number is Rs 212 and the price is Rs 150, the discount is 29%. That is a margin of safety. If the price is Rs 200, the discount is 6%, which is not much protection against being wrong.',
      },
      {
        type: 'p',
        text: 'Use the calculator to get the number, then ask whether the discount compensates for the risk. The formula is simple. The judgement is not.',
      },
    ],
  },

  {
    slug: 'pe-ratio-guide',
    title: 'P/E ratio: cheap shares and expensive mistakes',
    description:
      'What the price-to-earnings ratio measures, how earnings yield and PEG add context, and why a low P/E can be a warning rather than a bargain.',
    category: 'Tool Guides',
    publishedAt: '2026-11-13',
    readingMinutes: 5,
    author: 'Investing Sparkle',
    toolSlug: 'pe-ratio-calculator',
    related: ['graham-number-guide', 'understanding-pe-roe-and-other-ratios', 'compare-psx-stocks-guide'],
    body: [
      {
        type: 'p',
        text: 'A P/E of 5 is not cheap. A P/E of 50 is not expensive. Both are questions, and the answer depends on why the number is what it is.',
      },
      {
        type: 'p',
        text: 'The price-to-earnings ratio is the share price divided by earnings per share. It tells you how many rupees the market is paying for one rupee of annual earnings. It is the most quoted valuation ratio and the most misunderstood.',
      },
      { type: 'h2', text: 'The arithmetic' },
      {
        type: 'p',
        text: 'A share at Rs 150 with EPS of Rs 10 trades at 15 times earnings. The earnings yield is the inverse, 6.67%. That is the earnings the company generates for every rupee of price, before growth and before risk.',
      },
      {
        type: 'p',
        text: 'A P/E of 15 is not a rule. It is a reference. A stable consumer business might deserve 20. A cyclical steel company at the top of its cycle might deserve 5, because the earnings are about to fall. A fast-growing software business might deserve 40, if the growth is real and durable.',
      },
      {
        type: 'callout',
        text: 'Trailing P/E uses last year’s earnings. Forward P/E uses next year’s estimate. The second is a forecast, and forecasts are often wrong. Always know which one you are looking at.',
      },
      { type: 'h2', text: 'PEG and growth' },
      {
        type: 'p',
        text: 'The PEG ratio divides the P/E by the expected earnings growth rate. A P/E of 15 with 15% growth gives a PEG of 1. A P/E of 30 with 30% growth also gives a PEG of 1. The second is not automatically better, because high growth is harder to sustain.',
      },
      {
        type: 'p',
        text: 'PEG is a useful shorthand and a dangerous one. It assumes growth is the only thing that matters and that the growth rate is reliable. A company with a one-year growth spike can look cheap on PEG and expensive on everything else.',
      },
      { type: 'h2', text: 'Why low P/Es are low' },
      {
        type: 'ul',
        items: [
          'The market expects earnings to fall. Cyclicals often have their lowest P/E at the top of the cycle.',
          'The earnings are low quality: one-off gains, accounting choices or unsustainable margins.',
          'The business has structural problems: losing market share, high debt, or a shrinking industry.',
          'The stock is illiquid or poorly covered, so the price does not reflect its value.',
        ],
      },
      {
        type: 'p',
        text: 'A low P/E is a starting point for investigation, not a buy signal. The question is whether the earnings are sustainable. If they are, the market is wrong. If they are not, the market is early.',
      },
      { type: 'h2', text: 'Why high P/Es are high' },
      {
        type: 'p',
        text: 'A high P/E can reflect genuine quality: high returns on capital, recurring revenue, a long growth runway. It can also reflect a story that has outrun the numbers. The difference is whether the earnings eventually catch up.',
      },
      {
        type: 'p',
        text: 'Check the earnings growth, the margins and the cash conversion. A company that grows revenue but not cash flow is not earning the multiple. A company that grows cash flow faster than earnings may deserve it.',
      },
      { type: 'h2', text: 'Fair price from a target multiple' },
      {
        type: 'p',
        text: 'The calculator can invert the ratio: enter a target P/E and it returns the price implied by current EPS. If you believe a stock deserves 18 times earnings and it earns Rs 10, the implied price is Rs 180. The tool also shows a range of plus or minus 10%, because a target multiple is an estimate.',
      },
      {
        type: 'p',
        text: 'The target multiple should come from peers, history and the quality of the business. It should not come from the price you want to pay.',
      },
      { type: 'h2', text: 'Use it with other ratios' },
      {
        type: 'p',
        text: 'P/E alone cannot tell you whether a company is creating value. Pair it with return on equity, debt levels and cash flow. A 10% ROE business at 15 times earnings is a different proposition from a 25% ROE business at 15 times earnings.',
      },
      {
        type: 'p',
        text: 'The ratio is a lens, not a verdict. Use it to ask better questions, then read the annual report before you buy.',
      },
    ],
  },

  {
    slug: 'dividend-discount-model-guide',
    title: 'Dividend discount model: pricing a payout stream',
    description:
      'Gordon growth and two-stage dividend models explained, with a worked example and the cases where a DDM should not be used.',
    category: 'Tool Guides',
    publishedAt: '2026-11-13',
    readingMinutes: 5,
    author: 'Investing Sparkle',
    toolSlug: 'dividend-discount-calculator',
    related: ['dcf-valuation-guide', 'dividend-yield-guide', 'how-to-value-a-stock'],
    body: [
      {
        type: 'p',
        text: 'A dividend discount model values a promise: the cash a company will pay you in the future. It is simple, transparent and completely dependent on two assumptions, the required return and the growth rate.',
      },
      {
        type: 'p',
        text: 'For a stable dividend payer, that simplicity is a feature. For a company that pays no dividend, it is the wrong tool entirely.',
      },
      { type: 'h2', text: 'Gordon growth' },
      {
        type: 'p',
        text: 'The Gordon growth model values a share as next year’s dividend divided by the required return minus the growth rate. If the dividend per share is Rs 10, the required return is 14%, and the dividend grows at 6%, the value is Rs 10 times 1.06 divided by 0.08, which is Rs 132.50.',
      },
      {
        type: 'p',
        text: 'The model assumes the dividend grows at a constant rate forever. That is a strong assumption. A company cannot grow faster than the economy forever, and a company with a 20% growth rate will eventually slow down.',
      },
      {
        type: 'callout',
        text: 'The required return must be higher than the growth rate. If it is not, the formula produces a negative or infinite value. That is not a quirk. It is the model telling you the assumptions are impossible.',
      },
      { type: 'h2', text: 'Two-stage growth' },
      {
        type: 'p',
        text: 'The two-stage model lets the dividend grow quickly for a set number of years, then settle into a stable rate. The calculator discounts each high-growth year separately, then adds a terminal value based on the stable rate.',
      },
      {
        type: 'p',
        text: 'This is more realistic for a company in a growth phase. It is also more sensitive. A five-year high-growth period with a 15% rate can produce a very different value from a ten-year period at 12%. The terminal value often dominates, just as it does in a DCF.',
      },
      { type: 'h2', text: 'What the model is really saying' },
      {
        type: 'p',
        text: 'The value is a function of the payout, the growth and the risk. A higher dividend raises the value. A higher growth rate raises the value. A higher required return lowers it. Every input is a judgement about the future.',
      },
      {
        type: 'ul',
        items: [
          'Use a dividend per share you expect next year, not the last one paid, if the payout is growing.',
          'Use a required return that reflects the risk of the stock, not the return you hope for.',
          'Use a stable growth rate close to long-run inflation or nominal GDP growth.',
          'Check the payout ratio. A dividend that consumes all earnings is not likely to grow for long.',
        ],
      },
      { type: 'h2', text: 'Where it works' },
      {
        type: 'p',
        text: 'Banks, utilities and mature consumer companies with a long dividend history are the natural candidates. They have predictable payouts and slower growth. The model’s assumptions are closest to reality for them.',
      },
      {
        type: 'p',
        text: 'It is a poor fit for a company that reinvests everything, a cyclical miner with variable payouts, or a loss-making growth company. A zero dividend produces a zero value, which is technically correct and practically useless.',
      },
      { type: 'h2', text: 'The implied return' },
      {
        type: 'p',
        text: 'The calculator also solves for the return implied by the current price. If the price is Rs 100 and the model’s dividend and growth assumptions imply a 12% return, that is the return you are buying at today’s price. Compare it with your required return. If it is lower, the stock is expensive for you.',
      },
      {
        type: 'p',
        text: 'That comparison is more useful than a single fair value. It turns the model into a question about whether the price offers enough compensation for the risk.',
      },
      { type: 'h2', text: 'The honest caveat' },
      {
        type: 'p',
        text: 'A DDM is not a crystal ball. It is a way to make your assumptions explicit. If the value is far from the price, check the inputs before you conclude that the market is wrong. Most of the time, the market is pricing a different growth rate or a different risk.',
      },
      {
        type: 'p',
        text: 'Use the model for stable payers, keep the assumptions conservative, and compare the implied return with your alternatives. The arithmetic is easy. The judgement is the work.',
      },
    ],
  },

  {
    slug: 'shariah-screening-guide',
    title: 'Shariah screening: the five ratios that decide',
    description:
      'The PSX Shariah screening criteria explained: debt, non-compliant investments, non-compliant income, illiquid assets and net liquid assets per share.',
    category: 'Tool Guides',
    publishedAt: '2026-11-13',
    readingMinutes: 5,
    author: 'Investing Sparkle',
    toolSlug: 'shariah-compliance-checker',
    related: ['shariah-compliant-investing-psx-guide', 'dividend-purification-guide', 'kse-100-vs-kmi-30-explained'],
    body: [
      {
        type: 'p',
        text: 'Shariah screening is often described as a list of stocks. It is really a set of financial ratios applied to a business, plus a business activity screen. A company can pass one year and fail the next without changing its name.',
      },
      {
        type: 'p',
        text: 'The PSX criteria, under the SECP-approved methodology, use five financial screens. The checker applies them to the numbers you enter and shows which ones pass, which fail and by how much.',
      },
      { type: 'h2', text: 'The five financial screens' },
      {
        type: 'ul',
        items: [
          'Interest-bearing debt below 33% of total assets.',
          'Non-compliant investments below 33% of total assets.',
          'Non-compliant income below 5% of total revenue.',
          'Illiquid assets at least 25% of total assets.',
          'Share price at or above net liquid assets per share.',
        ],
      },
      {
        type: 'p',
        text: 'The first three are tolerance thresholds. A company can have some conventional debt or some interest income and still be compliant, as long as the proportions are small. The fourth ensures the company is not just a pile of liquid assets. The fifth prevents buying a share for less than the cash it represents.',
      },
      {
        type: 'callout',
        text: 'The business activity screen comes first. A company whose core business is impermissible cannot become compliant through ratios. The financial screens apply only after the business itself is acceptable.',
      },
      { type: 'h2', text: 'Net liquid assets per share' },
      {
        type: 'p',
        text: 'Net liquid assets are total assets minus illiquid assets minus total liabilities, divided by the share count. If the share price is below that number, the stock fails the price screen. The logic is that you would be buying liquid assets at a discount, which is closer to trading cash than investing in a business.',
      },
      {
        type: 'p',
        text: 'This screen is the one people find most confusing. A company with a lot of cash and few physical assets can fail even if its debt is low. That is deliberate. The methodology treats excess liquidity differently from productive assets.',
      },
      { type: 'h2', text: 'Where the numbers come from' },
      {
        type: 'p',
        text: 'Use the latest audited financial statements. Total assets, interest-bearing debt, non-compliant investments, total revenue, non-compliant income and illiquid assets should all come from the same reporting period. Mixing a quarterly balance sheet with an annual income statement produces a ratio that means nothing.',
      },
      {
        type: 'p',
        text: 'If a company discloses a purification ratio, it is usually the non-compliant income ratio. That is the same figure the checker uses for the 5% screen. If the ratio is 2.5%, the company is inside the threshold and the dividend needs purification.',
      },
      { type: 'h2', text: 'Why stocks drop off the list' },
      {
        type: 'p',
        text: 'A stock can fail because its debt rose, because it acquired a non-compliant business, or because its share price fell below net liquid assets per share. The screening is periodic, so a stock that was compliant last year may not be this year.',
      },
      {
        type: 'p',
        text: 'If you hold a stock that drops off, the common guidance is to sell within a defined period and purify the income received while it was compliant. The exact process depends on the screening service and your scholar. The checker tells you the ratio; it does not make the religious ruling.',
      },
      { type: 'h2', text: 'The limits of a calculator' },
      {
        type: 'p',
        text: 'The checker uses the numbers you enter. It cannot verify them, and it cannot see a business activity that is impermissible but not obvious from the financials. It also cannot resolve differences between screening methodologies.',
      },
      {
        type: 'p',
        text: 'Use it to understand the criteria and to test a company before you buy. Then check the official PSX Shariah-compliant list and, if the case is borderline, ask a qualified scholar. The tool is a map, not a fatwa.',
      },
      { type: 'h2', text: 'The practical habit' },
      {
        type: 'p',
        text: 'Before you buy, run the five screens. After you buy, check the list at each review. If the stock fails, follow the guidance for your screening service. Keep the records of the ratios you used.',
      },
      {
        type: 'p',
        text: 'Compliance is a process, not a one-time badge. The ratios change with the business, and your portfolio should change with them.',
      },
    ],
  },

  {
    slug: 'compare-psx-stocks-guide',
    title: 'Comparing PSX stocks: four ratios, no winner',
    description:
      'How to compare two to four PSX stocks on P/E, P/B, dividend yield and ROE, and why the cheapest ratio is not automatically the best business.',
    category: 'Tool Guides',
    publishedAt: '2026-11-13',
    readingMinutes: 5,
    author: 'Investing Sparkle',
    toolSlug: 'compare-psx-stocks',
    related: ['pe-ratio-guide', 'understanding-pe-roe-and-other-ratios', 'how-to-value-a-stock'],
    body: [
      {
        type: 'p',
        text: 'A comparison table is seductive. One stock has the lowest P/E, another has the highest dividend yield, a third has the best ROE. The table seems to be asking you to pick a winner. It is not.',
      },
      {
        type: 'p',
        text: 'The compare tool puts two to four stocks side by side on price, earnings, book value, dividends and the ratios derived from them. The value is in the differences, not in a score.',
      },
      { type: 'h2', text: 'What the ratios say' },
      {
        type: 'ul',
        items: [
          'P/E: what the market pays for one rupee of earnings. Lower can mean cheaper or riskier.',
          'P/B: what the market pays for one rupee of book value. Useful for asset-heavy businesses.',
          'Dividend yield: the cash return at today’s price. High can mean generous or distressed.',
          'ROE: profit generated on shareholders’ equity. Higher can mean quality or leverage.',
          'Earnings yield: the inverse of P/E, useful for comparing with bond yields.',
        ],
      },
      {
        type: 'p',
        text: 'No single ratio captures quality, growth, debt and price at once. A company can have a high ROE because it is efficient or because it is highly leveraged. A low P/B can mean cheap assets or assets that are worth less than the balance sheet says.',
      },
      {
        type: 'callout',
        text: 'Compare companies in the same sector and the same reporting period. A textile company at 6 times earnings and a bank at 6 times earnings are not comparable. The accounting, the cycle and the risk are different.',
      },
      { type: 'h2', text: 'A worked comparison' },
      {
        type: 'p',
        text: 'Stock A trades at Rs 100 with EPS of Rs 10 and book value of Rs 80. Stock B trades at Rs 200 with EPS of Rs 20 and book value of Rs 100. Both have a P/E of 10. Stock A has a P/B of 1.25 and an ROE of 12.5%. Stock B has a P/B of 2 and an ROE of 20%.',
      },
      {
        type: 'p',
        text: 'The P/E is identical. The businesses are not. Stock B earns more on equity but costs more relative to book. Whether that is worth paying for depends on whether the ROE is sustainable and how much debt supports it.',
      },
      { type: 'h2', text: 'The questions behind the table' },
      {
        type: 'ol',
        items: [
          'Are the earnings recurring, or is this a cyclical peak?',
          'Is the ROE supported by debt? Check the debt-to-equity ratio.',
          'Is the dividend covered by free cash flow, or is it being funded from reserves?',
          'Is the P/B meaningful for this business, or are the valuable assets intangible?',
          'Are the shares liquid enough to buy and sell without moving the price?',
        ],
      },
      {
        type: 'p',
        text: 'The table gives you the starting point. The annual report gives you the answers. A comparison that stops at the ratios is a beauty contest, not an investment decision.',
      },
      { type: 'h2', text: 'The danger of a single winner' },
      {
        type: 'p',
        text: 'If the tool highlighted a “best” stock, you would be tempted to buy it without reading anything else. That is why it does not. The lowest P/E may be a value trap. The highest yield may be a cut waiting to happen. The highest ROE may be the most leveraged.',
      },
      {
        type: 'p',
        text: 'Use the comparison to decide which company deserves more research, not which one deserves your money. The next step is always the same: read the accounts, check the debt and understand the business.',
      },
      { type: 'h2', text: 'A repeatable process' },
      {
        type: 'p',
        text: 'Pick a sector. Choose three companies you can explain. Enter the same period’s numbers. Look at the outliers and ask why they are outliers. Then choose the one whose risk you understand best, not the one with the prettiest ratio.',
      },
      {
        type: 'p',
        text: 'Do that four times a year, and you will learn more about PSX than any screen can teach you.',
      },
    ],
  },
];
