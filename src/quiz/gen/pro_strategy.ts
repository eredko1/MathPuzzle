// Strategy & Finance: the MBA-era ideas that still show up in every roadmap and board meeting.
import type { Gen } from '../types'
import { twoWay, type Row } from './tables'
import { groupGens, scenarioGens, sequenceGens, type Concept, type Group, type Sequence } from './forms'

const TERMS: Row[] = [
  ['SWOT analysis', 'listing strengths, weaknesses, opportunities and threats to frame a strategy', 1], ['a competitive advantage', 'something that lets a firm outperform rivals in a way that lasts', 1], ['economies of scale', 'average cost falling as volume grows', 1],
  ['vertical integration', 'owning more steps of the supply chain, like suppliers or distribution', 1], ['an economic moat', 'a durable advantage that protects a business from competitors', 1], ['first-mover advantage', 'benefits a pioneer gets from entering a market before others', 1],
  ['a core competency', 'a capability at the heart of a firm’s advantage that rivals cannot easily copy', 1], ['gross margin', 'the share of revenue left after the direct cost of producing the goods', 1], ['fixed costs', 'costs that do not change with the volume produced in the short run', 1],
  ['variable costs', 'costs that rise and fall with the volume produced', 1], ['the break-even point', 'the sales volume at which total revenue equals total cost', 1], ['cash flow', 'the actual movement of money into and out of a business', 1],
  ['a balance sheet', 'a snapshot of what a company owns, owes and the owners’ stake at a point in time', 1], ['an income statement', 'a report of revenues and expenses over a period', 1], ['depreciation', 'spreading the cost of an asset over its useful life', 1],
  ['Porter’s five forces', 'a framework judging industry attractiveness from rivalry, entrants, substitutes, buyers and suppliers', 2], ['a generic strategy', 'Porter’s three broad routes to advantage: cost leadership, differentiation and focus', 2], ['Blue Ocean strategy', 'creating uncontested market space instead of fighting rivals in a crowded one', 2],
  ['the Ansoff matrix', 'a grid of growth options that crosses products with markets, new and existing', 2], ['economies of scope', 'cost savings from producing several related products together', 2], ['operating leverage', 'how strongly profit swings with revenue when fixed costs are high', 2],
  ['EBITDA', 'earnings before interest, taxes, depreciation and amortization, a rough operating profit measure', 2], ['working capital', 'current assets minus current liabilities, the short-term cash cushion', 2], ['the time value of money', 'a dollar today is worth more than a dollar later', 2],
  ['net present value', 'the sum of future cash flows discounted to today minus the upfront cost', 2], ['the internal rate of return', 'the discount rate at which a project’s net present value is zero', 2], ['WACC', 'a company’s blended cost of financing from debt and equity', 2],
  ['unit economics', 'the revenue and cost of one customer or unit, which shows whether growth makes money', 2], ['contribution margin', 'revenue per unit minus variable cost per unit', 2], ['a P/E ratio', 'share price divided by earnings per share', 2],
  ['market capitalization', 'a company’s share price multiplied by its shares outstanding', 2], ['financial leverage', 'using borrowed money to magnify returns, and risks', 2], ['a payback period', 'the time needed to recover an investment from its cash flows', 2],
  ['the resource-based view', 'sustained advantage comes from valuable, rare, hard-to-copy resources', 3], ['dynamic capabilities', 'a firm’s ability to sense change and reconfigure its resources quickly', 3], ['the winner’s curse', 'the winning bidder in an auction tends to have overpaid', 3],
  ['a real option', 'the flexibility to expand, delay or abandon a project as uncertainty resolves', 3], ['the Modigliani–Miller theorem', 'in a perfect market, how a firm finances itself doesn’t change its value', 3], ['free cash flow', 'cash left after operating costs and the investment needed to maintain the business', 3],
  ['accrual accounting', 'recording revenue and expenses when earned or incurred, not when cash moves', 3], ['deferred revenue', 'cash received for goods or services not yet delivered, held as a liability', 3], ['a margin of safety', 'buying at a price well below estimated value to cushion errors', 3],
  ['transfer pricing', 'the price charged between divisions or subsidiaries of the same firm', 3], ['a diversification discount', 'conglomerates often being valued at less than the sum of their parts', 3], ['stuck in the middle', 'a firm that is neither the cost leader nor clearly differentiated and earns poor returns', 3],
]

const slots = {
  firm: ['a handheld-device maker', 'a cloud software company', 'a regional grocer', 'a low-fare carrier', 'a phone-accessory brand', 'a logistics firm'],
  market: ['the rugged-mobile market', 'the enterprise software market', 'the grocery industry', 'the budget airline sector', 'the accessories market', 'the freight and delivery market'],
}

const CONCEPTS: Concept[] = [
  { name: 'Economies of scale', level: 1, hint: 'Bigger gets cheaper per unit.', why: 'unit cost falls as output grows because fixed costs are spread and purchasing power rises.', templates: ['As {firm} doubles its volume, each unit costs less to deliver because fixed costs are spread over more units and inputs are bought in bulk.'] },
  { name: 'First-mover advantage', level: 1, hint: 'Being early.', why: 'the pioneer builds brand, scale and customer relationships before rivals.', templates: ['{firm} was the first in {market}, locked in key customers and learned faster than later entrants.'] },
  { name: 'An economic moat', level: 1, hint: 'A lasting barrier against competitors.', why: 'a durable advantage keeps competitors from eroding profits.', templates: ['Despite many well-funded rivals, {firm} keeps its profit margins year after year thanks to its patents, loyal customers and unique data.'] },
  { name: 'Vertical integration', level: 1, hint: 'Owning more of the chain.', why: 'the firm brings suppliers or distribution inside to control cost, quality and supply.', templates: ['{firm} buys one of its key suppliers and takes over its own distribution to control quality and margins end to end.'] },
  { name: 'Cost leadership', level: 2, hint: 'Lowest-cost producer.', why: 'it wins by operating at lower cost than anyone else and pricing accordingly.', templates: ['{firm} wins in {market} by relentlessly cutting costs, with no frills and the lowest prices in the industry.'] },
  { name: 'Differentiation', level: 2, hint: 'Customers pay more for something unique.', why: 'it earns a premium by offering something customers see as distinctive.', templates: ['{firm} charges well above rivals in {market} because customers value its design, reliability and service.'] },
  { name: 'Focus strategy', level: 2, hint: 'A narrow niche.', why: 'it serves one segment better than broad competitors can.', templates: ['{firm} ignores the broad market and serves only one narrow customer group, tailoring everything to that segment.'] },
  { name: 'Blue Ocean strategy', level: 2, hint: 'Escaping a crowded fight.', why: 'it creates new demand in uncontested space rather than competing for existing demand.', templates: ['Instead of fighting for share in {market}, a crowded field, {firm} invents a new category that appeals to people who never bought before.'] },
  { name: 'Threat of substitutes', level: 2, hint: 'A different thing meeting the same need.', why: 'alternative products from other industries cap prices and profits.', templates: ['Video calls steadily replace business flights, and airlines find they cannot raise prices on routes that executives used to fly.'] },
  { name: 'Bargaining power of buyers', level: 2, hint: 'Customers hold the leverage.', why: 'concentrated, informed buyers push prices down and demands up.', templates: ['A single giant customer accounts for most of {firm}’s revenue and demands lower prices every year, threatening to switch suppliers.'] },
  { name: 'Bargaining power of suppliers', level: 2, hint: 'Suppliers hold the leverage.', why: 'few suppliers with unique inputs can raise prices or squeeze margins.', templates: ['Only one company supplies the critical input {firm} depends on, and it raises prices at will while {firm} has no alternative.'] },
  { name: 'Operating leverage', level: 2, hint: 'Fixed costs magnify swings.', why: 'with high fixed costs, small changes in revenue cause big changes in profit.', templates: ['{firm} has huge fixed costs and few variable ones; a ten percent rise in sales nearly doubles its profit, and a ten percent drop wipes it out.'] },
  { name: 'The time value of money', level: 2, hint: 'Now versus later.', why: 'money today can be invested, so it is worth more than the same amount in the future.', templates: ['{firm} prefers a smaller payment today over a larger one in five years, because it can invest the money now.'] },
  { name: 'Cash flow versus profit', level: 2, hint: 'Accounting and bank balances differ.', why: 'a growing firm can show profit on paper while customers pay late and cash runs out.', templates: ['{firm} reports record profit but cannot make payroll because the money it is owed arrives in 90 days while suppliers want cash upfront.'] },
  { name: 'Economies of scope', level: 2, hint: 'Related products share costs.', why: 'making several products together costs less than making each separately.', templates: ['{firm} uses the same facilities, sales team and brand to offer three related product lines, lowering the cost of each.'] },
  { name: 'The winner’s curse', level: 3, hint: 'Winning can mean you overpaid.', why: 'the highest bidder is usually the one most optimistic about the value.', templates: ['{firm} wins a bidding war to acquire a rival, then discovers that the price it paid exceeded what the business is worth.'] },
  { name: 'Stuck in the middle', level: 3, hint: 'Neither cheapest nor best.', why: 'a firm with no clear cost or differentiation advantage earns poor returns.', templates: ['{firm} tries to be both cheapest and premium in {market}; it is undercut by low-cost rivals and out-featured by premium ones.'] },
  { name: 'A real option', level: 3, hint: 'Flexibility has value.', why: 'staging an investment keeps the right, not the obligation, to expand once uncertainty clears.', templates: ['{firm} funds a small pilot in a new market first, keeping the right to scale up if it works or walk away if it does not.'] },
  { name: 'A margin of safety', level: 3, hint: 'Buffer against being wrong.', why: 'buying well below estimated value protects against mistakes in the estimate.', templates: ['An investor estimates {firm} is worth \\$100 a share but buys only at \\$60, so even a big error in the estimate would not cause a loss.'] },
  { name: 'The resource-based view', level: 3, hint: 'Look inside the firm.', why: 'sustained advantage comes from valuable, rare, inimitable resources.', templates: ['Rivals can copy {firm}’s product, but not its decades of accumulated data, its engineering culture, and its relationships; those explain why it keeps winning.'] },
]

const GROUPS: Group[] = [
  { topic: 'Strategy frameworks', label: 'Porter’s five forces', level: 1, members: ['threat of new entrants', 'bargaining power of suppliers', 'bargaining power of buyers', 'threat of substitutes', 'rivalry among existing competitors'], decoys: ['labor union strength', 'brand awareness', 'employee morale', 'technology maturity'] },
  { topic: 'Strategy frameworks', label: 'Porter’s generic strategies', level: 1, members: ['cost leadership', 'differentiation', 'focus'], decoys: ['diversification', 'imitation', 'harvesting', 'integration'] },
  { topic: 'Strategy frameworks', label: 'the four options in the Ansoff matrix', level: 2, members: ['market penetration', 'market development', 'product development', 'diversification'], decoys: ['divestiture', 'consolidation', 'liquidation', 'franchising'] },
  { topic: 'Strategy frameworks', label: 'the four quadrants of a SWOT analysis', level: 1, members: ['strengths', 'weaknesses', 'opportunities', 'threats'], decoys: ['stakeholders', 'objectives', 'tactics', 'wishes'] },
  { topic: 'Finance basics', label: 'the three core financial statements', level: 1, members: ['the balance sheet', 'the income statement', 'the cash flow statement'], decoys: ['the budget forecast', 'the audit letter', 'the proxy statement', 'the management report'] },
  { topic: 'Finance basics', label: 'the parts of the accounting equation', level: 1, members: ['assets', 'liabilities', 'equity'], decoys: ['revenue', 'profit', 'goodwill', 'depreciation'] },
  { topic: 'Strategy frameworks', label: 'the VRIN tests for a resource that gives lasting advantage', level: 3, members: ['valuable', 'rare', 'inimitable', 'non-substitutable'], decoys: ['visible', 'renewable', 'inexpensive', 'standardized'] },
]

const SEQUENCES: Sequence[] = [
  { topic: 'Strategy frameworks', label: 'Porter’s primary value-chain activities, in flow order', level: 2, items: ['inbound logistics', 'operations', 'outbound logistics', 'marketing and sales', 'service'], extra: ['procurement'] },
  { topic: 'Finance basics', label: 'an income statement read from the top', level: 1, items: ['revenue', 'gross profit', 'operating income', 'net income'], extra: ['total assets', 'equity'] },
  { topic: 'Venture funding', label: 'the usual venture funding rounds', level: 2, items: ['pre-seed', 'seed', 'Series A', 'Series B', 'Series C'], extra: ['bridge loan', 'share buyback'] },
  { topic: 'Strategy frameworks', label: 'a classic strategic-planning process', level: 2, items: ['define mission and goals', 'analyze the environment', 'formulate strategy', 'implement', 'evaluate and adjust'], extra: ['rebrand'] },
]

export const strategyGens: Gen[] = [
  ...twoWay('Strategy & finance concepts', TERMS, a => `Which of these best describes ${a}?`, (_, b) => `Which business concept is described as ${b}?`, 'Recall the MBA definition.', 'Match the description to the term.'),
  ...scenarioGens({ topic: 'Strategy scenarios', ask: 'Which concept best explains what is going on?', concepts: CONCEPTS, slots, aligned: ['firm', 'market'] }),
  ...groupGens(GROUPS),
  ...sequenceGens(SEQUENCES),
]
