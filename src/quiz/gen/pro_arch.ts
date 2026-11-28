// Systems & Architecture: enterprise architecture, distributed systems, security, and the edge/IoT world.
import type { Gen } from '../types'
import { twoWay, type Row } from './tables'
import { groupGens, scenarioGens, sequenceGens, type Concept, type Group, type Sequence } from './forms'

const TERMS: Row[] = [
  ['an API', 'a defined contract that lets one piece of software use another’s functions or data', 1], ['a microservices architecture', 'building an application as many small, independently deployable services', 1], ['a monolith', 'an application built and deployed as one unit', 1],
  ['a load balancer', 'a component that spreads incoming requests across several servers', 1], ['a cache', 'a fast store of recently used data that avoids slower repeat work', 1], ['a CDN', 'a network of servers near users that serves content with low latency', 1],
  ['technical debt', 'the future cost of choosing a quick, imperfect solution now', 1], ['refactoring', 'restructuring code without changing what it does, to improve its design', 1], ['scalability', 'a system’s ability to handle growing load by adding resources', 1],
  ['redundancy', 'duplicating components so that one failure does not take the system down', 1], ['failover', 'automatically switching to a standby component when the primary fails', 1], ['two-factor authentication', 'proving identity with two different kinds of evidence, like a password and a phone code', 1],
  ['a firewall', 'a filter that allows or blocks network traffic according to rules', 1], ['continuous integration', 'merging and automatically testing code changes many times a day', 1], ['SaaS', 'software delivered over the internet as a subscription, with the vendor running everything', 1],
  ['enterprise architecture', 'the practice of aligning an organization’s business, data, applications and technology with its strategy', 2], ['TOGAF', 'a widely used enterprise-architecture framework built around the Architecture Development Method', 2], ['the Zachman framework', 'a classification grid that views an enterprise from many perspectives and with many questions (what, how, where, who, when, why)', 2],
  ['a bounded context', 'a boundary within which a domain model and its terms have one consistent meaning', 2], ['low coupling', 'components depending as little as possible on each other’s internals', 2], ['high cohesion', 'a component’s parts all working toward one clear purpose', 2],
  ['idempotency', 'an operation giving the same result whether performed once or many times', 2], ['eventual consistency', 'replicas may disagree briefly but converge if updates stop', 2], ['the CAP theorem', 'during a network partition a distributed system must choose between consistency and availability', 2],
  ['ACID', 'the transaction guarantees of atomicity, consistency, isolation and durability', 2], ['a message queue', 'a buffer that lets producers hand off work to consumers asynchronously', 2], ['publish–subscribe', 'a pattern where senders publish to topics and subscribers receive what they follow', 2],
  ['an API gateway', 'a single entry point that routes, authenticates and throttles calls to backend services', 2], ['an SLO', 'a target level of service, like 99.9 percent availability, that a team commits to', 2], ['observability', 'being able to understand a system’s internal state from its logs, metrics and traces', 2],
  ['a canary release', 'rolling a change out to a small slice of users first to catch problems', 2], ['blue–green deployment', 'running two production environments and switching traffic from old to new at once', 2], ['the strangler fig pattern', 'gradually replacing a legacy system by routing pieces of it to new components', 2],
  ['zero trust', 'a security model that verifies every request instead of trusting the internal network', 2], ['least privilege', 'giving each user or program only the access it needs', 2], ['defense in depth', 'layering several independent security controls', 2],
  ['infrastructure as code', 'managing servers and networks through versioned, reviewable definition files', 2], ['a container', 'a lightweight, portable package of an application with its dependencies', 2], ['serverless computing', 'running code on demand where the provider manages the servers', 2],
  ['sharding', 'splitting a large database across machines by a key', 3], ['CQRS', 'separating the model that handles writes from the model that handles reads', 3], ['event sourcing', 'storing every state change as an event and rebuilding state by replaying them', 3],
  ['the saga pattern', 'coordinating a multi-service transaction through a series of local steps with compensating actions', 3], ['a circuit breaker', 'a guard that stops calling a failing service so it can recover', 3], ['backpressure', 'a downstream component signaling upstream to slow down', 3],
  ['hexagonal architecture', 'keeping core business logic independent of delivery mechanisms through ports and adapters', 3], ['domain-driven design', 'modeling software around the business domain and its shared language', 3], ['a consensus algorithm such as Raft', 'a protocol letting a cluster agree on one sequence of values despite failures', 3],
  ['Amdahl’s law', 'the speedup from parallelism is limited by the part that must remain serial', 3], ['a data mesh', 'treating data as products owned by the domain teams that know it best', 3], ['vendor lock-in', 'the high cost of leaving a provider because of proprietary dependencies', 3],
]

const EDGE: Row[] = [
  ['a 1D barcode', 'a linear pattern of bars read in one direction that holds only a small amount of data', 1], ['a 2D barcode such as QR or Data Matrix', 'a matrix code that stores far more data and can be read from any angle', 1], ['passive RFID', 'tags with no battery that are powered by the reader’s signal', 1],
  ['active RFID', 'tags with their own battery that can transmit over long distances', 2], ['UHF RFID', 'a radio-frequency band that can read many tags at several meters, common in supply chains', 2], ['NFC', 'very short-range wireless of a few centimeters, used for tap-to-pay', 2],
  ['Bluetooth Low Energy', 'low-power short-range radio widely used for sensors and beacons', 2], ['MQTT', 'a lightweight publish–subscribe messaging protocol designed for constrained IoT devices', 2], ['edge computing', 'processing data close to where it is generated instead of in a distant cloud', 1],
  ['a digital twin', 'a virtual model of a physical asset kept up to date with real-world data', 2], ['over-the-air updates', 'delivering firmware and software changes to deployed devices remotely', 1], ['a real-time locating system', 'technology that continuously tracks the position of assets or people', 2],
  ['a GTIN', 'the globally unique number that identifies a trade item, encoded in a product barcode', 3], ['machine vision', 'cameras and software that let machines inspect, measure or guide', 1], ['sensor fusion', 'combining several sensors’ data for a more reliable estimate than any single one gives', 3],
  ['an IoT gateway', 'a device that bridges local sensors and protocols to the network or cloud', 2], ['a Wi-Fi access point’s roaming handoff', 'a mobile device moving between access points without dropping its session', 3], ['device provisioning', 'securely onboarding a new device with identity and configuration', 3],
  ['store-and-forward', 'holding data locally when offline and sending it when connectivity returns', 3], ['a ruggedized device', 'hardware built to survive drops, dust, water and temperature extremes', 1], ['mesh networking', 'nodes relaying each other’s traffic so the network routes around failures', 3],
]

const slots = {
  system: ['the order service', 'the inventory API', 'the label-printing service', 'the device-management console', 'the payments gateway', 'the telemetry pipeline', 'the customer portal'],
  scale: ['during the holiday peak', 'on Black Friday', 'at the end of the quarter', 'after a marketing campaign went viral', 'when a large customer onboarded'],
  team: ['the platform team', 'the architecture group', 'a small SRE team', 'the integration team'],
}

const CONCEPTS: Concept[] = [
  { name: 'A single point of failure', level: 1, hint: 'One thing, when it breaks, breaks everything.', why: 'one component with no backup can take down the whole system.', templates: ['When a single database server hosting {system} went down {scale}, every dependent application stopped and there was nothing to fail over to.'] },
  { name: 'Caching', level: 1, hint: 'Do repeated work once.', why: 'storing recent results avoids slower repeat computation or fetching.', templates: ['{team} stores the results of expensive lookups for {system} in memory, so repeat requests come back in milliseconds instead of seconds.'] },
  { name: 'Load balancing', level: 1, hint: 'Spreading the work.', why: 'requests are distributed across servers so none is overwhelmed.', templates: ['{scale}, traffic to {system} is spread evenly over twelve identical servers so none is overwhelmed.'] },
  { name: 'Technical debt', level: 1, hint: 'A shortcut that charges interest.', why: 'a quick, imperfect choice now makes future change slower and costlier.', templates: ['{team} skipped tests and hard-coded settings to ship {system} on time; now every change takes twice as long and breaks something else.'] },
  { name: 'Redundancy', level: 1, hint: 'Spares.', why: 'duplicate components let the system survive a failure.', templates: ['{system} runs in two data centers with identical copies of everything, so losing one site causes no outage.'] },
  { name: 'Idempotency', level: 2, hint: 'Safe to repeat.', why: 'repeating the request does not change the outcome beyond the first time.', templates: ['A mobile client retries a payment request to {system} after a timeout, and the customer is charged only once thanks to a unique request key.'] },
  { name: 'Eventual consistency', level: 2, hint: 'Not instantly the same everywhere.', why: 'replicas disagree briefly but converge once updates propagate.', templates: ['After a user updates their profile through {system}, some devices show the old picture for a few seconds before everything catches up.'] },
  { name: 'A circuit breaker', level: 2, hint: 'Stop calling what is broken.', why: 'repeated failures trip the guard so the failing dependency gets room to recover.', templates: ['After {system}’s downstream service starts timing out, calls to it are cut off for thirty seconds so threads are not exhausted, then tested again.'] },
  { name: 'The strangler fig pattern', level: 2, hint: 'A gradual replacement.', why: 'new components take over slices of the legacy system until it can be retired.', templates: ['Rather than rewriting the legacy order system at once, {team} routes one feature at a time to new services until the old system has nothing left to do.'] },
  { name: 'A canary release', level: 2, hint: 'A small test slice first.', why: 'only a small share of traffic gets the new version, limiting the blast radius.', templates: ['{team} ships the new version of {system} to two percent of users, watches the error rate, and expands only if it is healthy.'] },
  { name: 'Blue–green deployment', level: 2, hint: 'Two environments, one switch.', why: 'two production-ready environments allow an instant switchover and rollback.', templates: ['{team} prepares a full copy of production running the new release, then flips the router to it in a single step, ready to flip back.'] },
  { name: 'Least privilege', level: 2, hint: 'Only what is needed.', why: 'access is limited to the minimum required for the job.', templates: ['The reporting job for {system} gets read-only access to one table, so a compromise of it cannot modify or delete anything.'] },
  { name: 'Zero trust', level: 2, hint: 'Being inside the network proves nothing.', why: 'every request is verified regardless of network location.', templates: ['Even requests from inside the corporate network to {system} must present a valid identity, device posture and authorization each time.'] },
  { name: 'Vendor lock-in', level: 3, hint: 'The exit is expensive.', why: 'proprietary dependencies make switching providers prohibitively costly.', templates: ['{team} wants to leave its cloud provider but finds {system} is wired into proprietary services whose equivalents would take years to rebuild.'] },
  { name: 'Backpressure', level: 3, hint: 'A slow consumer pushes back.', why: 'a downstream component signals upstream to reduce the rate.', templates: ['{scale}, the consumer of {system}’s queue slows down and signals the producers to send less until it catches up, instead of letting the queue grow without bound.'] },
  { name: 'The CAP trade-off', level: 3, hint: 'A partition forces a choice.', why: 'during a network partition one must choose between staying consistent and staying available.', templates: ['When the link between two regions of {system} fails, {team} must decide whether to reject writes in one region or to let both accept writes that may conflict.'] },
  { name: 'Premature optimization', level: 3, hint: 'Clever before measured.', why: 'optimizing before measuring wastes effort and complicates design.', templates: ['{team} spends two months hand-tuning a rarely used part of {system}, while profiling later shows the real bottleneck is a slow database query elsewhere.'] },
  { name: 'The thundering herd', level: 3, hint: 'Everything at once.', why: 'many clients simultaneously retry or refresh, overwhelming a recovering service.', templates: ['When {system}’s cache expires at midnight, thousands of clients hit the database at the same instant and knock it over.'] },
]

const GROUPS: Group[] = [
  { topic: 'Design principles', label: 'the SOLID principles of object-oriented design', level: 2, members: ['single responsibility', 'open–closed', 'Liskov substitution', 'interface segregation', 'dependency inversion'], decoys: ['don’t repeat yourself', 'keep it simple', 'fail fast', 'you aren’t gonna need it'] },
  { topic: 'Security', label: 'the three elements of the CIA triad', level: 1, members: ['confidentiality', 'integrity', 'availability'], decoys: ['portability', 'agility', 'anonymity', 'affordability'] },
  { topic: 'Data systems', label: 'the ACID properties of a database transaction', level: 2, members: ['atomicity', 'consistency', 'isolation', 'durability'], decoys: ['availability', 'scalability', 'accessibility', 'idempotency'] },
  { topic: 'Enterprise architecture', label: 'the four architecture domains in TOGAF’s core', level: 2, members: ['business', 'data', 'application', 'technology'], decoys: ['marketing', 'finance', 'legal', 'human resources'] },
  { topic: 'Cloud', label: 'the classic cloud service models', level: 1, members: ['IaaS', 'PaaS', 'SaaS'], decoys: ['on-premises hosting', 'colocation', 'a content delivery network', 'a virtual private network'] },
  { topic: 'Networking', label: 'the standard HTTP request methods', level: 2, members: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'], decoys: ['FETCH', 'SEND', 'REMOVE', 'READ'] },
  { topic: 'Networking', label: 'the layers of the OSI model', level: 2, members: ['physical', 'data link', 'network', 'transport', 'session', 'presentation', 'application'], decoys: ['security', 'routing', 'storage', 'compute'] },
  { topic: 'Reliability', label: 'the “golden signals” of monitoring', level: 3, members: ['latency', 'traffic', 'errors', 'saturation'], decoys: ['uptime', 'revenue', 'headcount', 'cost'] },
]

const SEQUENCES: Sequence[] = [
  { topic: 'Networking', label: 'the OSI layers from the bottom up', level: 2, items: ['physical', 'data link', 'network', 'transport', 'session', 'presentation', 'application'] },
  { topic: 'Networking', label: 'the TCP three-way handshake', level: 2, items: ['SYN', 'SYN-ACK', 'ACK'], extra: ['FIN', 'RST', 'PSH'] },
  { topic: 'Enterprise architecture', label: 'the TOGAF Architecture Development Method phases', level: 3, items: ['Architecture Vision', 'Business Architecture', 'Information Systems Architectures', 'Technology Architecture', 'Opportunities and Solutions', 'Migration Planning', 'Implementation Governance', 'Architecture Change Management'] },
  { topic: 'Software delivery', label: 'a typical CI/CD pipeline', level: 1, items: ['commit', 'build', 'test', 'release', 'deploy', 'monitor'] },
  { topic: 'Software delivery', label: 'the classic software development life cycle', level: 1, items: ['requirements', 'design', 'implementation', 'testing', 'deployment', 'maintenance'] },
  { topic: 'Security', label: 'the NIST incident-response life cycle', level: 3, items: ['preparation', 'detection and analysis', 'containment, eradication and recovery', 'post-incident activity'], extra: ['risk assessment', 'audit'] },
]

export const archGens: Gen[] = [
  ...twoWay('Architecture & systems concepts', TERMS, a => `Which of these best describes ${a}?`, (_, b) => `Which architecture concept is described as ${b}?`, 'Recall the engineering definition.', 'Match the description to the term.'),
  ...twoWay('Edge, IoT & identification', EDGE, a => `Which of these best describes ${a}?`, (_, b) => `Which term is described as ${b}?`, 'Think about devices in the field.', 'Match the description to the technology.'),
  ...scenarioGens({ topic: 'Architecture scenarios', ask: 'Which concept best explains what is going on?', concepts: CONCEPTS, slots }),
  ...groupGens(GROUPS),
  ...sequenceGens(SEQUENCES),
]
