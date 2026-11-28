import { lesson } from '../types'

export const archLessons = [
  lesson({
    id: 'arch-ea', subject: 'arch', title: 'What enterprise architecture is (and isn’t)', level: 2, minutes: 4,
    summary: 'Business, data, application and technology layers; TOGAF, Zachman, principles and governance.',
    body: `**Enterprise architecture (EA)** is the discipline of designing how an organization's **business, information and technology** fit together to execute its strategy. Think city planning for a company: not designing every building, but zoning, roads and standards so the buildings work together.

## The four layers
- **Business architecture:** capabilities, value streams, processes, organization.
- **Data architecture:** what information exists, who owns it, how it flows and is governed.
- **Application architecture:** the systems and how they interact.
- **Technology architecture:** infrastructure, networks, platforms, security.
Good EA traces a path from a **business goal** down to the technology that supports it.

## Frameworks
- **TOGAF** (The Open Group Architecture Framework) centers on the **Architecture Development Method (ADM)**: a cycle from Architecture Vision through Business, Information Systems and Technology Architectures, Opportunities and Solutions, Migration Planning, Implementation Governance and Change Management, with **Requirements Management** at the center.
- **Zachman Framework:** a matrix of perspectives (planner, owner, designer, builder...) against questions (what, how, where, who, when, why).
- **ArchiMate** is a common modeling notation.

## Principles and governance
Architecture works through **principles** ("buy before build," "data is a shared asset," "design for failure") and **governance** (review boards, standards, exception paths). Without governance, EA is shelfware.

! The point is **fewer, better choices**: reduce duplicate systems, manage technical debt deliberately and make trade-offs visible.

## Modern practice
Heavy up-front documents have given way to **evolutionary architecture**: lightweight roadmaps, decision records, platform teams and guardrails rather than gates. **Capability maps** and **target-state roadmaps** remain the lingua franca with executives.`,
    quiz: [
      ['Arch EA lesson', 2, 'Enterprise architecture’s main purpose is to', 'align business strategy with the structure of data, applications and technology', ['write all of the code', 'replace project management', 'choose office layouts'], 'City planning for a company.', 'It traces goals down to technology.'],
      ['Arch EA lesson', 2, 'TOGAF’s core cycle is known as the', 'Architecture Development Method (ADM)', ['Agile Delivery Model', 'Application Design Matrix', 'Asset Deployment Map'], 'Vision to change management.', 'It iterates through phases.'],
      ['Arch EA lesson', 2, 'A principle such as “buy before build” serves to', 'guide many decisions consistently across teams', ['replace governance', 'eliminate trade-offs', 'forbid custom software'], 'Principles are decision shortcuts.', 'They need governance to stick.'],
      ['Arch EA lesson', 2, 'An EA program with no governance mostly becomes', 'shelfware that teams ignore', ['a faster delivery model', 'a cost center with zero spend', 'a security tool'], 'Who enforces it?', 'Standards must be reviewed and applied.'],
    ],
  }),
  lesson({
    id: 'arch-integration', subject: 'arch', title: 'APIs, events and integration patterns', level: 1, minutes: 4,
    summary: 'REST, queues, publish-subscribe and when to be synchronous versus asynchronous.',
    body: `Systems rarely live alone. **Integration** is how they talk.

## APIs
An **API** is a contract: "send me this, I'll return that." **REST** APIs use HTTP verbs (GET reads, POST creates, PUT/PATCH update, DELETE removes) on resources and return JSON. Good APIs are **versioned**, **documented**, **idempotent** where possible and **backward-compatible** (adding fields is safe; removing them breaks clients). **GraphQL** lets clients ask for exactly the fields they want; **gRPC** offers efficient binary calls between services.

## Synchronous vs. asynchronous
- **Synchronous** (request/response): simple, immediate answers, but the caller waits and failures cascade.
- **Asynchronous** (messages/events): the sender hands off and moves on; systems are **decoupled** and absorb spikes, but you get **eventual consistency** and harder debugging.

## Messaging patterns
- **Queue:** one producer, one consumer group; each message handled once (work distribution).
- **Publish–subscribe:** a producer publishes to a **topic** and many subscribers each get a copy (events).
- **Event streaming** (Kafka-style log): durable, replayable history.
- **Webhooks:** the server calls you when something happens.

! Messages can be delivered **at least once**, so consumers must be **idempotent** (safe to process twice).

## Integration at scale
- An **API gateway** centralizes authentication, rate limits and routing.
- An **enterprise service bus** historically centralized integration; modern approaches favor smart endpoints and dumb pipes.
- **Anti-corruption layers** protect a clean model from messy legacy systems.
- **Contracts and schema registries** prevent silent breakage.

## Choosing
Need an answer now? Synchronous. Can it happen later, or many parties care? Publish an event.`,
    quiz: [
      ['Arch integration lesson', 1, 'A message queue may deliver the same message twice. The consumer should therefore be', 'idempotent', ['stateless only', 'asynchronous only', 'synchronous'], 'Safe to repeat.', 'Duplicates shouldn’t change the outcome.'],
      ['Arch integration lesson', 1, 'Many independent services each need to react to “order shipped.” The natural pattern is', 'publish–subscribe', ['a single synchronous call chain', 'a database trigger on every service', 'a nightly spreadsheet'], 'One event, many listeners.', 'Subscribers get their own copies.'],
      ['Arch integration lesson', 1, 'Removing a field from a public API response is risky because it', 'can break existing clients that depend on it', ['makes the API slower', 'violates HTTP', 'only affects documentation'], 'Backward compatibility.', 'Adding fields is generally safe.'],
      ['Arch integration lesson', 1, 'A major drawback of long chains of synchronous calls is that', 'a failure or slowdown anywhere cascades to the caller', ['they cannot return data', 'they use no network', 'they always lose data'], 'Everyone waits.', 'Async decouples failure modes.'],
    ],
  }),
  lesson({
    id: 'arch-distributed', subject: 'arch', title: 'Distributed systems: the hard parts', level: 3, minutes: 5,
    summary: 'Failure, latency, consistency and consensus, in plain language.',
    body: `A **distributed system** is many computers acting as one, which is useful for scale and resilience but changes the rules: **the network is unreliable, there is no shared clock, and parts fail independently.**

## Fallacies to unlearn
The network is **not** reliable, latency is **not** zero, bandwidth is **not** infinite, and topology changes. Design for partial failure: timeouts, retries with **backoff and jitter**, **circuit breakers** and **bulkheads**.

## Replication and consistency
Copies of data improve **availability** and speed but must agree.
- **Strong consistency:** everyone sees the latest write (slower).
- **Eventual consistency:** copies converge after a delay (faster, available).
- **CAP theorem:** during a **network partition** you must choose between **consistency** and **availability**. (Partitions are a fact of life; the real choice is what to give up when they happen.) PACELC adds the everyday trade-off: latency versus consistency even without partitions.

## Consensus
To agree on one truth despite failures, clusters use **consensus protocols** (Paxos, **Raft**): elect a leader, replicate a log, and commit once a **majority** acknowledges. This is why clusters use odd sizes (3, 5) and why losing a majority halts progress.

## Transactions across services
Distributed **ACID** transactions are costly. Alternatives: the **saga pattern** (a sequence of local transactions with compensating actions), **outbox** patterns, and **idempotent** operations.

## Time
Wall clocks drift. Use **logical clocks** or hybrid clocks to order events; never assume two machines agree on "now."

! Exactly-once delivery is a myth in general; aim for at-least-once delivery plus idempotent handling.

## Practical habits
Measure with **percentiles** (p99), not averages; test failure with **chaos engineering**; keep services **loosely coupled**; and prefer simple designs because every moving part can fail.`,
    quiz: [
      ['Arch distributed lesson', 3, 'During a network partition, the CAP theorem says a system must choose between', 'consistency and availability', ['speed and cost', 'security and privacy', 'storage and compute'], 'Partitions will happen.', 'You cannot have both during the split.'],
      ['Arch distributed lesson', 3, 'Raft-style clusters usually have an odd number of nodes because', 'a majority is needed to agree and odd sizes tolerate failures efficiently', ['even numbers are slower to boot', 'odd numbers use less memory', 'it is a legal requirement'], 'Think majority.', 'A majority quorum decides.'],
      ['Arch distributed lesson', 3, 'A saga coordinates a multi-service business transaction by', 'running local steps with compensating actions on failure', ['locking every database', 'using one global clock', 'avoiding any failures'], 'Undo instead of lock.', 'It trades atomicity for availability.'],
      ['Arch distributed lesson', 3, 'Why measure latency by the 99th percentile?', 'averages hide the slow tail that real users experience', ['averages are illegal', 'percentiles are faster to compute', 'it removes outliers'], 'The slowest users matter.', 'Tail latency dominates in fan-out systems.'],
    ],
  }),
  lesson({
    id: 'arch-reliability', subject: 'arch', title: 'Reliability: SLOs, incidents and learning from failure', level: 2, minutes: 4,
    summary: 'Availability math in words, error budgets, on-call and blameless post-mortems.',
    body: `Users care whether the system **works**, not how clever it is. Reliability engineering makes that measurable.

## SLI, SLO, SLA
- **SLI** (indicator): a measurement, such as the share of requests that succeed in under 300 ms.
- **SLO** (objective): the internal target, such as 99.9% over 30 days.
- **SLA** (agreement): the external contract with consequences if missed. Make the SLO stricter than the SLA.

## Error budgets
An SLO of 99.9% means you may "spend" **0.1%** of requests or time on failure. While budget remains, ship faster; when it's spent, slow down and invest in stability. It turns the **speed-versus-safety** argument into data.

## "Nines" in plain terms
99.9% allows about **8.8 hours** of downtime a year; 99.99% about **53 minutes**; each extra nine costs far more than the last, so pick what the business really needs.

## Resilience practices
**Redundancy**, **graceful degradation** (serve cached or partial results), **rate limiting**, **load shedding**, **canary and blue–green deployments**, **feature flags** and fast **rollback**.

## Incident response
Detect (alerts on symptoms, not just causes), **communicate** (one incident commander, clear status), **mitigate first, diagnose later**, then learn.

! A **blameless post-mortem** asks "how did the system allow this?" not "who messed up?" People hide mistakes when punished and fix them when thanked.

## Observability
**Logs, metrics and traces** let you ask new questions about a running system; add **dashboards** around the four golden signals: **latency, traffic, errors, saturation**.`,
    quiz: [
      ['Arch reliability lesson', 2, 'The difference between an SLO and an SLA is that an SLA is', 'an external commitment with consequences if missed', ['an internal dashboard', 'a measurement of latency', 'a deployment method'], 'Who is it promised to?', 'SLOs are internal targets and should be stricter.'],
      ['Arch reliability lesson', 2, 'When a service has exhausted its error budget, the usual response is to', 'slow feature releases and invest in reliability', ['ship faster', 'delete the SLO', 'turn off monitoring'], 'Budget is a signal.', 'It balances speed against safety.'],
      ['Arch reliability lesson', 2, 'During an outage the first priority is to', 'mitigate the user impact, then diagnose the root cause', ['write the post-mortem', 'find who to blame', 'redesign the system'], 'Stop the pain first.', 'Rollback or failover often precedes understanding.'],
      ['Arch reliability lesson', 2, 'A blameless post-mortem is valuable because', 'people share mistakes openly and the system gets fixed', ['it avoids documentation', 'it removes accountability', 'it prevents outages by itself'], 'Safety again.', 'Punishment drives problems underground.'],
    ],
  }),
  lesson({
    id: 'arch-security', subject: 'arch', title: 'Security architecture in a page', level: 1, minutes: 4,
    summary: 'CIA, defense in depth, least privilege, zero trust and the habits that stop most breaches.',
    body: `Security isn't a product you add; it's a property of the design.

## The CIA triad
- **Confidentiality:** only the right people see data (encryption, access control).
- **Integrity:** data isn't altered improperly (hashes, signatures, audit logs).
- **Availability:** systems are usable when needed (redundancy, DDoS protection).

## Core principles
- **Least privilege:** the minimum access required.
- **Defense in depth:** layered controls so one failure isn't fatal.
- **Fail secure** and **secure by default**.
- **Zero trust:** "never trust, always verify." Every request is authenticated and authorized regardless of where it comes from; assume breach.
- **Separation of duties** and **minimizing the attack surface.**

## Identity first
Most breaches use stolen credentials, not clever exploits. Use **multi-factor authentication**, **single sign-on**, short-lived credentials, and review privileged access. **Authentication** is who you are; **authorization** is what you may do.

## Cryptography basics
- **Symmetric** keys (AES) are fast; **asymmetric** keys (RSA, elliptic curves) enable key exchange and signatures.
- **TLS** protects data in transit; encrypt data at rest; **hash and salt** passwords (never store plain text).
! Never invent your own cryptography.

## Common threats
Phishing, **injection** (SQL, command), weak configuration, unpatched software, leaked secrets in code, insider risk and **supply-chain** attacks (a poisoned dependency).

## Devices and the edge
IoT devices need **secure boot**, **signed firmware**, unique credentials (not factory defaults), and a plan for **over-the-air patches** over a device's whole life.

## Response
Assume it will happen: log, detect, rehearse, and keep backups you've actually restored.`,
    quiz: [
      ['Arch security lesson', 1, 'Zero trust means', 'every request is verified regardless of network location', ['trusting the internal network completely', 'no authentication is required', 'only external users are checked'], 'Assume breach.', 'Location doesn’t grant trust.'],
      ['Arch security lesson', 1, 'Most breaches begin with', 'stolen or weak credentials, such as through phishing', ['unpatched zero-day exploits only', 'physical break-ins at data centers', 'custom hardware attacks'], 'The easiest path.', 'Multi-factor authentication helps.'],
      ['Arch security lesson', 1, 'A digitally signed firmware update ensures', 'the update is authentic and unaltered', ['it is faster', 'it is secret', 'it never fails'], 'Integrity and origin.', 'The device verifies the signature before installing.'],
      ['Arch security lesson', 1, 'Giving a service account only the access it needs illustrates', 'least privilege', ['defense in depth', 'availability', 'failover'], 'Minimum necessary.', 'A compromise then causes less damage.'],
    ],
  }),
  lesson({
    id: 'arch-edge', subject: 'arch', title: 'The edge and the physical world: barcodes, RFID and sensing', level: 2, minutes: 5,
    summary: 'How things get identified and located, and why computing moves toward the edge.',
    body: `Digital systems matter only if they connect to **physical things**: inventory, devices, patients, packages. The bridge is **automatic identification and data capture (AIDC)**.

## Barcodes
- **1D (linear)** barcodes encode a short number (like a GTIN) in bar widths; read by a laser or imager along one line; need line of sight and cleanliness.
- **2D (QR, Data Matrix)** encode far more and tolerate damage thanks to **error correction**; they can be read at any angle and even carry URLs or serial numbers.
- **GS1** standards give products globally unique identifiers (**GTIN**), so a scan means the same thing everywhere.

## RFID
Tags carry an **antenna and chip**; a reader powers a **passive** tag with radio waves and reads it **without line of sight**, many at once.
- **LF/HF/UHF** bands: HF (13.56 MHz, including **NFC**) for short range; **UHF** (about 860–960 MHz) reads at several meters and powers retail and logistics.
- **Active** tags carry batteries for long range and location.
- Strengths: speed and bulk reads (an entire pallet). Weaknesses: **metal and liquids** interfere, cost per tag, and read-zone tuning.
! Barcodes identify the **type** of item cheaply; RFID can identify each **unique item** and read in bulk.

## Location and sensing
**RTLS** (BLE, UWB, Wi-Fi, ultrasound) locates assets; **machine vision** inspects and guides; sensors capture temperature, shock and more.

## Why the edge
Processing near the source cuts **latency**, saves **bandwidth**, works through **outages** and keeps sensitive data local. Typical pattern: device → edge gateway (filter, aggregate, act locally) → cloud (history, analytics, fleet management). Devices need **OTA updates**, **device management** and **lifecycle security**.

## Value
Real-time visibility turns guesses into data: accurate inventory, fewer stock-outs, traceability, fewer errors.`,
    quiz: [
      ['Arch edge lesson', 2, 'Reading every tagged item on a pallet at once without line of sight is a strength of', 'UHF RFID', ['1D barcodes', 'QR codes', 'magnetic stripes'], 'Bulk reads.', 'Radio waves pass through packaging.'],
      ['Arch edge lesson', 2, 'A 2D barcode like a QR code can still be scanned when partly damaged because of', 'built-in error correction', ['a battery', 'extra bars', 'its color'], 'Redundancy in the code.', 'Reed–Solomon codes rebuild missing data.'],
      ['Arch edge lesson', 2, 'A key reason to process data at the edge is to', 'cut latency and keep working during network outages', ['increase cloud costs', 'avoid all security needs', 'eliminate devices'], 'Closer to the source.', 'Local decisions don’t wait for the cloud.'],
      ['Arch edge lesson', 2, 'Which problem commonly degrades UHF RFID performance?', 'metal and liquids near the tags', ['bright sunlight', 'cold weather alone', 'barcode printing'], 'Radio and materials.', 'Metal reflects and water absorbs the signal.'],
    ],
  }),
  lesson({
    id: 'arch-cloud-data', subject: 'arch', title: 'Cloud and data foundations', level: 2, minutes: 4,
    summary: 'IaaS/PaaS/SaaS, containers, serverless, and how data is stored, moved and governed.',
    body: `## Cloud service models
- **IaaS:** rent virtual machines and networks.
- **PaaS:** you supply code; the platform runs it.
- **SaaS:** finished software over the internet.
More managed means less control but less work. The **shared-responsibility model**: the provider secures the cloud itself; you secure how you use it.

## Packaging and running code
**Containers** bundle an application and its dependencies so it runs the same everywhere; an **orchestrator** (Kubernetes) schedules and heals them. **Serverless** functions run on demand and scale to zero. **Infrastructure as code** keeps environments reproducible.

## Cost and scale
Cloud turns capital expense into operating expense and enables **elasticity**, but costs can surprise: design for **FinOps** (tagging, budgets, right-sizing). **Multi-region** designs buy resilience at the price of complexity.

## Data foundations
- **Operational databases** (relational for transactions; NoSQL for flexible, large-scale access patterns).
- **Data warehouse:** structured, curated data for analytics. **Data lake:** raw, varied data cheaply stored. **Lakehouse** blends both.
- **Batch vs. streaming:** nightly jobs versus continuous event processing.
- **ETL/ELT** pipelines move and shape data.
- **Master data** and **data catalogs** reduce "which number is right?" arguments.

## Governance
Know **who owns** each dataset, its **quality**, **lineage** (where it came from), retention and access rules, and comply with privacy law (GDPR, CCPA). **Data mesh** treats data as a product owned by the domain.

! Dashboards are only as trustworthy as the weakest data pipeline behind them.

## ML in the loop
Machine learning needs reliable data, versioned models, monitoring for **drift**, and clear human oversight for important decisions.`,
    quiz: [
      ['Arch cloud lesson', 2, 'A team writes code and lets the provider handle servers, scaling and patching. This is closest to', 'PaaS', ['IaaS', 'on-premises hosting', 'colocation'], 'You bring only the code.', 'IaaS leaves you managing machines.'],
      ['Arch cloud lesson', 2, 'Under the shared-responsibility model, who secures the customer’s data and access settings in the cloud?', 'the customer', ['only the provider', 'nobody', 'the internet service provider'], 'Provider secures the platform.', 'Misconfiguration is the customer’s risk.'],
      ['Arch cloud lesson', 2, 'A data lake differs from a data warehouse in that it', 'stores raw, varied data cheaply for later use', ['only holds curated reports', 'has no storage', 'requires a schema upfront'], 'Raw versus curated.', 'Lakehouses blend both.'],
      ['Arch cloud lesson', 2, 'Why do teams track data lineage?', 'to know where numbers came from and trust or debug them', ['to make queries slower', 'to avoid storing data', 'to bill customers'], 'The audit trail.', 'It supports quality and compliance.'],
    ],
  }),
]

export const strategyLessons = [
  lesson({
    id: 'strat-five-forces', subject: 'strategy', title: 'Industry structure: Porter’s five forces', level: 2, minutes: 4,
    summary: 'Why some industries earn fat profits and others don’t, and where a firm can push back.',
    body: `Industry profit isn't random. Michael Porter showed that **five forces** determine how much of the value created stays with firms.

## The forces
1. **Threat of new entrants:** low barriers (little capital, no brand, easy distribution) invite competition.
2. **Bargaining power of suppliers:** concentrated suppliers with unique inputs squeeze margins.
3. **Bargaining power of buyers:** large or informed buyers with alternatives demand lower prices.
4. **Threat of substitutes:** a different way of meeting the same need caps what you can charge (video calls versus flights).
5. **Rivalry among existing competitors:** high with many equal rivals, slow growth, high fixed costs and low differentiation.

## Barriers to entry
Economies of scale, switching costs, capital needs, brand, access to distribution, patents, regulation and **network effects**.

! The strongest industries (software platforms, branded pharma) have high barriers, weak buyers and few substitutes; the weakest (airlines, commodity manufacturing) face rivalry, powerful buyers and substitutes.

## Using the framework
- **Choose where to play:** avoid industries with all five forces against you, unless you have a structural edge.
- **Shift the forces:** raise switching costs, differentiate, lock in distribution, consolidate suppliers or buyers, or create standards.
- **Watch for change:** technology, regulation and globalization alter the forces over time. A sixth "complements" lens (Grove) is often added.

## Limits
It is a snapshot of structure, not a strategy by itself; fast-moving or platform markets need dynamic analysis. Use it to ask: **where does the profit pool sit and who captures it?**`,
    quiz: [
      ['Strategy five forces lesson', 2, 'A single company supplies a key component that no one else can make. This increases', 'the bargaining power of suppliers', ['the threat of substitutes', 'buyer power', 'entry barriers for the supplier'], 'Who holds the leverage?', 'The firm has few alternatives.'],
      ['Strategy five forces lesson', 2, 'Video conferencing reduces business-travel demand and caps airline prices. That is', 'the threat of substitutes', ['rivalry among competitors', 'supplier power', 'a new entrant'], 'A different way to meet the need.', 'Substitutes limit pricing power.'],
      ['Strategy five forces lesson', 2, 'Which is a barrier to entry?', 'strong network effects', ['low capital needs', 'no brand loyalty', 'weak regulation of the market'], 'What stops newcomers?', 'Value grows with existing users.'],
      ['Strategy five forces lesson', 2, 'An industry with intense rivalry, powerful buyers and easy substitutes is likely to have', 'low average profitability', ['high profits', 'no competition', 'no buyers'], 'The forces compress margins.', 'Airlines are a standard example.'],
    ],
  }),
  lesson({
    id: 'strat-advantage', subject: 'strategy', title: 'Sources of advantage: cost, differentiation, moats', level: 2, minutes: 4,
    summary: 'The generic strategies, VRIN resources and how advantages erode.',
    body: `Strategy is **choosing a way to win** that competitors can't easily copy.

## Porter's generic strategies
- **Cost leadership:** be the lowest-cost producer through scale, process and discipline.
- **Differentiation:** offer something customers value enough to pay more for: design, reliability, service, brand.
- **Focus:** serve a narrow segment better, by cost or differentiation.
- **Stuck in the middle:** trying to be everything to everyone, earning average returns.
! A strategy is as much about what you **won't** do. Trade-offs (what you give up) are what make it hard to copy.

## The resource-based view
Advantage comes from resources that are **VRIN**: **V**aluable, **R**are, hard to **I**mitate and **N**on-substitutable. Think proprietary data, unique talent, process know-how and customer relationships. **Dynamic capabilities** (sensing and reconfiguring) matter when the environment shifts.

## Types of moat
Switching costs, network effects, scale economies, intangible assets (brand, patents), regulatory licenses and efficient scale in a small market.

## Fit and activity systems
Competitors can copy one activity but not a **system of mutually reinforcing activities** (Southwest Airlines' point-to-point routes, fast turnarounds and no frills fit together).

## Advantage erodes
Imitation, technology change and customer shifts compress advantages. Keep a **portfolio of advantages**, invest in learning and renew faster than rivals.

## Questions to ask
Who is the target customer? What value do we deliver that rivals don't? What would it take a competitor five years to match? What are we choosing **not** to do?`,
    quiz: [
      ['Strategy advantage lesson', 2, 'A firm that is neither the lowest-cost producer nor clearly differentiated is', 'stuck in the middle', ['a focused firm', 'a platform business', 'vertically integrated'], 'No clear advantage.', 'It earns average or poor returns.'],
      ['Strategy advantage lesson', 2, 'In VRIN, the “I” stands for', 'inimitable (hard to imitate)', ['important', 'innovative', 'inexpensive'], 'Can rivals copy it?', 'Without it, advantage doesn’t last.'],
      ['Strategy advantage lesson', 2, 'Why are systems of reinforcing activities hard to copy?', 'a rival must replicate many linked choices, not one feature', ['they are secret', 'they are legally protected', 'they cost nothing'], 'Fit.', 'Copying one piece misses the interactions.'],
      ['Strategy advantage lesson', 2, 'A key part of a good strategy is', 'choosing what not to do', ['doing everything', 'matching every competitor', 'avoiding trade-offs'], 'Trade-offs create uniqueness.', 'Focus creates distinctiveness.'],
    ],
  }),
  lesson({
    id: 'strat-growth', subject: 'strategy', title: 'Growth strategy: Ansoff, Blue Ocean and disruption', level: 2, minutes: 4,
    summary: 'Four directions for growth, escaping crowded markets, and responding to disruption.',
    body: `Where does growth come from?

## The Ansoff matrix
Cross **products** (existing, new) with **markets** (existing, new):
- **Market penetration:** more sales of existing products in existing markets (lowest risk).
- **Market development:** existing products to new markets or segments.
- **Product development:** new products for existing customers.
- **Diversification:** new products in new markets (highest risk).
Risk rises as you move away from what you know.

## Blue Ocean strategy
**Red oceans** are crowded markets where rivals fight over a shrinking profit pool. **Blue oceans** create new demand by making competition irrelevant: eliminate or reduce features the industry takes for granted, raise or create others, and aim at **non-customers**. Cirque du Soleil blended circus and theater; Nintendo's Wii skipped the graphics race.

## Platform and ecosystem plays
Grow by letting others build on you, and capture value through standards and distribution.

## Disruption (and how to respond)
Incumbents are often hurt by simple, cheaper entrants from the low end or new markets. Responses: set up a **separate unit** with its own metrics, partner or acquire, **cannibalize yourself** before someone else does, and track **leading indicators** of customer needs shifting.

## M&A and partnerships
**Build, buy or partner?** Acquisitions can add capabilities fast but often fail on integration and overpaying (**winner's curse**). Partnerships trade control for speed.

! Growth without a clear advantage is expansion into someone else's strength.

## International
Entry modes: exporting, licensing, joint ventures, wholly owned subsidiaries. Balance **global scale** with **local adaptation**.`,
    quiz: [
      ['Strategy growth lesson', 2, 'Selling an existing product to a new region is', 'market development', ['market penetration', 'product development', 'diversification'], 'New market, same product.', 'Ansoff matrix.'],
      ['Strategy growth lesson', 2, 'Which Ansoff option is generally the riskiest?', 'diversification', ['market penetration', 'selling more to existing customers', 'raising prices slightly'], 'New product and new market.', 'You are leaving what you know.'],
      ['Strategy growth lesson', 2, 'A blue-ocean strategy aims to', 'create new demand in uncontested space', ['win a price war', 'copy the leader', 'serve only existing customers'], 'Make competition irrelevant.', 'Targeting non-customers is typical.'],
      ['Strategy growth lesson', 2, 'A company that pays too much to win a competitive acquisition illustrates', 'the winner’s curse', ['economies of scope', 'a moat', 'penetration pricing'], 'The highest bidder is often overly optimistic.', 'Synergies are overestimated.'],
    ],
  }),
  lesson({
    id: 'fin-statements', subject: 'strategy', title: 'Reading the three financial statements', level: 1, minutes: 4,
    summary: 'Income statement, balance sheet and cash flow: what each answers and how they connect.',
    body: `Three reports tell one story from different angles.

## Income statement: "Did we make money?" (over a period)
**Revenue** minus **cost of goods sold** is **gross profit**; minus operating expenses is **operating income**; minus interest and taxes is **net income**. **Gross margin** shows the economics of the product; **operating margin** shows the efficiency of the whole business.

## Balance sheet: "What do we own and owe?" (at a moment)
**Assets = liabilities + equity.** Assets are what the firm controls (cash, receivables, inventory, equipment, intangibles); liabilities are obligations (payables, debt, deferred revenue); equity is the owners' stake. Current items are expected to turn over within a year.

## Cash flow statement: "Where did the cash go?"
Splits cash into **operating**, **investing** (capital expenditures, acquisitions) and **financing** (debt, equity, dividends).

! **Profit is not cash.** Under **accrual accounting**, revenue is recorded when earned, not when paid. A growing company can be profitable and run out of cash if customers pay slowly or inventory piles up.

## How they connect
Net income flows into equity on the balance sheet; the cash flow statement reconciles the change in cash. **Depreciation** spreads an asset's cost over time: it lowers profit but isn't a cash payment.

## Key ideas to know
- **Working capital** = current assets minus current liabilities.
- **EBITDA** approximates operating profit before financing and non-cash items, but ignores the capital needed to sustain the business.
- **Free cash flow** = operating cash flow minus capital expenditure, the cash available to owners.
- **Deferred revenue** is cash received for something not yet delivered; it's a liability.

## Reading tips
Look at **trends** and **ratios**, compare with peers, and read the notes.`,
    quiz: [
      ['Finance statements lesson', 1, 'A fast-growing firm shows strong profit yet cannot pay bills. The likely explanation is', 'profit is not cash: customers pay late or inventory consumes cash', ['depreciation is too low', 'revenue is too low', 'equity is negative'], 'Accrual versus cash.', 'Working capital absorbs the growth.'],
      ['Finance statements lesson', 1, 'The accounting equation is', 'assets = liabilities + equity', ['assets = revenue − costs', 'equity = assets + liabilities', 'liabilities = assets + equity'], 'The balance sheet balances.', 'Every asset is financed by debt or owners.'],
      ['Finance statements lesson', 1, 'Which statement shows performance over a period?', 'the income statement', ['the balance sheet', 'a statement of assets only', 'the trial balance only'], 'A snapshot versus a movie.', 'The balance sheet is at one moment.'],
      ['Finance statements lesson', 1, 'Depreciation reduces', 'reported profit without being a cash payment', ['cash directly', 'revenue', 'liabilities'], 'Spreading cost over time.', 'Cash was spent when the asset was bought.'],
    ],
  }),
  lesson({
    id: 'fin-unit-economics', subject: 'strategy', title: 'Unit economics, margins and break-even (in words)', level: 2, minutes: 4,
    summary: 'Do we make money on one customer or one unit? Fixed vs. variable costs, operating leverage and CAC vs. LTV.',
    body: `Before scaling, ask: **does one unit make money?**

## Fixed vs. variable
- **Fixed costs** don't change with volume in the short run (rent, R&D team).
- **Variable costs** rise with each unit (materials, shipping, payment fees).
- **Contribution margin** per unit = price minus variable cost: what each sale contributes toward fixed costs and profit.

## Break-even
You break even when total **contribution** covers **fixed costs**. In words: fixed costs divided by contribution per unit. Higher fixed costs or thinner contribution means you need more volume.

## Operating leverage
With high fixed costs and low variable costs (software, factories) profit grows **faster than revenue** when sales rise and falls faster when they drop. This explains the boom-or-bust feel of such businesses.

## Software and subscription economics
- **CAC:** the cost to acquire a customer. **LTV:** lifetime gross profit from a customer.
- A healthy business has LTV comfortably above CAC (a common rule of thumb is about 3×) and a **payback period** of months, not years.
- **Churn** erodes the base: small monthly churn compounds into large annual loss.
- **Gross margin** matters: services-heavy models earn less per revenue dollar than pure software.

## Pricing and margin levers
Raise price, cut variable cost, improve mix, reduce churn, increase expansion revenue or lower CAC. Raising price is usually the most powerful.

! Growth that loses money on each unit only scales the loss; check unit economics **before** pouring in marketing.

## Hardware nuance
Devices carry **bill-of-materials**, warranty, logistics and support costs; recurring software and services improve lifetime economics.`,
    quiz: [
      ['Finance unit economics lesson', 2, 'A company loses money on every sale but plans to “make it up in volume.” The best response is', 'check unit economics, because more volume scales the loss', ['sell even more at the same terms', 'raise fixed costs', 'cut price again'], 'Per-unit profit matters.', 'Negative contribution cannot be fixed with scale.'],
      ['Finance unit economics lesson', 2, 'With high fixed costs and low variable costs, a rise in sales tends to', 'raise profit faster than revenue', ['lower profit', 'raise costs equally', 'leave profit unchanged'], 'Operating leverage.', 'It cuts both ways in a downturn.'],
      ['Finance unit economics lesson', 2, 'A subscription business is generally healthy when lifetime value', 'comfortably exceeds the cost of acquiring the customer', ['equals zero', 'is below CAC', 'is not measured'], 'Return on acquisition.', 'A rule of thumb is about three times.'],
      ['Finance unit economics lesson', 2, 'Contribution margin per unit is', 'price minus variable cost', ['price plus fixed cost', 'revenue divided by units', 'profit after tax'], 'What each sale contributes.', 'It pays for fixed costs and profit.'],
    ],
  }),
  lesson({
    id: 'fin-valuation', subject: 'strategy', title: 'Time value, NPV and how things get valued', level: 2, minutes: 4,
    summary: 'Why a dollar today beats a dollar tomorrow, discounting, risk and the logic of valuation, with no arithmetic needed.',
    body: `Almost all of finance rests on one idea: **a dollar today is worth more than a dollar later**, because you can invest it, inflation erodes the future dollar, and the future is uncertain.

## Discounting
To compare cash flows at different times, **discount** future ones back to today at a rate that reflects **risk and opportunity cost**. Higher risk means a higher discount rate and a lower present value. The longer the wait, the bigger the discount.

## Net present value (NPV)
**NPV** = the discounted value of all future cash flows minus the upfront cost.
- **NPV > 0:** the project earns more than the required return: accept.
- **NPV < 0:** reject.
The **IRR** is the rate at which NPV equals zero; compare it with your required return. NPV generally beats IRR for ranking projects. **Payback period** is simple but ignores later cash flows and the time value.

## Cost of capital
A firm's **WACC** blends the cost of debt and equity. Debt is cheaper (interest is usually tax-deductible, and lenders get paid first) but adds **risk** and obligations.

## Risk and return
Higher expected return requires accepting higher risk. **Diversification** reduces risk specific to a company, but not **market risk**. **Beta** measures sensitivity to the market.

## Valuation approaches
- **Discounted cash flow:** value = the present value of future free cash flows. Highly sensitive to growth and discount assumptions.
- **Multiples:** compare with similar firms (price-to-earnings, EV/EBITDA).
- **Asset-based:** what the assets are worth.
! Valuation is a **range**, not a number; the most valuable skill is stating your assumptions clearly.

## Practical uses
Build vs. buy, pricing a contract, justifying a long-term investment, and judging whether a growth story is worth its price.`,
    quiz: [
      ['Finance valuation lesson', 2, 'A project’s NPV is positive. This means it', 'is expected to earn more than the required return', ['should always be rejected', 'has no risk', 'pays back in one year'], 'Value created.', 'Discounted inflows exceed the cost.'],
      ['Finance valuation lesson', 2, 'If you raise the discount rate for a risky project, its present value', 'falls', ['rises', 'stays the same', 'becomes negative always'], 'Higher risk, bigger discount.', 'Future cash is worth less today.'],
      ['Finance valuation lesson', 2, 'A weakness of the payback period is that it', 'ignores cash flows after the payback point and the time value of money', ['is too complex', 'requires a discount rate', 'only works for debt'], 'Simple but crude.', 'NPV handles both.'],
      ['Finance valuation lesson', 2, 'Diversification mainly reduces', 'risk specific to individual companies', ['market-wide risk', 'inflation', 'all risk'], 'Idiosyncratic versus systematic.', 'Market risk remains.'],
    ],
  }),
]
