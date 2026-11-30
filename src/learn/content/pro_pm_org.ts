import { lesson } from '../types'

export const pmLessons = [
  lesson({
    id: 'pm-discovery', subject: 'pm', title: 'Customer discovery and jobs to be done', level: 1, minutes: 4,
    summary: 'Find the real problem before building: interviews, the job behind the purchase, and how to avoid fooling yourself.',
    body: `Most failed products solved a problem nobody had. **Discovery** is the habit of finding out what customers are really trying to get done *before* committing to build.

## Jobs to be done
People don't buy a drill; they "hire" it to make a hole (and really, to hang a shelf). Ask what **progress** the customer is trying to make, in what **situation**, and what they use today.
- The **functional** job: get inventory counted accurately.
- The **emotional** job: not be blamed for the stock-out.
- The **social** job: look competent to the boss.

## Good interviews
- Ask about **past behavior**, not hypotheticals: "Tell me about the last time you..." beats "Would you use...?"
- Listen for **workarounds**: spreadsheets, sticky notes and hacks are signs of an unmet job.
- Talk to **users, buyers and blockers**; in B2B they are different people.
- Don't pitch. Compliments ("I'd totally buy that") are noise; commitments (time, money, an intro) are signal.

! People are bad at predicting their own future behavior but good at describing their past.

## From insight to bets
Frame the problem, list assumptions, and test the **riskiest** one cheaply with a prototype, a landing page or a concierge test. Teresa Torres' **opportunity solution tree** links an outcome to opportunities, solutions and experiments so you don't leap straight to a favorite feature.

## Watch for
**Confirmation bias** (hearing only what supports your idea), **the loudest customer** (one big account steering the roadmap), and **solutionism** (a feature request is a clue to the problem, not the spec).`,
    quiz: [
      ['PM discovery lesson', 1, 'In an interview a customer says “I’d definitely pay for that!” The most reliable next step is to', 'ask for a commitment: a pilot, a deposit or an introduction', ['add it to the roadmap right away', 'raise the price while enthusiasm is high', 'conclude the idea is validated and stop interviewing'], 'Words are cheap.', 'Commitments of time or money are signal; compliments are noise.'],
      ['PM discovery lesson', 1, 'Which interview question gives the most reliable evidence?', '“Tell me about the last time you handled this problem.”', ['“Would you use a tool that did this?”', '“Which features would you want on the roadmap?”', '“How much would you pay for this mockup?”'], 'Past behavior beats predictions.', 'People describe history more accurately than they forecast their future.'],
      ['PM discovery lesson', 2, 'Warehouse staff keep a paper checklist beside a new scanner. For discovery, this is', 'a workaround that points to an unmet job', ['proof the staff need more training', 'noise to ignore, since the scanner works', 'a sign the product has found fit'], 'What are they doing instead?', 'Workarounds show where the product falls short of the real job.'],
      ['PM discovery lesson', 3, 'Your biggest customer demands a custom report feature. Using jobs to be done, your first move is to', 'ask what job the report serves and who else has it', ['build it, since the largest account decides', 'refuse it, since custom work never pays', 'add it to the roadmap and ask for a longer contract'], 'A request is a clue, not a spec.', 'Understanding the job separates a one-off from a pattern, and avoids the loudest-customer trap.'],
    ],
  }),
  lesson({
    id: 'pm-positioning', subject: 'pm', title: 'Segmentation, targeting and positioning', level: 1, minutes: 4,
    summary: 'The classic STP trio: who you serve, who you don’t, and what space you claim in their minds.',
    body: `Markets aren't one blob. **STP** turns a market into a plan: **S**egment, **T**arget, **P**osition.

## Segment
Divide the market into groups with different needs. Common bases: **firmographic** (industry, size), **behavioral** (how and how often they use it), **needs-based** (the job they hire you for), and **demographic**. Needs-based segments are the most useful; demographics are usually the weakest.

## Target
Pick segments where you can win: large enough, reachable, underserved, and a good fit with your strengths. **Saying no** to segments is the hard part. A product for everyone is positioned for no one.

## Position
Positioning is the **space you occupy in the customer's mind** relative to alternatives. A useful template (Geoffrey Moore):

*For [target customer] who [need], our [product] is a [category] that [key benefit]. Unlike [alternative], we [differentiator].*

- Name your **competitive alternative** honestly. For many B2B products the real competitor is a spreadsheet or "do nothing."
- Prove the differentiator with evidence customers can feel.

! If you can't say in one sentence why a specific customer should pick you over the next best option, you don't have positioning yet.

## Marketing mix
The **4 Ps** (product, price, place, promotion) must all say the same thing. A premium rugged device with discount-store distribution sends mixed signals.

## Messaging vs. positioning
Positioning is the strategy; messaging is the words you use for each audience (an IT admin cares about manageability; a store associate about speed).`,
    quiz: [
      ['PM positioning lesson', 1, 'Which basis for segmenting customers usually predicts behavior best?', 'the job or need they are trying to get done', ['the buyer’s age bracket', 'the region of the head office', 'the sales rep’s opinion'], 'What differs in what they value?', 'Needs-based segments predict what people will pay for; demographics are usually weakest.'],
      ['PM positioning lesson', 1, 'A team pitches the same message to hospitals, warehouses and gyms. The core problem is', 'no clear target segment, so the message fits none of them', ['the price is too low', 'there are too few features', 'too many customers want it'], 'Who is it for?', 'A product for everyone is positioned for no one.'],
      ['PM positioning lesson', 2, 'For a B2B inventory tool, the real competitive alternative in a positioning statement is often', 'a spreadsheet, or doing nothing', ['the largest rival’s flagship product', 'a product that does not exist yet', 'the same tool at a higher price'], 'What do customers do today?', 'The status quo is the biggest competitor.'],
      ['PM positioning lesson', 3, 'A rugged, premium-priced scanner is sold through discount electronics chains with heavy coupons. This breaks', 'the fit among the four Ps: place and promotion contradict product and price', ['the SWOT, since weaknesses are missing', 'the balance sheet, since assets exceed debt', 'the org chart, since channels report to sales'], 'Product, price, place, promotion.', 'Mixed signals weaken positioning.'],
    ],
  }),
  lesson({
    id: 'pm-pricing', subject: 'pm', title: 'Pricing: cost, competition and value', level: 2, minutes: 4,
    summary: 'Three ways to set a price, why value beats cost, and the psychology behind tiers and anchors.',
    body: `Price is the **strongest profit lever** most teams underuse: a 1% improvement in price typically beats a 1% improvement in volume or cost.

## Three anchors
- **Cost-plus:** cost times a markup. Easy, but ignores what customers value, so it either leaves money on the table or overshoots.
- **Competitor-based:** price relative to alternatives. A useful reference, not a strategy.
- **Value-based:** price as a share of the **value delivered**. If your scanner saves a warehouse \\$50,000 a year, charging \\$5,000 is easy to defend; charging cost plus 20% is not.

## Structuring the offer
- **Good-better-best tiers** let different segments self-select; the middle tier is often the target.
- The **decoy effect**: a slightly worse option placed near your target makes the target look like a bargain.
- **Anchoring:** the first number sets expectations; show the premium option first.
- **Bundles** raise perceived value and simplify choice; **unbundling** can open a lower entry price.
- Models: **subscription** (predictable revenue), **usage-based** (pay for what you use), **freemium** (free tier drives adoption), **razor and blades** (cheap device, profitable consumables, as in printers and labels).

## Launch strategy
- **Skimming:** high first, lower later; works with a differentiated product and early adopters.
- **Penetration:** low to win share fast; works with network effects or scale economies.

! Discounting is easy to start and hard to stop; it trains customers to wait. Prefer adding value over cutting price.

## Learning your price
Ask **Van Westendorp**-style questions (too cheap, a bargain, getting expensive, too expensive) or run conjoint studies; watch how conversion changes with tests, not just opinions.`,
    quiz: [
      ['PM pricing lesson', 2, 'A device saves each customer about 50,000 dollars a year, yet the team charges cost plus 20 percent. The likely mistake is', 'ignoring value, so it leaves money on the table', ['pricing too high for the market', 'offering too many tiers', 'not discounting enough'], 'What is it worth to them?', 'Value-based pricing captures a share of the benefit delivered.'],
      ['PM pricing lesson', 2, 'A firm adds a mid-size plan priced just below its large plan, and large-plan sales rise. This is', 'the decoy effect', ['price skimming', 'cost-plus pricing', 'channel conflict'], 'The third option changes the comparison.', 'The inferior option makes the target look like a bargain.'],
      ['PM pricing lesson', 3, 'A printer maker sells printers near cost and earns its profit on ink. What is the main risk of that model?', 'cheap third-party ink breaks the profit engine', ['printers become too expensive for any buyer', 'ink demand falls because printers last forever', 'competitors cannot copy the model'], 'Where does the margin sit?', 'Razor-and-blades depends on locking in the consumable; if buyers can substitute it, the subsidy on the device is lost.'],
      ['PM pricing lesson', 3, 'A company discounts every quarter to hit targets. After a year, customers most likely', 'wait for the discount, and list price loses meaning', ['pay list price, since discounts build loyalty', 'buy more at list price, since scarcity returns', 'ignore price entirely'], 'What do buyers learn?', 'Discounting is easy to start and hard to stop; it trains customers to wait.'],
    ],
  }),
  lesson({
    id: 'pm-metrics', subject: 'pm', title: 'Metrics that matter', level: 2, minutes: 4,
    summary: 'North Star metrics, funnels, cohorts, leading versus lagging indicators and the traps of A/B tests.',
    body: `Metrics should change decisions. If a number goes up and nobody acts differently, it's decoration.

## Pick a North Star
A **North Star metric** captures the value customers get and predicts long-term revenue: weekly active teams, items scanned successfully, nights booked. Support it with a few **input metrics** you can actually move.

## Funnels and retention
- **AARRR** ("pirate metrics"): acquisition, activation, retention, referral, revenue. Find the leakiest stage.
- **Retention curves** are the most honest signal: a curve that flattens means a core of users sticks; one that decays to zero means no product-market fit.
- **Cohort analysis** compares groups by start date so growth doesn't hide churn.

## Leading vs. lagging
**Lagging** indicators (revenue, churn) tell you what happened. **Leading** indicators (trial activations, feature adoption, pipeline) predict it. Manage with leading ones, judge with lagging ones.

## Beware
- **Vanity metrics:** total sign-ups, page views.
- **Goodhart's law:** when a measure becomes a target, it stops being a good measure.
- **Survivorship bias:** only looking at users who stayed.

## A/B tests
Randomize, decide your **success metric before** you look, run to a **pre-set sample size**, and don't peek-and-stop. A "statistically significant" lift can still be tiny and not worth shipping, and small samples find false winners.

! Pair every growth metric with a guardrail: if conversion goes up but refunds also go up, you've learned nothing.`,
    quiz: [
      ['PM metrics lesson', 2, 'A retention curve flattens at 40 percent instead of falling to zero. This suggests', 'a core group finds lasting value, a sign of fit in some segment', ['the product has failed', 'marketing is too expensive', 'the sample is too small'], 'Does it keep falling?', 'A flat tail signals product-market fit within a segment.'],
      ['PM metrics lesson', 2, 'Quarterly revenue is best described as', 'a lagging indicator: it reports what already happened', ['a leading indicator: it predicts next quarter', 'a vanity metric, since it ignores profit', 'an input metric a team moves directly'], 'It reports the past.', 'Leading indicators such as activations predict it.'],
      ['PM metrics lesson', 3, 'Sign-ups rose 30 percent but weekly active teams are flat. The best reading is', 'acquisition is up while activation or retention is leaking', ['the product is succeeding, since sign-ups are the North Star', 'the metric is lagging and should be ignored', 'cohort analysis is meaningless here'], 'Where in the AARRR funnel does the number stall?', 'Sign-ups are a vanity metric on their own; activity and retention show whether value is delivered.'],
      ['PM metrics lesson', 3, 'Agents are paid per support ticket closed, and many tickets are closed too early. This is', 'Goodhart’s law: the measure became a target and stopped measuring support', ['survivorship bias: only solved tickets were counted', 'the decoy effect: a worse option helped the target look better', 'the Hawthorne effect: people act differently when watched'], 'The measure turned into a goal.', 'Pair every metric with a guardrail such as reopen rates.'],
    ],
  }),
  lesson({
    id: 'pm-prioritization', subject: 'pm', title: 'Prioritization: saying no well', level: 2, minutes: 4,
    summary: 'RICE, Kano, MoSCoW and opportunity cost: frameworks to decide what to build next and what to leave out.',
    body: `A roadmap is mostly a list of **things you chose not to do**. Frameworks help you argue about the right things.

## RICE
Score = (**Reach** × **Impact** × **Confidence**) ÷ **Effort**. It forces you to estimate how many people it touches, how much it moves the needle, how sure you are, and what it costs. Treat the score as a conversation starter, not a verdict. Low-confidence items are candidates for cheap experiments first.

## Kano model
Features fall into types:
- **Must-haves** (basic): absent, customers are furious; present, no one notices.
- **Performance:** more is better (battery life, speed).
- **Delighters:** unexpected, thrilling, and over time they become expectations.
Invest to clear must-haves, compete on performance, and sprinkle delighters.

## MoSCoW
**Must, Should, Could, Won't** (this time). Useful for scoping a release against a deadline.

## Value vs. effort, and cost of delay
Plot items on value against effort: **quick wins** first, **big bets** deliberately, avoid time sinks. Where timing matters, compare **cost of delay**: what each week of waiting costs.

! Every yes spends **opportunity cost**: the best alternative you give up. Make it explicit in the room.

## Strategy beats scoring
Scoring ranks options; strategy decides which options are even allowed. Tie each item to a goal (OKR) and cut what doesn't serve one.

## Saying no
Be specific, kind and transparent: "Not now, and here's what would change my mind." Keep a visible parking lot.`,
    quiz: [
      ['PM prioritization lesson', 2, 'A feature has huge potential reach but very low confidence. In RICE the best response is', 'run a cheap experiment to raise confidence before spending effort', ['build it immediately, since reach dominates the score', 'drop it permanently, since the score is low', 'double the impact estimate to compensate'], 'What would reduce the uncertainty?', 'Confidence multiplies the score, so low confidence discounts it; effort is the denominator. A cheap experiment raises confidence before you spend the effort.'],
      ['PM prioritization lesson', 2, 'In the Kano model, a missing must-have feature causes', 'strong dissatisfaction, while its presence barely registers', ['delight when present, mild annoyance when absent', 'no reaction either way, since it is basic', 'a higher willingness to pay'], 'Think of brakes in a car.', 'Basics are taken for granted until absent.'],
      ['PM prioritization lesson', 2, 'Two features score alike in RICE, but one saves a seasonal revenue window that closes in six weeks. Which idea breaks the tie?', 'cost of delay: what each week of waiting costs', ['MoSCoW: label both as Could', 'Kano: delighters always come first', 'span of control: limit the team’s size'], 'When does the value expire?', 'Cost of delay captures timing, which RICE ignores.'],
      ['PM prioritization lesson', 3, 'A roadmap committee adds a requested feature without removing anything, though the team is at capacity. Opportunity cost says', 'something planned will slip or quality will drop, and that trade should be named', ['nothing, since the work is free once agreed', 'the new feature is necessarily more valuable', 'the team’s capacity will rise to meet it'], 'What are we giving up?', 'Every yes spends the best alternative given up; make it explicit in the room.'],
    ],
  }),
  lesson({
    id: 'pm-adoption', subject: 'pm', title: 'Adoption, the chasm and the product life cycle', level: 2, minutes: 4,
    summary: 'Why enthusiasts differ from pragmatists, and how markets and products age.',
    body: `New technologies spread through **groups with different temperaments**. Everett Rogers' adoption curve names them: **innovators** (about 2.5%), **early adopters** (13.5%), **early majority** (34%), **late majority** (34%) and **laggards** (16%).

## The chasm
Geoffrey Moore's insight: between early adopters and the early majority lies a **chasm**.
- **Early adopters** buy a vision and tolerate rough edges.
- The **early majority** are pragmatists: they want proven results, references from people like them, support, and a **complete "whole product"**.

To cross, pick **one beachhead niche**, solve its entire problem (integrations, training, support) and win references there. Then expand, as in a bowling alley, one pin at a time.

## Life cycle
Products and categories move through **introduction → growth → maturity → decline**.
- **Introduction:** build awareness; losses are normal.
- **Growth:** scale, fight for share, add features.
- **Maturity:** defend share, cut costs, segment; profits peak.
- **Decline:** harvest, find new uses or exit.

## Managing across the cycle
The **BCG matrix** maps a portfolio: **stars** (high growth, high share), **cash cows** (low growth, high share), **question marks** and **dogs**. Fund the future with cash from the present.

! A life cycle isn't destiny: smart firms reinvent products (new segments, new use cases) to start a new curve.

## Disruption
Clayton Christensen: simple, cheaper offerings start at the low end or in a new market, improve, and eventually take the mainstream from incumbents who kept serving their best customers.`,
    quiz: [
      ['PM adoption lesson', 2, 'To cross the chasm, Moore recommends first dominating', 'one niche with a complete solution', ['every segment at once with a basic product', 'the lowest price tier of the market', 'the largest rival’s existing customers'], 'Pragmatists want references.', 'A focused niche creates proof for the mainstream.'],
      ['PM adoption lesson', 2, 'Compared with early adopters, the early majority mainly want', 'proven results, references and a complete whole product', ['the newest technology available', 'maximum customization of every feature', 'the lowest price on the market'], 'They are pragmatists.', 'Risk reduction beats novelty.'],
      ['PM adoption lesson', 3, 'A BCG matrix shows a product with 40 percent market share in a market growing 2 percent a year. It is a', 'cash cow: steady cash that funds stars and question marks', ['star: high growth that needs heavy investment', 'question mark: low share in a fast market', 'dog: low share in a slow market'], 'High share, slow growth.', 'Mature leaders earn cash that is invested elsewhere.'],
      ['PM adoption lesson', 3, 'A cheap, simple tool wins small customers incumbents ignore and then improves every year. Christensen would call this', 'disruption from the low end', ['sustaining innovation by the leader', 'a blue-ocean launch by the incumbent', 'penetration pricing by the leader'], 'Why do incumbents miss it?', 'The offering looks “not good enough” until it is.'],
    ],
  }),
  lesson({
    id: 'pm-gtm', subject: 'pm', title: 'Go-to-market: channels, motions and launch', level: 2, minutes: 4,
    summary: 'Direct vs. partner channels, sales motions, and how a launch plan ties it together (with a nod to hardware and channel partners).',
    body: `A great product still needs a **go-to-market (GTM)** plan: who buys, how they find you, how they buy, and who delivers and supports.

## Choosing channels
- **Direct sales:** high-touch, high-price deals; you own the relationship and the data.
- **Channel partners** (distributors, resellers, system integrators): reach, local presence and services you can't build yourself. Hardware vendors rely on them heavily. Trade-offs: margin shared, less customer visibility, **channel conflict** if you also sell direct.
- **Online / self-serve:** low-touch, fast, good for lower prices and product-led growth.
- **OEM / ecosystem partners:** embed in someone else's product.

## Sales motions
- **Product-led:** try-and-buy, expansion through usage.
- **Sales-led:** demos, pilots, procurement.
- **Land and expand:** a small first deployment, then growth account by account.

## Hardware and solutions specifics
- Buying cycles are longer: **pilots**, certifications, integration with existing systems, and total cost of ownership (device life, support, software, services).
- **Solutions** (device + software + services) beat boxes: sell the outcome (accuracy, speed, visibility), not the specification sheet.

## Launch plan
1. **Who** (segment) and **what problem**; 2. **message and proof** (case studies, pilots); 3. **pricing and packaging**; 4. **enablement** for sales and partners; 5. **channels and timing**; 6. **success metrics** and feedback loops.

! A launch is the start of learning, not the end of building. Track activation and early retention, not just announcements.`,
    quiz: [
      ['PM go-to-market lesson', 2, 'A hardware maker starts selling online at prices below its resellers’. The main risk is', 'channel conflict that drives partners to stop promoting it', ['too little demand online', 'a higher customer acquisition cost for resellers only', 'a lower North Star metric'], 'Whose customers are they?', 'Partners lose margin and visibility and may drop the product.'],
      ['PM go-to-market lesson', 2, 'One warehouse deploys first, then the customer rolls out company-wide over a year. This is', 'a land-and-expand motion', ['penetration pricing', 'a decoy strategy', 'price skimming'], 'Start small, then grow.', 'Usage and trust drive expansion.'],
      ['PM go-to-market lesson', 3, 'Why do buyers of rugged devices often prefer a solution to a box?', 'they buy outcomes such as accuracy and speed, which software and services complete', ['solutions are always cheaper than devices', 'devices never need any software', 'boxes cannot be sold through channels'], 'What job are they hiring it for?', 'Outcomes, not specifications, justify the purchase.'],
      ['PM go-to-market lesson', 3, 'A launch plan has strong messaging but no training for resellers. The likeliest result is', 'partners cannot explain the value, so the field does not carry the message', ['resellers discover the value by themselves', 'sales rise because demand is pre-created', 'channel conflict disappears'], 'Who has to carry the message?', 'Enablement turns strategy into action.'],
    ],
  }),
  lesson({
    id: 'pm-platforms', subject: 'pm', title: 'Platforms, network effects and moats', level: 3, minutes: 4,
    summary: 'How some products get stronger as they grow, and what actually defends a business.',
    body: `Some businesses get **better as they grow**. That feedback loop is what people mean by a platform effect.

## Types of network effects
- **Direct:** each user makes it more valuable to others (messaging).
- **Two-sided (marketplaces):** more buyers attract sellers and vice versa. The **cold-start problem** is solved by seeding one side, going narrow, or subsidizing.
- **Data network effects:** more usage improves the product through data (recommendations, fraud detection).
- **Ecosystem effects:** complements (apps, accessories, integrations) lock in users.

## Platforms vs. products
A platform lets others build on it through APIs, marketplaces and standards; the value comes from **complements**. Success needs clear rules, fair economics for partners and **governance**, or partners leave.

## What a moat really is
A moat is a **durable, hard-to-copy advantage**:
- **Switching costs** (data, workflows, retraining).
- **Network effects.**
- **Scale economies** and **cost advantages.**
- **Intangibles:** brands, patents, regulatory licenses.
- **Process and cultural knowledge** that competitors can't reproduce.

! A feature is not a moat: anything a rival can ship in a quarter will be copied.

## Multi-homing and disintermediation
If users or sellers can easily use several platforms (**multi-homing**), network effects weaken. Watch for partners who go direct, and for **commoditization** of your complements.

## Strategic questions
What gets better with each customer? What would take a rival years, not months, to replicate? Where could we be disintermediated?`,
    quiz: [
      ['PM platforms lesson', 2, 'A new marketplace has no sellers and no buyers. A standard way to start is to', 'seed one side in one narrow niche first', ['launch in every city at once to build buzz', 'make both sides free and wait for growth', 'copy the largest marketplace feature for feature'], 'The cold-start problem.', 'Concentrating supply or demand makes the first side valuable.'],
      ['PM platforms lesson', 2, 'Which advantage is most likely to be a durable moat?', 'high switching costs combined with a network effect', ['a feature a rival can build in a quarter', 'a larger advertising budget', 'a nicer logo and tagline'], 'Hard to replicate.', 'Customers and partners are locked in by use.'],
      ['PM platforms lesson', 3, 'Drivers work for several ride apps at once and riders compare them. What weakens the apps’ network effects?', 'multi-homing: loyalty to any one network is low', ['data effects: more rides always improve the product', 'switching costs: leaving any one app is expensive', 'ecosystem lock-in from third-party accessories'], 'How hard is it to use a rival too?', 'When participants can easily use several platforms, no one network locks them in.'],
      ['PM platforms lesson', 3, 'A navigation app predicts traffic better as more drivers use it. This is', 'a data network effect: usage generates data that improves the product', ['a direct effect: each user messages other users', 'a two-sided effect: drivers attract sellers', 'an ecosystem effect: accessories lock in users'], 'The product learns from users.', 'More use produces more data, which improves predictions for everyone.'],
    ],
  }),
]

export const orgLessons = [
  lesson({
    id: 'org-teams', subject: 'org', title: 'How teams form, storm and perform', level: 1, minutes: 4,
    summary: 'Tuckman’s stages, what real teams need, and why “just add a team” is not a plan.',
    body: `A group of people is not yet a **team**. A team has a shared goal, interdependent roles and mutual accountability.

## Tuckman's stages
- **Forming:** polite, uncertain; people look to the leader.
- **Storming:** conflict over roles, methods and power. Uncomfortable but normal.
- **Norming:** working agreements, trust and cohesion grow.
- **Performing:** high autonomy and results.
- **Adjourning:** wrapping up, recognizing contributions.
New members or goals can send a team back to storming.

! Skipping storming rarely works; **managing** it does: clarify roles, decision rights and norms early.

## What makes teams effective
Research from Google's Project Aristotle found the top factor was **psychological safety**, followed by **dependability**, **structure and clarity**, **meaning**, and **impact**. Hackman added a compelling direction, a strong structure, a supportive context and expert coaching.

## Size and structure
- **Two-pizza teams** (about 5 to 9 people) minimize coordination overhead.
- Communication paths grow roughly as $n(n-1)/2$, so every added person adds coordination cost.
- **Cross-functional** teams (design, engineering, product) ship faster than hand-off chains.
- **Dunbar's number** (~150) is about relationships, not team design, but it explains why large organizations need layers and shared culture.

## Common failure modes
**Social loafing** (diffuse accountability), **unclear decision rights**, **hero culture**, and **meetings that are really status reports**.

## What leaders can do
Set a clear purpose, make roles explicit (a **RACI** helps), protect time for retrospectives, and model asking for help.`,
    quiz: [
      ['Org teams lesson', 1, 'A new team argues openly about who decides what. According to Tuckman this is', 'storming, normal and handled by clarifying roles and norms', ['performing, since debate means high autonomy', 'adjourning, since the group is ending', 'a sign the team should be disbanded'], 'Conflict over roles.', 'Skipping storming rarely works; managing it does.'],
      ['Org teams lesson', 1, 'Google’s Project Aristotle found the strongest predictor of team effectiveness was', 'psychological safety', ['the highest average IQ', 'having a charismatic manager', 'a larger team with more skills'], 'Can people speak up?', 'Members who feel safe share ideas and errors.'],
      ['Org teams lesson', 2, 'Communication paths in a team of n people number n times (n minus 1) over 2. A team grows from 5 to 10 people. Pairs go from', '10 to 45', ['10 to 20', '5 to 10', '10 to 90'], 'Compute both.', '5 times 4 over 2 is 10; 10 times 9 over 2 is 45.'],
      ['Org teams lesson', 3, 'Two members each assume the other approves decisions, and nothing gets decided. A RACI chart helps by', 'naming one accountable owner for each decision', ['setting each person’s salary band', 'choosing the technology stack', 'replacing the team’s meetings'], 'Who is accountable?', 'Clear decision rights reduce storming and social loafing.'],
    ],
  }),
  lesson({
    id: 'org-safety', subject: 'org', title: 'Psychological safety and speaking up', level: 1, minutes: 3,
    summary: 'Why the best teams report more mistakes, and how leaders create the conditions for candor.',
    body: `Amy Edmondson, studying hospital teams, found something surprising: **the best teams reported more errors**. They weren't making more mistakes; they felt safe talking about them.

## What it is
**Psychological safety** is the shared belief that the team is safe for **interpersonal risk-taking**: asking questions, admitting mistakes, disagreeing, offering half-baked ideas. It is **not** about being nice or lowering standards.

! High safety plus high standards is the sweet spot ("learning zone"). Safety without standards is a "comfort zone"; standards without safety is an "anxiety zone."

## Why it matters
Problems surface early; people learn faster; diverse views get heard; and **groupthink** is harder to sustain. In complex work (software, healthcare, aviation) the cost of silence is enormous: crew resource management in aviation exists because junior crew once stayed quiet while captains erred.

## What leaders do
1. **Frame the work** as learning, not execution: "We have never done this, so we will be surprised."
2. **Invite input** explicitly: "What am I missing?" and call on quieter voices.
3. **Respond productively** to bad news: thank people, then work the problem. The first reaction teaches everyone what is safe.
4. **Model fallibility:** share your own mistakes first.
5. Run **blameless post-mortems** that look at systems, not culprits.

## Watch for
A silent room is not agreement. Look for signals: few questions, the same voices, bad news arriving late, decisions being relitigated in hallways.`,
    quiz: [
      ['Org safety lesson', 1, 'Edmondson’s hospital study surprised people because the best teams', 'reported more errors, since they felt safe to do so', ['made far more errors than the others', 'had no errors at all', 'hid errors better than the others'], 'Reporting versus making.', 'Safety made mistakes visible, which enabled learning.'],
      ['Org safety lesson', 1, 'A VP asks “any objections?” and the room goes silent. The best interpretation is', 'silence may reflect low safety, not agreement', ['everyone agrees with the plan', 'the plan is flawless', 'the meeting should close at once'], 'What is the cost of speaking up?', 'Invite input differently, such as written first or one-on-one.'],
      ['Org safety lesson', 2, 'An engineer reports a bug she caused. The leader says “thanks for telling me; let’s fix it.” This mainly', 'teaches the team that surfacing problems is safe', ['encourages people to make more mistakes', 'lowers the team’s standards', 'removes individual accountability'], 'The first reaction sets the norm.', 'People repeat what is rewarded.'],
      ['Org safety lesson', 3, 'A team is demanding but has little trust, so people hide problems and avoid risk. In Edmondson’s grid this is', 'the anxiety zone', ['the learning zone', 'the comfort zone', 'the apathy zone'], 'Pressure without trust.', 'The learning zone needs both high standards and high safety.'],
    ],
  }),
  lesson({
    id: 'org-wisdom', subject: 'org', title: 'The wisdom of crowds, and when teams get dumber', level: 2, minutes: 4,
    summary: 'Surowiecki’s four conditions, information cascades, groupthink, and how to get better group decisions.',
    body: `In 1906 Francis Galton found that the **average** of 800 people's guesses of an ox's weight was within about 1% of the truth: closer than most experts. James Surowiecki's *The Wisdom of Crowds* explains when this works.

## Four conditions for a wise crowd
1. **Diversity of opinion:** different information and perspectives.
2. **Independence:** people's judgments aren't swayed by others.
3. **Decentralization:** people draw on local knowledge.
4. **Aggregation:** a way to turn many judgments into one decision (averaging, markets, voting).

## How crowds fail
- **Information cascades:** people copy earlier choices and discard their own evidence.
- **Groupthink** (Janis): a cohesive group's desire for harmony overrides realistic appraisal, producing illusions of unanimity and self-censorship. The Bay of Pigs invasion is a classic case.
- **Anchoring by the first speaker** or the highest-paid person's opinion (**HiPPO**).
- **Homogeneous teams:** the same background means the same blind spots.

! Independence is the first thing teams destroy: they discuss before anyone has written down an opinion.

## Better group decisions
- **Write first, then talk:** collect independent estimates, then discuss.
- Use a **devil's advocate** or **red team**, and a **pre-mortem**.
- Hear the **most junior person first**.
- Aggregate: average forecasts, use **prediction markets** or structured methods like the **Delphi technique**.
- Match the method to the stakes: reversible decisions fast and decentralized; irreversible ones slower and more deliberate.

## Teams vs. crowds
Teams add **collaboration** (coordination, shared context) but lose independence; the best designs get both: independent thinking first, collaborative synthesis second.`,
    quiz: [
      ['Org wisdom lesson', 2, 'Which is NOT one of Surowiecki’s conditions for a wise crowd?', 'a consensus reached up front', ['diversity of opinion', 'independence of judgment', 'a way to aggregate judgments'], 'What harms independence?', 'Early consensus is a failure mode.'],
      ['Org wisdom lesson', 2, 'To preserve independence in a planning meeting, the best approach is to', 'have everyone write estimates before anyone speaks', ['let the senior person set the tone first', 'poll the room by show of hands', 'skip estimates and discuss freely'], 'Silence first, talk second.', 'Early anchoring ruins independent estimates.'],
      ['Org wisdom lesson', 3, 'Four reviewers each see earlier reviewers approve a design and all approve despite private doubts. This is', 'an information cascade', ['wise-crowd aggregation', 'the Hawthorne effect', 'diversification'], 'People copy the crowd.', 'Private information is discarded.'],
      ['Org wisdom lesson', 3, 'Ten people privately estimate a project’s duration; their average is 14 weeks, while the manager’s first guess was 8. Why average first?', 'independent errors tend to cancel, so the average beats most individuals', ['managers’ guesses are always biased low', 'averaging removes all uncertainty', 'it saves time in meetings'], 'Galton’s ox.', 'When judgments are independent and diverse, errors point in different directions and offset.'],
    ],
  }),
  lesson({
    id: 'org-motivation', subject: 'org', title: 'What motivates people at work', level: 2, minutes: 4,
    summary: 'Maslow, Herzberg, Theory X and Y, self-determination and Pink’s autonomy–mastery–purpose.',
    body: `Why do some people bring energy to work and others coast? Several classic theories give complementary answers.

## Maslow's hierarchy
Needs rise from **physiological** to **safety**, **belonging**, **esteem** and **self-actualization**. Useful as an intuition (people can't focus on growth while worried about survival), but the strict ordering is weakly supported.

## Herzberg's two-factor theory
- **Hygiene factors** (pay, conditions, policies, job security) prevent dissatisfaction but don't motivate.
- **Motivators** (achievement, recognition, meaningful work, growth, responsibility) create engagement.
! Fixing hygiene removes grievances; it does not create enthusiasm.

## McGregor's Theory X and Theory Y
**Theory X** managers assume people dislike work and need control; **Theory Y** managers assume people seek responsibility and can direct themselves. Beliefs tend to become **self-fulfilling**.

## Self-determination theory and Pink's Drive
People are intrinsically motivated by **autonomy**, **competence** (mastery) and **relatedness**. Dan Pink distilled it for knowledge work: **autonomy, mastery, purpose**. For creative work, large **extrinsic rewards** can **crowd out** intrinsic motivation, though fair pay removes money as an issue.

## Expectancy theory (Vroom)
Motivation = the belief that effort leads to performance (**expectancy**) × performance leads to a reward (**instrumentality**) × the reward is valued (**valence**). If any link is zero, motivation collapses.

## Practical moves
Provide clear goals, meaningful feedback, real choice over how to work, a path to improve, and a reason the work matters. Pay fairly and move on.`,
    quiz: [
      ['Org motivation lesson', 2, 'According to Herzberg, a company-wide raise will most likely', 'reduce dissatisfaction without raising motivation', ['raise engagement for years', 'lower satisfaction by changing expectations', 'make people choose harder problems'], 'Pay is a hygiene factor.', 'Motivators are achievement, recognition and growth.'],
      ['Org motivation lesson', 2, 'A manager assumes people avoid work and checks every task. This is', 'Theory X, which tends to create the behavior it expects', ['Theory Y, since it assumes responsibility', 'servant leadership, since it supports staff', 'self-determination theory, since it builds autonomy'], 'What are the assumptions?', 'Beliefs about people tend to become self-fulfilling.'],
      ['Org motivation lesson', 3, 'A salesperson believes quota is reachable but that bonuses go to favorites. In Vroom’s theory motivation falls because', 'instrumentality is low: performance does not lead to reward', ['expectancy is low: effort does not lead to performance', 'valence is low: she does not value the bonus', 'hygiene factors are missing'], 'Which link in the chain is broken?', 'Motivation is expectancy times instrumentality times valence; any zero collapses it.'],
      ['Org motivation lesson', 3, 'A company adds large cash prizes for creative ideas, and idea quality drops. Which concept explains this?', 'extrinsic rewards can crowd out intrinsic motivation', ['hygiene factors prevent dissatisfaction', 'pay is the main motivator of knowledge work', 'Theory X raises voluntary effort'], 'Autonomy, mastery, purpose.', 'For creative work, big external rewards can reduce interest in the task itself.'],
    ],
  }),
  lesson({
    id: 'org-leadership', subject: 'org', title: 'Leadership styles and situational thinking', level: 2, minutes: 4,
    summary: 'Transformational, transactional and servant leadership, plus matching style to the situation.',
    body: `There isn't one best leadership style. The skill is **diagnosing the situation** and flexing.

## Common styles
- **Transactional:** clear expectations, rewards for meeting them, corrective action otherwise. Good for stability, routine and compliance.
- **Transformational:** inspires through a **vision**, models values, challenges people intellectually, and attends to individuals. Strong for change and innovation.
- **Servant:** the leader's first job is to serve and develop the team, removing obstacles.
- **Autocratic / democratic / laissez-faire** (Lewin): who decides; each fits different conditions.

## Situational leadership (Hersey–Blanchard)
Adjust to each person's **competence and commitment** on a *given task*:
- **Directing:** new and keen but unskilled: give clear instructions.
- **Coaching:** some skill, wavering confidence: explain and encourage.
- **Supporting:** skilled but unsure: listen, facilitate.
- **Delegating:** skilled and committed: hand it over.
! The same person can need directing on one task and delegating on another.

## Authority vs. influence
In matrix and cross-functional roles (product management is the classic one), you lead **without authority**: through clarity, evidence, relationships, shared goals and credit-sharing.

## Good leadership habits
Set direction, create clarity of roles, give specific feedback, ask better questions than you answer, develop successors, and be consistent between words and actions.

## Pitfalls
**Micromanagement** (unwarranted directing), **abdication** (delegating without support), and **mismatched speed**: coaching an expert like a novice, or delegating to a novice like an expert.`,
    quiz: [
      ['Org leadership lesson', 2, 'A new hire is eager but has never done the task. Situational leadership suggests', 'directing: clear instructions and close guidance', ['delegating: full freedom and no check-ins', 'supporting: listen and let her decide', 'coaching: encouragement without instruction'], 'High commitment, low competence.', 'Experience and confidence determine the right style.'],
      ['Org leadership lesson', 2, 'A leader inspires with a vision of why change matters and develops each person individually. This is', 'transformational leadership', ['transactional leadership', 'laissez-faire leadership', 'Theory X management'], 'Vision and development.', 'Contrast with reward-and-correction.'],
      ['Org leadership lesson', 3, 'A product manager needs engineering to move a date but has no formal authority. The most durable approach is', 'evidence, clear goals and relationships that earn commitment', ['escalating to the VP at the first disagreement', 'withholding roadmap details to keep control', 'controlling the budget to force a decision'], 'Lead without authority.', 'Influence replaces command.'],
      ['Org leadership lesson', 3, 'A leader hands a critical, unfamiliar task to a junior engineer with no support and disappears. This is', 'abdication: delegation needs capability and support', ['servant leadership: removing obstacles for the team', 'coaching: explaining and encouraging throughout', 'empowerment: trusting people with stretch work'], 'Match style to competence.', 'Delegating to a novice like an expert is a classic pitfall.'],
    ],
  }),
  lesson({
    id: 'org-decisions', subject: 'org', title: 'Decisions, biases and thinking clearly', level: 2, minutes: 4,
    summary: 'Common cognitive traps and practical tools: pre-mortems, reversibility, base rates and OODA.',
    body: `Smart people make predictable errors. Knowing the patterns helps, but **process** helps more than willpower.

## Frequent biases
- **Confirmation bias:** seeking evidence that agrees with you.
- **Anchoring:** over-weighting the first number.
- **Sunk-cost fallacy / escalation of commitment:** continuing because of past investment.
- **Overconfidence and the planning fallacy:** projects take longer than planned; use the **outside view** (how long do similar projects take?).
- **Availability:** judging by vivid examples instead of base rates.
- **Survivorship bias:** studying only winners.
- **Fundamental attribution error:** blaming character for others' mistakes, circumstance for your own.
- **Dunning–Kruger:** low skill with high confidence (popular, but the effect is contested).

! You can't remove biases by knowing them; you design decisions so that they can't dominate.

## Practical tools
- **Pre-mortem:** assume the plan failed; list reasons.
- **Reversible vs. irreversible** (Bezos's "one-way and two-way doors"): decide reversible ones quickly, deliberate on irreversible ones.
- **Decision journals:** record your reasoning and later compare with outcomes.
- **Base rates first**, then adjust for specifics.
- **Disagree and commit:** debate hard, then everyone executes.
- **OODA loop** (observe, orient, decide, act): the side that cycles faster wins in fast-changing situations.
- **Separate the decision from the outcome**: a good decision can fail and a bad one can get lucky.

## Hanlon's razor and Chesterton's fence
Don't attribute to malice what stupidity explains; don't remove a rule before you know why it exists.`,
    quiz: [
      ['Org decisions lesson', 2, 'A plan says six weeks; similar past projects took ten. The best remedy is', 'the outside view: use how similar projects actually went', ['trust the team’s enthusiasm and keep six', 'add optimism buffers to the best case', 'shorten the plan to create urgency'], 'Base rates.', 'This counters the planning fallacy.'],
      ['Org decisions lesson', 2, 'A reversible, low-stakes decision should usually be made', 'quickly, by one person or a small group', ['slowly, by a large committee', 'only after a full pre-mortem', 'by deferring until all the data arrive'], 'Two-way door.', 'Speed matters more than perfection.'],
      ['Org decisions lesson', 3, 'A launch used the best information available and still failed because of a freak event. The team should conclude that', 'the decision may have been good; judge process separately from outcome', ['the decision was bad because the outcome was bad', 'launches should be avoided altogether', 'planning is pointless and should be skipped'], 'Results are noisy.', 'Judge by the information and reasoning at the time.'],
      ['Org decisions lesson', 3, 'A team keeps funding a failing project because “we have already spent so much.” The better question is', 'what future costs and benefits remain from here?', ['how can we recover the money already spent?', 'who approved the original budget?', 'how much more optimism can the plan absorb?'], 'Past spending cannot be recovered.', 'Only the future matters for the next decision.'],
    ],
  }),
  lesson({
    id: 'org-negotiation', subject: 'org', title: 'Negotiation: interests, BATNA and creating value', level: 2, minutes: 4,
    summary: 'The principled-negotiation toolkit from *Getting to Yes*, plus cross-cultural wrinkles.',
    body: `Negotiation is a decision process between parties with **partly shared and partly conflicting interests**. Skilled negotiators expand the pie before dividing it.

## Positions vs. interests
A **position** is what someone says they want ("a 10% discount"); an **interest** is why ("I need to show my boss a win"). Dig for interests: they often allow trades that positions block (faster payment, a multi-year term, a reference).

## BATNA and reservation points
Your **BATNA** is your best alternative to a negotiated agreement; it defines your power. Improve it before you negotiate and estimate theirs. The **reservation point** is your walk-away value; the **ZOPA** (zone of possible agreement) exists when the parties' reservation points overlap.

## Creating value
- Look for **different priorities** (I value speed, you value price) and trade across them.
- **Package multiple issues** instead of negotiating one at a time.
- **Contingent agreements** bridge disagreements about the future ("if volume exceeds X, price drops").
! Splitting the difference on one issue is usually inferior to a package that trades what each side values differently.

## Tactics and traps
- **Anchoring:** the first credible number pulls the outcome; consider making the first offer when you have good information.
- **Silence** is a powerful tool; so is "What would it take?"
- Avoid **escalation** and **winner's curse** feelings; separate the people from the problem.

## Across cultures
Relationship-building before price (much of Asia, Middle East, Latin America), indirect refusals, and different views of time and hierarchy change how offers are signaled. Learn the local rhythm before reading silence or "that would be difficult."`,
    quiz: [
      ['Org negotiation lesson', 2, 'A supplier demands a 10 percent discount because “my boss wants a win.” The underlying interest is', 'looking successful to the boss, which other terms can satisfy', ['the exact price, which cannot change', 'ending the deal without saying so', 'a higher margin for its own sake'], 'Why do they want it?', 'Different terms can satisfy the same interest.'],
      ['Org negotiation lesson', 2, 'The best way to raise your negotiating power before the meeting is to', 'improve your BATNA by developing real alternatives', ['raise your opening demand and stay silent', 'conceal every alternative you have', 'delay the deal until they are desperate'], 'What else could you do?', 'A strong alternative lets you say no.'],
      ['Org negotiation lesson', 3, 'A buyer will pay at most 100 and a seller will accept at least 90. The ZOPA is', '90 to 100, so a deal is possible', ['none, since the numbers differ', '100 to 110, above the buyer’s limit', 'only the single price 95'], 'Do the reservation points overlap?', 'Any price within the overlap benefits both.'],
      ['Org negotiation lesson', 3, 'You value speed and the vendor values a long contract. The best move is to', 'package the issues: faster delivery in exchange for a longer term', ['split the difference on price only', 'negotiate one issue at a time', 'refuse concessions to look strong'], 'Create value before dividing it.', 'Differences in priorities create joint gains.'],
    ],
  }),
  lesson({
    id: 'org-design', subject: 'org', title: 'Org design: Conway, Brooks and the shape of work', level: 2, minutes: 4,
    summary: 'Why systems mirror org charts, why adding people can slow work, and how structure shapes behavior.',
    body: `Organizational structure quietly decides what's easy and what's hard.

## Conway's law
> Organizations that design systems "are constrained to produce designs which are copies of the communication structures of these organizations." (Melvin Conway, 1968)

If four teams build a compiler, you'll get a four-pass compiler. Use the **inverse Conway maneuver**: design the **teams** you need to get the architecture you want. A component with a clear owner and stable interface wants a team around it.

## Brooks's law
> "Adding manpower to a late software project makes it later."

New people need onboarding, and every added person raises communication overhead. The classic remedy is to cut **scope**, not add heads. Brooks also observed that **nine women can't make a baby in one month**: some work is sequential.

## Spans, layers and structures
- **Span of control:** how many people report to one manager (typically 5 to 10).
- **Functional** structures optimize expertise; **divisional** ones optimize markets or products; **matrix** structures serve both at the price of dual reporting and slower decisions.
- **Autonomy plus alignment:** teams need clear goals, then freedom on method. Spotify-style "squads" and Amazon's "two-pizza teams" are attempts at it.

! Structure follows strategy, and then strategy follows structure. Every reorg trades one set of problems for another.

## Culture and incentives
Culture is "how things get done when no one is watching." People do what is **rewarded**: if you reward heroics, you get fires; if you reward only individual output, you get little collaboration. Fix the incentives before the posters.

## Coordination mechanisms
Mutual adjustment (talking), direct supervision, standardized processes, standardized outputs, and shared skills. Small teams use the first; large ones need the rest.`,
    quiz: [
      ['Org design lesson', 2, 'A product has four modules with awkward seams that match four teams who rarely talk. This illustrates', 'Conway’s law', ['Brooks’s law', 'Parkinson’s law', 'the Peter principle'], 'The system mirrors communication paths.', 'Redesign the teams to change the system.'],
      ['Org design lesson', 2, 'A software project is late. Brooks’s law predicts that adding many engineers will most likely', 'make it later through onboarding and communication overhead', ['finish it sooner by sharing the work', 'have no effect, since work is divisible', 'cut the scope automatically'], 'Overhead rises.', 'Reduce scope instead.'],
      ['Org design lesson', 3, 'You want a modular architecture with clear interfaces. The inverse Conway maneuver says to', 'organize small teams around the components you want', ['hire more engineers first', 'merge all teams into one', 'remove managers to flatten the structure'], 'Change the org to change the system.', 'Teams should mirror the target design.'],
      ['Org design lesson', 3, 'A matrix organization gives engineers a functional boss and a product boss. Its typical cost is', 'dual reporting and slower, more contested decisions', ['no accountability for anyone', 'no way to share expertise', 'a completely flat hierarchy'], 'Two bosses.', 'It buys flexibility with complexity.'],
    ],
  }),
]
