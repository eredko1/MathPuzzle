// Organizations & Teams: how groups think, decide, lead and go wrong.
import type { Gen } from '../types'
import { twoWay, type Row } from './tables'
import { groupGens, scenarioGens, sequenceGens, type Concept, type Group, type Sequence } from './forms'

const TERMS: Row[] = [
  ['groupthink', 'a group’s drive for harmony overriding realistic appraisal of alternatives', 1], ['social loafing', 'individuals putting in less effort when working in a group', 1], ['psychological safety', 'a shared belief that you won’t be punished for speaking up, asking or erring', 1],
  ['Conway’s law', 'organizations tend to design systems that mirror their own communication structure', 1], ['Brooks’s law', 'adding people to a late software project makes it later', 1], ['Dunbar’s number', 'the rough cognitive limit, about 150, on stable social relationships', 1],
  ['the wisdom of crowds', 'the idea that the aggregate of many independent judgments can beat most individual experts', 1], ['the bystander effect', 'people being less likely to act when others are present', 1], ['confirmation bias', 'seeking and favoring evidence that supports what you already believe', 1],
  ['the Peter principle', 'people being promoted until they reach a level where they are no longer competent', 1], ['Parkinson’s law', 'work expanding to fill the time available for its completion', 1], ['the Pareto principle', 'roughly 80 percent of effects coming from 20 percent of causes', 1],
  ['a RACI chart', 'a map of who is responsible, accountable, consulted and informed for each task', 1], ['OKRs', 'a goal system pairing ambitious objectives with measurable key results', 1], ['a stakeholder', 'anyone affected by, or able to affect, a project’s outcome', 1],
  ['Theory X', 'the assumption that people dislike work and must be controlled and directed', 2], ['Theory Y', 'the assumption that people seek responsibility and are motivated by meaningful work', 2], ['transformational leadership', 'leading by inspiring a shared vision and developing followers', 2],
  ['transactional leadership', 'leading through clear exchanges of rewards and penalties for performance', 2], ['servant leadership', 'a leader’s first goal being to serve and develop the people on the team', 2], ['Herzberg’s hygiene factors', 'conditions such as pay and policies that prevent dissatisfaction but don’t motivate', 2],
  ['Herzberg’s motivators', 'factors such as achievement and recognition that create real satisfaction', 2], ['expectancy theory', 'motivation depends on believing effort leads to performance and performance to valued rewards', 2], ['BATNA', 'your best alternative to a negotiated agreement', 2],
  ['ZOPA', 'the zone of possible agreement between two parties’ limits', 2], ['a pre-mortem', 'imagining a project has failed and working backward to find why before it starts', 2], ['the OODA loop', 'observe, orient, decide, act: a cycle for faster decisions than your opponent', 2],
  ['the Hawthorne effect', 'people changing behavior simply because they know they are being observed', 2], ['tacit knowledge', 'know-how that is hard to write down, learned through experience', 2], ['the Abilene paradox', 'a group doing something none of its members actually wants because each assumes the others do', 3],
  ['the fundamental attribution error', 'blaming others’ behavior on character while explaining our own by circumstances', 3], ['the Dunning–Kruger effect', 'people with little skill overestimating their ability', 3], ['escalation of commitment', 'doubling down on a failing course of action because of what has already been invested', 3],
  ['the principal–agent problem', 'an agent acting in their own interest rather than that of the person they represent', 3], ['an information cascade', 'people following others’ choices and ignoring their own private information', 3], ['the strength of weak ties', 'distant acquaintances often bringing new information that close friends do not', 3],
  ['a matrix organization', 'a structure where people report to both a functional manager and a project manager', 3], ['Chesterton’s fence', 'don’t remove a rule or structure until you understand why it was put there', 3], ['requisite variety', 'a system needs at least as much internal variety as the environment it must handle', 3],
]

const slots = {
  team: ['the engineering team', 'the product group', 'a cross-functional project team', 'the leadership team', 'the support organization', 'a newly formed task force'],
  project: ['the product launch', 'the platform migration', 'the quarterly roadmap', 'the new firmware release', 'the customer pilot', 'the reorganization'],
  who: ['a junior engineer', 'a new hire', 'a senior designer', 'a quiet analyst', 'a regional sales lead'],
  boss: ['the director', 'a new manager', 'the VP', 'their team lead'],
  build: ['the platform migration', 'the new firmware release', 'the mobile app rewrite', 'the device-management console'],
}

const CONCEPTS: Concept[] = [
  { name: 'Groupthink', level: 1, hint: 'Harmony is beating honesty.', why: 'the drive for consensus suppresses dissent and realistic evaluation.', templates: ['In {team}, everyone nods along with the leader’s plan for {project}; two people have doubts but stay silent, and the risks never get discussed.'] },
  { name: 'Social loafing', level: 1, hint: 'Individual effort drops in groups.', why: 'when contributions are not individually visible, people tend to contribute less.', templates: ['Everyone on {team} shares credit for {project}, and nobody tracks who did what; individual effort drifts down as the group grows.'] },
  { name: 'Psychological safety', level: 1, hint: 'Speaking up is safe.', why: 'people share mistakes and ideas openly because they trust they won’t be punished.', templates: ['On {team}, {who} says “I made a mistake in the build” in stand-up and the response is “thanks, let’s fix it together,” so problems surface early.'] },
  { name: 'Conway’s law', level: 1, hint: 'Look at how teams talk to each other.', why: 'system structure mirrors the communication structure of the organization that built it.', templates: ['The software for {build} has four modules with awkward interfaces between them, exactly matching the four teams that barely talk to each other.'] },
  { name: 'Brooks’s law', level: 1, hint: 'More people is not faster.', why: 'new people add onboarding and communication overhead to a late project.', templates: ['{build} is behind schedule, so management adds ten engineers, and it slips further as veterans spend their days training newcomers.'] },
  { name: 'The Peter principle', level: 1, hint: 'Promotion ladder, rising to a ceiling.', why: 'people are promoted on past success until they land in a role they cannot do well.', templates: ['{who}, an outstanding individual contributor, is promoted to manager and struggles; the same pattern keeps repeating across the company.'] },
  { name: 'Parkinson’s law', level: 1, hint: 'Time expands.', why: 'work expands to fill the time allotted.', templates: ['{team} is given eight weeks for {project} and uses all eight; a similar team given three weeks finished the same scope in three.'] },
  { name: 'The bystander effect', level: 1, hint: 'Everyone assumes someone else will act.', why: 'responsibility is diffused among onlookers, so nobody acts.', templates: ['A production alert fires in a channel with sixty engineers; each assumes someone else is handling it and nobody responds for an hour.'] },
  { name: 'Storming (Tuckman)', level: 2, hint: 'It is a stage in team development.', why: 'conflict over roles and approach is normal as a new team forms.', templates: ['{team} is new; after polite early weeks, members now clash over who decides what on {project} and openly challenge the leader.'] },
  { name: 'Norming (Tuckman)', level: 2, hint: 'A stage in team development.', why: 'conflicts settle into shared working agreements and cohesion.', templates: ['After weeks of friction, {team} agrees on working rules, roles are clear, and members begin trusting each other’s judgment on {project}.'] },
  { name: 'Theory X', level: 2, hint: 'Think about what the manager assumes.', why: 'the manager assumes people avoid work and require close supervision.', templates: ['{boss} tracks every hour of {team}, requires approval for small decisions, and says “people will slack off if I don’t watch them.”'] },
  { name: 'Theory Y', level: 2, hint: 'Think about what the manager assumes.', why: 'the manager assumes people want responsibility and do their best work with autonomy.', templates: ['{boss} gives {team} clear goals for {project} and wide freedom on how to achieve them, trusting people to take ownership.'] },
  { name: 'Herzberg’s hygiene factors', level: 2, hint: 'Removing a grievance is not the same as inspiring.', why: 'pay, conditions and policies prevent dissatisfaction but don’t create motivation.', templates: ['Raising salaries on {team} stopped the complaints, but engagement and initiative did not improve.'] },
  { name: 'Transformational leadership', level: 2, hint: 'Inspiration and vision.', why: 'the leader motivates people by a compelling purpose and by developing them.', templates: ['{boss} paints a vivid picture of why {project} matters, coaches each person’s growth, and {team} voluntarily goes the extra mile.'] },
  { name: 'Transactional leadership', level: 2, hint: 'Rewards and penalties for outcomes.', why: 'performance is managed through clear exchanges of reward and correction.', templates: ['{boss} sets clear targets for {team}: hit them and receive a bonus, miss them and face a corrective plan.'] },
  { name: 'A pre-mortem', level: 2, hint: 'Imagine the failure first.', why: 'imagining failure in advance surfaces risks people might otherwise leave unsaid.', templates: ['Before kicking off {project}, {boss} says: “Assume it is a year from now and this failed completely. Write down why.”'] },
  { name: 'The Hawthorne effect', level: 2, hint: 'Being watched changes behavior.', why: 'people perform differently simply because they know they are observed.', templates: ['Productivity on {team} rises the week a researcher shadows them, then falls back once the observer leaves.'] },
  { name: 'BATNA', level: 2, hint: 'What is your walk-away option?', why: 'your best alternative if the talks fail defines your bargaining power.', templates: ['A supplier negotiating with {team} gets nervous when it learns {team} already has a signed offer from a competitor.'] },
  { name: 'The Abilene paradox', level: 3, hint: 'Nobody wanted it, but everyone went along.', why: 'each person assumes the others want the plan, so the group chooses what nobody prefers.', templates: ['Everyone on {team} privately thinks {project} is a bad idea, but each assumes the others support it, so they all go ahead.'] },
  { name: 'The fundamental attribution error', level: 3, hint: 'Character versus circumstance.', why: 'we explain others’ behavior by their character and our own by the situation.', templates: ['{boss} concludes that a colleague missed the deadline because they are lazy, yet explains their own missed deadline by pointing to surprise requirements.'] },
  { name: 'Escalation of commitment', level: 3, hint: 'Throwing good money after bad.', why: 'past investment drives continued commitment to a failing course.', templates: ['{project} is clearly failing, yet {team} keeps adding budget and staff “because we have already put so much into it.”'] },
  { name: 'An information cascade', level: 3, hint: 'People copy the crowd rather than use their own evidence.', why: 'people follow earlier decisions and ignore their own private information.', templates: ['Each reviewer on {team} sees earlier reviewers approve {project} and approves too, despite having private reservations; the crowd’s judgment is worthless.'] },
  { name: 'The principal–agent problem', level: 3, hint: 'Whose interests are being served?', why: 'an agent’s incentives diverge from the principal’s.', templates: ['A sales rep on {team} is paid on bookings and heavily discounts deals, hurting the company’s margin for the sake of their own bonus.'] },
]

const GROUPS: Group[] = [
  { topic: 'Team dynamics', label: 'Tuckman’s stages of group development', level: 1, members: ['forming', 'storming', 'norming', 'performing', 'adjourning'], decoys: ['reforming', 'restructuring', 'ideating', 'scaling'] },
  { topic: 'Personality', label: 'the Big Five personality traits', level: 2, members: ['openness', 'conscientiousness', 'extraversion', 'agreeableness', 'neuroticism'], decoys: ['locus of control', 'intelligence', 'self-monitoring', 'Machiavellianism'] },
  { topic: 'Team dynamics', label: 'Surowiecki’s conditions for a wise crowd', level: 2, members: ['diversity of opinion', 'independence', 'decentralization', 'aggregation'], decoys: ['consensus', 'central authority', 'expert control', 'a charismatic leader'] },
  { topic: 'Motivation', label: 'Herzberg’s hygiene factors', level: 3, members: ['salary', 'working conditions', 'company policy', 'job security', 'supervision'], decoys: ['achievement', 'recognition', 'the work itself', 'advancement'], note: 'Achievement, recognition, the work itself and advancement are motivators.' },
  { topic: 'Motivation', label: 'Herzberg’s motivators', level: 3, members: ['achievement', 'recognition', 'the work itself', 'responsibility', 'advancement'], decoys: ['salary', 'working conditions', 'company policy', 'job security'], note: 'Salary, conditions, policy and security are hygiene factors.' },
  { topic: 'Team dynamics', label: 'Lencioni’s five dysfunctions of a team', level: 3, members: ['absence of trust', 'fear of conflict', 'lack of commitment', 'avoidance of accountability', 'inattention to results'], decoys: ['too much diversity', 'excess experience', 'poor funding', 'long meetings'] },
  { topic: 'Negotiation', label: 'the Thomas–Kilmann conflict modes', level: 2, members: ['competing', 'collaborating', 'compromising', 'avoiding', 'accommodating'], decoys: ['escalating', 'delegating', 'mediating', 'retaliating'] },
  { topic: 'Motivation', label: 'the levels in Maslow’s hierarchy of needs', level: 1, members: ['physiological needs', 'safety', 'love and belonging', 'esteem', 'self-actualization'], decoys: ['wealth', 'fame', 'productivity', 'leadership'] },
]

const SEQUENCES: Sequence[] = [
  { topic: 'Team dynamics', label: 'Tuckman’s model of team development', level: 1, items: ['forming', 'storming', 'norming', 'performing', 'adjourning'], extra: ['reforming'] },
  { topic: 'Motivation', label: 'Maslow’s hierarchy, from the base up', level: 1, items: ['physiological needs', 'safety', 'love and belonging', 'esteem', 'self-actualization'], extra: ['wealth'] },
  { topic: 'Change management', label: 'Kotter’s eight steps for leading change', level: 3, items: ['create urgency', 'build a guiding coalition', 'form a strategic vision', 'enlist a volunteer army', 'enable action by removing barriers', 'generate short-term wins', 'sustain acceleration', 'institute change in the culture'] },
  { topic: 'Decision making', label: 'the OODA loop', level: 2, items: ['observe', 'orient', 'decide', 'act'], extra: ['launch', 'plan'] },
  { topic: 'Decision making', label: 'the PDCA (Deming) cycle', level: 2, items: ['plan', 'do', 'check', 'act'], extra: ['observe', 'launch'] },
  { topic: 'Change management', label: 'Lewin’s three-stage change model', level: 2, items: ['unfreeze', 'change', 'refreeze'], extra: ['plan', 'review', 'launch'] },
]

export const orgGens: Gen[] = [
  ...twoWay('Team & leadership concepts', TERMS, a => `Which of these best describes ${a}?`, (_, b) => `Which concept is described as ${b}?`, 'Recall the org-behavior definition.', 'Match the description to the concept.'),
  ...scenarioGens({ topic: 'Team scenarios', ask: 'Which concept best explains what is going on?', concepts: CONCEPTS, slots }),
  ...groupGens(GROUPS),
  ...sequenceGens(SEQUENCES),
]
