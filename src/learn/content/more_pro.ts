import { lesson } from '../types'

export const moreProLessons = [
  lesson({
    id: 'pm-experiments', subject: 'pm', title: 'Experiments and statistics for product decisions', level: 3, minutes: 5,
    summary: 'How to run an A/B test you can trust: hypotheses, sample size, significance, and the traps that produce false winners.',
    body: `A good experiment turns an opinion into evidence. A bad one produces a confident wrong answer.

## Design before you look
- Write the **hypothesis** and the **single success metric** first ("the new onboarding raises week-one activation").
- Choose a **guardrail metric** that must not get worse (refunds, support tickets, latency).
- Randomize users, not sessions, and run both versions at the same time.

## How many people?
The smaller the effect you want to detect, the more users you need, roughly **four times the sample for half the effect**. Decide the sample size (or duration) in advance and don't stop the moment the variant looks ahead.

## What "significant" means
A **p-value** is the chance of seeing a difference at least this big **if there were really no effect**. A p-value of 0.03 doesn't mean "97% chance it works"; it means such a result would be unusual under no effect. Confidence intervals are more useful: they show the plausible **size** of the effect.

! Statistical significance is not business significance: a tiny lift on a huge audience can be "significant" and still not worth shipping.

## Common traps
- **Peeking:** checking daily and stopping early inflates false positives.
- **Many metrics:** test twenty metrics and one will look significant by chance; call your primary metric first.
- **Novelty effects:** users click anything new at first; run long enough for behavior to settle.
- **Segment fishing:** slicing until a subgroup "wins" is exploration, not proof; follow up with a new test.
- **Interference:** in marketplaces and networks, one group's treatment can affect the other's results.

## When you can't test
Small user bases, long sales cycles and hardware launches rarely allow clean A/B tests. Use pilots, before-and-after comparisons with care, customer interviews and leading indicators, and be honest about the uncertainty.`,
    quiz: [
      ['PM experiments lesson', 2, 'A p-value of 0.03 means', 'results this extreme would be unusual if there were no real effect', ['there is a 97 percent chance the variant works', 'the variant improves revenue by 3 percent', 'the test is guaranteed to replicate'], 'It is about the data under “no effect.”', 'It is not the probability the hypothesis is true.'],
      ['PM experiments lesson', 2, 'To detect an effect half as large, you need roughly', 'four times as many users', ['the same number of users', 'twice as many users', 'half as many users'], 'Sample size scales with one over the effect squared.', 'Small effects are expensive to confirm.'],
      ['PM experiments lesson', 3, 'A team checks its test every morning and stops the day the variant leads. The main problem is', 'peeking inflates the chance of a false winner', ['too few metrics are tracked', 'users were randomized by account', 'both versions ran at the same time'], 'What was decided in advance?', 'Early stopping on a noisy lead produces false positives; fix the sample size first.'],
      ['PM experiments lesson', 3, 'You test twenty metrics and one shows a “significant” gain. The right reaction is', 'treat it as a hypothesis to retest, since chance gives about one in twenty', ['ship the change, since it won', 'discard all the other metrics as noise', 'declare the test perfect'], 'How many chances did luck get?', 'Multiple comparisons create false winners; confirm with a fresh test.'],
    ],
  }),
  lesson({
    id: 'strat-game-theory', subject: 'strategy', title: 'Game theory for pricing and competition', level: 3, minutes: 5,
    summary: 'Why price wars happen, what signaling and commitment do, and how to avoid races to the bottom.',
    body: `Strategy is a **game**: your best move depends on what rivals do, and theirs on you.

## The pricing dilemma
Two firms can each charge a high or low price. If both stay high, both earn well. But each does better by undercutting whatever the other does, so both cut, and both earn less. This is a **prisoner's dilemma**, and it is why price wars are common and why they are so costly.

! The "Nash equilibrium" is where neither side gains by changing alone; it need not be the best outcome for anyone.

## Why it doesn't always collapse
- **Repeated play:** when firms meet again and again, cooperation can be sustained by the threat of retaliation (tit-for-tat).
- **Differentiation:** if products aren't identical, undercutting wins fewer customers, so prices hold up.
- **Capacity limits and switching costs** blunt the gain from cutting price.

## Signaling and commitment
- **Signals** reveal intent cheaply but credibly: public price lists, announcements of capacity, "best-price guarantees" that make undercutting less attractive.
- A **commitment** (a long contract, a built factory, a public promise) can change rivals' expectations because it cannot easily be undone.
- **Reputation** for matching cuts can deter them in the first place.

## First-mover and sequential moves
In sequential games, thinking **backward** from the last move reveals what is rational now. A first mover can gain by committing (building capacity early) before rivals respond.

## Practical rules
- Don't start price wars you can't win; compete on value, bundles and service.
- Prefer moves that **change the game** (new segments, standards, ecosystems) to moves that only repeat it.
- Ask: "What would I do if I were my rival, and what do they believe I will do?"`,
    quiz: [
      ['Strategy game theory lesson', 2, 'Two rivals both undercut and end up with lower profits than if both had held prices. This pattern is', 'a prisoner’s dilemma', ['a monopoly outcome', 'an economy of scale', 'a coordinated cartel'], 'Each does better undercutting, yet both lose.', 'It explains price wars.'],
      ['Strategy game theory lesson', 2, 'Which condition most helps firms sustain high prices?', 'repeated interaction with credible retaliation', ['a single, final round of pricing', 'identical products and no loyalty', 'secrecy about rivals’ prices'], 'What changes if they meet again?', 'The shadow of the future makes cooperation rational.'],
      ['Strategy game theory lesson', 3, 'A best-price guarantee promises to match any lower price. It can sustain high prices mainly because it', 'removes the rival’s gain from undercutting', ['raises the firm’s own production costs', 'hides the firm’s prices from rivals', 'ends competition by law'], 'How does it change the rival’s payoff?', 'Matching removes the gain from cutting.'],
      ['Strategy game theory lesson', 3, 'Entering a market would provoke a price war from a rival that cannot exit. To choose rationally you should', 'reason backward from the rival’s response to your entry decision', ['enter first and hope the rival backs down', 'copy the rival’s price on the first move', 'pick the cheapest option at random'], 'Start at the end.', 'Backward induction reveals what each player will do later.'],
    ],
  }),
]
