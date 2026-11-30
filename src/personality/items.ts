// An independent, original four-preference style quiz in the Jungian tradition (the same 16-code scheme people know as "MBTI-style").
// It is NOT the official Myers-Briggs Type Indicator®, which is a trademarked, copyrighted instrument. All wording here is our own.
export type Axis = 'EI' | 'SN' | 'TF' | 'JP'
export interface PItem {
  id: number
  axis: Axis
  /** +1: agreeing points to the first letter (E, S, T, J); −1: agreeing points to the second (I, N, F, P). */
  dir: 1 | -1
  text: string
}

export const AXES: { axis: Axis; first: string; second: string; firstName: string; secondName: string; blurb: string }[] = [
  { axis: 'EI', first: 'E', second: 'I', firstName: 'Extraversion', secondName: 'Introversion', blurb: 'Where you recharge: people and activity, or quiet and reflection' },
  { axis: 'SN', first: 'S', second: 'N', firstName: 'Sensing', secondName: 'Intuition', blurb: 'What you trust: concrete facts and experience, or patterns and possibilities' },
  { axis: 'TF', first: 'T', second: 'F', firstName: 'Thinking', secondName: 'Feeling', blurb: 'How you decide: logic and consistency, or values and people (Feeling here means weighing values, not being emotional)' },
  { axis: 'JP', first: 'J', second: 'P', firstName: 'Judging', secondName: 'Perceiving', blurb: 'How you run your world: settled plans, or open options (Judging here means preferring things settled, not being judgmental)' },
]

const RAW: [Axis, 1 | -1, string][] = [
  ['EI', 1, 'After a long week, I recharge best by being around other people.'],
  ['EI', 1, 'I often work out what I think by talking it through out loud.'],
  ['EI', 1, 'I feel energized, not drained, after a day full of meetings and conversations.'],
  ['EI', -1, 'I need quiet time alone to feel like myself again.'],
  ['EI', -1, 'I prefer a few deep conversations to many brief ones.'],
  ['EI', -1, 'I usually think a thing through fully before I speak.'],
  ['SN', 1, 'I trust concrete facts and past experience more than hunches.'],
  ['SN', 1, 'I prefer practical, proven methods to untested new approaches.'],
  ['SN', 1, 'I usually describe things in concrete, specific terms.'],
  ['SN', -1, 'I am drawn to new possibilities even when they are unproven.'],
  ['SN', -1, 'I often see patterns and connections between unrelated things.'],
  ['SN', -1, 'I would rather talk about what could be than about what is.'],
  ['TF', 1, 'I settle disagreements by looking for the answer that is most consistent with the facts.'],
  ['TF', 1, 'I like decisions to rest on clear criteria that apply the same way to everyone.'],
  ['TF', 1, 'I tend to analyze a problem objectively before I think about who it affects.'],
  ['TF', -1, 'I settle disagreements by looking for the answer that keeps everyone on board.'],
  ['TF', -1, 'I make choices by asking how they will affect the people involved.'],
  ['TF', -1, 'I pick up on how other people are feeling, even when they do not say it.'],
  ['JP', 1, 'I feel better when my plans are settled well ahead of time.'],
  ['JP', 1, 'I like to finish tasks well before their deadlines.'],
  ['JP', 1, 'I like decisions to be made and closed.'],
  ['JP', -1, 'I do my best work with an open schedule and room to improvise.'],
  ['JP', -1, 'I am comfortable keeping my options open until the last moment.'],
  ['JP', -1, 'I often start things before I have fully planned them.'],
]
export const P_ITEMS: PItem[] = RAW.map(([axis, dir, text], id) => ({ id, axis, dir, text }))

export const SCALE = ['Disagree strongly', 'Disagree', 'Neutral', 'Agree', 'Agree strongly']

export interface PScore {
  /** Positive leans to the first letter, negative to the second. Range −12…+12. */
  sums: Record<Axis, number>
  /** Four letters used to look up the description. An exact tie takes the second letter, but only so a description can be shown: see `onLine`. */
  type: string
  /** What to show as the headline: tied axes appear as "E/I" instead of a letter, e.g. "E/I N T J". Equals `type` when nothing ties. */
  display: string
  /** Axes that sit exactly on the line. */
  onLine: Axis[]
  /** All four axes tie: the answers were neutral (or cancelled out), so there is no pattern to describe. */
  allTied: boolean
}
export const MAX_SUM = 12

/** answers[id] is 1–5 (3 = neutral); missing answers count as neutral. */
export function scorePersonality(answers: Record<number, number>): PScore {
  const sums: Record<Axis, number> = { EI: 0, SN: 0, TF: 0, JP: 0 }
  for (const it of P_ITEMS) sums[it.axis] += it.dir * ((answers[it.id] ?? 3) - 3)
  const onLine = AXES.filter(a => sums[a.axis] === 0).map(a => a.axis)
  const type = AXES.map(a => (sums[a.axis] > 0 ? a.first : a.second)).join('')
  const parts = AXES.map(a => (sums[a.axis] === 0 ? `${a.first}/${a.second}` : sums[a.axis] > 0 ? a.first : a.second))
  return { sums, type, display: onLine.length ? parts.join(' ') : type, onLine, allTied: onLine.length === AXES.length }
}

/** How strongly an axis leans, in words. 0–25% slight, to 60% moderate, above that clear. */
export const strengthWord = (sum: number) => {
  const p = Math.abs(sum) / MAX_SUM
  return p === 0 ? 'right on the line' : p < 0.25 ? 'a slight lean' : p < 0.6 ? 'a moderate preference' : 'a clear preference'
}

export interface TypeInfo {
  nick: string
  about: string
  strengths: string[]
  watch: string[]
  work: string
}
export const TYPES: Record<string, TypeInfo> = {
  ISTJ: { nick: 'The Dependable Planner', about: 'People with this style are often careful, thorough and steady. They tend to like knowing the facts, following through on commitments and leaving things better organized than they found them.', strengths: ['Reliable follow-through', 'Attention to detail', 'Calm under routine pressure'], watch: ['Can resist change that has no clear evidence behind it', 'May underplay feelings in decisions'], work: 'They often make the plan real: schedules, standards, quality and the quiet work that keeps a team from dropping things.' },
  ISFJ: { nick: 'The Quiet Caretaker', about: 'People with this style are often warm, observant and loyal. They tend to notice what others need and tend to it without fuss, and they value tradition and stability.', strengths: ['Remembers what matters to people', 'Patient and dependable', 'Steady support in a crisis'], watch: ['May avoid conflict and absorb extra work', 'Can be slow to ask for credit'], work: 'They often hold teams together by noticing who needs help and by making processes humane.' },
  INFJ: { nick: 'The Insightful Guide', about: 'People with this style are often reflective and purpose-driven. They tend to read people and patterns, and want their work to mean something beyond the task.', strengths: ['Sees the long-term picture', 'Listens deeply', 'Holds to a clear set of values'], watch: ['Can overthink and carry others’ worries', 'May hold back disagreement until it builds'], work: 'They often shine in vision, mentoring and strategy that needs both people-sense and foresight.' },
  INTJ: { nick: 'The Strategic Designer', about: 'People with this style are often independent and analytical. They tend to build mental models, spot weaknesses in systems and turn a long-range idea into a plan.', strengths: ['Systems thinking', 'High standards', 'Calm focus on the goal'], watch: ['Can seem aloof or impatient with small talk', 'May dismiss ideas before hearing them fully'], work: 'They often design the strategy and the architecture, and challenge plans that will not hold up.' },
  ISTP: { nick: 'The Hands-On Problem Solver', about: 'People with this style are often practical, cool-headed and curious about how things work. They tend to prefer trying, tinkering and fixing to theorizing.', strengths: ['Troubleshooting under pressure', 'Efficient with effort', 'Adaptable'], watch: ['May withhold what you are thinking', 'Can lose interest once the puzzle is solved'], work: 'They are often the ones who find the fault, build the prototype and stay level when things break.' },
  ISFP: { nick: 'The Gentle Creator', about: 'People with this style are often quietly creative and attuned to the moment. They tend to value authenticity, beauty and the freedom to do things their own way.', strengths: ['Aesthetic sense', 'Empathy without pressure', 'Flexible and open-minded'], watch: ['May avoid confrontation and long-range planning', 'Can undersell your own work'], work: 'They often bring craft and care to design, service and anything where taste and kindness matter.' },
  INFP: { nick: 'The Idealistic Dreamer', about: 'People with this style are often thoughtful and values-led. They tend to look for meaning and possibility, and care about being true to what they believe.', strengths: ['Imagination', 'Empathy', 'Commitment to a cause'], watch: ['Can drift from practical details', 'May take criticism personally'], work: 'They often make a team’s purpose clear and push for work that is worth doing well.' },
  INTP: { nick: 'The Curious Analyst', about: 'People with this style are often logical and inquisitive. They tend to enjoy taking ideas apart, spotting inconsistencies and following a question to the bottom.', strengths: ['Original analysis', 'Comfort with ambiguity', 'Objective reasoning'], watch: ['May stay in theory and delay finishing', 'Can overlook how a message lands'], work: 'They often find the root cause, question assumptions and design elegant solutions.' },
  ESTP: { nick: 'The Quick Mover', about: 'People with this style are often energetic and action-oriented. They tend to read a room fast, deal with what is in front of them and learn by doing.', strengths: ['Quick, practical decisions', 'Persuasive in person', 'Cool in a crunch'], watch: ['May skip planning or long-term costs', 'Can get restless with routine'], work: 'They often thrive in negotiations, incidents and launches where speed and judgment on the spot win.' },
  ESFP: { nick: 'The Lively Performer', about: 'People with this style are often outgoing, warm and spontaneous. They tend to bring energy to a group and enjoy making experiences fun and real.', strengths: ['Positive energy', 'Reads moods well', 'Hands-on and practical'], watch: ['May dodge dull but necessary prep', 'Can struggle with long solo stretches'], work: 'They often make customers, teams and events feel welcome and lively.' },
  ENFP: { nick: 'The Spark Plug', about: 'People with this style are often enthusiastic and imaginative. They tend to see possibilities everywhere and love connecting people with ideas.', strengths: ['Generates ideas and momentum', 'Warm and persuasive', 'Adaptable'], watch: ['May start more than you finish', 'Can run low on energy for routine'], work: 'They often open up new directions, rally people and spot opportunities others miss.' },
  ENTP: { nick: 'The Idea Debater', about: 'People with this style are often quick, curious and playful with arguments. They tend to enjoy testing ideas, finding angles and challenging the usual way.', strengths: ['Fast, inventive thinking', 'Comfortable with debate', 'Sees many options'], watch: ['May argue past the point of usefulness', 'Can lose interest in follow-through'], work: 'They often stress-test strategies, reframe problems and push teams to think differently.' },
  ESTJ: { nick: 'The Organized Leader', about: 'People with this style are often direct, orderly and responsible. They tend to like clear roles, sensible rules and getting things done properly.', strengths: ['Decisive and organized', 'Holds people to commitments', 'Practical and fair'], watch: ['May be impatient with unconventional approaches', 'Can overlook the personal side of decisions'], work: 'They often build structure, run operations and make sure the plan actually ships.' },
  ESFJ: { nick: 'The Warm Host', about: 'People with this style are often sociable, conscientious and caring. They tend to pay attention to people’s needs and work to keep a group cooperative and cared for.', strengths: ['Builds belonging', 'Dependable and attentive', 'Practical support'], watch: ['May take conflict or criticism hard', 'Can neglect your own needs'], work: 'They often create the culture, coordinate people and make sure no one is left out.' },
  ENFJ: { nick: 'The Encouraging Mentor', about: 'People with this style are often charismatic and people-focused. They tend to see potential in others and enjoy helping groups move toward a shared goal.', strengths: ['Inspires and organizes people', 'Communicates clearly', 'Sees what people could become'], watch: ['May take on too much responsibility for others', 'Can push harmony over honest disagreement'], work: 'They often lead, coach and align teams around a purpose.' },
  ENTJ: { nick: 'The Decisive Commander', about: 'People with this style are often confident and strategic. They tend to organize people and resources toward ambitious goals and are comfortable making the hard call.', strengths: ['Decisive leadership', 'Long-range planning', 'Efficient execution'], watch: ['May steamroll quieter voices', 'Can undervalue emotions in a decision'], work: 'They often set direction, challenge the status quo and drive plans to completion.' },
}
