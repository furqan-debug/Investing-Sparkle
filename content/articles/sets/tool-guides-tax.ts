import type { Article } from '../types';

/**
 * Tool Guides — Tax & Zakat.
 *
 * One guide per live calculator. Each article explains the decision behind the
 * number, links back to its tool, and tells the reader where to verify a rate
 * that can change with a Finance Act or an FBR circular.
 */

export const toolGuideTaxArticles: Article[] = [
  {
    slug: 'salary-tax-pakistan-2026-27-guide',
    title: 'Salary tax in Pakistan 2026-27: where your paycheck actually goes',
    description:
      'The 2026-27 salary slabs explained without the jargon: marginal versus effective rate, the credits that reduce tax, and the take-home figure that matters.',
    category: 'Tool Guides',
    publishedAt: '2026-11-13',
    readingMinutes: 5,
    author: 'Investing Sparkle',
    toolSlug: 'salary-income-tax-calculator',
    related: ['business-income-tax-calculator-guide', 'zakat-on-wealth-guide', 'tax-on-stock-investing-pakistan'],
    body: [
      {
        type: 'p',
        text: 'A raise of Rs 100,000 does not feel like Rs 100,000. By the time the salary tax table has taken its slice, the number in your account is smaller, and the gap between what you negotiated and what you keep is where most people start guessing.',
      },
      {
        type: 'p',
        text: 'The guessing is unnecessary. Pakistan salary tax is a progressive table. Each band applies only to the income inside that band, so the arithmetic is a series of small calculations, not one scary percentage applied to everything.',
      },
      { type: 'h2', text: 'The mistake almost everyone makes' },
      {
        type: 'p',
        text: 'People hear “35% tax” and assume a Rs 7 million salary leaves Rs 4.55 million. It does not. The 35% rate applies only to the amount above Rs 7 million. Every rupee below that was taxed at the lower band it fell into.',
      },
      {
        type: 'p',
        text: 'Take a Rs 2 million salary. Under the 2026-27 table, tax is Rs 6,000 plus 11% of the Rs 800,000 above Rs 1.2 million. That is Rs 94,000, or 4.7% of the salary. The marginal rate is 11%. The effective rate is 4.7%. Both are true, and confusing them makes every financial decision worse.',
      },
      {
        type: 'callout',
        text: 'The marginal rate is what you pay on the next rupee. The effective rate is what you paid on all of them. Budget with the effective rate, and use the marginal rate to judge whether extra work or a raise is worth it.',
      },
      { type: 'h2', text: 'What actually reduces the bill' },
      {
        type: 'p',
        text: 'Three things move the number in a meaningful way, and they are not the same kind of thing.',
      },
      {
        type: 'ul',
        items: [
          'Zakat paid under the Zakat and Ushr Ordinance is deducted from taxable income.',
          'Approved charitable donations are deductible up to 30% of taxable income, with documentation.',
          'A contribution to an approved pension fund earns a tax credit at your average rate, capped at the lower of the contribution or 20% of taxable income.',
        ],
      },
      {
        type: 'p',
        text: 'A deduction reduces the income you are taxed on. A credit reduces the tax itself. Mixing them up is how people overestimate the benefit of a donation or a pension contribution.',
      },
      { type: 'h2', text: 'Take-home is the only number that pays bills' },
      {
        type: 'p',
        text: 'The calculator shows annual tax and the monthly figure that remains. Treat that monthly figure as your real salary when you plan rent, savings or a monthly investment. A budget built on gross pay is a budget with a hole in it.',
      },
      {
        type: 'p',
        text: 'The tool does not deduct provident fund, EOBI, or any other employer deduction. Those come out after tax, so your bank credit will usually be lower again. Add them yourself if you are planning to the rupee.',
      },
      { type: 'h2', text: 'Check these before you file' },
      {
        type: 'ol',
        items: [
          'Confirm your employer is withholding under the salary regime and issuing a tax certificate.',
          'Keep receipts for zakat, donations and pension contributions. A credit without evidence is a conversation with the tax office you will lose.',
          'Remember that the 9% surcharge on high salaried income was withdrawn from tax year 2027. Old calculators still add it.',
        ],
      },
      {
        type: 'p',
        text: 'The Finance Act 2026 kept the tax-free threshold at Rs 600,000 and restructured the intermediate bands. Rates can change again in the next budget, so the tool shows the tax year and the source date next to the result.',
      },
      {
        type: 'p',
        text: 'Run your own salary through the calculator, then compare the effective rate with what your employer deducted. If the two disagree by more than a rounding error, you have found a question worth asking before June.',
      },
    ],
  },

  {
    slug: 'freelancer-business-tax-pakistan-guide',
    title: 'Freelancer or sole trader? Pakistan non-salary tax, decoded',
    description:
      'How non-salaried income is taxed in Pakistan, why profit is not turnover, when export receipts use a final rate, and the rules this calculator deliberately leaves out.',
    category: 'Tool Guides',
    publishedAt: '2026-11-13',
    readingMinutes: 5,
    author: 'Investing Sparkle',
    toolSlug: 'business-income-tax-calculator',
    related: ['salary-tax-pakistan-2026-27-guide', 'rental-income-tax-pakistan-guide', 'how-to-pick-a-psx-broker'],
    body: [
      {
        type: 'p',
        text: 'There is no separate “freelancer tax” in Pakistan. A freelancer, a shopkeeper, a doctor in private practice and a partnership all sit inside the same non-salaried system, and the structure you choose changes the ceiling on what you pay.',
      },
      {
        type: 'p',
        text: 'The non-salary slabs run from 15% to 45%, with a 10% surcharge on income above Rs 10 million. That is already different from the salary table, which tops out at 35% and no longer carries its own surcharge. Two people earning the same amount can owe different tax because of how the income is classified.',
      },
      { type: 'h2', text: 'Profit, not turnover' },
      {
        type: 'p',
        text: 'The single most common input error is entering revenue instead of profit. If you bill Rs 5 million and spend Rs 3 million on software, contractors and equipment, you are taxed on roughly Rs 2 million, not Rs 5 million.',
      },
      {
        type: 'p',
        text: 'Keep the expenses defensible. A receipt with no connection to the business is not a deduction, and an expense that is partly personal has to be apportioned. The calculator assumes the profit figure you enter is already after allowed expenses.',
      },
      { type: 'h2', text: 'The structure changes the answer' },
      {
        type: 'p',
        text: 'A sole trader and an association of persons use the non-salary slab table. A professional firm that cannot incorporate has its top rate capped at 40%. A company is taxed under a separate corporate regime, which is why the tool does not pretend to handle it.',
      },
      {
        type: 'p',
        text: 'If you also draw a salary from your own business, the split between salary and business income can change the total. There is no universal allocation that is always best. Confirm the split with a tax adviser before you build a plan around it.',
      },
      { type: 'h2', text: 'Export receipts are a different lane' },
      {
        type: 'p',
        text: 'IT and IT-enabled export receipts are often taxed under a final withholding regime rather than the slab table. The rate depends on registration and on the section that applies, which is why the tool lets you edit it instead of hard-coding a number that may not be yours.',
      },
      {
        type: 'p',
        text: 'If you use the export mode, the calculator applies the flat rate to the receipts you enter and does not add the slab table or the surcharge. That is deliberate. A final regime and a progressive regime are not two estimates of the same thing.',
      },
      {
        type: 'callout',
        text: 'The default export rate is a starting point, not a ruling. PSEB status, the nature of the service and the section under which tax is deducted all matter. Check the current rate with FBR or your adviser before you rely on it.',
      },
      { type: 'h2', text: 'What this calculator leaves out' },
      {
        type: 'p',
        text: 'Business tax is bigger than one slab calculation. The tool does not compute turnover tax, minimum tax, super tax, sales tax, or province-specific charges. Those depend on your full accounts, your registration and the nature of your sales.',
      },
      {
        type: 'ul',
        items: [
          'A loss year does not automatically mean zero tax. Minimum and turnover rules can still apply.',
          'Advance tax and withholding already deducted during the year reduce the balance due, but only if you can evidence them.',
          'Sales tax is a separate system with separate returns. Do not fold it into income tax.',
        ],
      },
      {
        type: 'p',
        text: 'Use the calculator to understand the shape of the liability, not to fill in the return. The useful output is the effective rate and the size of the gap between what you have already paid and what is still due.',
      },
      {
        type: 'p',
        text: 'Then put the number aside and do the boring part: keep the receipts, reconcile the bank account, and file before the deadline. The tax table is simple compared with the evidence that supports it.',
      },
    ],
  },

  {
    slug: 'rental-income-tax-pakistan-guide',
    title: 'Rent looks passive. The tax is not: landlord tax in Pakistan',
    description:
      'How Section 155 withholding works for landlords, why non-filers pay double, the Section 15A deductions you only get by filing, and the mistakes that cost a refund.',
    category: 'Tool Guides',
    publishedAt: '2026-11-13',
    readingMinutes: 5,
    author: 'Investing Sparkle',
    toolSlug: 'rental-income-tax-calculator',
    related: ['property-transfer-tax-pakistan-guide', 'business-income-tax-pakistan-guide', 'salary-tax-pakistan-2026-27-guide'],
    body: [
      {
        type: 'p',
        text: 'A tenant pays Rs 100,000 a month. The tax office sees something different: an annual rent, a withholding obligation on the tenant, and a set of deductions the landlord only receives if they actually file.',
      },
      {
        type: 'p',
        text: 'Rental income in Pakistan is taxed at source under Section 155. The tenant withholds a percentage of the rent and deposits it with the tax authority. That withholding is not always the final bill, and the difference is where landlords lose money.',
      },
      { type: 'h2', text: 'The tenant withholds first' },
      {
        type: 'p',
        text: 'For an individual or an association of persons, the filer bands are 0% up to Rs 300,000 of annual rent, 5% from Rs 300,000 to Rs 600,000, 10% from Rs 600,000 to Rs 2 million, and 25% above Rs 2 million. A non-filer pays double at every band.',
      },
      {
        type: 'p',
        text: 'A company pays a flat 15% as a filer and 30% as a non-filer, from the first rupee. There is no threshold and no stepped table. The identity of the recipient, not the size of the rent, decides which regime applies.',
      },
      {
        type: 'callout',
        text: 'If your tenant is not withholding, the obligation does not disappear. It becomes your problem at filing time, usually with a penalty attached. A simple written rent agreement and a monthly withholding certificate protect both sides.',
      },
      { type: 'h2', text: 'Filing unlocks the deductions' },
      {
        type: 'p',
        text: 'The withholding table is rough. The actual liability is calculated under Section 15A, which allows real costs against the rent. The most valuable allowance is a 20% repairs deduction that needs no receipts.',
      },
      {
        type: 'ul',
        items: [
          'A 20% repairs allowance, applied automatically.',
          'Collection and management costs up to 4% of the rent.',
          'Property tax, insurance, ground rent and mortgage profit, where documented.',
          'Legal fees and unrecovered rent, subject to the rules.',
        ],
      },
      {
        type: 'p',
        text: 'This is why a landlord who never files can pay more than a landlord with the same building who does. The tenant withholds from the gross rent. The tax office assesses the net. Filing is the step that reconciles the two.',
      },
      { type: 'h2', text: 'Where the refund hides' },
      {
        type: 'p',
        text: 'If the tenant withheld more than the final liability, the excess is refundable. It does not arrive automatically. You have to file a return, declare the rent, claim the deductions and show the tax already deducted.',
      },
      {
        type: 'p',
        text: 'The same logic works in reverse. If the tenant withheld too little, filing is when the balance becomes due. Ignoring the notice does not make the balance smaller.',
      },
      { type: 'h2', text: 'Three mistakes worth avoiding' },
      {
        type: 'ol',
        items: [
          'Reporting net rent instead of gross rent, then claiming expenses again. Start with the full rent and deduct from there.',
          'Forgetting that non-filer status doubles the withholding. Check your ATL status before the tenant files the quarterly statement.',
          'Treating the tenant’s withholding as the final tax without checking the Section 15A calculation. For a large rent with real costs, the two can differ substantially.',
        ],
      },
      {
        type: 'p',
        text: 'The calculator takes one month of rent, your filer status and your deductible costs, then shows both the withholding and the likely final liability. Compare the two before you assume you are done.',
      },
      {
        type: 'p',
        text: 'Rental income is one of the few places where the paperwork is genuinely worth more than the arithmetic. A file with the agreement, the withholding certificates and the expense receipts is the difference between a refund and an argument.',
      },
    ],
  },

  {
    slug: 'psx-capital-gains-tax-guide',
    title: 'PSX capital gains tax: the purchase date decides your bill',
    description:
      'Capital gains tax on Pakistani shares depends on when you bought, not just what you made. The 2026-27 regimes, filer rates and the records you need.',
    category: 'Tool Guides',
    publishedAt: '2026-11-13',
    readingMinutes: 5,
    author: 'Investing Sparkle',
    toolSlug: 'psx-capital-gains-tax-calculator',
    related: ['dividend-tax-pakistan-guide', 'tax-on-stock-investing-pakistan', 'psx-trading-costs-guide'],
    body: [
      {
        type: 'p',
        text: 'Two investors sell the same stock on the same day, make the same profit, and owe different tax. Not because one is smarter, but because one bought in 2023 and the other bought in 2025.',
      },
      {
        type: 'p',
        text: 'Capital gains tax on listed securities in Pakistan is set by the purchase date. The sale date only decides which tax year the gain falls into. Once you understand that, the table stops looking arbitrary.',
      },
      { type: 'h2', text: 'The purchase date is the switch' },
      {
        type: 'ul',
        items: [
          'Bought before 1 July 2013: zero CGT.',
          'Bought 1 July 2013 to 30 June 2022: 12.5% for filers, 25% for non-filers.',
          'Bought 1 July 2022 to 30 June 2024: a holding-period table that falls from 15% to zero over six years, with non-filers paying double.',
          'Bought 1 July 2024 to 30 June 2025: 15% for filers, 30% for non-filers.',
          'Bought on or after 1 July 2025: 15% for both filers and non-filers.',
        ],
      },
      {
        type: 'p',
        text: 'That last line is the important one. The Finance Act 2026 removed the non-filer exemption for shares bought on or after 1 July 2025, so the two columns converge at 15%. Older holdings still carry the old rules, which is why the calculator asks for a purchase date rather than a single rate.',
      },
      { type: 'h2', text: 'Gain, not sale value' },
      {
        type: 'p',
        text: 'CGT is charged on the profit. Buy 1,000 shares at Rs 500 and sell at Rs 650, and the gain is Rs 150,000. At 15%, the tax is Rs 22,500, not Rs 97,500 on the full sale value.',
      },
      {
        type: 'p',
        text: 'Costs matter at the margin. Brokerage and levies reduce the economic gain, but the tax calculation usually starts from the documented cost and sale value. Keep the contract notes. A broker statement with dates and amounts is the difference between a clean calculation and a reconstructed guess.',
      },
      {
        type: 'callout',
        text: 'A non-filer buying after 1 July 2025 no longer gains an advantage on CGT. But filer status still matters elsewhere, including dividend withholding and the ability to claim refunds. Do not let one converged rate convince you that filing is optional.',
      },
      { type: 'h2', text: 'The sale date decides the year' },
      {
        type: 'p',
        text: 'A gain realised in June belongs to that tax year. A gain realised in July belongs to the next one. If you are close to a year end and deciding whether to sell, the difference can be a whole year of deferral, not a different rate.',
      },
      {
        type: 'p',
        text: 'This is a timing decision, not a tax trick. Do not hold a stock you no longer want simply to move a gain into a later year unless the amount genuinely justifies the risk of holding it longer.',
      },
      { type: 'h2', text: 'What to keep' },
      {
        type: 'ul',
        items: [
          'Contract notes for every buy and sell, with the trade date and settlement date.',
          'A running record of bonus shares, splits and rights, because they change the cost base.',
          'Dividend statements, which are separate from CGT and taxed under their own section.',
          'Your ATL status for each year, since older holdings still use the filer and non-filer columns.',
        ],
      },
      {
        type: 'p',
        text: 'The calculator is deliberately simple: cost, sale value, purchase date, filer status. That simplicity is the point. If the answer surprises you, the surprise is usually in the date, not the arithmetic.',
      },
    ],
  },

  {
    slug: 'dividend-tax-pakistan-guide',
    title: 'Dividend tax in Pakistan: the 15% that is not always 15%',
    description:
      'Dividend withholding rates by payer type, what filer status is worth on a Rs 100,000 payout, and how to compare a dividend yield after tax.',
    category: 'Tool Guides',
    publishedAt: '2026-11-13',
    readingMinutes: 5,
    author: 'Investing Sparkle',
    toolSlug: 'dividend-tax-calculator',
    related: ['dividend-income-guide', 'psx-capital-gains-tax-guide', 'dividends-in-pakistan-explained'],
    body: [
      {
        type: 'p',
        text: 'A 6% dividend yield sounds like 6% in your pocket. It is not. Dividend tax in Pakistan is withheld at source, and the rate depends on who paid you and whether your name is on the Active Taxpayers List.',
      },
      {
        type: 'p',
        text: 'The headline rate for a listed company is 15% for a filer and 30% for a non-filer. That single difference turns a 6% gross yield into 5.1% or 4.2%. On a Rs 1 million holding, it is Rs 9,000 a year, every year.',
      },
      { type: 'h2', text: 'The payer decides the rate' },
      {
        type: 'ul',
        items: [
          'Listed company, REIT or equity mutual fund: 15% filer, 30% non-filer.',
          'Independent power producer: 7.5% filer, 15% non-filer.',
          'Debt mutual fund: 25% filer, 50% non-filer.',
          'REIT special purpose vehicle: 35% filer, 70% non-filer.',
          'A company with exempt income or losses: 25% filer, 50% non-filer.',
        ],
      },
      {
        type: 'p',
        text: 'The IPP rate is the one people miss. A power company paying a dividend is not the same as a textile company paying one. The lower rate is a policy choice, not a loophole, and it is why yield comparisons across sectors need the after-tax number.',
      },
      { type: 'h2', text: 'Filer status is worth real money' },
      {
        type: 'p',
        text: 'Take a Rs 100,000 dividend from a listed company. A filer receives Rs 85,000. A non-filer receives Rs 70,000. The gross yield is identical. The income is not.',
      },
      {
        type: 'p',
        text: 'For most listed-company dividends, the withholding is the final tax. You do not add it to your return and pay again. But the rate you suffer at source is fixed by your status on the day the company deducts it, so a lapsed return can cost you before you notice.',
      },
      {
        type: 'callout',
        text: 'Do not compare a dividend stock with a bank deposit using gross yields. Compare what arrives after withholding, and then compare that with inflation. A 12% gross deposit and a 6% gross dividend are not in the same race once tax is applied.',
      },
      { type: 'h2', text: 'Gross, net and per payout' },
      {
        type: 'p',
        text: 'The calculator takes shares, dividend per share, payer type and filer status. It returns gross income, tax, net income, the amount per payout and a monthly average. The monthly average is useful for planning, but remember that dividends are not monthly. Most PSX companies pay once a year, some twice, and some not at all.',
      },
      {
        type: 'p',
        text: 'If a company declares a dividend as a percentage of face value, convert it first. A 150% dividend on a Rs 10 face value is Rs 15 per share, not Rs 150. The tool has a converter for exactly this reason.',
      },
      { type: 'h2', text: 'The question behind the yield' },
      {
        type: 'p',
        text: 'A high dividend yield is not automatically good. It can mean the price has fallen because the market expects the payout to be cut. Before you buy for income, check the payout ratio, the company’s free cash flow and whether the dividend has been stable through a bad year.',
      },
      {
        type: 'p',
        text: 'Tax is the last step, not the first. Get the gross dividend, the payer type and the sustainability right. Then use the calculator to see what actually reaches your account.',
      },
    ],
  },

  {
    slug: 'property-transfer-tax-pakistan-guide',
    title: 'Buying or selling property in Pakistan? Budget for the tax first',
    description:
      'Section 236K and 236C advance tax, the filer and non-filer gap, and the capital gains tax that catches sellers who only budgeted for the transfer.',
    category: 'Tool Guides',
    publishedAt: '2026-11-13',
    readingMinutes: 5,
    author: 'Investing Sparkle',
    toolSlug: 'property-transfer-tax-calculator',
    related: ['rental-income-tax-pakistan-guide', 'psx-capital-gains-tax-guide', 'zakat-on-wealth-guide'],
    body: [
      {
        type: 'p',
        text: 'Property deals in Pakistan are usually negotiated on the headline price and settled on a number nobody mentioned at the meeting. The gap is tax, and it is large enough to turn a good deal into a mediocre one.',
      },
      {
        type: 'p',
        text: 'Two advance taxes apply at transfer, one to the buyer and one to the seller. A third tax can apply to the seller’s gain. They are calculated on different things, at different rates, and they are not interchangeable.',
      },
      { type: 'h2', text: 'Two taxes at the registry' },
      {
        type: 'p',
        text: 'Section 236K is collected from the buyer. For a filer, the enacted Finance Act 2026 rate is 1.25% of the value. Non-filers pay 10.5%, 14.5% or 18.5% depending on whether the property is up to Rs 50 million, up to Rs 100 million, or above that.',
      },
      {
        type: 'p',
        text: 'Section 236C is collected from the seller. A filer pays 2.75%. A non-filer pays 11.5%. The tax is charged on the higher of the price written in the deed and the FBR or district notified value, which is why an under-declared deed does not produce the saving people hope for.',
      },
      {
        type: 'callout',
        text: 'Budget papers quoted 1.5% for 236K before the Finance Act was enacted. The final rate is 1.25% for filers. If a calculator or a broker quotes 1.5%, it is using the wrong number.',
      },
      { type: 'h2', text: 'Capital gains is a third tax' },
      {
        type: 'p',
        text: 'The transfer taxes are advance tax. Capital gains tax is on the profit the seller makes, and the purchase date decides the regime.',
      },
      {
        type: 'p',
        text: 'Property acquired on or after 1 July 2024 is taxed at a flat 15% for filers, whatever the holding period. A non-filer is taxed at slab rates with a 15% floor, so 15% is the minimum shown. Property acquired before that date uses a holding-period table that depends on whether it is a plot, a constructed house or a flat.',
      },
      {
        type: 'ul',
        items: [
          'Plot: 15% in year one, falling to zero after six years.',
          'Constructed house: 15% in year one, falling to zero after five years.',
          'Flat: 15% in year one, 7.5% in year two, zero after that.',
          'Acquired on or after 1 July 2024: flat 15% for filers.',
        ],
      },
      { type: 'h2', text: 'Advance tax is not the final bill' },
      {
        type: 'p',
        text: 'The 236K and 236C amounts are adjustable against the seller’s or buyer’s final tax liability, subject to the rules and to filing. They are not a flat fee you can forget. Keep the challans, the deed and the notified value valuation. Without them, an adjustable payment becomes a sunk cost.',
      },
      {
        type: 'p',
        text: 'The calculator shows the buyer tax, the seller tax and the CGT separately, then adds them into a total for each side. That separation matters. A buyer and a seller can agree to split the total, but the law assigns each charge to a specific person.',
      },
      { type: 'h2', text: 'Before you sign' },
      {
        type: 'ol',
        items: [
          'Confirm both parties’ ATL status. The non-filer gap is measured in lakhs, not thousands.',
          'Get the FBR or DC notified value for the property. Tax is on the higher of that and the deed price.',
          'Check the seller’s purchase date. It decides whether CGT is flat 15% or a holding-period table.',
          'Keep every challan and certificate. Advance tax is only adjustable if you can prove you paid it.',
        ],
      },
      {
        type: 'p',
        text: 'Property is illiquid, expensive to transfer and slow to sell. The tax bill is part of the cost of owning it, not an afterthought. Run the numbers before the token money changes hands, when you still have room to walk away.',
      },
    ],
  },

  {
    slug: 'zakat-on-wealth-guide',
    title: 'Zakat on wealth: a calculator, not a guilt trip',
    description:
      'What counts as zakatable wealth, what you subtract, how nisab works with live gold and silver prices, and why the lunar year matters.',
    category: 'Tool Guides',
    publishedAt: '2026-11-13',
    readingMinutes: 5,
    author: 'Investing Sparkle',
    toolSlug: 'zakat-calculator',
    related: ['zakat-on-shares-in-pakistan', 'dividend-purification-guide', 'shariah-screening-guide'],
    body: [
      {
        type: 'p',
        text: 'Zakat is not a tax, and it is not a wealth tax on everything you own. It is 2.5% of a specific set of assets, held for a lunar year, above a threshold. The rules are precise, and the precision is a mercy: it means you can calculate it instead of guessing.',
      },
      {
        type: 'p',
        text: 'The calculator asks for cash, bank balances, gold, silver, shares, mutual funds and business stock, then subtracts liabilities and compares the total with nisab. The output is an estimate. The intention and the final judgement are yours.',
      },
      { type: 'h2', text: 'What usually counts' },
      {
        type: 'ul',
        items: [
          'Cash in hand and in bank accounts, including savings and current accounts.',
          'Gold and silver, in jewellery or bars, valued at current market prices.',
          'Listed shares and mutual funds, valued at market price on the zakat date.',
          'Business stock held for sale, at market value.',
          'Money owed to you that you expect to recover.',
        ],
      },
      {
        type: 'p',
        text: 'The calculator uses live gold and silver prices for nisab because the threshold is defined in weight, not rupees. Gold nisab is 7.5 tola, or about 87.48 grams. Silver nisab is 52.5 tola, or about 612.36 grams. Because silver is cheaper, its nisab is lower in rupee terms, which is why many scholars prefer it for a more inclusive calculation.',
      },
      { type: 'h2', text: 'What you subtract' },
      {
        type: 'p',
        text: 'Debts and liabilities reduce the total. A mortgage balance, a credit card balance due, unpaid business expenses and money you owe to others are commonly deducted. The order matters less than consistency: pick a date, value everything on that date, and write it down.',
      },
      {
        type: 'p',
        text: 'Some assets are commonly excluded: the house you live in, the car you use, furniture and tools of trade. This is a summary, not a fatwa. If your situation is complicated, ask a qualified scholar who can look at the whole picture.',
      },
      {
        type: 'callout',
        text: 'Zakat is due on wealth you have held for a lunar year above nisab. A bonus received last week is not automatically zakatable today. Most people pick a fixed date each year and calculate on that date, which is practical and defensible.',
      },
      { type: 'h2', text: 'Shares need a decision' },
      {
        type: 'p',
        text: 'For listed shares, the common approach is market value multiplied by the zakatable proportion of the company’s assets, or market value in full for a trading position. The simpler method, used by many investors, is to value the holding at market and pay 2.5% on it. If you follow a more detailed method, use the company’s published guidance.',
      },
      {
        type: 'p',
        text: 'Mutual funds are similar. The fund’s net asset value is the starting point. Islamic funds may publish a zakat ratio. Conventional funds may require purification as well, which is a separate calculation.',
      },
      { type: 'h2', text: 'A number, then a habit' },
      {
        type: 'p',
        text: 'The useful thing about a calculator is not the rupee figure. It is the record. Once you have listed your assets and liabilities on a zakat date, next year is easier, and the year after is easier again.',
      },
      {
        type: 'p',
        text: 'Pay what you owe, keep the receipt, and do not let a complicated portfolio become an excuse for paying nothing. A rough but honest calculation is better than a perfect one you never finish.',
      },
    ],
  },

  {
    slug: 'dividend-purification-guide',
    title: 'Purifying dividends: what to do with the impermissible sliver',
    description:
      'Why a Shariah-compliant stock can still pay impure income, how the purification ratio works, and how to calculate the charity amount without guessing.',
    category: 'Tool Guides',
    publishedAt: '2026-11-13',
    readingMinutes: 5,
    author: 'Investing Sparkle',
    toolSlug: 'dividend-purification-calculator',
    related: ['shariah-screening-guide', 'zakat-on-wealth-guide', 'dividends-in-pakistan-explained'],
    body: [
      {
        type: 'p',
        text: 'A stock can pass every Shariah screen and still earn a small amount of interest. A company with a conventional bank account, a late payment penalty or a minor non-compliant investment will usually disclose it. The screen tolerates the sliver. Purification deals with it.',
      },
      {
        type: 'p',
        text: 'Purification is the practice of giving away the portion of a dividend or gain that came from non-compliant income. It is not zakat, it is not a tax, and it is not optional if you are serious about the screen. It is a cleanup, not a penalty.',
      },
      { type: 'h2', text: 'Why a compliant stock still pays impure income' },
      {
        type: 'p',
        text: 'Shariah screening is a set of thresholds, not a promise of purity. The PSX methodology allows interest-bearing debt below 33% of total assets, non-compliant investments below 33%, and non-compliant income below 5% of total revenue. A company can sit inside all three and still have some impermissible income.',
      },
      {
        type: 'p',
        text: 'The company usually publishes a purification ratio in its annual report or on its investor relations page. That ratio is the share of income that came from non-compliant sources. If it is 2.5%, then 2.5% of the dividend you received is the amount to purify.',
      },
      { type: 'h2', text: 'The arithmetic is deliberately simple' },
      {
        type: 'p',
        text: 'Take the gross dividend, multiply by the published ratio, and give that amount to charity. A Rs 50,000 dividend with a 2.5% ratio produces Rs 1,250. The calculation is small because the ratio is small. The discipline is the point.',
      },
      {
        type: 'ul',
        items: [
          'Use the gross dividend, before withholding tax, if the ratio is based on gross income.',
          'Use the same units as the company. A ratio of 2.5% means 2.5, not 0.025, when you enter it.',
          'If you sold at a gain, some scholars extend purification to the gain. Follow the guidance you trust.',
          'Keep the charity receipt. It is evidence of the purification, not a tax deduction.',
        ],
      },
      {
        type: 'callout',
        text: 'Do not invent a ratio. If the company does not publish one, ask investor relations or use a screening service that does. A made-up percentage turns a religious obligation into a guess.',
      },
      { type: 'h2', text: 'Dividends and gains are not the same' },
      {
        type: 'p',
        text: 'Most purification discussions focus on dividends because that is where the impure income is distributed. A capital gain is a price change, not a distribution of company income. Some scholars still recommend purifying a portion of the gain based on the same ratio, which is why the calculator accepts either amount.',
      },
      {
        type: 'p',
        text: 'The safe approach is to purify the dividend every time, and to ask a scholar about gains if you use a ratio-based method. Consistency matters more than finding the most lenient opinion.',
      },
      { type: 'h2', text: 'Purification is not zakat' },
      {
        type: 'p',
        text: 'Zakat is 2.5% of qualifying wealth, paid once a lunar year. Purification is a much smaller amount tied to a specific dividend or gain. Paying one does not discharge the other. Keeping them separate in your records keeps both honest.',
      },
      {
        type: 'p',
        text: 'The calculator gives you the charity figure in seconds. The harder part is building the habit: check the ratio when the annual report arrives, purify the dividend when it is paid, and note it down. A small ledger is enough.',
      },
    ],
  },
];
