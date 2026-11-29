// "On this day": real events with their real calendar dates, each paired with an echo into how we work and live now.
// Tuple: [month, day, year (negative = BC), title, story, echo]
export type DayEvent = { m: number; d: number; year: number; title: string; story: string; echo: string }
type Row = [number, number, number, string, string, string]

const ROWS: Row[] = [
  [1, 1, 1801, 'Piazzi finds Ceres', 'Giuseppe Piazzi spots a faint moving point in Taurus from Palermo, the first asteroid ever seen and now classed as a dwarf planet.', 'A gap in the planets’ spacing predicted something should be there. Good models tell you where to look.'],
  [1, 1, 1983, 'The internet switches protocols', 'ARPANET flips from its old protocol to TCP/IP on a single “flag day”, the moment the modern internet is born.', 'A hard cutover with no fallback. Standards win when everyone agrees to switch on the same day.'],
  [1, 3, 1959, 'Alaska becomes the 49th state', 'Alaska joins the Union, by far the largest U.S. state by area.', 'Purchased for about two cents an acre in 1867 and mocked as “Seward’s Folly”. Judging an asset by today’s use misses its option value.'],
  [1, 9, 2007, 'Jobs unveils the iPhone', 'On stage in San Francisco, Steve Jobs announces “an iPod, a phone, and an internet communicator” as one device.', 'Three products collapsed into one. Great product strategy often removes categories rather than adding features.'],
  [1, 10, -49, 'Caesar crosses the Rubicon', 'Julius Caesar leads his legion across the river that marked the edge of his province, igniting civil war with the words “the die is cast”.', 'Some decisions cannot be undone once taken. We still say “crossing the Rubicon” for them.'],
  [1, 15, 2001, 'Wikipedia goes live', 'Jimmy Wales and Larry Sanger launch a free encyclopedia that anyone can edit, after an expert-written version had stalled.', 'Lowering the barrier to contribute beat gatekeeping. The wisdom of crowds works when contributions are independent and corrected.'],
  [1, 17, 1773, 'Cook crosses the Antarctic Circle', 'Captain James Cook’s Resolution becomes the first ship known to cross the Antarctic Circle, though ice turns it back before it sees land.', 'Exploration often proves that something is hard before it proves it is possible.'],
  [1, 24, 1848, 'Gold at Sutter’s Mill', 'James Marshall finds gold in a California millrace, setting off a rush that remakes the West.', 'The people who got reliably rich sold supplies. Levi Strauss sold trousers to miners.'],
  [1, 26, 1950, 'India becomes a republic', 'The Constitution of India takes effect, drafted over nearly three years under B. R. Ambedkar.', 'India chose a deliberately long, argued-over charter for the largest democracy on Earth.'],
  [1, 27, 1880, 'Edison patents the lightbulb', 'Thomas Edison receives a patent for a carbon-filament lamp, after testing thousands of materials.', 'The invention was the whole system: bulbs, wiring, generators and metering sold as one.'],
  [1, 28, 1986, 'Challenger is lost', 'Space Shuttle Challenger breaks apart 73 seconds after launch, with cold-stiffened O-rings the immediate cause.', 'Engineers had flagged the risk but “it worked last time” became accepted. Sociologists call it normalization of deviance.'],
  [1, 30, 1948, 'Gandhi is assassinated', 'Mohandas Gandhi is shot in New Delhi, five months after India’s independence and Partition.', 'The movement he led showed that disciplined non-violence can move an empire.'],
  [2, 4, 2004, 'Thefacebook launches', 'Mark Zuckerberg opens a college-only social network from a Harvard dorm room.', 'Starting with a tight, dense community made the network valuable early. Many platforms start small on purpose.'],
  [2, 11, 1990, 'Mandela walks free', 'Nelson Mandela is released from prison after 27 years, a step toward ending apartheid.', 'Negotiation with a former adversary became the path to a peaceful transition.'],
  [2, 12, 1809, 'Darwin and Lincoln are born', 'Two men born on the same day in different countries would reshape how we see nature and how we see human freedom.', 'Ideas that look unrelated often share a root: the courage to follow evidence.'],
  [2, 14, 1876, 'Two telephone filings, same day', 'Alexander Graham Bell’s patent application and Elisha Gray’s caveat for a similar device reach the patent office on one day.', 'Simultaneous invention is common. Filing first and executing well decided who owned the market.'],
  [2, 18, 1930, 'Pluto is discovered', 'Clyde Tombaugh confirms a moving dot on photographic plates at Lowell Observatory by comparing images taken days apart.', 'Blinking two images is just diffing. Spotting what changed is a powerful and old trick.'],
  [2, 20, 1962, 'John Glenn orbits Earth', 'Friendship 7 completes three orbits, making Glenn the first American to circle the planet.', 'Falling behind Gagarin pushed the U.S. to catch up quickly. Competition set the pace.'],
  [2, 28, 1953, 'The double helix is worked out', 'James Watson and Francis Crick realize DNA’s structure, building on X-ray data from Rosalind Franklin’s lab.', 'Breakthroughs rarely belong to one person. Credit and data flow is a recurring problem.'],
  [3, 6, 1957, 'Ghana gains independence', 'Ghana becomes the first sub-Saharan African colony to win independence, under Kwame Nkrumah.', 'One success reshaped expectations and sparked a wave across the continent within a decade.'],
  [3, 10, 1876, '“Mr. Watson, come here”', 'Alexander Graham Bell speaks the first intelligible words over a telephone to his assistant in the next room.', 'The first use case was tiny and mundane. Platforms often begin with a trivial demo.'],
  [3, 12, 1930, 'The Salt March begins', 'Gandhi sets out on foot with followers for the sea at Dandi, about 240 miles away, to defy the British salt tax.', 'A simple, visible, personal act did more than a complicated argument could.'],
  [3, 12, 1989, 'A proposal for the web', 'Tim Berners-Lee hands his boss a document about linking information; the boss writes “vague but exciting” on it.', 'Big ideas often arrive sounding vague. Funding the exciting part anyway can change the world.'],
  [3, 14, 1879, 'Einstein is born', 'Albert Einstein is born in Ulm, Germany, who would later redefine space, time and energy.', 'He worked in a patent office when he wrote his 1905 papers. Fresh perspectives often come from outside the field.'],
  [3, 15, -44, 'The Ides of March', 'Julius Caesar is stabbed in the Senate by a group of senators who feared he wanted to be king.', 'Removing a leader without a plan for what follows tends to produce more instability.'],
  [3, 23, 1857, 'The first passenger elevator', 'Elisha Otis installs a safety-brake elevator in a New York department store.', 'A trust feature (it won’t fall) unlocked a whole product category and the skyscraper.'],
  [3, 31, 1889, 'The Eiffel Tower opens', 'Gustave Eiffel’s iron tower opens as the world’s tallest structure, to protests from many Paris artists.', 'Meant to stand for 20 years, it survived because it became useful as a radio mast.'],
  [4, 1, 1976, 'Apple is founded', 'Steve Jobs, Steve Wozniak and Ronald Wayne start Apple Computer, selling a hand-built circuit board kit.', 'A hobbyist board became a company because someone cared about how it felt to use.'],
  [4, 4, 1968, 'Martin Luther King Jr. is killed', 'Dr. King is shot in Memphis, where he had come to support striking sanitation workers.', 'His last campaign was about dignity at work, tying civil rights and economic justice together.'],
  [4, 4, 1975, 'Microsoft is founded', 'Bill Gates and Paul Allen start a company to write software for the Altair microcomputer.', 'They bet that software, not hardware, would be where the value ended up.'],
  [4, 6, 1896, 'The modern Olympics begin', 'The first modern Olympic Games open in Athens with 14 nations taking part.', 'An ancient ritual was revived as a global brand. Heritage can be a powerful product.'],
  [4, 7, 1948, 'The WHO is established', 'The World Health Organization is created, coordinating health work across nations.', 'It later coordinated the campaign that eradicated smallpox, a rare case of success on a global problem.'],
  [4, 12, 1961, 'Gagarin reaches orbit', 'Yuri Gagarin circles Earth once in 108 minutes aboard Vostok 1.', 'The first win in space cost the U.S. a lot of pride, and prompted a national commitment to the Moon.'],
  [4, 15, 1912, 'The Titanic sinks', 'RMS Titanic goes down in the North Atlantic after striking an iceberg, with too few lifeboats for those aboard.', '“Unsinkable” was marketing that became a belief. Safety rules were rewritten afterward, including 24-hour radio watches.'],
  [4, 18, 1906, 'San Francisco earthquake', 'A major earthquake and the fires that followed destroy much of San Francisco.', 'Fire caused most of the damage. Failures often cascade through connected systems.'],
  [4, 22, 1500, 'Cabral reaches Brazil', 'Pedro Álvares Cabral’s fleet, bound for India, lands on the coast of what is now Brazil.', 'Brazil’s Portuguese language and its place in the Atlantic world trace back to one navigational detour.'],
  [4, 26, 1986, 'Chernobyl', 'A reactor explodes during a safety test at Chernobyl, spreading radioactive material across Europe.', 'A rigid chain of command and secrecy slowed the response. Bad news must travel up fast.'],
  [4, 27, 1994, 'South Africa votes', 'South Africans of all races vote together in the country’s first democratic election.', 'Queues lasted hours, and people waited. Participation is its own message.'],
  [4, 30, 1789, 'Washington takes office', 'George Washington is sworn in as the first U.S. president in New York City.', 'Every action set a precedent, including stepping down after two terms.'],
  [5, 1, 1931, 'The Empire State Building opens', 'It opens as the world’s tallest building, completed in about 14 months, ahead of schedule and under budget.', 'Careful sequencing, with steel arriving just in time, made speed possible.'],
  [5, 5, 1961, 'Alan Shepard flies', 'Alan Shepard becomes the first American in space on a 15-minute suborbital flight.', 'A modest first step set the stage for the larger goal announced three weeks later.'],
  [5, 6, 1937, 'The Hindenburg burns', 'The airship catches fire while landing at Lakehurst, New Jersey, ending the age of passenger airships.', 'Public trust in a technology can vanish in about half a minute, on camera.'],
  [5, 10, 1869, 'The Golden Spike', 'The Union Pacific and Central Pacific railroads meet at Promontory Summit, Utah, completing the first U.S. transcontinental line.', 'A coast-to-coast trip dropped from months to about a week, changing how markets worked.'],
  [5, 11, 1997, 'Deep Blue beats Kasparov', 'IBM’s Deep Blue wins a six-game match against world champion Garry Kasparov.', 'Chess fell to brute-force search. Many “intelligent” tasks yield to scale before they yield to understanding.'],
  [5, 14, 1796, 'Jenner’s first vaccination', 'Edward Jenner inoculates a boy with cowpox material to protect him from smallpox.', 'The word “vaccine” comes from vacca, Latin for cow. Observing milkmaids was the data source.'],
  [5, 20, 1927, 'Lindbergh takes off', 'Charles Lindbergh leaves New York in the Spirit of St. Louis on the first solo nonstop flight across the Atlantic.', 'The Orteig Prize of 25,000 dollars drew many competing teams. Incentive prizes change what people attempt.'],
  [5, 25, 1961, 'Kennedy’s Moon speech', 'President Kennedy asks Congress to commit to landing a man on the Moon before the decade is out.', 'A clear, dated, measurable goal made enormous coordination possible.'],
  [5, 29, 1453, 'Constantinople falls', 'Ottoman forces under Mehmed II take Constantinople after a siege, using huge cannon against its ancient walls.', 'Technology that outclasses old defenses can end a thousand-year institution.'],
  [6, 6, 1944, 'D-Day', 'Allied forces land on the beaches of Normandy in the largest amphibious invasion in history.', 'It rested on deception, logistics and weather forecasting as much as on courage.'],
  [6, 15, 1215, 'Magna Carta sealed', 'King John agrees to limits on royal power at Runnymede.', 'It established that even the ruler is subject to law. The idea mattered more than the document did.'],
  [6, 18, 1815, 'Waterloo', 'Napoleon’s final defeat comes at Waterloo against Wellington and Blücher.', 'The phrase “meeting your Waterloo” endures for a reason. Plans that depend on one thing going right are fragile.'],
  [6, 19, 1865, 'Juneteenth', 'Union troops arrive in Galveston, Texas, and announce that enslaved people are free, over two years after the Emancipation Proclamation.', 'News traveled slowly. A rule does not matter until it reaches the people it affects.'],
  [6, 28, 1914, 'Sarajevo', 'Archduke Franz Ferdinand is assassinated in Sarajevo, the spark for the First World War.', 'A tangle of alliances turned a local incident into a global one. Tightly coupled systems amplify shocks.'],
  [7, 2, 1964, 'Civil Rights Act signed', 'President Lyndon Johnson signs the Civil Rights Act, outlawing segregation in public places and employment discrimination.', 'Law and persistent organizing worked together, and neither alone would have been enough.'],
  [7, 4, 1776, 'Declaration of Independence', 'The Continental Congress approves the Declaration of Independence.', 'A founding document is also a pitch: it explains why, not just what.'],
  [7, 5, 1687, 'Newton’s Principia', 'Isaac Newton’s Principia appears, laying out the laws of motion and universal gravitation. Edmond Halley paid for the printing.', 'One set of rules explained both falling apples and orbiting planets. Unification is the great payoff of theory.'],
  [7, 9, 1816, 'Argentina declares independence', 'The Congress of Tucumán proclaims the independence of the United Provinces of the Río de la Plata.', 'Independence movements across South America followed similar and overlapping timelines.'],
  [7, 10, 1856, 'Nikola Tesla is born', 'Tesla is born in what is now Croatia and later champions alternating current.', 'The “war of the currents” was won on distribution, since AC could travel long distances efficiently.'],
  [7, 14, 1789, 'The Bastille falls', 'A Paris crowd storms the Bastille prison, a symbol of royal power.', 'The prison held only seven prisoners. Symbols can matter more than their practical value.'],
  [7, 16, 1969, 'Apollo 11 launches', 'Saturn V lifts off from Cape Kennedy carrying Armstrong, Aldrin and Collins toward the Moon.', 'Roughly 400,000 people contributed. Ambitious goals are won by huge, well-coordinated teams.'],
  [7, 20, 1969, 'The Moon landing', 'Neil Armstrong and Buzz Aldrin land the Eagle on the Moon while the guidance computer is overloaded with alarms.', 'The software was built to drop low-priority tasks and keep the critical ones running. Graceful degradation saved the landing.'],
  [7, 25, 1978, 'First IVF baby', 'Louise Brown is born in Oldham, England, the first baby conceived through in vitro fertilization.', 'The work faced years of criticism and went on to help millions of families.'],
  [7, 26, 1956, 'Nasser nationalizes Suez', 'Egyptian president Gamal Abdel Nasser announces the nationalization of the Suez Canal.', 'The resulting crisis showed that old colonial powers could no longer act alone.'],
  [8, 6, 1945, 'Hiroshima', 'The first atomic bomb used in war is dropped on Hiroshima, Japan.', 'It ushered in the nuclear age and the logic of deterrence that has shaped strategy since.'],
  [8, 12, 1981, 'The IBM PC arrives', 'IBM launches the Personal Computer, built mostly from off-the-shelf parts and an operating system licensed from Microsoft.', 'An open design created an ecosystem of clones, and the value moved to the software.'],
  [8, 13, 1961, 'The Berlin Wall goes up', 'East Germany begins sealing the border in Berlin with barbed wire, soon replaced by concrete.', 'Millions had left East Germany before it was built. Walls are a response to people leaving.'],
  [8, 15, 1947, 'India’s independence', 'India becomes independent at midnight, and Partition displaces millions as Pakistan is created.', 'Independence and Partition arrived together, with a border drawn in a matter of weeks.'],
  [8, 24, 79, 'Vesuvius erupts', 'By the traditional date, Mount Vesuvius buries Pompeii and Herculaneum in ash and pumice.', 'The buried towns preserved everyday life better than any palace could.'],
  [8, 28, 1963, '“I have a dream”', 'Martin Luther King Jr. speaks at the March on Washington before about 250,000 people.', 'The most famous line was largely improvised. Preparation made improvisation possible.'],
  [9, 2, 1945, 'Japan surrenders', 'Japan signs the instrument of surrender aboard the USS Missouri in Tokyo Bay, ending the Second World War.', 'Postwar reconstruction became a model for building a stable peace through investment.'],
  [9, 4, 1998, 'Google is incorporated', 'Larry Page and Sergey Brin incorporate Google, working from a garage in Menlo Park.', 'PageRank used links as votes, an old idea from academic citation applied at web scale.'],
  [9, 5, 1977, 'Voyager 1 launches', 'NASA launches Voyager 1, which later became the first human-made object to enter interstellar space.', 'A planetary alignment that happens once in 175 years made the mission possible, and engineers made use of it.'],
  [9, 9, 1947, 'The first computer bug', 'Operators of the Harvard Mark II tape a moth found in a relay into their log, noting “first actual case of bug being found”.', 'The word “bug” was already in use for faults. Keeping a log made the story last.'],
  [9, 15, 1830, 'Liverpool and Manchester Railway opens', 'The world’s first intercity passenger railway opens, with steam locomotives running to a timetable.', 'The first fatality was on opening day, a reminder that new technologies come with new risks.'],
  [9, 16, 1810, 'El Grito de Dolores', 'Father Miguel Hidalgo calls on his parish in Dolores to rise against Spanish rule, starting Mexico’s war of independence.', 'Mexico still celebrates it each year with a re-enactment of the call.'],
  [9, 17, 1787, 'The U.S. Constitution is signed', 'Delegates in Philadelphia sign a new constitution after a summer of debate.', 'It was designed around compromise, such as two chambers, so that no side wins everything.'],
  [9, 18, 1851, 'The New York Times is founded', 'The paper begins publishing as the New-York Daily Times.', 'It is among the longest-running brands in news, and it is still reinventing its business model.'],
  [9, 28, 1928, 'Fleming notices penicillin', 'Alexander Fleming sees mold killing bacteria on a neglected petri dish.', 'Chance favors the prepared observer. Florey and Chain turned the observation into a drug years later.'],
  [10, 1, 1908, 'The Model T debuts', 'Ford introduces the Model T, aimed at ordinary families.', 'Standardization and the later moving assembly line cut its price drastically over time.'],
  [10, 1, 1949, 'The People’s Republic of China', 'Mao Zedong proclaims the People’s Republic of China in Beijing.', 'It marked the end of a long civil war and the start of a very different chapter.'],
  [10, 3, 1990, 'German reunification', 'East and West Germany reunite, less than a year after the Berlin Wall fell.', 'It was administratively complex, as two currencies, legal systems and economies had to be merged.'],
  [10, 4, 1957, 'Sputnik', 'The Soviet Union launches Sputnik 1, the first artificial satellite, with a simple radio beep.', 'The shock led the U.S. to create NASA and to invest in science education.'],
  [10, 12, 1492, 'Columbus lands in the Americas', 'Columbus’s fleet makes landfall in the Bahamas, beginning sustained European contact with the Americas.', 'It started the Columbian Exchange of crops, animals and diseases between the hemispheres.'],
  [10, 14, 1066, 'The Battle of Hastings', 'William of Normandy defeats King Harold II, and England is reshaped by the Norman conquest.', 'English still carries the layers: cow and pig from Old English, beef and pork from Norman French.'],
  [10, 25, 1415, 'Agincourt', 'An English army outnumbered several times over defeats the French, aided by longbows and muddy ground.', 'Terrain and tools beat numbers.'],
  [10, 29, 1923, 'Turkey becomes a republic', 'Mustafa Kemal Atatürk proclaims the Republic of Turkey.', 'A rapid program of reforms followed, including a new alphabet and legal code.'],
  [10, 29, 1929, 'Black Tuesday', 'Stock prices collapse on Wall Street, deepening the crash that led into the Great Depression.', 'Leverage amplified losses. Debt makes a system more fragile than it looks.'],
  [10, 29, 1969, 'The first ARPANET message', 'A UCLA computer begins sending the word “LOGIN” to a machine at the Stanford Research Institute, and the system crashes after “LO”.', 'The first message was literally “lo”. Ship, learn, fix.'],
  [10, 31, 1517, 'Luther’s Ninety-five Theses', 'Martin Luther sends his arguments against the sale of indulgences, a spark for the Reformation.', 'The printing press carried the ideas across Europe in weeks.'],
  [11, 3, 1957, 'Laika flies', 'Sputnik 2 carries a dog named Laika, the first animal to orbit Earth.', 'It showed that a living creature could survive launch and weightlessness, at a cost that still troubles many.'],
  [11, 4, 1922, 'Tutankhamun’s tomb found', 'Howard Carter’s team uncovers the first step down to the tomb of Tutankhamun in the Valley of the Kings.', 'It was found after years of fruitless digging and a funder about to pull out.'],
  [11, 7, 1917, 'The October Revolution', 'The Bolsheviks seize power in Petrograd, on a date that was in October in Russia’s old calendar.', 'Calendars differ, which is why Russia’s October Revolution is marked in November.'],
  [11, 8, 1895, 'Röntgen discovers X-rays', 'Wilhelm Röntgen notices a glowing screen across his lab while testing a cathode-ray tube and goes on to image his wife’s hand.', 'Within weeks, doctors around the world were using it. The first Nobel Prize in Physics followed.'],
  [11, 9, 1989, 'The Berlin Wall opens', 'After a confusing press conference, East Berliners crowd the checkpoints and the border opens.', 'A miscommunicated announcement accelerated an outcome that was already in motion.'],
  [11, 11, 1918, 'The Armistice', 'Fighting on the Western Front ends at 11 a.m. after more than four years of war.', 'The terms of the peace that followed planted seeds of the next conflict.'],
  [11, 17, 1869, 'The Suez Canal opens', 'The canal opens, linking the Mediterranean and the Red Sea and cutting the route between Europe and Asia by thousands of kilometers.', 'A single chokepoint can carry a huge share of world trade, as the 2021 blockage showed.'],
  [11, 19, 1863, 'The Gettysburg Address', 'Abraham Lincoln speaks for about two minutes at the dedication of a cemetery, using 272 words.', 'The featured speaker talked for two hours. Brevity is easier to remember.'],
  [11, 24, 1859, 'On the Origin of Species', 'Darwin’s book is published, and the first printing of 1,250 copies sells out on the first day.', 'He sat on the idea for twenty years until Wallace’s letter pushed him to publish.'],
  [12, 1, 1955, 'Rosa Parks refuses to move', 'Rosa Parks declines to give up her bus seat in Montgomery, Alabama, and the Montgomery bus boycott follows.', 'The boycott lasted 381 days and succeeded thanks to organization and carpools as well as courage.'],
  [12, 2, 1942, 'The first nuclear chain reaction', 'Enrico Fermi’s team achieves a controlled, self-sustaining chain reaction in a pile of graphite and uranium beneath a Chicago stadium.', 'The control rods were the safety plan. Design for the off switch first.'],
  [12, 7, 1941, 'Pearl Harbor', 'Japan attacks the U.S. naval base at Pearl Harbor, bringing the United States into the Second World War.', 'Warnings existed but were scattered across agencies. Information that is not shared is not information.'],
  [12, 9, 1968, 'The Mother of All Demos', 'Douglas Engelbart shows a mouse, hypertext, video calls and shared editing in a live 90-minute demo.', 'Most of what he showed took decades to become ordinary. Vision often comes long before products.'],
  [12, 10, 1901, 'The first Nobel Prizes', 'The first Nobel Prizes are awarded on the fifth anniversary of Alfred Nobel’s death.', 'Nobel, the inventor of dynamite, wanted to be remembered for something other than weapons.'],
  [12, 12, 1901, 'Marconi’s transatlantic signal', 'Guglielmo Marconi receives the letter “S” in Morse code in Newfoundland, sent from Cornwall, England.', 'Many experts said radio waves could not follow the curve of the Earth. The ionosphere later explained why they did.'],
  [12, 14, 1911, 'Amundsen reaches the South Pole', 'Roald Amundsen’s team arrives first at the pole, weeks ahead of Scott’s British party.', 'He used dogs and skis and planned for margin, where Scott relied on ponies and motor sledges.'],
  [12, 16, 1773, 'The Boston Tea Party', 'Colonists dump a shipment of East India Company tea into Boston Harbor to protest taxation without representation.', 'The Tea Act had made the tea cheaper. The fight was over who had the right to tax.'],
  [12, 17, 1903, 'The Wright brothers fly', 'Orville Wright flies 120 feet in 12 seconds at Kitty Hawk, North Carolina, in a powered, controlled aircraft.', 'They built their own wind tunnel to test wing shapes. Instrumenting the problem beat guessing.'],
  [12, 21, 1913, 'The first crossword', 'Arthur Wynne publishes a “word-cross” puzzle in the New York World, the ancestor of the crossword.', 'A newspaper filler became a global daily habit, which is a nice lesson in how a small, fresh puzzle can pull people back each day.'],
  [12, 25, 800, 'Charlemagne is crowned', 'Pope Leo III crowns Charlemagne emperor in Rome, reviving the title in the West.', 'The coronation tied political power to religious legitimacy for a thousand years.'],
  [12, 26, 1991, 'The Soviet Union dissolves', 'The Supreme Soviet formally ends the existence of the USSR, a day after Gorbachev resigned.', 'It ended without a major war, which many observers had not expected.'],
  [12, 28, 1895, 'The first paid film screening', 'The Lumière brothers show short films to a paying audience at a Paris café.', 'Early viewers reportedly flinched at an oncoming train. Novelty is part of every new medium.'],
]

export const ON_THIS_DAY: DayEvent[] = ROWS.map(([m, d, year, title, story, echo]) => ({ m, d, year, title, story, echo }))

export function formatYear(y: number) {
  return y < 0 ? `${-y} BC` : y < 100 ? `AD ${y}` : String(y)
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
export const dayLabel = (e: DayEvent) => `${MONTHS[e.m - 1]} ${e.d}`

/** Days from (m,d) to the event, counting forward through the year (a fixed non-leap calendar). */
const DIM = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
const ordinal = (m: number, d: number) => DIM.slice(0, m - 1).reduce((a, b) => a + b, 0) + d

/** The event for a date ("YYYY-MM-DD"): an exact match if there is one, otherwise the next one coming up. */
export function eventFor(date: string): { event: DayEvent; exact: boolean; daysAway: number } {
  const [y, m, d] = date.split('-').map(Number)
  const here = ordinal(m, Math.min(d, DIM[m - 1]))
  let best: { event: DayEvent; away: number }[] = []
  let min = 999
  for (const e of ON_THIS_DAY) {
    const away = (ordinal(e.m, e.d) - here + 365) % 365
    if (away < min) {
      min = away
      best = []
    }
    if (away === min) best.push({ event: e, away })
  }
  return { event: best[(y + d) % best.length].event, exact: min === 0, daysAway: min }
}
