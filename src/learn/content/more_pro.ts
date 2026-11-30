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
      ['PM experiments lesson', 2, 'A p-value of 0.03 means', 'such a result would be rare if there were no effect', ['there is a 97 percent chance the variant works', 'the variant improves revenue by 3 percent', 'the test is guaranteed to replicate'], 'It is about the data under “no effect.”', 'It is not the probability the hypothesis is true.'],
      ['PM experiments lesson', 2, 'To detect an effect half as large, you need roughly', 'four times as many users', ['the same number of users', 'twice as many users', 'half as many users'], 'Sample size scales with one over the effect squared.', 'Small effects are expensive to confirm.'],
      ['PM experiments lesson', 3, 'A team checks its test every morning and stops the day the variant leads. The main problem is', 'peeking inflates the false-winner rate', ['too few metrics are tracked', 'users were randomized by account', 'both versions ran at the same time of day'], 'What was decided in advance?', 'Early stopping on a noisy lead produces false positives; fix the sample size first.'],
      ['PM experiments lesson', 3, 'You test twenty metrics and one shows a “significant” gain. The right reaction is', 'retest it, since chance gives about one in twenty', ['ship the change, since it won', 'discard all the other metrics as statistical noise', 'declare the test perfect'], 'How many chances did luck get?', 'Multiple comparisons create false winners; confirm with a fresh test.'],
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
      ['Strategy game theory lesson', 2, 'Which condition most helps firms sustain high prices?', 'repeated interaction and credible retaliation', ['a single, final round of pricing', 'identical products and no customer loyalty at all', 'secrecy about rivals’ prices'], 'What changes if they meet again?', 'The shadow of the future makes cooperation rational.'],
      ['Strategy game theory lesson', 3, 'A best-price guarantee promises to match any lower price. It can sustain high prices mainly because it', 'removes the rival’s gain from undercutting', ['raises the firm’s own production costs sharply', 'hides the firm’s prices from rivals', 'ends competition by law'], 'How does it change the rival’s payoff?', 'Matching removes the gain from cutting.'],
      ['Strategy game theory lesson', 3, 'Entering a market would provoke a price war from a rival that cannot exit. To choose rationally you should', 'reason backward from the rival’s response', ['enter first and hope the rival backs down', 'copy the rival’s price on the first move', 'pick the cheapest option at random'], 'Start at the end.', 'Backward induction reveals what each player will do later.'],
    ],
  }),
  lesson({
    id: 'arch-ot-it', subject: 'arch', title: 'OT meets IT: PLCs, SCADA, OPC UA and the Purdue model', level: 2, minutes: 5,
    summary: 'How factory and plant control systems differ from office IT, which protocols connect them, and why the “air gap” is rarely absolute.',
    body: `**Information technology (IT)** moves data. **Operational technology (OT)** moves matter: valves, motors, conveyors and furnaces. The two cultures collide when plants connect to the cloud.

## Different priorities
IT security ranks **confidentiality** first. In OT, **safety and availability** come first: a line that stops can ruin a batch or hurt someone. OT equipment often runs 15 to 25 years, against 3 to 5 for office gear, and it cannot simply be rebooted for a patch, so updates need vendor validation and a maintenance window.

## The control stack
- **Sensors and actuators** touch the process.
- A **PLC** (programmable logic controller) repeats a **scan cycle**: read inputs, run the logic, write outputs, every few milliseconds. Its languages (ladder logic among them) are defined in IEC 61131-3.
- An **HMI** shows operators the state; **SCADA** supervises many PLCs and remote units across a site or a pipeline network. Continuous process plants often use a **DCS**.
- **MES** (manufacturing execution) and **ERP** sit above, planning and recording production.

## Protocols
- **Modbus** (1979) is simple and still everywhere, but has no built-in authentication or encryption.
- **PROFINET** and **EtherNet/IP** are industrial Ethernet for real-time control.
- **OPC UA** is the vendor-neutral standard for describing and exchanging machine data, with security (certificates, encryption) built in.
- **MQTT** is a lightweight publish-subscribe protocol through a broker. It was created in 1999 for oil-pipeline telemetry over satellite links; **Sparkplug** adds industrial conventions on top.
A common pattern: an edge gateway reads machines over OPC UA and **publishes outward** over MQTT.

## The Purdue model
The Purdue reference model, used in ISA-95 and IEC 62443, layers the plant: Level 0 the physical process, 1 basic control (PLCs), 2 supervisory control (HMI, SCADA), 3 site operations (MES, historian), and 4 to 5 enterprise IT, with a **DMZ** (Level 3.5) between IT and OT so traffic crosses a controlled, inspected point.

! The "air gap" is a hope, not a guarantee. Stuxnet (found in 2010) spread on USB sticks and reprogrammed the Siemens PLCs controlling uranium centrifuges at a site that was not connected to the internet.

## What it means for a product manager
Design for decades of life, certified updates, safe failure states and zones and conduits (IEC 62443). Connectivity creates value (remote diagnostics, predictive maintenance) and attack surface in the same stroke.`,
    quiz: [
      ['OT and IT lesson', 2, 'A security team wants to patch plant PLCs monthly, like office laptops. The plant manager objects mainly because', 'a reboot stops a physical process, and the patch needs vendor validation', ['PLCs cannot connect to any network at all', 'patches always make a PLC less secure', 'PLCs run only office productivity software'], 'Availability and safety come first.', 'Stopping a running line has real cost and risk, so OT updates are planned and validated.'],
      ['OT and IT lesson', 2, 'In the Purdue model the PLCs that run the basic control loops sit at', 'Level 1, below the supervisory SCADA and HMI layer', ['Level 0, with the sensors and actuators', 'Level 3, with the MES and historian', 'Level 5, with enterprise IT systems'], 'Physical process, then control, then supervision.', 'Level 0 is the process itself, Level 1 the controllers, Level 2 supervision.'],
      ['OT and IT lesson', 3, 'A plant wants machine data in the cloud without opening inbound paths to its control network. A common pattern is', 'an edge gateway that reads over OPC UA and publishes outward over MQTT through a DMZ', ['a direct inbound VPN from the cloud to each PLC', 'one flat network shared by IT and the production line', 'replacing the PLCs with cloud servers'], 'Who initiates the connection?', 'Outbound publishing keeps the control network from accepting unsolicited connections.'],
      ['OT and IT lesson', 3, 'Stuxnet reprogrammed Siemens PLCs at a site with no internet link. What does it teach?', 'an air gap is not a guarantee: removable media and service laptops cross it', ['PLC logic can never be changed once downloaded', 'OT networks are safe if they are not on the internet', 'only office IT systems are ever targeted by malware'], 'How did the code get in?', 'USB sticks and maintenance laptops carry malware across supposedly isolated networks.'],
    ],
  }),
  lesson({
    id: 'org-quality', subject: 'org', title: 'Quality and reliability: FMEA, DMAIC, 5 whys and MTBF', level: 2, minutes: 5,
    summary: 'The practical toolkit for finding what can fail, fixing the process behind a defect, and reading reliability numbers correctly.',
    body: `Quality work asks three questions: what could fail, why did it, and how often will it?

## FMEA: what could fail
**Failure mode and effects analysis** lists each way a part or step can fail, then scores **severity** (S), **occurrence** (O) and **detection** (D, how likely you are to catch it first), each from 1 to 10. The classic **risk priority number** is S times O times D.

The catch: two very different risks can score alike. A failure that could injure someone (S 10, O 2, D 2) gets RPN 40, while a nuisance (S 2, O 5, D 5) gets 50. That is why the 2019 automotive FMEA handbook replaced RPN thresholds with an **action priority** table that weighs severity first.

## 5 whys: why did it fail
Ask "why?" until you reach a cause in the **process** that you can fix. Taiichi Ohno's Toyota example: a machine stops, so a fuse blew, because of overload, because a bearing was dry, because the oil pump was not working, because its shaft was worn by metal scrap, because there was no strainer. The fix is a strainer, not scolding the operator. "Five" is a rule of thumb, and real failures often have several causes, so pair it with a fishbone diagram and data.

## Six Sigma and DMAIC
**Six Sigma** reduces variation. Its improvement cycle is **D**efine, **M**easure, **A**nalyze, **I**mprove, **C**ontrol. By convention, a "six sigma" process yields about 3.4 defects per million opportunities. **Control charts** tell ordinary variation from a special cause; reacting to noise makes things worse.

! A defect is information about the process. Fix the system that allowed it, not the person who tripped on it.

## Reliability: how often
Components follow a **bathtub curve**: early failures, a long stretch of random failures, then wear-out. For the middle stretch, with a constant failure rate, reliability after time $t$ is $e^{-t/\\text{MTBF}}$.

At $t$ equal to the MTBF, $e^{-1}$ is about 37 percent. So **roughly 63 percent of units have failed by the MTBF**. An MTBF of 100,000 hours is a fleet average, not a promise that one unit lasts 11 years.

## Use in product work
Run FMEA at design time, before tooling is cut; feed field returns back into it; set targets with a mission time and a confidence level, not a bare MTBF.`,
    quiz: [
      ['Quality lesson', 2, 'In a 5 whys analysis you should stop asking why when you reach', 'a process cause you can fix, not a person to blame', ['the first person who made an error', 'exactly five questions, whatever the answers', 'the first cause that is cheap to fix'], 'Fix systems, not people.', 'The point is a cause that changing the process can remove.'],
      ['Quality lesson', 2, 'DMAIC, the Six Sigma improvement cycle, stands for', 'Define, Measure, Analyze, Improve, Control', ['Design, Manufacture, Assemble, Inspect, Certify', 'Detect, Mitigate, Audit, Inspect, Close', 'Document, Monitor, Approve, Implement, Check'], 'It starts with the problem and ends by holding the gain.', 'Control is what keeps the improvement from decaying.'],
      ['Quality lesson', 3, 'Failure A: severity 10, occurrence 2, detection 2. Failure B: severity 2, occurrence 5, detection 5. Classic RPN ranks', 'B above A (50 against 40), even though A could injure someone', ['A above B, because severity multiplies everything', 'them equal, because both totals match', 'B above A, and that ranking is always right for safety'], 'Multiply each triple.', 'Equal or reversed scores can hide a severe risk, which is why severity-first action priority was introduced.'],
      ['Quality lesson', 3, 'A part has an MTBF of 10,000 hours and a constant failure rate. By 10,000 hours of operation, about what share of units have failed?', 'about 63 percent', ['none, since the MTBF is a guarantee', 'about 10 percent', 'exactly half'], 'Reliability is e to the minus t over MTBF.', '1 minus e to the minus 1 is about 0.63.'],
    ],
  }),
  lesson({
    id: 'cs-ml-product', subject: 'cs', title: 'AI and ML for product managers', level: 2, minutes: 5,
    summary: 'What models can and cannot do, how to evaluate them, the failure modes that bite in production, and when to build or buy.',
    body: `A machine-learning model is a **probabilistic component**: it learns patterns from examples and then makes predictions that are right some of the time. Good products treat it that way.

## What it is good at
Classification, ranking, forecasting, anomaly detection, and generating text, images or code, wherever there are **many examples** and errors are tolerable. It is a poor fit where you need **guaranteed correctness**, little data, or an audit trail of reasoning. Start with a rules-based or heuristic baseline: if it is nearly as good, ship that.

## Data decides
- **Quality beats quantity**: labels must be consistent and representative of real use.
- **Leakage**: a feature that would not exist at prediction time (such as a "cancellation date" in a churn model) produces spectacular test scores and a useless product.
- **Drift**: the world changes and the model's accuracy decays, so monitor it.

## Evaluation
Hold out test data the model never saw. **Accuracy lies when classes are rare**: with 10 frauds in 1,000 transactions, "never fraud" scores 99 percent. Use **precision** (of the flags, how many were right) and **recall** (of the real cases, how many were caught). If a model flags 20 items and 8 are real out of 10 real ones, precision is 40 percent and recall is 80 percent. A threshold trades one for the other; set it from the **cost of each kind of error**.

! Build the evaluation set before the model. It defines "good", and it is your most durable asset.

## Failure modes
Overfitting (memorizing noise), bias from skewed data, rare edge cases, and for large language models **hallucination**: fluent, confident, wrong. Systems with tools add **prompt injection**.

## Design for being wrong
Show confidence, let users correct, keep a human in the loop for costly errors, log feedback, and always provide a non-AI fallback.

## Build or buy
- **Buy** (hosted models and APIs) for general tasks, a fast pilot, and little labeled data.
- **Build or fine-tune** when proprietary data is the advantage, or when cost, latency, privacy or on-device limits demand it.
- Count run costs per call and the lock-in to a vendor.

In industrial products the classic case is **predictive maintenance**: failures are rare, so labels are scarce, and sensors drift.`,
    quiz: [
      ['AI and ML lesson', 2, 'A fraud model on 1,000 transactions, 10 of them fraud, predicts “not fraud” for everything. Its accuracy is', '99 percent, yet it catches no fraud', ['50 percent, since it picks one class', '1 percent, since it finds no fraud', '0 percent, since every fraud is missed'], 'Count the correct predictions.', 'This is why accuracy misleads when classes are rare; use precision and recall.'],
      ['AI and ML lesson', 3, 'A model flags 20 transactions as fraud; 8 of them are fraud, out of 10 real frauds in all. Precision and recall are', 'precision 40 percent, recall 80 percent', ['precision 80 percent, recall 40 percent', 'precision 8 percent, recall 8 percent', 'precision 20 percent, recall 100 percent'], 'Precision: right flags over all flags.', '8 of 20 flags are right; 8 of 10 frauds were caught.'],
      ['AI and ML lesson', 2, 'A churn model uses a “cancellation date” field filled in only after customers leave. It scores 99 percent in testing and fails in production. This is', 'data leakage: the feature will not exist at prediction time', ['overfitting to too few features', 'drift: behavior changed overnight', 'class imbalance: too many loyal customers'], 'When is the field known?', 'The model learned from information from the future.'],
      ['AI and ML lesson', 3, 'You need to summarize support emails for a pilot next month and have little labeled data. The sensible first step is to', 'buy: call a hosted model, and build an evaluation set from real emails', ['train a custom model from scratch before shipping', 'wait until 100,000 labeled emails exist', 'skip evaluation because the model is general-purpose'], 'Speed and learning first.', 'A hosted model gets a pilot running; the evaluation set tells you whether to invest further.'],
    ],
  }),
  lesson({
    id: 'org-exec-comms', subject: 'org', title: 'Executive communication: answer first, pyramid, decision story', level: 2, minutes: 4,
    summary: 'How to write and speak so a busy decision-maker gets the point, the reasons and the ask in the first minute.',
    body: `Executives decide with partial attention and little time. Your job is to make the right decision **easy**.

## Answer first
Open with the **recommendation and the ask**, then the reasons, then the detail: "I recommend delaying launch six weeks; I need your approval today." Chronology ("first we did...") buries the point. Militaries call it BLUF, bottom line up front.

## The pyramid principle
Barbara Minto's rule from her McKinsey years: put **one governing thought** at the top, support it with **a few grouped reasons** (about three, non-overlapping and complete), and back each with evidence. Readers can stop at any level and still have the best summary available at that depth. To open, use **SCQA**: **S**ituation (what everyone agrees on), **C**omplication (what changed), **Q**uestion (what that raises), **A**nswer.

## The one-page memo
Prose forces you to connect ideas; bullet slides let you hide gaps. Amazon's senior meetings reportedly start with silent reading of a narrative memo instead of slides, a practice Jeff Bezos introduced around 2004. A page usually holds: the decision needed, the context, the options (including doing nothing), your recommendation, the risks, and the next step.

! Lead with the answer and the ask; everything after it exists to defend it.

## The decision story
- **Stakes:** what happens if we do nothing?
- **Options:** two or three, each with a fair cost.
- **Recommendation:** why this one, in terms the listener cares about (a CFO hears payback and risk, a CTO hears feasibility).
- **What would change my mind:** the evidence you would watch.
- **Ask and date.**

Use one or two numbers that matter, compared with a target or last period. Write **action titles**: not "Q3 results" but "Freight costs cut Q3 margin; we recommend a surcharge."

## Before the meeting
**Pre-wire**: talk to key stakeholders individually first, so the meeting confirms a decision instead of starting a debate. It is the same idea as Japanese *nemawashi*.

## Failure modes
Too many options, jargon, no clear owner, and burying the "so what" on slide 14.`,
    quiz: [
      ['Executive communication lesson', 1, 'An executive gives you five minutes. Your update should start with', 'the recommendation and the decision you need', ['the history of how the project began', 'a detailed timeline of tasks completed', 'the full list of risks you considered'], 'Bottom line up front.', 'Leading with the answer lets a busy reader act even if you are cut off.'],
      ['Executive communication lesson', 2, 'In Minto’s pyramid principle, the top of the pyramid is', 'a single governing thought that answers the reader’s question', ['a summary of all the data tables', 'the agenda for the meeting', 'a list of every option considered'], 'Reasons support it; evidence supports the reasons.', 'Everything below exists to support the top idea.'],
      ['Executive communication lesson', 3, 'Which slide title best serves a CFO?', '“Freight costs cut Q3 margin; we recommend a surcharge”', ['“Q3 results overview”', '“Q3 financial and operational highlights”', '“Update on third-quarter performance and next steps”'], 'Does the title carry the point?', 'An action title states the conclusion; a topic title only names the subject.'],
      ['Executive communication lesson', 3, 'Before a decision meeting you speak privately with each key stakeholder. This pre-wiring mainly', 'surfaces objections early, so the meeting confirms rather than debates', ['lets you avoid presenting a recommendation', 'replaces the need for a written memo', 'guarantees that everyone will agree'], 'Nemawashi.', 'Surprises in a meeting trigger defensive responses; pre-wiring removes them.'],
    ],
  }),
  lesson({
    id: 'arch-systems-eng', subject: 'arch', title: 'Systems engineering: requirements, the V-model and digital twins', level: 2, minutes: 5,
    summary: 'How complex products get specified and proved, the difference between verification and validation, and what a digital twin really is.',
    body: `Complex products rarely fail inside a part; they fail **between** parts. **Systems engineering** is the discipline of managing that: needs, requirements, interfaces, tests and trade-offs over the whole life cycle.

## Requirements
Turn stakeholder needs into requirements that are **necessary, singular, unambiguous and verifiable**. "The device shall be rugged" cannot be tested. "The device shall survive 20 drops from 1.5 m onto concrete" can. Every requirement should **trace** to a need above it and a test below it.

## The V-model
Down the left side you decompose: stakeholder needs, system requirements, architecture, component design. At the bottom you build. Up the right side you prove, and each level pairs with one on the left: component tests, integration tests, system verification, and finally validation against the original needs. Planning the test for each left-side level at the time you write it exposes vague requirements early, when changes are cheap.

! **Verification** asks "did we build it right?" (against the specification). **Validation** asks "did we build the right thing?" (against the real need).

## Interfaces are where the money goes
In 1999 NASA lost the Mars Climate Orbiter because one team's software reported thrust impulse in pound-force seconds while another expected newton-seconds. Each side met its own specification; the interface was never verified. Interface control documents and cross-team tests exist for this reason.

## Trade studies
When several designs could work, score them against weighted criteria in a **decision matrix**, test how sensitive the winner is to the weights, and record why. It beats arguing from taste, but false precision is a trap.

## Model-based systems engineering
**MBSE** keeps a shared model (often in SysML) as the source of truth, instead of scattered documents, so requirements, architecture and tests stay consistent.

## Digital twins
A **digital twin** is a virtual model of a physical asset kept in step with it by data. A common taxonomy: a **digital model** has no live link; a **digital shadow** receives data from the asset; a **digital twin** exchanges data **both ways**. Value comes from decisions (predictive maintenance, virtual commissioning, what-if tests), not from the 3D picture. Fidelity should match the question being asked.`,
    quiz: [
      ['Systems engineering lesson', 2, 'Which is a well-formed requirement?', '“The device shall survive 20 drops from 1.5 m onto concrete.”', ['“The device shall be rugged.”', '“The device should be easy to use.”', '“The device will be the best on the market.”'], 'Could you write a test for it?', 'A good requirement is specific and verifiable.'],
      ['Systems engineering lesson', 2, 'A product passes every test in its specification, but customers say it does not solve their problem. This is a failure of', 'validation: the specification did not capture the real need', ['verification: the tests were run incorrectly', 'integration: the parts did not connect', 'traceability: tests were not linked to requirements'], 'Right thing versus right way.', 'Verification checks against the spec; validation checks against the need.'],
      ['Systems engineering lesson', 3, 'Mars Climate Orbiter was lost because one team used pound-force seconds and another newton-seconds. Which practice would most likely have caught it?', 'interface requirements and tests that check units across team boundaries', ['a larger launch budget', 'faster software releases', 'more frequent press updates'], 'Each team met its own spec.', 'The failure was at the interface, which nobody verified end to end.'],
      ['Systems engineering lesson', 3, 'A pump model is fed live vibration data and predicts bearing wear, but cannot send changes back to the pump. In the common taxonomy it is', 'a digital shadow: data flows one way, from asset to model', ['a digital model: no live data link at all', 'a full digital twin: data flows both ways', 'a digital thread: a link across the product life cycle'], 'Which way does the data move?', 'Model, shadow and twin differ by the automatic data flow between asset and model.'],
    ],
  }),
]
