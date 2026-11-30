// Fact tables → recognition questions (no arithmetic). Each row feeds several question forms.
import type { Gen, Level, Rng, Spec } from '../types'
import { pick, shuffle } from '../util'

const g = (level: Level, topic: string, make: (rng: Rng) => Spec): Gen => ({ level, topic, make })
const take = <T,>(rng: Rng, list: T[], not: (x: T) => boolean, n: number) => shuffle(rng, list.filter(x => !not(x))).slice(0, n)
const cap = (s: string) => s[0].toUpperCase() + s.slice(1)
/** A real nudge: besides the topic hint, short answers get their first letter, long ones their opening words. */
const nudge = (hint: string, answer: string) => {
  const bare = answer.replace(/^(the|a|an) /i, '')
  const words = bare.split(' ')
  if (!/^[A-Za-z]/.test(words[0])) return hint
  const h = hint ? hint + ' ' : ''
  if (answer.length <= 26 && words.length <= 3) return `${h}It is ${words.length === 1 ? 'one word' : `${words.length} words`} starting with “${words[0][0].toUpperCase()}”.`.trim()
  return `${h}Look for the option that opens with “${words[0]}…”.`.trim()
}
/** “the” unless the phrase starts with a possessive proper noun (“Napoleon’s defeat”). */
const the = (ev: string) => (/^[A-Z][\p{L}.]*(?: [A-Z][\p{L}.]*)*[’']s /u.test(ev) ? ev : `the ${ev}`)

/** [a, b, level, rows (by their `a`) that must never appear beside this one as a distractor because they could be defended too]. */
export type Row = [string, string, Level?, string[]?]
const STOPW = new Set('the a an of to and or in on for with that is are as by from at be it its their this which when than one more most each into over not'.split(' '))
const toks = (t: string) => new Set(t.toLowerCase().replace(/[^a-z\s]/g, ' ').split(/\s+/).filter(w => w.length > 3 && !STOPW.has(w)))
/** Two rows that a careful reader could not tell apart: listed as conflicts, or answers sharing most of their content words. */
function conflicts(x: Row, y: Row): boolean {
  if (x[3]?.includes(y[0]) || y[3]?.includes(x[0])) return true
  const a = toks(x[1]), b = toks(y[1])
  if (a.size < 3 || b.size < 3) return false
  let inter = 0
  a.forEach(w => b.has(w) && inter++)
  return inter / Math.min(a.size, b.size) >= 0.5
}
/** a → b and b → a questions, per level (rows default to medium). */
export function twoWay(topic: string, rows: Row[], fwd: (a: string, b: string) => string, rev: ((a: string, b: string) => string) | null, hintF: string, hintR: string): Gen[] {
  return ([1, 2, 3] as Level[]).flatMap(level => {
    const pool = rows.filter(r => (r[2] ?? 2) === level)
    if (pool.length < 4) return []
    const uniq = pool.filter(r => rows.filter(x => x[1] === r[1]).length === 1)
    return [
      g(level, topic, rng => {
        const row = pick(rng, pool)
        const [a, b] = row
        return { topic, prompt: fwd(a, b), correct: b, wrong: [...new Set(take(rng, rows, r => r[1] === b || conflicts(r, row), rows.length).map(r => r[1]))].slice(0, 5), notes: Object.fromEntries(rows.map(r => [r[1], `That goes with ${r[0]}, not ${a}.`])), hint: nudge(hintF, b), explanation: `${cap(a)}: ${b}.` }
      }),
      // reverse questions only when the answer is unique (e.g. never “which country uses the euro?”)
      ...(rev && uniq.length >= 4
        ? [
            g(level, topic, rng => {
              const row = pick(rng, uniq)
              const [a, b] = row
              return { topic, prompt: rev!(a, b), correct: a, wrong: [...new Set(take(rng, rows, r => r[0] === a || r[1] === b || conflicts(r, row), rows.length).map(r => r[0]))].slice(0, 5), notes: Object.fromEntries(rows.map(r => [r[0], `${cap(r[0])} goes with: ${r[1]}.`])), hint: nudge(hintR, a), explanation: `${cap(a)}: ${b}.` }
            }),
          ]
        : []),
    ]
  })
}

// ======================================================= World cultures & geography
const COUNTRIES: [string, string, string, string, string, Level][] = [
  ['Japan', 'Tokyo', 'East Asia', 'Japanese', 'yen', 1], ['China', 'Beijing', 'East Asia', 'Mandarin Chinese', 'yuan (renminbi)', 1], ['South Korea', 'Seoul', 'East Asia', 'Korean', 'won', 2],
  ['Mongolia', 'Ulaanbaatar', 'East Asia', 'Mongolian', 'tögrög', 3], ['India', 'New Delhi', 'South Asia', 'Hindi and English', 'rupee', 1], ['Pakistan', 'Islamabad', 'South Asia', 'Urdu', 'rupee', 2],
  ['Bangladesh', 'Dhaka', 'South Asia', 'Bengali', 'taka', 3], ['Nepal', 'Kathmandu', 'South Asia', 'Nepali', 'rupee', 3], ['Thailand', 'Bangkok', 'Southeast Asia', 'Thai', 'baht', 1],
  ['Vietnam', 'Hanoi', 'Southeast Asia', 'Vietnamese', 'dong', 2], ['Indonesia', 'Jakarta', 'Southeast Asia', 'Indonesian', 'rupiah', 2], ['Philippines', 'Manila', 'Southeast Asia', 'Filipino and English', 'peso', 2],
  ['Malaysia', 'Kuala Lumpur', 'Southeast Asia', 'Malay', 'ringgit', 3], ['Australia', 'Canberra', 'Oceania', 'English', 'Australian dollar', 1], ['New Zealand', 'Wellington', 'Oceania', 'English and Māori', 'New Zealand dollar', 2],
  ['Egypt', 'Cairo', 'North Africa', 'Arabic', 'Egyptian pound', 1], ['Morocco', 'Rabat', 'North Africa', 'Arabic and Berber', 'dirham', 3], ['Kenya', 'Nairobi', 'East Africa', 'Swahili and English', 'shilling', 2],
  ['Ethiopia', 'Addis Ababa', 'East Africa', 'Amharic', 'birr', 3], ['Nigeria', 'Abuja', 'West Africa', 'English', 'naira', 2], ['Ghana', 'Accra', 'West Africa', 'English', 'cedi', 3],
  ['Saudi Arabia', 'Riyadh', 'Middle East', 'Arabic', 'riyal', 2], ['Turkey', 'Ankara', 'Middle East and Europe', 'Turkish', 'lira', 2], ['Iran', 'Tehran', 'Middle East', 'Persian (Farsi)', 'rial', 2],
  ['United Arab Emirates', 'Abu Dhabi', 'Middle East', 'Arabic', 'dirham', 3], ['Russia', 'Moscow', 'Eastern Europe and North Asia', 'Russian', 'ruble', 1], ['Ukraine', 'Kyiv', 'Eastern Europe', 'Ukrainian', 'hryvnia', 2],
  ['Poland', 'Warsaw', 'Central Europe', 'Polish', 'złoty', 2], ['Germany', 'Berlin', 'Central Europe', 'German', 'euro', 1], ['France', 'Paris', 'Western Europe', 'French', 'euro', 1],
  ['Italy', 'Rome', 'Southern Europe', 'Italian', 'euro', 1], ['Spain', 'Madrid', 'Southern Europe', 'Spanish', 'euro', 1], ['Portugal', 'Lisbon', 'Southern Europe', 'Portuguese', 'euro', 2],
  ['Netherlands', 'Amsterdam', 'Western Europe', 'Dutch', 'euro', 2], ['Switzerland', 'Bern', 'Central Europe', 'German, French, Italian and Romansh', 'Swiss franc', 3], ['Sweden', 'Stockholm', 'Northern Europe', 'Swedish', 'krona', 2],
  ['Norway', 'Oslo', 'Northern Europe', 'Norwegian', 'krone', 2], ['Greece', 'Athens', 'Southern Europe', 'Greek', 'euro', 1], ['United Kingdom', 'London', 'Western Europe', 'English', 'pound sterling', 1],
  ['Ireland', 'Dublin', 'Western Europe', 'English and Irish', 'euro', 2], ['Czechia', 'Prague', 'Central Europe', 'Czech', 'koruna', 3], ['Hungary', 'Budapest', 'Central Europe', 'Hungarian', 'forint', 3],
  ['Brazil', 'Brasília', 'South America', 'Portuguese', 'real', 1], ['Argentina', 'Buenos Aires', 'South America', 'Spanish', 'peso', 2], ['Chile', 'Santiago', 'South America', 'Spanish', 'peso', 3],
  ['Peru', 'Lima', 'South America', 'Spanish and Quechua', 'sol', 3], ['Colombia', 'Bogotá', 'South America', 'Spanish', 'peso', 2], ['Mexico', 'Mexico City', 'North America', 'Spanish', 'peso', 1],
  ['Canada', 'Ottawa', 'North America', 'English and French', 'Canadian dollar', 1], ['United States', 'Washington, D.C.', 'North America', 'English', 'dollar', 1], ['Cuba', 'Havana', 'Caribbean', 'Spanish', 'peso', 2],
  ['Kazakhstan', 'Astana', 'Central Asia', 'Kazakh and Russian', 'tenge', 3], ['Singapore', 'Singapore', 'Southeast Asia', 'English, Malay, Mandarin and Tamil', 'Singapore dollar', 2],
]
const REGIONS = [...new Set(COUNTRIES.map(c => c[2]))]
const col = (i: 1 | 3 | 4): Row[] => COUNTRIES.map(c => [c[0], c[i], c[5]])
const world: Gen[] = [
  ...twoWay('Capitals', col(1), a => `What is the capital of ${/^(Philippines|Netherlands|United |Czechia$|Bahamas|Gambia)/.test(a) ? 'the ' + a : a}?`, (_, b) => `${b} is the capital of which country?`, 'Picture the map.', 'Think of the city’s region.'),
  ...twoWay('Currencies', col(4), a => `What is the currency of ${a}?`, (_, b) => `Which country’s currency is the ${b}?`, 'Euro countries share one currency.', 'Match the currency to its country.'),
  ...twoWay('Languages', col(3), a => `Which language (or languages) is most associated with official life in ${a}?`, null, 'Language often follows history and colonial ties.', ''),
  g(1, 'Regions', rng => {
    const [c, , r] = pick(rng, COUNTRIES)
    return { topic: 'Regions', prompt: `In which part of the world is ${c}?`, correct: r, wrong: take(rng, REGIONS.map(x => [x]), x => x[0] === r, 5).map(x => x[0]), hint: 'Use the continent and then the sub-region.', explanation: `${c} is in ${r}.` }
  }),
]

// ======================================================= Classics & humanities
const WORKS: Row[] = [
  ['the Iliad', 'Homer', 1], ['the Odyssey', 'Homer', 1], ['Oedipus Rex', 'Sophocles', 2], ['Antigone', 'Sophocles', 2], ['The Republic', 'Plato', 1], ['Nicomachean Ethics', 'Aristotle', 2],
  ['the Aeneid', 'Virgil', 2], ['Metamorphoses', 'Ovid', 3], ['The Divine Comedy', 'Dante Alighieri', 1], ['The Canterbury Tales', 'Geoffrey Chaucer', 2], ['Hamlet', 'William Shakespeare', 1],
  ['Don Quixote', 'Miguel de Cervantes', 1], ['Paradise Lost', 'John Milton', 2], ['The Prince', 'Niccolò Machiavelli', 1], ['Leviathan', 'Thomas Hobbes', 2], ['Two Treatises of Government', 'John Locke', 3],
  ['The Social Contract', 'Jean-Jacques Rousseau', 2], ['Critique of Pure Reason', 'Immanuel Kant', 3], ['Candide', 'Voltaire', 2], ['Pride and Prejudice', 'Jane Austen', 1], ['Frankenstein', 'Mary Shelley', 1],
  ['Crime and Punishment', 'Fyodor Dostoevsky', 2], ['War and Peace', 'Leo Tolstoy', 1], ['Les Misérables', 'Victor Hugo', 2], ['Moby-Dick', 'Herman Melville', 1], ['The Analects', 'Confucius (his followers)', 2],
  ['the Tao Te Ching', 'Laozi (traditionally)', 2], ['The Art of War', 'Sun Tzu', 1], ['the Ramayana', 'Valmiki (traditionally)', 3], ['The Tale of Genji', 'Murasaki Shikibu', 3], ['Things Fall Apart', 'Chinua Achebe', 2],
  ['One Hundred Years of Solitude', 'Gabriel García Márquez', 2], ['The Wealth of Nations', 'Adam Smith', 1], ['Thus Spoke Zarathustra', 'Friedrich Nietzsche', 3], ['The Wretched of the Earth', 'Frantz Fanon', 3],
]
const WORK_GIST: [string, string][] = [
  ['the Iliad', 'the wrath of Achilles during the Trojan War'], ['the Odyssey', 'Odysseus’s long journey home after Troy'], ['Oedipus Rex', 'a king who unknowingly fulfills a terrible prophecy'],
  ['Antigone', 'a woman who defies a king’s decree to bury her brother'], ['The Republic', 'a dialogue about justice and the ideal city-state'], ['the Aeneid', 'Aeneas’s journey to found the line that leads to Rome'],
  ['The Divine Comedy', 'a poet’s journey through Hell, Purgatory and Paradise'], ['Don Quixote', 'a man who reads too many chivalric romances and sets out as a knight'], ['The Prince', 'a frank manual of political realism for rulers'],
  ['Leviathan', 'an argument that a strong sovereign is needed to escape the “war of all against all”'], ['Candide', 'a satire of naive optimism'], ['Frankenstein', 'a scientist whose creation turns against him'],
  ['The Art of War', 'a classic treatise on strategy that stresses winning without fighting'], ['The Analects', 'sayings on virtue, ritual and good government'], ['Things Fall Apart', 'Igbo society as colonialism and missionaries arrive'],
  ['The Wealth of Nations', 'the case for division of labor and the “invisible hand” of markets'],
]
const PHIL: Row[] = [
  ['Socrates', 'questioning assumptions: “the unexamined life is not worth living”', 1], ['Plato', 'the theory of Forms and the ideal state', 1], ['Aristotle', 'virtue as a “golden mean” and systematic logic', 1],
  ['Epicurus', 'seeking pleasure as freedom from pain and anxiety', 2], ['Marcus Aurelius', 'Stoic focus on what is within your control', 2], ['René Descartes', '“I think, therefore I am” and radical doubt', 1],
  ['David Hume', 'empiricism and skepticism about causation', 2], ['Immanuel Kant', 'the categorical imperative', 1], ['John Stuart Mill', 'utilitarianism and the case for individual liberty', 2],
  ['Friedrich Nietzsche', '“God is dead” and the will to power', 2], ['Confucius', 'ren (humaneness), ritual and filial piety', 1], ['Laozi', 'wu wei, acting in harmony with the Way (Dao)', 2],
  ['Jean-Paul Sartre', 'existentialism: existence precedes essence', 2], ['Thomas Hobbes', 'life without government is “solitary, poor, nasty, brutish, and short”', 2],
  ['John Locke', 'natural rights and government by consent', 1], ['Karl Marx', 'class struggle as the engine of history', 1], ['John Rawls', 'justice as fairness and the “veil of ignorance”', 3],
  ['Simone de Beauvoir', '“one is not born, but rather becomes, a woman”', 3], ['Ibn Khaldun', 'a cyclical theory of dynasties and social cohesion (asabiyyah)', 3], ['Thomas Aquinas', 'reconciling Aristotle with Christian faith', 3],
]
const MYTH: [string, string, string][] = [
  ['Zeus', 'Jupiter', 'king of the gods and sky'], ['Poseidon', 'Neptune', 'the sea'], ['Hades', 'Pluto', 'the underworld'], ['Athena', 'Minerva', 'wisdom and strategic warfare'],
  ['Ares', 'Mars', 'war'], ['Aphrodite', 'Venus', 'love and beauty'], ['Hermes', 'Mercury', 'messenger of the gods'], ['Demeter', 'Ceres', 'harvest and agriculture'],
  ['Dionysus', 'Bacchus', 'wine and revelry'], ['Artemis', 'Diana', 'the hunt and the moon'], ['Hera', 'Juno', 'marriage and queen of the gods'], ['Hephaestus', 'Vulcan', 'fire and the forge'],
]
const humanities: Gen[] = [
  ...twoWay('Great books', WORKS, a => `Who wrote ${a}?`, (_, b) => `${b} is the author of which work?`, 'Think of the era and culture.', 'Match the author to the title.'),
  g(2, 'Great books', rng => {
    const [w, gist] = pick(rng, WORK_GIST)
    return { topic: 'Great books', prompt: `Which work is about ${gist}?`, correct: w, wrong: take(rng, WORK_GIST, x => x[0] === w, 5).map(x => x[0]), hint: 'Recall the central plot or argument.', explanation: `${cap(w)}: ${gist}.` }
  }),
  g(1, 'Great books', rng => {
    const [w, gist] = pick(rng, WORK_GIST)
    return { topic: 'Great books', prompt: `What is ${w} mainly about?`, correct: gist, wrong: take(rng, WORK_GIST, x => x[0] === w, 5).map(x => x[1]), hint: 'Think of the central story or argument.', explanation: `${cap(w)} is about ${gist}.` }
  }),
  ...twoWay('Philosophy', PHIL, a => `Which idea is most associated with ${a}?`, (_, b) => `Which thinker is associated with this idea: ${b}?`, 'Recall the thinker’s signature idea.', 'Recall who said or argued this.'),
  g(1, 'Myth', rng => {
    const [gr, ro, dom] = pick(rng, MYTH)
    return { topic: 'Myth', prompt: `In Greek myth, what was the domain or role of ${gr}?`, correct: dom, wrong: take(rng, MYTH, x => x[0] === gr, 5).map(x => x[2]), hint: 'The Romans called this deity ' + ro + '.', explanation: `${gr} (Roman ${ro}): ${dom}.` }
  }),
  g(2, 'Myth', rng => {
    const [gr, ro] = pick(rng, MYTH)
    return { topic: 'Myth', prompt: `Which Greek deity corresponds to the Roman ${ro}?`, correct: gr, wrong: take(rng, MYTH, x => x[0] === gr, 5).map(x => x[0]), hint: 'The Romans adopted and renamed Greek gods.', explanation: `${ro} is the Roman counterpart of ${gr}.` }
  }),
]

// ======================================================= History
const YEARS: [string, number, Level][] = [
  ['Code of Hammurabi', -1754, 3], ['Battle of Marathon', -490, 2], ['death of Alexander the Great', -323, 2], ['founding of the Roman Republic', -509, 3], ['assassination of Julius Caesar', -44, 1],
  ['fall of the Western Roman Empire', 476, 2], ['Muhammad’s Hijra to Medina', 622, 3], ['coronation of Charlemagne as emperor', 800, 3], ['Norman conquest of England', 1066, 1], ['signing of Magna Carta', 1215, 2],
  ['arrival of the Black Death in Europe', 1347, 2], ['fall of Constantinople', 1453, 2], ['Columbus’s first voyage to the Americas', 1492, 1], ['Martin Luther’s Ninety-five Theses', 1517, 2],
  ['defeat of the Spanish Armada', 1588, 3], ['signing of the Declaration of Independence', 1776, 1], ['ratification of the US Constitution', 1788, 3], ['start of the French Revolution', 1789, 1],
  ['Louisiana Purchase', 1803, 2], ['Napoleon’s defeat at Waterloo', 1815, 2], ['start of the American Civil War', 1861, 1], ['Emancipation Proclamation', 1863, 2], ['Meiji Restoration in Japan', 1868, 3],
  ['unification of Germany', 1871, 3], ['outbreak of World War I', 1914, 1], ['Russian Revolution', 1917, 1], ['Wall Street Crash', 1929, 2], ['outbreak of World War II in Europe', 1939, 1],
  ['atomic bombings of Hiroshima and Nagasaki', 1945, 1], ['independence of India and Pakistan', 1947, 2], ['founding of the People’s Republic of China', 1949, 2], ['Cuban Missile Crisis', 1962, 2],
  ['Apollo 11 Moon landing', 1969, 1], ['fall of the Berlin Wall', 1989, 1], ['dissolution of the Soviet Union', 1991, 1], ['September 11 attacks', 2001, 1],
]
const PEOPLE: Row[] = [
  ['Hammurabi', 'issuing an early written law code in Babylon', 3], ['Cyrus the Great', 'founding the Persian (Achaemenid) Empire', 2], ['Alexander the Great', 'conquering from Greece to northwest India', 1],
  ['Julius Caesar', 'conquering Gaul and dominating the late Roman Republic', 1], ['Augustus', 'becoming the first Roman emperor', 2], ['Constantine', 'legalizing Christianity and founding Constantinople', 2],
  ['Charlemagne', 'uniting much of western Europe as Holy Roman Emperor', 2], ['Saladin', 'retaking Jerusalem from the Crusaders', 3], ['Genghis Khan', 'founding the Mongol Empire', 1], ['Marco Polo', 'a European merchant’s famed travels across Asia', 2],
  ['Johannes Gutenberg', 'introducing movable-type printing to Europe', 1], ['Martin Luther', 'sparking the Protestant Reformation', 1], ['Suleiman the Magnificent', 'ruling the Ottoman Empire at its peak', 3],
  ['Peter the Great', 'modernizing Russia and founding St. Petersburg', 2], ['Napoleon Bonaparte', 'rising from the French Revolution to emperor', 1], ['Simón Bolívar', 'leading independence movements across northern South America', 2],
  ['Otto von Bismarck', 'unifying Germany under Prussian leadership', 3], ['Mahatma Gandhi', 'leading nonviolent resistance to British rule in India', 1], ['Franklin D. Roosevelt', 'the New Deal and leading the US through most of World War II', 1],
  ['Winston Churchill', 'leading Britain through World War II', 1], ['Mao Zedong', 'leading the Communist victory in China in 1949', 2], ['Nelson Mandela', 'ending apartheid and becoming South Africa’s first Black president', 1],
  ['Mikhail Gorbachev', 'reforms (glasnost and perestroika) as the Soviet Union ended', 2], ['Harriet Tubman', 'guiding enslaved people to freedom on the Underground Railroad', 1], ['Ashoka', 'ruling the Mauryan Empire and promoting Buddhism', 3],
  ['Qin Shi Huang', 'unifying China as its first emperor', 2], ['Zheng He', 'commanding Ming treasure fleets across the Indian Ocean', 3], ['Mansa Musa', 'ruling Mali and making a legendary pilgrimage to Mecca', 3],
  ['Toussaint Louverture', 'leading the Haitian Revolution', 3], ['Catherine the Great', 'expanding the Russian Empire in the 1700s', 3], ['Abraham Lincoln', 'leading the Union and ending slavery', 1], ['Susan B. Anthony', 'campaigning for women’s suffrage', 2],
]
const ord = (n: number) => `${n}${['th', 'st', 'nd', 'rd'][(n % 100 - 20) % 10] ?? ['th', 'st', 'nd', 'rd'][n % 100] ?? 'th'}`
const century = (y: number) => (y < 0 ? `${ord(Math.ceil(-y / 100))} century BCE` : `${ord(Math.ceil(y / 100))} century`)
const when = (y: number) => (y < 0 ? `${-y} BCE` : String(y))
const history: Gen[] = [
  ...twoWay('Key figures', PEOPLE, a => `${a} is best known for what?`, (_, b) => `Who is best known for ${b}?`, 'Recall the era and region.', 'Match the achievement to the person.'),
  ...([1, 2, 3] as Level[]).flatMap(level => {
    const pool = YEARS.filter(y => y[2] === level)
    if (pool.length < 4) return []
    return [
      g(level, 'Timelines', rng => {
        const [ev, y] = pick(rng, pool)
        const c = century(y)
        const near = shuffle(rng, [-2, -1, 1, 2].map(d => y + d * 100).filter(v => v !== 0 && Math.abs(v) < 2100)).slice(0, 5).map(century).filter(x => x !== c)
        return { topic: 'Timelines', prompt: `In which century did ${the(ev)} take place?`, correct: c, wrong: near, hint: 'Anchor it to a famous date nearby.', explanation: `The ${ev}: ${when(y)}, in the ${c}.` }
      }),
      g(level, 'Timelines', rng => {
        // events from one era, so the order takes real reasoning rather than spotting an outlier
        const window = level === 1 ? 260 : level === 2 ? 170 : 110
        let picked: [string, number][] = []
        for (let t = 0; t < 40 && picked.length < 4; t++) {
          const [, anchor] = pick(rng, YEARS)
          const near = shuffle(rng, YEARS.filter(e => Math.abs(e[1] - anchor) <= window))
          const chosen: [string, number][] = []
          for (const [e, y] of near) if (chosen.every(c => Math.abs(c[1] - y) >= 8)) chosen.push([e, y])
          if (chosen.length >= 4) picked = chosen.slice(0, 4)
        }
        if (picked.length < 4) picked = shuffle(rng, YEARS).slice(0, 4).map(e => [e[0], e[1]] as [string, number])
        const first = picked.reduce((m, x) => (x[1] < m[1] ? x : m))
        const order = [...picked].sort((x, y) => x[1] - y[1]).map(p => `${the(p[0])} (${when(p[1])})`).join(', then ')
        return {
          topic: 'Timelines',
          prompt: `Which of these happened first: ${picked.map(p => the(p[0])).join('; ')}?`,
          correct: the(first[0]),
          wrong: picked.filter(p => p !== first).map(p => the(p[0])),
          hint: 'Anchor each event in its century, then compare neighbors.',
          explanation: `In order: ${order}.`,
        }
      }),
    ]
  }),
]

// ======================================================= Government & politics
const SYSTEMS: Row[] = [
  ['the United Kingdom', 'a parliamentary constitutional monarchy', 1], ['the United States', 'a presidential federal republic', 1], ['Canada', 'a federal parliamentary constitutional monarchy', 2],
  ['Germany', 'a federal parliamentary republic', 2], ['France', 'a semi-presidential republic', 2], ['Japan', 'a parliamentary constitutional monarchy', 2], ['India', 'a federal parliamentary republic', 2],
  ['China', 'a one-party state led by the Communist Party', 1], ['Saudi Arabia', 'an absolute monarchy', 2], ['Iran', 'a theocratic republic', 3], ['Brazil', 'a presidential federal republic', 3],
  ['Australia', 'a federal parliamentary constitutional monarchy', 3], ['Switzerland', 'a federal republic known for direct democracy', 3], ['Russia', 'a semi-presidential federation with a strong presidency', 3],
]
const GOV_TERMS: Row[] = [
  ['separation of powers', 'dividing government among legislative, executive and judicial branches', 1], ['checks and balances', 'each branch having ways to limit the others', 1],
  ['federalism', 'sharing power between a national government and state governments', 1], ['judicial review', 'courts’ power to strike down laws that violate the constitution', 2],
  ['the filibuster', 'a Senate tactic of extended debate to delay or block a vote', 2], ['a bicameral legislature', 'a lawmaking body with two chambers', 1], ['the Electoral College', 'the body of electors that formally chooses the US president', 1],
  ['impeachment', 'the House’s formal charging of an official, followed by a Senate trial', 2], ['habeas corpus', 'the right to challenge unlawful detention before a judge', 2], ['due process', 'the guarantee that government must follow fair legal procedures', 2],
  ['sovereignty', 'supreme authority within a territory', 2], ['soft power', 'influence through culture, values and diplomacy rather than force', 2], ['proportional representation', 'allocating legislative seats in proportion to votes received', 2],
  ['first-past-the-post voting', 'the candidate with the most votes in a district wins, even without a majority', 2], ['a vote of no confidence', 'a parliamentary vote that can bring down a government', 2],
  ['a unitary state', 'a country where central government holds ultimate authority', 3], ['an oligarchy', 'rule by a small group', 3], ['a theocracy', 'government guided by religious law or leaders', 2], ['a coalition government', 'a government formed by several parties that together hold a majority', 2],
  ['the Supremacy Clause', 'the rule that federal law overrides conflicting state law', 3], ['the Commerce Clause', 'Congress’s power to regulate trade among the states', 3], ['a pocket veto', 'a president’s refusal to sign a bill at the end of a session by simply not acting', 3],
  ['civil liberties', 'protections of individuals from government overreach', 2], ['the veto', 'a chief executive’s power to reject a bill', 1],
]
const AMENDS: Row[] = [
  ['the First Amendment', 'freedom of speech, religion, press, assembly and petition', 1], ['the Second Amendment', 'the right to keep and bear arms', 1], ['the Fourth Amendment', 'protection from unreasonable searches and seizures', 2],
  ['the Fifth Amendment', 'due process and protection against self-incrimination and double jeopardy', 2], ['the Sixth Amendment', 'the right to a speedy public trial and a lawyer', 2], ['the Eighth Amendment', 'a ban on cruel and unusual punishment', 2],
  ['the Tenth Amendment', 'powers not given to the federal government are reserved to the states or the people', 3], ['the Thirteenth Amendment', 'the abolition of slavery', 1], ['the Fourteenth Amendment', 'citizenship and equal protection of the laws', 2],
  ['the Fifteenth Amendment', 'the right to vote regardless of race', 3], ['the Nineteenth Amendment', 'women’s right to vote', 1], ['the Twenty-second Amendment', 'a two-term limit for presidents', 3], ['the Twenty-sixth Amendment', 'lowering the voting age to 18', 3],
]
const CASES: Row[] = [
  ['Marbury v. Madison (1803)', 'established judicial review', 1], ['McCulloch v. Maryland (1819)', 'affirmed implied federal powers and federal supremacy over states', 3], ['Brown v. Board of Education (1954)', 'ruled racial segregation in public schools unconstitutional', 1],
  ['Plessy v. Ferguson (1896)', 'upheld “separate but equal”', 2], ['Miranda v. Arizona (1966)', 'required police to warn suspects of their rights', 1], ['Gideon v. Wainwright (1963)', 'guaranteed a lawyer to defendants who cannot afford one', 2],
  ['Tinker v. Des Moines (1969)', 'protected students’ symbolic speech at school', 3], ['Gibbons v. Ogden (1824)', 'broadly defined Congress’s power over interstate commerce', 3],
]
const ORGS: Row[] = [
  ['the United Nations', 'maintaining international peace and cooperation, with a five-permanent-member Security Council', 1], ['the World Trade Organization', 'setting and policing global trade rules', 2],
  ['the International Monetary Fund', 'promoting global monetary stability and lending to countries in financial crisis', 2], ['the World Bank', 'financing development and poverty reduction', 2],
  ['NATO', 'collective defense, where an attack on one member is treated as an attack on all', 1], ['the European Union', 'a single market and shared institutions among European member states', 1],
  ['ASEAN', 'political and economic cooperation among Southeast Asian nations', 3], ['OPEC', 'coordinating oil production among major exporters', 2], ['the World Health Organization', 'coordinating international public health', 2],
  ['the International Criminal Court', 'prosecuting war crimes, genocide and crimes against humanity', 3], ['the African Union', 'promoting unity and cooperation among African states', 3],
]
const gov: Gen[] = [
  ...twoWay('Systems of government', SYSTEMS, a => `How is the government of ${a} best described?`, (_, b) => `Which country is ${b}?`, 'Think about who the head of state and head of government are.', 'Match the system to its example.'),
  ...twoWay('Political concepts', GOV_TERMS, a => `What does ${a} mean?`, (_, b) => `Which term means ${b}?`, 'Recall the civics definition.', 'Match the idea to the term.'),
  ...twoWay('US Constitution', AMENDS, a => `What does ${a} protect or establish?`, (_, b) => `Which amendment covers ${b}?`, 'Recall the Bill of Rights and later amendments.', 'Match the right to its amendment.'),
  ...twoWay('Landmark cases', CASES, a => `What did ${a} decide?`, (_, b) => `Which Supreme Court case ${b}?`, 'Recall the case’s headline holding.', 'Match the holding to the case.'),
  ...twoWay('International organizations', ORGS, a => `What is ${a} mainly for?`, (_, b) => `Which organization is mainly for ${b}?`, 'Recall each body’s mission.', 'Match the mission to the body.'),
]

// ======================================================= Economics
const ECON_TERMS: Row[] = [
  ['opportunity cost', 'the value of the next-best alternative you give up', 1], ['scarcity', 'limited resources set against unlimited wants', 1], ['the law of demand', 'as price rises, quantity demanded falls (other things equal)', 1],
  ['the law of supply', 'as price rises, quantity supplied rises (other things equal)', 1], ['market equilibrium', 'the price where quantity demanded equals quantity supplied', 1], ['price elasticity of demand', 'how strongly quantity demanded responds to a price change', 2],
  ['diminishing marginal utility', 'each extra unit consumed adds less satisfaction than the one before', 2], ['comparative advantage', 'producing a good at a lower opportunity cost than others', 1], ['GDP', 'the market value of all final goods and services produced in a country in a year', 1],
  ['inflation', 'a sustained rise in the general price level', 1], ['fiscal policy', 'government decisions on spending and taxation', 1], ['monetary policy', 'a central bank’s control of interest rates and the money supply', 1],
  ['a recession', 'a significant, widespread decline in economic activity', 1], ['cyclical unemployment', 'joblessness caused by a downturn in the business cycle', 2], ['structural unemployment', 'joblessness from a mismatch between workers’ skills and available jobs', 2],
  ['frictional unemployment', 'short-term joblessness while people move between jobs', 2], ['an externality', 'a cost or benefit that falls on people who did not choose it', 2], ['a public good', 'a good that is non-excludable and non-rivalrous', 2],
  ['the free-rider problem', 'people benefit from a good without paying for it', 3], ['moral hazard', 'taking more risk because someone else bears the cost', 3], ['adverse selection', 'hidden information that attracts the riskiest participants', 3],
  ['a sunk cost', 'a past cost that cannot be recovered and should not drive future choices', 2], ['economies of scale', 'average cost falling as output grows', 2], ['a monopoly', 'a market with a single seller and high barriers to entry', 1],
  ['an oligopoly', 'a market dominated by a few large firms', 2], ['stagflation', 'high inflation combined with high unemployment and weak growth', 3], ['real versus nominal values', 'adjusting for inflation versus not adjusting', 2],
  ['the Gini coefficient', 'a measure of income inequality from 0 (equal) to 1 (maximal inequality)', 3], ['a tariff', 'a tax on imported goods', 1], ['the multiplier effect', 'an initial change in spending causing a larger change in total output', 3],
  ['a budget deficit', 'government spending exceeding revenue in a year', 2], ['the national debt', 'the accumulation of past deficits', 2], ['creative destruction', 'new innovations displacing old industries and firms', 3],
]
const ECONOMISTS: Row[] = [
  ['Adam Smith', 'the “invisible hand” and the division of labor', 1], ['David Ricardo', 'comparative advantage in trade', 2], ['Thomas Malthus', 'warning that population growth outruns food supply', 3],
  ['Karl Marx', 'a critique of capitalism centered on class conflict', 1], ['John Maynard Keynes', 'arguing governments should boost demand in downturns', 1], ['Milton Friedman', 'monetarism and free-market advocacy', 2],
  ['Friedrich Hayek', 'prices as signals that coordinate dispersed knowledge', 2], ['Joseph Schumpeter', 'creative destruction', 3], ['Ronald Coase', 'transaction costs and the nature of the firm', 3],
  ['Amartya Sen', 'welfare, famines and human capabilities', 3], ['Daniel Kahneman', 'behavioral economics and prospect theory', 2], ['Elinor Ostrom', 'how communities successfully manage shared resources', 3], ['Thomas Piketty', 'long-run inequality (r > g)', 3],
]
type Combo = 'Price rises, quantity falls' | 'Price falls, quantity rises' | 'Both price and quantity rise' | 'Both price and quantity fall'
const SHIFTS: [string, Combo, Level][] = [
  ['A frost destroys much of the coffee crop.', 'Price rises, quantity falls', 1], ['A new technology lowers the cost of making solar panels.', 'Price falls, quantity rises', 1],
  ['Incomes rise for consumers of a normal good, such as restaurant meals.', 'Both price and quantity rise', 2], ['The price of tea, a substitute, rises sharply; consider the market for coffee.', 'Both price and quantity rise', 2],
  ['The price of printers, a complement, rises sharply; consider the market for ink cartridges.', 'Both price and quantity fall', 3], ['A new tax is imposed on sellers of cigarettes.', 'Price rises, quantity falls', 2],
  ['The government subsidizes electric-vehicle producers.', 'Price falls, quantity rises', 2], ['A health report convinces consumers that spinach is far healthier.', 'Both price and quantity rise', 1],
  ['A strike halts production at the main supplier of sneakers.', 'Price rises, quantity falls', 1], ['Consumers shift away from DVDs as streaming improves.', 'Both price and quantity fall', 2],
]
const COMBOS: Combo[] = ['Price rises, quantity falls', 'Price falls, quantity rises', 'Both price and quantity rise', 'Both price and quantity fall']
const POLICY: [string, string, Level, string[]][] = [
  ['A price ceiling is set below the equilibrium price.', 'a shortage', 1, ['a surplus', 'a rise in the equilibrium price', 'no change, because the ceiling is not binding']],
  ['A price floor (like a minimum wage) is set above the equilibrium price.', 'a surplus (unemployment, in the labor market)', 2, ['a shortage of the good', 'a fall in the price below equilibrium', 'no change, because the floor is not binding']],
  ['A central bank raises interest rates sharply.', 'borrowing and spending fall, cooling inflation', 1, ['borrowing and spending rise, heating up inflation', 'businesses invest more because loans are cheaper', 'the currency weakens as foreign capital leaves']],
  ['A country’s currency depreciates.', 'its exports become cheaper for foreigners and imports cost more', 2, ['its exports become more expensive for foreigners and imports cost less', 'both exports and imports become cheaper', 'its exports and its imports both cost more']],
  ['A tariff is placed on imported steel.', 'domestic steel producers gain while domestic buyers pay more', 2, ['domestic steel buyers gain because steel gets cheaper', 'both domestic producers and buyers gain', 'foreign producers gain market share at home']],
  ['A government cuts taxes during a recession.', 'disposable income and demand rise, stimulating output', 2, ['disposable income falls and demand weakens', 'the government budget surplus grows', 'output falls because consumers save every extra dollar']],
  ['A central bank buys large amounts of government bonds (quantitative easing).', 'bond prices rise, long-term interest rates fall and reserves in the banking system grow', 3, ['bond prices fall and long-term interest rates rise', 'the money supply shrinks as bonds are removed from circulation', 'banks lose reserves and lending is squeezed']],
  ['Two countries each specialize in the good they produce at lower opportunity cost, then trade.', 'both can consume more than before', 2, ['only the larger country gains', 'both lose jobs and consume less', 'the country with the absolute advantage in both goods gains and the other loses']],
]
const econ: Gen[] = [
  ...twoWay('Economic concepts', ECON_TERMS, a => `In economics, what is ${a}?`, (_, b) => `Which concept is described as ${b}?`, 'Recall the textbook definition.', 'Match the definition to the term.'),
  ...twoWay('Economists', ECONOMISTS, a => `Which idea is ${a} best known for?`, (_, b) => `Which economist is associated with ${b}?`, 'Recall the era and school of thought.', 'Match the idea to the thinker.'),
  ...([1, 2, 3] as Level[]).flatMap(level => {
    const sh = SHIFTS.filter(s => s[2] === level), po = POLICY.filter(s => s[2] === level)
    const out: Gen[] = []
    if (sh.length)
      out.push(g(level, 'Supply and demand', rng => {
        const [ev, combo] = pick(rng, sh)
        return { topic: 'Supply and demand', prompt: `${ev} What happens to the equilibrium price and quantity?`, correct: combo, wrong: COMBOS.filter(c => c !== combo), hint: 'Decide whether supply or demand shifts, and in which direction.', explanation: `${combo}.` }
      }))
    if (po.length)
      out.push(g(level, 'Policy effects', rng => {
        const [ev, effect, , wrongs] = pick(rng, po)
        return { topic: 'Policy effects', prompt: `${ev} What is the most likely effect?`, correct: effect, wrong: wrongs, hint: 'Trace the effect on incentives and prices.', explanation: `The most likely effect: ${effect}.` }
      }))
    return out
  }),
]

// ======================================================= Materials science
const STRUCT: Row[] = [
  ['copper', 'face-centered cubic (FCC)', 1], ['aluminum', 'face-centered cubic (FCC)', 1], ['gold', 'face-centered cubic (FCC)', 1], ['silver', 'face-centered cubic (FCC)', 2], ['nickel', 'face-centered cubic (FCC)', 2], ['lead', 'face-centered cubic (FCC)', 3],
  ['iron (at room temperature)', 'body-centered cubic (BCC)', 1], ['chromium', 'body-centered cubic (BCC)', 2], ['tungsten', 'body-centered cubic (BCC)', 2], ['molybdenum', 'body-centered cubic (BCC)', 3], ['sodium', 'body-centered cubic (BCC)', 3],
  ['magnesium', 'hexagonal close-packed (HCP)', 2], ['zinc', 'hexagonal close-packed (HCP)', 2], ['titanium (at room temperature)', 'hexagonal close-packed (HCP)', 2], ['cobalt', 'hexagonal close-packed (HCP)', 3], ['beryllium', 'hexagonal close-packed (HCP)', 3],
]
const LATTICE: [string, string, string, string][] = [
  ['simple cubic', '6', '0.52', '1'], ['body-centered cubic (BCC)', '8', '0.68', '2'], ['face-centered cubic (FCC)', '12', '0.74', '4'], ['hexagonal close-packed (HCP)', '12', '0.74', '6'],
]
const MAT_TERMS: Row[] = [
  ['a unit cell', 'the smallest repeating block of a crystal lattice', 1], ['the lattice parameter', 'the edge length of a unit cell', 2], ['Miller indices', 'integers that label crystal planes and directions', 2],
  ['the coordination number', 'the number of nearest neighbors around an atom', 2], ['the atomic packing factor', 'the fraction of a unit cell’s volume filled by atoms', 2], ['a vacancy', 'a missing atom in the lattice', 1],
  ['an interstitial defect', 'an extra atom squeezed between regular lattice sites', 2], ['a dislocation', 'a line defect whose motion allows metals to deform plastically', 1], ['a grain boundary', 'the interface between two crystals of different orientation', 2],
  ['ductility', 'the ability to deform plastically without breaking', 1], ['brittleness', 'fracture with little or no plastic deformation', 1], ['toughness', 'the energy a material absorbs before fracturing', 2],
  ['hardness', 'resistance to localized plastic deformation such as indentation', 2], ['Young’s modulus', 'stiffness: stress per unit strain in the elastic region', 1], ['yield strength', 'the stress at which permanent deformation begins', 1],
  ['fatigue', 'failure under repeated cyclic loading below the yield strength', 2], ['creep', 'slow permanent deformation under constant load at high temperature', 3], ['annealing', 'heating and slow cooling to soften a metal and relieve stress', 2],
  ['work hardening', 'a metal getting stronger as it is plastically deformed', 2], ['an alloy', 'a metal mixed with other elements', 1], ['a solid solution', 'solute atoms dissolved in a host lattice', 3], ['a eutectic', 'the composition that melts and freezes at a single, lowest temperature', 3],
  ['the lever rule', 'a tool for finding phase fractions in a two-phase region of a phase diagram', 3], ['steel', 'an alloy of iron and a small amount of carbon', 1], ['a thermoplastic', 'a polymer that softens when heated and can be remolded', 2],
  ['a thermoset', 'a polymer that cures into a permanent cross-linked network', 2], ['a ceramic', 'a hard, brittle, high-melting inorganic compound', 1], ['a composite', 'a material combining two or more phases to get properties neither has alone', 2],
  ['doping', 'adding small amounts of impurity atoms to control a semiconductor’s conductivity', 2], ['the band gap', 'the energy needed to excite an electron into the conduction band', 2], ['the Hall–Petch effect', 'smaller grains make a metal stronger', 3],
  ['galvanic corrosion', 'accelerated corrosion of the more active metal when two metals are in electrical contact in an electrolyte', 3], ['quench and temper', 'rapid cooling for hardness followed by reheating to regain toughness', 3],
]
const materials: Gen[] = [
  g(1, 'Crystal structures', rng => {
    const [m, st] = pick(rng, STRUCT.filter(r => (r[2] ?? 2) === 1))
    return { topic: 'Crystal structures', prompt: `What crystal structure does ${m} have?`, correct: st, wrong: ['face-centered cubic (FCC)', 'body-centered cubic (BCC)', 'hexagonal close-packed (HCP)', 'simple cubic', 'diamond cubic'].filter(x => x !== st).slice(0, 4), hint: 'Recall FCC: Cu, Al, Au, Ag, Ni, Pb; BCC: Fe, Cr, W, Mo; HCP: Mg, Zn, Ti, Co.', explanation: `${cap(m)} is ${st}.` }
  }),
  g(2, 'Crystal structures', rng => {
    const [m, st] = pick(rng, STRUCT.filter(r => (r[2] ?? 2) >= 2))
    return { topic: 'Crystal structures', prompt: `What crystal structure does ${m} have?`, correct: st, wrong: ['face-centered cubic (FCC)', 'body-centered cubic (BCC)', 'hexagonal close-packed (HCP)', 'simple cubic', 'diamond cubic'].filter(x => x !== st).slice(0, 4), hint: 'Recall FCC: Cu, Al, Au, Ag, Ni, Pb; BCC: Fe, Cr, W, Mo; HCP: Mg, Zn, Ti, Co.', explanation: `${cap(m)} is ${st}.` }
  }),
  g(2, 'Crystal structures', rng => {
    const [m, st] = pick(rng, STRUCT)
    return { topic: 'Crystal structures', prompt: `Which of these metals has a ${st} structure?`, correct: m, wrong: take(rng, STRUCT, r => r[1] === st, 3).map(r => r[0]), hint: 'Recall FCC: Cu, Al, Au, Ag, Ni, Pb; BCC: Fe, Cr, W, Mo; HCP: Mg, Zn, Ti, Co.', explanation: `${cap(m)} is ${st}.` }
  }),
  g(1, 'Lattices', rng => {
    const [s, cn] = pick(rng, LATTICE)
    return { topic: 'Lattices', prompt: `What is the coordination number of a ${s} structure?`, correct: cn, wrong: ['4', '6', '8', '12', '14'].filter(x => x !== cn).slice(0, 4), hint: 'Count nearest neighbors touching one atom.', explanation: `${cap(s)}: coordination number ${cn}.` }
  }),
  g(2, 'Lattices', rng => {
    const [s, , apf] = pick(rng, LATTICE.filter(x => x[0] !== 'hexagonal close-packed (HCP)'))
    return { topic: 'Lattices', prompt: `What is the atomic packing factor of a ${s} structure?`, correct: apf, wrong: ['0.34', '0.52', '0.68', '0.74', '0.90'].filter(x => x !== apf).slice(0, 4), hint: 'FCC (and HCP) are the densest possible packings of equal spheres.', explanation: `${cap(s)}: packing factor ${apf}.` }
  }),
  g(2, 'Lattices', rng => {
    const [s, , , n] = pick(rng, LATTICE.filter(x => x[0] !== 'hexagonal close-packed (HCP)'))
    return { topic: 'Lattices', prompt: `How many atoms belong to one unit cell of a ${s} structure?`, correct: n, wrong: ['1', '2', '4', '6', '8'].filter(x => x !== n).slice(0, 4), hint: 'Corner atoms are shared by 8 cells, face atoms by 2.', explanation: `${cap(s)}: ${n} atoms per unit cell (corners count 1/8, faces 1/2, center 1).` }
  }),
  g(2, 'Lattices', rng => {
    const [s, , , , d] = pick(rng, [['FCC', '', '', '', 'close-packed along the face diagonal'], ['BCC', '', '', '', 'close-packed along the body diagonal'], ['simple cubic', '', '', '', 'close-packed along the cube edge']] as string[][])
    const all = ['close-packed along the face diagonal', 'close-packed along the body diagonal', 'close-packed along the cube edge', 'not close-packed along any direction']
    return { topic: 'Lattices', prompt: `In a ${s} unit cell, atoms touch each other along which direction?`, correct: d, wrong: all.filter(x => x !== d), hint: 'Picture which atoms are in contact in the cell.', explanation: `${s}: atoms touch ${d.replace('close-packed along', 'along')}.` }
  }),
  ...twoWay('Materials concepts', MAT_TERMS, a => `In materials science, what is ${a}?`, (_, b) => `Which term describes ${b}?`, 'Recall the definition.', 'Match the description to the term.'),
]

export const tableGens: Record<'materials' | 'econ' | 'gov' | 'history' | 'humanities' | 'world', Gen[]> = { materials, econ, gov, history, humanities, world }
