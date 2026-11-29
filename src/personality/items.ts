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
  { axis: 'TF', first: 'T', second: 'F', firstName: 'Thinking', secondName: 'Feeling', blurb: 'How you decide: logic and consistency, or values and people' },
  { axis: 'JP', first: 'J', second: 'P', firstName: 'Judging', secondName: 'Perceiving', blurb: 'How you run your world: settled plans, or open options' },
]

const RAW: [Axis, 1 | -1, string][] = [
  ['EI', 1, 'After a long week, I recharge best by being around other people.'],
  ['EI', 1, 'I often work out what I think by talking it through out loud.'],
  ['EI', 1, 'I am happy to start a conversation with someone I have just met.'],
  ['EI', -1, 'I need quiet time alone to feel like myself again.'],
  ['EI', -1, 'I prefer a few deep conversations to many brief ones.'],
  ['EI', -1, 'I usually think a thing through fully before I speak.'],
  ['SN', 1, 'I trust concrete facts and past experience more than hunches.'],
  ['SN', 1, 'I like clear, step-by-step instructions.'],
  ['SN', 1, 'I notice practical details that other people overlook.'],
  ['SN', -1, 'I am drawn to new possibilities even when they are unproven.'],
  ['SN', -1, 'I often see patterns and connections between unrelated things.'],
  ['SN', -1, 'I would rather talk about what could be than about what is.'],
  ['TF', 1, 'When I decide, I put logic and consistency ahead of how people will feel.'],
  ['TF', 1, 'I would rather be seen as fair than as kind.'],
  ['TF', 1, 'I find it easy to criticize an idea without worrying about the person who had it.'],
  ['TF', -1, 'I make choices by asking how they will affect the people involved.'],
  ['TF', -1, 'Harmony in a group matters more to me than winning an argument.'],
  ['TF', -1, 'I am easily moved by other people’s emotions.'],
  ['JP', 1, 'I feel better when my plans are settled well ahead of time.'],
  ['JP', 1, 'I keep lists and finish tasks before their deadlines.'],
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
  /** Letters, e.g. "INTP". A tie goes to the second letter and is flagged in `onLine`. */
  type: string
  onLine: Axis[]
}
export const MAX_SUM = 12

/** answers[id] is 1–5 (3 = neutral); missing answers count as neutral. */
export function scorePersonality(answers: Record<number, number>): PScore {
  const sums: Record<Axis, number> = { EI: 0, SN: 0, TF: 0, JP: 0 }
  for (const it of P_ITEMS) sums[it.axis] += it.dir * ((answers[it.id] ?? 3) - 3)
  const onLine = AXES.filter(a => sums[a.axis] === 0).map(a => a.axis)
  const type = AXES.map(a => (sums[a.axis] > 0 ? a.first : a.second)).join('')
  return { sums, type, onLine }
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
  ISTJ: { nick: 'The Dependable Planner', about: 'Careful, thorough and steady. You like to know the facts, follow through on commitments and leave things better organized than you found them.', strengths: ['Reliable follow-through', 'Attention to detail', 'Calm under routine pressure'], watch: ['Can resist change that has no clear evidence behind it', 'May underplay feelings in decisions'], work: 'You make the plan real: schedules, standards, quality and the quiet work that keeps a team from dropping things.' },
  ISFJ: { nick: 'The Quiet Caretaker', about: 'Warm, observant and loyal. You notice what people need and tend to it without fuss, and you value tradition and stability.', strengths: ['Remembers what matters to people', 'Patient and dependable', 'Steady support in a crisis'], watch: ['May avoid conflict and absorb extra work', 'Can be slow to ask for credit'], work: 'You hold teams together by noticing who needs help and by making processes humane.' },
  INFJ: { nick: 'The Insightful Guide', about: 'Reflective and purpose-driven. You read people and patterns, and you want your work to mean something beyond the task.', strengths: ['Sees the long-term picture', 'Listens deeply', 'Holds to a clear set of values'], watch: ['Can overthink and carry others’ worries', 'May hold back disagreement until it builds'], work: 'You shine in vision, mentoring and strategy that needs both people-sense and foresight.' },
  INTJ: { nick: 'The Strategic Designer', about: 'Independent and analytical. You build mental models, spot weaknesses in systems and like to turn a long-range idea into a plan.', strengths: ['Systems thinking', 'High standards', 'Calm focus on the goal'], watch: ['Can seem aloof or impatient with small talk', 'May dismiss ideas before hearing them fully'], work: 'You design the strategy and the architecture, and you challenge plans that will not hold up.' },
  ISTP: { nick: 'The Hands-On Problem Solver', about: 'Practical, cool-headed and curious about how things work. You prefer to try, tinker and fix rather than theorize.', strengths: ['Troubleshooting under pressure', 'Efficient with effort', 'Adaptable'], watch: ['May withhold what you are thinking', 'Can lose interest once the puzzle is solved'], work: 'You are the person who finds the fault, builds the prototype and stays level when things break.' },
  ISFP: { nick: 'The Gentle Creator', about: 'Quietly creative and attuned to the moment. You value authenticity, beauty and the freedom to do things your own way.', strengths: ['Aesthetic sense', 'Empathy without pressure', 'Flexible and open-minded'], watch: ['May avoid confrontation and long-range planning', 'Can undersell your own work'], work: 'You bring craft and care to design, service and anything where taste and kindness matter.' },
  INFP: { nick: 'The Idealistic Dreamer', about: 'Thoughtful and values-led. You look for meaning and possibility, and you care about being true to what you believe.', strengths: ['Imagination', 'Empathy', 'Commitment to a cause'], watch: ['Can drift from practical details', 'May take criticism personally'], work: 'You make a team’s purpose clear and push for work that is worth doing well.' },
  INTP: { nick: 'The Curious Analyst', about: 'Logical and inquisitive. You enjoy taking ideas apart, spotting inconsistencies and following a question to the bottom.', strengths: ['Original analysis', 'Comfort with ambiguity', 'Objective reasoning'], watch: ['May stay in theory and delay finishing', 'Can overlook how a message lands'], work: 'You find the root cause, question assumptions and design elegant solutions.' },
  ESTP: { nick: 'The Quick Mover', about: 'Energetic and action-oriented. You read a room fast, deal with what is in front of you and learn by doing.', strengths: ['Quick, practical decisions', 'Persuasive in person', 'Cool in a crunch'], watch: ['May skip planning or long-term costs', 'Can get restless with routine'], work: 'You thrive in negotiations, incidents and launches where speed and judgment on the spot win.' },
  ESFP: { nick: 'The Lively Performer', about: 'Outgoing, warm and spontaneous. You bring energy to a group and enjoy making experiences fun and real.', strengths: ['Positive energy', 'Reads moods well', 'Hands-on and practical'], watch: ['May dodge dull but necessary prep', 'Can struggle with long solo stretches'], work: 'You make customers, teams and events feel welcome and lively.' },
  ENFP: { nick: 'The Spark Plug', about: 'Enthusiastic and imaginative. You see possibilities everywhere and love connecting people with ideas.', strengths: ['Generates ideas and momentum', 'Warm and persuasive', 'Adaptable'], watch: ['May start more than you finish', 'Can run low on energy for routine'], work: 'You open up new directions, rally people and spot opportunities others miss.' },
  ENTP: { nick: 'The Idea Debater', about: 'Quick, curious and playful with arguments. You enjoy testing ideas, finding angles and challenging the usual way.', strengths: ['Fast, inventive thinking', 'Comfortable with debate', 'Sees many options'], watch: ['May argue past the point of usefulness', 'Can lose interest in follow-through'], work: 'You stress-test strategies, reframe problems and push teams to think differently.' },
  ESTJ: { nick: 'The Organized Leader', about: 'Direct, orderly and responsible. You like clear roles, sensible rules and getting things done properly.', strengths: ['Decisive and organized', 'Holds people to commitments', 'Practical and fair'], watch: ['May be impatient with unconventional approaches', 'Can overlook the personal side of decisions'], work: 'You build structure, run operations and make sure the plan actually ships.' },
  ESFJ: { nick: 'The Warm Host', about: 'Sociable, conscientious and caring. You pay attention to people’s needs and work to keep a group cooperative and cared for.', strengths: ['Builds belonging', 'Dependable and attentive', 'Practical support'], watch: ['May take conflict or criticism hard', 'Can neglect your own needs'], work: 'You create the culture, coordinate people and make sure no one is left out.' },
  ENFJ: { nick: 'The Encouraging Mentor', about: 'Charismatic and people-focused. You see potential in others and enjoy helping groups move toward a shared goal.', strengths: ['Inspires and organizes people', 'Communicates clearly', 'Sees what people could become'], watch: ['May take on too much responsibility for others', 'Can push harmony over honest disagreement'], work: 'You lead, coach and align teams around a purpose.' },
  ENTJ: { nick: 'The Decisive Commander', about: 'Confident and strategic. You organize people and resources toward ambitious goals and are comfortable making the hard call.', strengths: ['Decisive leadership', 'Long-range planning', 'Efficient execution'], watch: ['May steamroll quieter voices', 'Can undervalue emotions in a decision'], work: 'You set direction, challenge the status quo and drive plans to completion.' },
}
