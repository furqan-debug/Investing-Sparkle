import type { Article } from '../types';

/**
 * Tool Guides — Savings, NSS & Bonds.
 *
 * The after-tax arithmetic of guaranteed-ish savings: National Savings
 * certificates, T-bills, PIBs and bank deposits. Rates are dated and sourced.
 */

export const toolGuideSavingsArticles: Article[] = [
  {
    slug: 'nss-profit-guide',
    title: 'National Savings in Pakistan: the after-tax truth',
    description:
      'How Behbood, Regular Income, Special, Defence and Short Term certificates pay, and what 15% or 30% withholding does to the headline rate.',
    category: 'Tool Guides',
    publishedAt: '2026-11-13',
    readingMinutes: 5,
    author: 'Investing Sparkle',
    toolSlug: 'nss-profit-calculator',
    related: ['bank-deposit-guide-pakistan', 't-bill-guide-pakistan', 'inflation-calculator-pakistan-guide'],
    body: [
      {
        type: 'p',
        text: 'National Savings certificates are the quiet default of Pakistani saving. They are sold at post offices, backed by the government, and quoted at rates that look competitive with a bank deposit. The number that matters is not the headline rate. It is what arrives after withholding.',
      },
      {
        type: 'p',
        text: 'The calculator takes a certificate, an amount and your filer status, then shows the profit schedule and the after-tax total. The rates below are the official CDNS schedule effective 21 October 2026.',
      },
      { type: 'h2', text: 'The five families' },
      {
        type: 'ul',
        items: [
          'Behbood, Pensioners and Shuhada: 12.96% a year for three years, profit paid monthly.',
          'Regular Income Certificates: 12.12% a year for five years, profit paid monthly.',
          'Special Savings Certificates: 12.00% a year for the first five half-yearly payments, 12.80% for the final one.',
          'Defence Savings Certificates: 11.94% a year for ten years, cumulative. Rs 100,000 becomes Rs 315,000 at maturity.',
          'Short Term Savings Certificates: 11.12% for three months, 11.50% for six months, 11.72% for twelve months.',
        ],
      },
      {
        type: 'p',
        text: 'The payout structure matters as much as the rate. A monthly payout gives you cash to spend. A cumulative certificate locks the profit in until maturity. A half-yearly payout sits in between. Two certificates with the same annual rate can feel very different in practice.',
      },
      {
        type: 'callout',
        text: 'The Defence Savings rate is quoted at 11.94%, but the maturity table is the authoritative figure. The ten-year factor of 3.15 implies a compound annual growth rate of about 12.2%. Use the maturity value when you compare it with other products.',
      },
      { type: 'h2', text: 'The withholding gap' },
      {
        type: 'p',
        text: 'NSS profit is subject to 15% withholding for a filer and 30% for a non-filer. On Rs 1 million in Behbood at 12.96%, the gross profit is Rs 129,600 a year. A filer receives Rs 110,160. A non-filer receives Rs 90,720. The difference is Rs 19,440 a year, every year.',
      },
      {
        type: 'p',
        text: 'That gap is larger than the difference between most certificate rates. Filer status is not a paperwork detail. It is a return decision.',
      },
      { type: 'h2', text: 'Monthly payout versus compounding' },
      {
        type: 'p',
        text: 'Behbood and Regular Income pay profit monthly. If you spend it, the principal stays flat and the total return is the quoted rate after tax. If you reinvest it, the effective return is higher. The calculator shows the payout, not a reinvestment assumption, so add that yourself if you plan to compound.',
      },
      {
        type: 'p',
        text: 'Special Savings pays every six months. The final payment is at a higher rate, which lifts the total return slightly above the headline 12%. Defence compounds internally and pays at maturity, so the ten-year factor already includes the compounding.',
      },
      { type: 'h2', text: 'What to compare' },
      {
        type: 'ol',
        items: [
          'Compare the after-tax annual profit, not the headline rate.',
          'Compare the payout frequency with your cash needs.',
          'Compare the maturity with your time horizon. A ten-year certificate is not a substitute for a one-year deposit.',
          'Compare the credit risk. NSS is a government liability; a bank deposit is a bank liability.',
        ],
      },
      {
        type: 'p',
        text: 'NSS is not a market-traded security, so there is no price risk if you hold to maturity. The trade-off is liquidity: early encashment may have rules and penalties. Read the certificate terms before you lock up money you might need.',
      },
      { type: 'h2', text: 'The honest summary' },
      {
        type: 'p',
        text: 'NSS is a useful anchor for the conservative part of a portfolio. It is not a growth asset, and after inflation it may not preserve purchasing power. But it is predictable, and predictability has value.',
      },
      {
        type: 'p',
        text: 'Run the after-tax number, check the inflation rate, and decide whether the real return is acceptable. The headline rate is the beginning of the conversation, not the end.',
      },
    ],
  },

  {
    slug: 't-bill-guide-pakistan',
    title: 'T-bills: lending to the government for 12%',
    description:
      'How Treasury bills are priced at a discount, what the latest SBP auction yields mean, and how withholding changes the return for filers and non-filers.',
    category: 'Tool Guides',
    publishedAt: '2026-11-13',
    readingMinutes: 5,
    author: 'Investing Sparkle',
    toolSlug: 't-bill-calculator',
    related: ['pib-bond-guide', 'nss-profit-guide', 'bank-deposit-guide-pakistan'],
    body: [
      {
        type: 'p',
        text: 'A Treasury bill does not pay a coupon. You buy it below face value, wait for maturity, and receive the face value. The difference is your return. It is the simplest form of lending to the government, and the arithmetic is easy to get wrong.',
      },
      {
        type: 'p',
        text: 'The calculator reads the latest SBP auction result, or uses a dated snapshot if the live file cannot be read, then prices a bill and shows the after-tax profit. The latest snapshot is the 11 November 2026 auction.',
      },
      { type: 'h2', text: 'The latest yields' },
      {
        type: 'ul',
        items: [
          '1 month: 11.8838%.',
          '3 months: 11.9999%.',
          '6 months: 12.1900%.',
          '12 months: 12.4100%.',
        ],
      },
      {
        type: 'p',
        text: 'The curve is upward sloping: longer bills yield more. That is normal when the market expects rates to stay high or rise. It is not a promise that the 12-month bill will still yield 12.41% at the next auction. T-bill yields change at every auction.',
      },
      {
        type: 'callout',
        text: 'The yield is not the same as the discount. A 12-month bill at 12.41% is bought below face value, and the return is calculated on the price paid, not on the face value. The calculator handles the conversion.',
      },
      { type: 'h2', text: 'Price, yield and days' },
      {
        type: 'p',
        text: 'The price of a bill is the face value divided by one plus the yield multiplied by the days to maturity divided by the year. A higher yield means a lower price. A longer tenor means a bigger discount. The relationship is mechanical.',
      },
      {
        type: 'p',
        text: 'If you hold to maturity, the return is locked in at the purchase price. If you sell before maturity, the price depends on the yield at that time. A rise in yields produces a capital loss. A fall produces a gain. T-bills are not risk-free if you trade them.',
      },
      { type: 'h2', text: 'Tax' },
      {
        type: 'p',
        text: 'For an individual, the profit on a government security is subject to 15% withholding for a filer and 30% for a non-filer. For a company, the rates are 20% and 40%. The tax is deducted at source, so the net return is lower than the headline yield.',
      },
      {
        type: 'p',
        text: 'On a 12-month bill at 12.41%, a filer keeps about 10.55% after tax. A non-filer keeps about 8.69%. Compare that with inflation before you call it a real return.',
      },
      { type: 'h2', text: 'How to buy' },
      {
        type: 'p',
        text: 'Individuals can participate through a bank or a broker that offers government securities. The minimum investment and the process depend on the institution. The auction calendar is published by SBP, and the cut-off yields are published after each auction.',
      },
      {
        type: 'p',
        text: 'Do not assume you will get the cut-off yield. A non-competitive bid may be accepted at the cut-off, while a competitive bid may be rejected if it is above the cut-off. Ask your bank how it handles your order.',
      },
      { type: 'h2', text: 'When T-bills make sense' },
      {
        type: 'ul',
        items: [
          'You need the money at a known date within a year.',
          'You want a government-backed return with a known maturity.',
          'You are parking cash between investments.',
          'You can accept a real return that may be low or negative after inflation.',
        ],
      },
      {
        type: 'p',
        text: 'T-bills are a cash-management tool, not a growth engine. They are useful for the part of your money that must not fall in nominal value. They are not a substitute for equities over a long horizon.',
      },
      { type: 'h2', text: 'Check the auction, not the article' },
      {
        type: 'p',
        text: 'The yields above are dated. The next auction will produce new ones. The tool reads the latest SBP file and labels the snapshot, so you can see whether the number is live or dated. Always confirm the cut-off before you bid.',
      },
    ],
  },

  {
    slug: 'pib-bond-guide',
    title: 'PIBs: coupon, price and yield are three different things',
    description:
      'How Pakistan Investment Bonds are priced, why a 12% coupon can yield 12.64%, and what accrued interest and withholding mean for your return.',
    category: 'Tool Guides',
    publishedAt: '2026-11-13',
    readingMinutes: 5,
    author: 'Investing Sparkle',
    toolSlug: 'pib-bond-yield-calculator',
    related: ['t-bill-guide-pakistan', 'nss-profit-guide', 'bank-deposit-guide-pakistan'],
    body: [
      {
        type: 'p',
        text: 'A bond with a 12% coupon does not necessarily yield 12%. The coupon is fixed on the face value. The yield depends on the price you pay. When the price is below face value, the yield is above the coupon. When it is above, the yield is below.',
      },
      {
        type: 'p',
        text: 'Pakistan Investment Bonds are the long end of the government curve. The calculator covers the coupon-paying 3-year, 5-year and 10-year bonds, using the latest SBP auction result or a dated snapshot.',
      },
      { type: 'h2', text: 'The latest auction' },
      {
        type: 'ul',
        items: [
          '3-year: 12.00% coupon, price 98.6375, yield 12.6380%.',
          '5-year: 12.25% coupon, price 98.1366, yield 12.8000%.',
          '10-year: 12.50% coupon, price 98.0928, yield 12.8500%.',
        ],
      },
      {
        type: 'p',
        text: 'All three trade below par, so all three yield more than their coupon. The 10-year has the highest coupon and the highest yield, but the difference is small. The curve is relatively flat at the long end, which tells you something about the market’s inflation and rate expectations.',
      },
      {
        type: 'callout',
        text: 'Zero-coupon 2-year and 15-year PIBs are excluded from the tool. Their price and yield convention is different from the coupon-paying bonds, and mixing them would produce a misleading comparison.',
      },
      { type: 'h2', text: 'Coupon versus yield' },
      {
        type: 'p',
        text: 'The coupon is the annual interest paid on the face value. A 12% coupon on Rs 100,000 pays Rs 12,000 a year, usually in two semi-annual payments. The yield to maturity is the total return if you hold the bond to maturity, including the coupon and the gain or loss from buying below or above par.',
      },
      {
        type: 'p',
        text: 'If you buy the 3-year at 98.6375 and hold to maturity, you receive the coupon for three years plus the pull to par. The yield of 12.638% combines both. If you sell before maturity, your return depends on the price at that time, which depends on the yield then.',
      },
      { type: 'h2', text: 'Accrued interest' },
      {
        type: 'p',
        text: 'Bonds trade with accrued interest. If you buy between coupon dates, you pay the seller the interest that has accumulated since the last coupon. You receive the full coupon on the next payment date, so the accrued amount is a timing adjustment, not an extra cost.',
      },
      {
        type: 'p',
        text: 'The calculator shows the accrued interest separately so the total cash outlay is clear. Ignoring it makes a bond look cheaper than it is.',
      },
      { type: 'h2', text: 'Tax' },
      {
        type: 'p',
        text: 'For an individual, the coupon is subject to 15% withholding for a filer and 30% for a non-filer. For a company, the rates are 20% and 40%. The capital gain or loss on the bond price is a separate matter and depends on how you hold it.',
      },
      {
        type: 'p',
        text: 'The after-tax yield is lower than the headline. On the 3-year at 12.638%, a filer keeps about 10.74% if the entire return were taxed at 15%, which is an approximation. The actual tax depends on the coupon and the price gain separately.',
      },
      { type: 'h2', text: 'The risks' },
      {
        type: 'ul',
        items: [
          'Interest rate risk: if yields rise, the price of your bond falls.',
          'Inflation risk: a fixed coupon loses purchasing power if inflation rises.',
          'Liquidity risk: the secondary market may be thin, especially for smaller amounts.',
          'Reinvestment risk: coupons received may have to be reinvested at lower rates.',
        ],
      },
      {
        type: 'p',
        text: 'A PIB is not a savings certificate. It is a traded security with price risk. If you hold to maturity, the price risk disappears, but the opportunity cost does not.',
      },
      { type: 'h2', text: 'Who it suits' },
      {
        type: 'p',
        text: 'PIBs suit investors who want a known coupon stream for a defined period and can tolerate price movements if they sell early. They are a poor fit for money you may need at short notice, or for an investor who cannot accept a real loss after inflation.',
      },
      {
        type: 'p',
        text: 'Run the yield, the after-tax coupon and the inflation assumption together. The nominal yield is the headline. The real return is the decision.',
      },
    ],
  },

  {
    slug: 'bank-deposit-guide-pakistan',
    title: 'Bank deposits: the 20% withholding nobody mentions',
    description:
      'Why bank deposit profit is taxed harder than NSS, how crediting frequency changes the effective return, and how to compare a deposit with inflation.',
    category: 'Tool Guides',
    publishedAt: '2026-11-13',
    readingMinutes: 5,
    author: 'Investing Sparkle',
    toolSlug: 'bank-term-deposit-calculator',
    related: ['nss-profit-guide', 't-bill-guide-pakistan', 'inflation-calculator-pakistan-guide'],
    body: [
      {
        type: 'p',
        text: 'A bank advertises 12% profit on a one-year deposit. You assume Rs 1 million becomes Rs 1.12 million. Then the statement arrives, and the number is smaller. The gap is withholding tax, and for a bank deposit it is higher than most people expect.',
      },
      {
        type: 'p',
        text: 'Bank deposit profit is taxed at 20% for a filer and 40% for a non-filer under the relevant clause of Section 151. NSS profit is taxed at 15% and 30%. The same headline rate can produce a different after-tax return depending on where the money sits.',
      },
      { type: 'h2', text: 'The arithmetic' },
      {
        type: 'p',
        text: 'Rs 1 million at 12% for one year produces Rs 120,000 of gross profit. A filer pays Rs 24,000 and keeps Rs 96,000, an effective return of 9.6%. A non-filer pays Rs 48,000 and keeps Rs 72,000, an effective return of 7.2%.',
      },
      {
        type: 'p',
        text: 'That is before inflation. At 8% inflation, the filer’s real return is about 1.5%, and the non-filer’s is negative. The nominal balance grew. The purchasing power barely moved or fell.',
      },
      {
        type: 'callout',
        text: 'The default rate in the tool is the SBP policy rate, 12.00% as on 13 November 2026. It is a benchmark, not an offer. Replace it with the rate your bank actually quoted. Banks price deposits above or below the policy rate.',
      },
      { type: 'h2', text: 'Crediting frequency' },
      {
        type: 'p',
        text: 'Monthly, quarterly and annual crediting produce different effective returns at the same quoted rate. Monthly crediting compounds faster because each month’s profit starts earning profit sooner. The difference is small at 12% but not zero.',
      },
      {
        type: 'p',
        text: 'Check whether the bank quotes a nominal annual rate or an effective annual rate. If it quotes 12% with monthly crediting, the effective rate is about 12.68%. If it quotes 12% effective, the monthly rate is lower. The two are not the same contract.',
      },
      { type: 'h2', text: 'Simple versus compound' },
      {
        type: 'p',
        text: 'A deposit that pays profit out to you is simple interest from your perspective. A deposit that credits profit to the principal is compound. The calculator distinguishes the two so the maturity value is not overstated.',
      },
      {
        type: 'p',
        text: 'If you plan to spend the profit, use the payout figure. If you plan to leave it in the account, use the compounded figure. Mixing the two is how people arrive at a maturity value the bank will not pay.',
      },
      { type: 'h2', text: 'The comparison with NSS' },
      {
        type: 'p',
        text: 'A 12% bank deposit and a 12.96% Behbood certificate are not directly comparable. The bank deposit is taxed at 20% or 40%, the NSS certificate at 15% or 30%. The bank deposit may have a lower minimum and more flexibility. The NSS certificate has a government backing and a fixed term.',
      },
      {
        type: 'ul',
        items: [
          'Compare after-tax returns, not headline rates.',
          'Compare the lock-in and early withdrawal rules.',
          'Compare the credit risk: a bank deposit is a bank liability, not a government one.',
          'Compare the payout frequency with your cash needs.',
        ],
      },
      { type: 'h2', text: 'What the deposit does not do' },
      {
        type: 'p',
        text: 'A bank deposit preserves nominal value and provides liquidity. It does not protect purchasing power in a high-inflation year, and it does not grow your capital over decades. It is a place to hold cash, not a place to build wealth.',
      },
      {
        type: 'p',
        text: 'Use it for the emergency fund and for money you need within a year. For longer horizons, the after-tax real return is usually too low to justify the opportunity cost.',
      },
      { type: 'h2', text: 'The one-minute check' },
      {
        type: 'p',
        text: 'Enter the amount, the rate your bank quoted, the tenor and your filer status. Look at the after-tax profit and the effective annual return. Then compare that with inflation and with a government-backed alternative.',
      },
      {
        type: 'p',
        text: 'If the real return is negative, the deposit is not a savings plan. It is a waiting room. That can be the right choice, but it should be a choice, not an accident.',
      },
    ],
  },
];
