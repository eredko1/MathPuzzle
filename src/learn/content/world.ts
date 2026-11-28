import { lesson } from '../types'

export const worldLessons = [
  // ---------------------------------------------------------------- ECONOMICS
  lesson({
    id: 'econ-supply-demand', subject: 'econ', title: 'Supply, demand and prices', level: 1, minutes: 4,
    summary: 'How markets set prices, what shifts the curves, elasticity, and when markets fail.',
    body: `Prices are the signals that coordinate millions of strangers.

## Demand and supply
- **Demand:** as price rises, buyers want less (**the law of demand**). The curve slopes down.
- **Supply:** as price rises, sellers offer more. The curve slopes up.
- The **equilibrium price** is where the two meet: no shortage, no surplus.

## Moving along vs. shifting
A change in **price** moves you *along* a curve. Anything else shifts the whole curve:
- **Demand shifters:** income, tastes, prices of substitutes and complements, expectations, number of buyers.
- **Supply shifters:** input costs, technology, taxes and subsidies, number of sellers.

! If demand rises and supply is unchanged, both the equilibrium price **and** quantity go up. If supply falls with demand unchanged, price goes up but quantity goes down.

## Elasticity
**Elasticity** measures how strongly quantity responds to price. Goods with close substitutes or that are luxuries tend to be **elastic**; necessities (insulin, gasoline in the short run) are **inelastic**. A tax is paid mostly by whichever side is less elastic.

## Interventions
- **Price ceiling** (rent control) below equilibrium causes a **shortage**.
- **Price floor** (minimum wage, crop supports) above equilibrium causes a **surplus**.
- A **tax** wedge shrinks the quantity traded and creates **deadweight loss**.

## When markets fail
- **Externalities:** costs or benefits to third parties (pollution, vaccines).
- **Public goods:** non-rival and non-excludable (national defense), so people free-ride.
- **Monopoly power** and **information asymmetry** (the used-car "lemons" problem).

Economists' core habit: *incentives matter, and everything has an opportunity cost*: the best alternative you give up.`,
    quiz: [
      ['Supply and demand lesson', 1, 'A price ceiling set below the equilibrium price causes', 'a shortage', ['a surplus', 'higher quality', 'no effect'], 'Quantity demanded exceeds supplied.', 'Rent control is the classic example.'],
      ['Supply and demand lesson', 1, 'If consumer incomes rise and a good is normal, demand', 'shifts right (increases)', ['shifts left', 'stays the same', 'moves along the curve to a lower price'], 'Income is a demand shifter.', 'Higher price and quantity result.'],
      ['Supply and demand lesson', 1, 'A good with many close substitutes tends to have', 'elastic demand', ['inelastic demand', 'zero demand', 'upward-sloping demand'], 'Buyers can easily switch.', 'A small price rise cuts quantity a lot.'],
      ['Supply and demand lesson', 1, 'The opportunity cost of a choice is', 'the value of the best alternative given up', ['its dollar price', 'its sunk cost', 'its total profit'], 'What you gave up.', 'Everything costs something forgone.'],
    ],
  }),
  lesson({
    id: 'econ-macro', subject: 'econ', title: 'The macroeconomy', level: 2, minutes: 5,
    summary: 'GDP, inflation, unemployment, and how central banks and governments steer the economy.',
    body: `Macroeconomics zooms out to the whole economy.

## The big three numbers
- **GDP:** the market value of final goods and services produced in a country in a period. "Real" GDP removes inflation. Growth in real GDP per person is what raises living standards.
- **Inflation:** the rate prices rise overall (measured by CPI). Moderate inflation (about 2% is a common target) is normal; high inflation erodes savings and distorts decisions.
- **Unemployment:** the share of the labor force without a job but looking for one. It does not count people who've stopped looking.

## The business cycle
Economies alternate **expansions** and **recessions**. Recession is a broad, sustained fall in activity.

## Two levers
- **Monetary policy** (the central bank, e.g. the Federal Reserve): raising **interest rates** cools borrowing, spending and inflation; cutting rates stimulates. Tools include the policy rate, open-market operations and quantitative easing.
- **Fiscal policy** (government): spending and taxes. Deficit spending can boost demand in a downturn; a **deficit** is one year's shortfall, the **debt** is the accumulated total.

! The Fed targets stable prices and maximum employment (its "dual mandate"), and is designed to be independent of day-to-day politics.

## Money, trade and growth
- **Comparative advantage:** even if one country is better at everything, both gain by specializing in what they give up least to produce. This is the logic behind trade.
- **Exchange rates:** a stronger currency makes imports cheaper and exports pricier.
- **Long-run growth** comes from capital, labor, and above all **productivity**: technology, education and institutions.

**Keynes** argued demand can fall short and governments should step in; **Hayek** and **Friedman** stressed markets, prices and the limits of intervention. Both shaped today's debates.`,
    quiz: [
      ['Macroeconomics lesson', 2, 'To fight high inflation a central bank typically', 'raises interest rates', ['lowers interest rates', 'prints more money', 'cuts taxes'], 'Cool the economy.', 'Higher rates reduce borrowing and spending.'],
      ['Macroeconomics lesson', 2, 'The principle of comparative advantage says countries gain from trade by', 'specializing in goods with the lowest opportunity cost', ['exporting everything', 'banning imports', 'producing only what they use'], 'It is about opportunity cost, not absolute skill.', 'Both sides can gain.'],
      ['Macroeconomics lesson', 2, 'The government deficit is', 'the shortfall in one year when spending exceeds revenue', ['the total accumulated debt', 'the trade imbalance', 'the money supply'], 'Flow versus stock.', 'The debt is the sum of past deficits (less surpluses).'],
      ['Macroeconomics lesson', 2, 'Which long-run factor most drives rising living standards?', 'productivity growth', ['a larger money supply', 'higher tariffs', 'lower population'], 'Output per worker.', 'Technology, skills and institutions.'],
    ],
  }),

  // ---------------------------------------------------------------- GOVERNMENT
  lesson({
    id: 'gov-constitution', subject: 'gov', title: 'How the US Constitution works', level: 1, minutes: 4,
    summary: 'Separation of powers, checks and balances, federalism, and the Bill of Rights.',
    body: `The framers of 1787 feared concentrated power, so they split it up in three ways.

## 1. Separation of powers
- **Congress (Article I)** makes laws: a **House** (population-based) and a **Senate** (two per state).
- **The President (Article II)** executes them and is commander in chief.
- **The courts (Article III)** interpret them.

## 2. Checks and balances
Each branch can restrain the others:
- The President can **veto** bills; Congress can **override** with two-thirds of each chamber.
- The Senate confirms judges and ratifies treaties; Congress can **impeach** and remove officials.
- Courts can strike laws down through **judicial review**, established in *Marbury v. Madison* (1803).

! The "Great Compromise" gave big states power in the House and small states equal power in the Senate.

## 3. Federalism
Power is shared between the national government and the states. The **Tenth Amendment** reserves unlisted powers to the states or the people. The **Supremacy Clause** makes federal law the highest law where the two conflict.

## The Bill of Rights
The first ten amendments (1791) protect individuals from government:
- **1st:** religion, speech, press, assembly, petition.
- **2nd:** bear arms. **4th:** no unreasonable searches.
- **5th:** due process, no self-incrimination. **6th:** fair trial, counsel.
- **8th:** no cruel and unusual punishment. **10th:** reserved powers.

Later amendments extended rights: the **13th** (ended slavery), **14th** (equal protection and due process, applied to states), **15th** (voting regardless of race), **19th** (women's suffrage), **26th** (voting at 18).

Amending the Constitution is deliberately hard: two-thirds of Congress and three-fourths of the states.`,
    quiz: [
      ['US Constitution lesson', 1, 'The power of courts to strike down laws that violate the Constitution is called', 'judicial review', ['the veto', 'impeachment', 'federalism'], 'Established in Marbury v. Madison.', 'It is an important check on Congress and the president.'],
      ['US Constitution lesson', 1, 'Which amendment reserves powers not given to the federal government to the states or people?', 'the Tenth', ['the First', 'the Fifth', 'the Nineteenth'], 'The last in the Bill of Rights.', 'It underlies federalism.'],
      ['US Constitution lesson', 1, 'Congress can override a presidential veto with', 'a two-thirds vote in both chambers', ['a simple majority', 'a Supreme Court order', 'a state vote'], 'A high bar.', 'It ensures broad agreement.'],
      ['US Constitution lesson', 1, 'The Great Compromise created a Congress with', 'a House by population and a Senate with equal state representation', ['two houses by population', 'one house only', 'a Senate chosen by the president'], 'Big states and small states.', 'It resolved the 1787 dispute over representation.'],
    ],
  }),
  lesson({
    id: 'gov-systems', subject: 'gov', title: 'Systems of government around the world', level: 2, minutes: 4,
    summary: 'Presidential vs. parliamentary, federal vs. unitary, electoral systems, and why they matter.',
    body: `Countries answer the same questions in different ways: who governs, how are they chosen, and how is power divided?

## Executive and legislature
- **Presidential** (US, Brazil, Mexico): the president is elected separately from the legislature, with a fixed term. Strong separation of powers; potential for gridlock.
- **Parliamentary** (UK, Canada, India, Germany, Japan): the legislature chooses the **prime minister**, who needs its confidence and can fall to a no-confidence vote. Executive and legislature are fused, so governing is often quicker.
- **Semi-presidential** (France, Russia): a directly elected president *and* a prime minister.

## Head of state vs. head of government
In a **constitutional monarchy** (UK, Japan, Sweden, Spain) the monarch is a ceremonial head of state while an elected prime minister runs the government. In many parliamentary republics (Germany, India) a largely ceremonial president plays that role.

## How power is divided geographically
- **Unitary** (France, Japan, UK): power is concentrated in the central government.
- **Federal** (US, Germany, India, Brazil, Canada, Australia): power is constitutionally shared with regional units.

## Electoral systems
- **First-past-the-post** (US, UK, Canada): the candidate with the most votes in a district wins. Tends toward **two major parties**.
- **Proportional representation** (Netherlands, Israel, much of Europe): seats match vote shares. Encourages many parties and **coalition governments**.

! Systems aren't good or bad in the abstract. Each trades off stability, representation and accountability.

## Beyond democracy
- **Authoritarian** regimes concentrate power with limited competition (one-party states, military regimes, personalist rule).
- **Hybrid** regimes hold elections that aren't fully free or fair.
- Real democracies also depend on **rule of law**, a free press, independent courts and peaceful transfers of power, not only voting.`,
    quiz: [
      ['Systems of government lesson', 2, 'In a parliamentary system the prime minister is', 'chosen by and accountable to the legislature', ['elected separately by the people', 'appointed by the monarch alone', 'a judge'], 'Needs the confidence of parliament.', 'A no-confidence vote can remove them.'],
      ['Systems of government lesson', 2, 'Proportional representation tends to produce', 'multi-party systems and coalition governments', ['a strict two-party system', 'a presidency', 'a monarchy'], 'Seats follow vote share.', 'Small parties can win seats.'],
      ['Systems of government lesson', 2, 'Which of these is a federal country?', 'Germany', ['France', 'Japan', 'Sweden'], 'Think Länder.', 'France and Japan are unitary states.'],
      ['Systems of government lesson', 2, 'In a constitutional monarchy the monarch typically', 'serves as a ceremonial head of state', ['writes the laws', 'leads the army alone', 'chooses all judges'], 'Elected officials hold the real power.', 'Examples: the UK, Japan and Sweden.'],
    ],
  }),

  // ---------------------------------------------------------------- HISTORY
  lesson({
    id: 'hist-revolutions', subject: 'history', title: 'Age of revolutions', level: 2, minutes: 5,
    summary: 'The Enlightenment, and the American, French, Haitian and Latin American revolutions.',
    body: `Between about 1688 and 1830 a handful of ideas reshaped the world: that **people have natural rights**, that **government rests on consent**, and that **reason** can improve society.

## The Enlightenment
- **Locke:** life, liberty and property; government by consent, and a right to rebel against tyranny.
- **Montesquieu:** separate the powers of government.
- **Rousseau:** the "general will" and popular sovereignty.
- **Voltaire:** tolerance and free speech. **Adam Smith:** markets and the division of labor.

## American Revolution (1775–1783)
Colonists objected to taxation without representation. The **Declaration of Independence** (1776) turned Locke's ideas into a founding statement. Victory (with French help) led to the Articles of Confederation and then the 1787 Constitution.

## French Revolution (1789–1799)
Fiscal crisis, inequality and Enlightenment ideas toppled the monarchy. The **Declaration of the Rights of Man**, the Terror, and finally **Napoleon** followed. His legal code and conquests spread revolutionary ideas across Europe.

## Haitian Revolution (1791–1804)
The only successful large-scale slave uprising: led by **Toussaint Louverture**, it created the first independent Black republic. It shook the slave-holding world.

## Latin American independence (1810s–1820s)
With Spain weakened by Napoleon, leaders such as **Simón Bolívar** and **José de San Martín** won independence across South America.

! The pattern: ideas + a financial crisis + a weakened ruler = revolution. And revolutions often bring dictatorship or war before stability.

## Legacy
Constitutions, citizen rights, nationalism, and the later abolition of slavery all grew from this era, and so did the backlash and the tensions we still argue about.`,
    quiz: [
      ['Revolutions lesson', 2, 'Which thinker argued that government rests on the consent of the governed and people may overthrow tyranny?', 'John Locke', ['Thomas Hobbes', 'Niccolò Machiavelli', 'Karl Marx'], 'Life, liberty, property.', 'His ideas shaped the Declaration of Independence.'],
      ['Revolutions lesson', 2, 'The Haitian Revolution was led by', 'Toussaint Louverture', ['Simón Bolívar', 'Napoleon', 'José de San Martín'], 'Formerly enslaved leader.', 'It produced the first independent Black republic in 1804.'],
      ['Revolutions lesson', 2, 'The French Revolution of 1789 ended with the rise of', 'Napoleon Bonaparte', ['Louis XVI', 'Robespierre as king', 'Charlemagne'], 'The general who became emperor.', 'His code and wars spread revolutionary ideas.'],
      ['Revolutions lesson', 2, 'Montesquieu influenced the US Constitution with his idea of', 'separating the powers of government', ['absolute monarchy', 'a planned economy', 'divine right'], 'Executive, legislative, judicial.', 'The framers built it into their design.'],
    ],
  }),
  lesson({
    id: 'hist-20th', subject: 'history', title: 'The twentieth century in outline', level: 2, minutes: 5,
    summary: 'Two world wars, the Cold War, decolonization, and the rise of a global economy.',
    body: `**Before 1914:** empires, alliances and industrial arms races set the stage.

## World War I (1914–1918)
Triggered by the assassination of Archduke Franz Ferdinand in Sarajevo, alliance obligations turned a regional crisis into a continental one. Trenches, machine guns and artillery produced mass casualties. The **Treaty of Versailles** punished Germany; the Russian Revolution (1917) created the first communist state.

## Between the wars
The **Great Depression** (1929 onward) devastated economies and helped extremists rise: **fascism** in Italy and **Nazism** in Germany.

## World War II (1939–1945)
Began with Germany's invasion of Poland. It was global, killed about 70 million people, and included the **Holocaust**, the systematic murder of six million Jews and millions of others. It ended after the atomic bombings of Hiroshima and Nagasaki.

## The Cold War (1947–1991)
The US and the Soviet Union, each with nuclear weapons, competed without ever fighting directly: containment, the **Marshall Plan**, NATO versus the Warsaw Pact, the Berlin Wall, Korea, Vietnam, the Cuban Missile Crisis and the space race.

! The postwar order built institutions we still use: the **United Nations**, the IMF and World Bank, and later the European Union.

## Decolonization
After 1945 India (1947), most of Africa and much of Asia gained independence from European empires, often with partition, conflict and difficult state-building.

## The end of the century
The Berlin Wall fell in 1989 and the USSR dissolved in 1991. China's **economic opening** from 1978 lifted hundreds of millions out of poverty. Globalization, containerized shipping, and then the internet, tied the world together as never before.`,
    quiz: [
      ['20th century lesson', 2, 'The event that sparked World War I was the assassination of', 'Archduke Franz Ferdinand', ['Tsar Nicholas II', 'Kaiser Wilhelm', 'Winston Churchill'], 'Sarajevo, 1914.', 'Alliances then dragged the great powers in.'],
      ['20th century lesson', 2, 'The Cold War rivalry was between', 'the United States and the Soviet Union', ['Britain and France', 'China and Japan', 'Germany and Italy'], 'Two nuclear superpowers.', 'It never became direct war between them.'],
      ['20th century lesson', 2, 'The Marshall Plan was', 'US aid to rebuild Western Europe after WWII', ['a Soviet military alliance', 'a treaty ending WWI', 'a plan for the moon landing'], 'Rebuild to resist communism.', 'It helped European recovery and ties.'],
      ['20th century lesson', 2, 'The Soviet Union dissolved in', '1991', ['1945', '1961', '1979'], 'Soon after the Berlin Wall fell.', 'The Cold War ended with it.'],
    ],
  }),
  lesson({
    id: 'hist-ancient', subject: 'history', title: 'Ancient foundations: Greece, Rome and beyond', level: 1, minutes: 4,
    summary: 'Democracy, republic, empire, and the river-valley civilizations they built on.',
    body: `Civilization began in the great river valleys: **Mesopotamia** (writing, law codes), **Egypt**, the **Indus Valley** and **China's Yellow River**, where farming surpluses supported cities, writing and rulers.

## Greece
- City-states (*poleis*) like **Athens** and **Sparta**. Athens developed **direct democracy** around 500 BCE: male citizens voted on laws themselves (women, slaves and foreigners were excluded).
- Philosophy (Socrates, Plato, Aristotle), drama, history (Herodotus, Thucydides), geometry (Euclid) and the Olympics.
- **Alexander the Great** spread Greek culture from Egypt to India: the **Hellenistic** world.

## Rome
- A **republic** from 509 BCE, with elected consuls, a Senate and written law (the Twelve Tables). It turned into an **empire** under **Augustus** (27 BCE).
- **Pax Romana**: about two centuries of relative peace and trade. Roads, aqueducts, Latin, and Roman law shaped Europe's legal tradition.
- Rome's Western half fell in **476 CE**; the Eastern half (Byzantium) lasted until 1453.

! Greece gave the West its questions; Rome gave it its institutions, law and engineering.

## Elsewhere at the same time
- **Persia** built a vast, tolerant empire. **India's Maurya** empire under Ashoka spread Buddhism. **Han China** created a bureaucratic state and the Silk Road trade to Rome.
- **Axial Age** (about 800–200 BCE): Confucius, Laozi, Buddha, the Hebrew prophets and Greek philosophers all appeared within a few centuries, shaping how billions still think.`,
    quiz: [
      ['Ancient history lesson', 1, 'Athenian democracy was', 'direct: citizens voted on laws themselves', ['representative', 'a monarchy', 'hereditary'], 'Not all residents counted as citizens.', 'Women, slaves and foreigners were excluded.'],
      ['Ancient history lesson', 1, 'Rome shifted from republic to empire under', 'Augustus', ['Alexander', 'Hannibal', 'Constantine only'], 'The first emperor.', 'He took power after the civil wars.'],
      ['Ancient history lesson', 1, 'Which civilization is credited with early law codes and writing in the “land between the rivers”?', 'Mesopotamia', ['Greece', 'Rome', 'Persia'], 'Tigris and Euphrates.', 'Cuneiform and Hammurabi’s code come from there.'],
      ['Ancient history lesson', 1, 'The Pax Romana was', 'a long era of relative peace and trade within the empire', ['a treaty with Persia', 'a Roman religion', 'a civil war'], 'About 200 years.', 'It followed Augustus.'],
    ],
  }),

  // ---------------------------------------------------------------- HUMANITIES
  lesson({
    id: 'hum-homer', subject: 'humanities', title: 'Homer: the Iliad and the Odyssey', level: 1, minutes: 4,
    summary: 'What the two great Greek epics are about and what they teach.',
    body: `Homer (about 8th century BCE) is the first great name of Western literature. Two epic poems are credited to him; they were performed aloud long before they were written down.

## The Iliad
Set in the tenth year of the **Trojan War**, it is not the whole war but a few weeks of it. Its subject is announced in the first line: the **rage of Achilles**.
- **Achilles**, the greatest Greek warrior, withdraws after **Agamemnon** insults him.
- His friend **Patroclus** dies fighting in Achilles' armor, killed by **Hector**, Troy's champion.
- Achilles returns, kills Hector, and at the end gives Hector's body back to his father **Priam**: a moment of shared grief across enemy lines.

## The Odyssey
The story of **Odysseus**' ten-year journey home from Troy to **Ithaca**, where his wife **Penelope** and son **Telemachus** wait while suitors invade the house.
- Adventures: the **Cyclops** Polyphemus, **Circe**, the **Sirens**, **Scylla and Charybdis**, **Calypso**.
- He is the man of **metis**: cunning. The Trojan Horse was his idea.
- He returns disguised, defeats the suitors, and is recognized by his scar and by his marriage bed.

! The Iliad asks what glory is worth when you will die; the Odyssey asks what it takes to get home, and what "home" means.

## Ideas that echo
- **Kleos** (everlasting fame) as the reward of a heroic death.
- **Xenia**, sacred hospitality to strangers: those who break it are punished.
- **Hubris** and fate: gods shape events but humans own their choices.
- The "epic simile," the in medias res opening, and the long journey structure all became templates for storytelling, from Virgil's *Aeneid* to Joyce's *Ulysses* to modern film.`,
    quiz: [
      ['Homer lesson', 1, 'The Iliad opens with the wrath of', 'Achilles', ['Odysseus', 'Hector', 'Paris'], 'The first line of the poem.', 'His anger drives the plot.'],
      ['Homer lesson', 1, 'In the Odyssey, Odysseus is trying to return to', 'Ithaca', ['Troy', 'Sparta', 'Athens'], 'His home island.', 'Penelope waits there.'],
      ['Homer lesson', 1, 'Xenia in Homer refers to', 'the sacred duty of hospitality to strangers', ['heroic combat', 'fate', 'a type of poem'], 'Hosts and guests.', 'Violating it brings divine punishment.'],
      ['Homer lesson', 1, 'Odysseus is best known for his', 'cunning intelligence', ['brute strength', 'beauty', 'archery only'], 'The Trojan Horse.', 'He is “of many ways” (polytropos).'],
    ],
  }),
  lesson({
    id: 'hum-philosophy', subject: 'humanities', title: 'Big ideas of Greek philosophy', level: 2, minutes: 4,
    summary: 'Socrates, Plato, Aristotle, and the schools that followed: how to think about knowledge, virtue and the good life.',
    body: `Greek philosophy began by asking *what is real, how do we know, and how should we live?* — and by insisting on argument rather than authority.

## Socrates (469–399 BCE)
Wrote nothing. He questioned everyone in Athens (the **Socratic method**) to expose false certainty. "The unexamined life is not worth living." Condemned for impiety and corrupting youth, he drank hemlock rather than flee.

## Plato (c. 428–348 BCE)
Socrates' student; founded the **Academy**. In the **Republic** he imagines a just city ruled by philosopher-kings.
- **Theory of Forms:** the physical world is a shadow of perfect, unchanging Forms (Beauty, Justice, the Good).
- **Allegory of the Cave:** prisoners mistake shadows for reality; the philosopher escapes and sees the sun.

## Aristotle (384–322 BCE)
Plato's student, and teacher of Alexander. He studied nearly everything: logic, biology, ethics, politics, physics, poetics.
- **Empirical:** begin from observation.
- **Virtue ethics:** the good life (*eudaimonia*, flourishing) comes from habits of virtue, finding the **mean** between extremes (courage lies between cowardice and recklessness).
- **Politics:** "man is by nature a political animal."

## Hellenistic schools
- **Stoicism** (Zeno, later Epictetus, Seneca, Marcus Aurelius): control what you can, accept what you can't; virtue is the only true good.
- **Epicureanism:** the good life is pleasure understood as peace of mind and simple friendship, not luxury.
- **Skepticism:** suspend judgment when evidence is balanced.

! Almost every later field — science, logic, law, ethics, political theory — started as a branch of this conversation.`,
    quiz: [
      ['Greek philosophy lesson', 2, 'The Allegory of the Cave is from the work of', 'Plato', ['Aristotle', 'Epicurus', 'Homer'], 'Prisoners and shadows.', 'It appears in the Republic.'],
      ['Greek philosophy lesson', 2, 'Aristotle’s idea of virtue as the “mean” means that', 'virtue lies between two extremes of excess and deficiency', ['virtue is always the maximum', 'virtue is just obedience', 'virtue cannot be learned'], 'Courage between cowardice and recklessness.', 'It is a habit developed with practice.'],
      ['Greek philosophy lesson', 2, 'The Socratic method relies on', 'asking probing questions to test beliefs', ['memorizing lectures', 'writing treatises', 'experiments'], 'Socrates wrote nothing.', 'It exposes hidden assumptions.'],
      ['Greek philosophy lesson', 2, 'Stoicism teaches that we should', 'focus on what is in our control and accept the rest', ['pursue pleasure above all', 'doubt everything', 'obey the state'], 'Marcus Aurelius and Epictetus.', 'Inner freedom comes from judgment, not circumstance.'],
    ],
  }),
  lesson({
    id: 'hum-eastern', subject: 'humanities', title: 'Wisdom traditions of the East', level: 2, minutes: 4,
    summary: 'Confucius, Laozi, the Buddha and the Bhagavad Gita: four lenses on duty, nature and the self.',
    body: `While Greece was asking its questions, China and India were asking their own.

## Confucius (551–479 BCE)
His sayings are collected in the **Analects**. The aim: a harmonious society built on **virtue**, not force.
- **Ren:** humaneness or benevolence. **Li:** ritual and proper conduct. **Xiao:** filial piety.
- The ruler leads by moral example. Education and self-cultivation can make anyone a "gentleman" (*junzi*).
- Shaped Chinese, Korean, Vietnamese and Japanese civilization for 2,000 years, including the civil-service examinations.

## Laozi and the Tao Te Ching
**Daoism** points to the **Dao** ("the Way"), the natural flow of things, which can't be fully named.
- **Wu wei:** effortless action; act in harmony, not by force.
- Soft overcomes hard, as water wears down stone. Contrast with Confucian structure: both together shaped Chinese culture.

## Buddha (c. 5th century BCE)
Siddhartha Gautama left a palace and found the **Middle Way**. His **Four Noble Truths**: life involves suffering (*dukkha*); suffering comes from craving; it can end; the way is the **Eightfold Path**. Ideas of impermanence and **non-self**; the goal is **nirvana**. Spread across Asia along trade routes.

## The Bhagavad Gita
A dialogue inside the epic *Mahabharata*. The warrior **Arjuna** hesitates before a battle against his own kin; **Krishna** teaches **dharma** (duty), acting without clinging to results (**karma yoga**), and the paths of knowledge and devotion.

! A cross-cultural pattern: each tradition asks how to live well amid change and conflict, and answers with discipline of the self.

## Why it matters today
Business etiquette, family expectations, and notions of harmony across East Asia and South Asia echo these traditions. Understanding them is a shortcut to understanding the people.`,
    quiz: [
      ['Eastern traditions lesson', 2, 'The Analects are the sayings of', 'Confucius', ['Laozi', 'the Buddha', 'Krishna'], 'Ren, li and filial piety.', 'They emphasize virtue and ritual.'],
      ['Eastern traditions lesson', 2, 'The Daoist idea of wu wei means', 'acting in harmony with nature without force', ['strict ritual', 'obedience to rulers', 'seeking wealth'], 'Water wears away stone.', 'Effortless action.'],
      ['Eastern traditions lesson', 2, 'The Four Noble Truths of Buddhism begin with the observation that', 'life involves suffering (dukkha)', ['life is an illusion only', 'the gods rule us', 'wealth brings peace'], 'Followed by its cause and cure.', 'The Eightfold Path is the way out.'],
      ['Eastern traditions lesson', 2, 'In the Bhagavad Gita, Krishna advises Arjuna to', 'do his duty without clinging to the results', ['abandon the battle', 'seek fame', 'avoid all action'], 'Karma yoga.', 'Dharma and detachment.'],
    ],
  }),

  // ---------------------------------------------------------------- WORLD CULTURES
  lesson({
    id: 'world-culture-iq', subject: 'world', title: 'Working across cultures', level: 2, minutes: 5,
    summary: 'High vs. low context, power distance, individualism, time and trust: a field guide for global teams and travel.',
    body: `Cultures differ in predictable ways. These aren't stereotypes to apply to individuals; they are *tendencies*, a map for asking better questions.

## High vs. low context (Edward Hall)
- **Low-context** (US, Germany, Netherlands, Scandinavia): say it directly; the words carry the meaning. Contracts are detailed.
- **High-context** (Japan, China, Korea, much of the Arab world and Latin America): meaning lives in tone, relationship and what is *not* said. "That would be difficult" can mean **no**.

## Hofstede's dimensions
- **Power distance:** how much people accept unequal power. High in much of Asia, the Middle East and Latin America; low in Scandinavia, Israel and Austria.
- **Individualism vs. collectivism:** the "I" versus the "we." US, UK and Australia are individualist; many East Asian and Latin American cultures are collectivist.
- **Uncertainty avoidance:** comfort with ambiguity. High in Japan, Greece, Portugal.
- **Long- vs. short-term orientation**, and **masculinity vs. femininity** (competition vs. caring).

## Time
**Monochronic** cultures (Germany, Switzerland, the US) treat time as a line: be punctual, one thing at a time. **Polychronic** cultures (much of Latin America, the Middle East, Africa) see time as flexible and relationships as more important than the schedule.

## Trust and relationships
In many places (China's *guanxi*, the Gulf's *wasta*, Latin America's *personalismo*) **you build the relationship first, and business follows**; in task-based cultures, trust comes from doing the work well.

## Feedback and disagreement
Direct feedback is respectful in the Netherlands and Germany; in Japan or Thailand, open criticism can cause loss of face. Saving **face** matters across much of Asia.

! Rule of thumb for travel and global teams: **observe first, ask second, adapt gradually**, and assume good intent when something seems rude.`,
    quiz: [
      ['Culture lesson', 2, 'In a high-context culture, important meaning is often', 'conveyed by context and what is left unsaid', ['stated explicitly and bluntly', 'put only in contracts', 'avoided completely'], 'Read between the lines.', 'Japan is a classic example.'],
      ['Culture lesson', 2, 'Power distance describes how much people accept', 'unequal distribution of power', ['inequality of wealth only', 'distance between cities', 'differences in language'], 'Hofstede dimension.', 'High in many hierarchical cultures.'],
      ['Culture lesson', 2, 'A polychronic culture tends to treat time as', 'flexible, with relationships taking priority over schedules', ['strictly linear', 'unimportant', 'a one-task-at-a-time resource'], 'Contrast with Germany.', 'Meetings may run late for people reasons.'],
      ['Culture lesson', 2, 'In many cultures with strong relationship norms (e.g. guanxi), business typically begins with', 'building personal trust first', ['signing the contract', 'a price quote', 'a legal review'], 'People before paperwork.', 'Relationships open the door to deals.'],
    ],
  }),
  lesson({
    id: 'world-geography', subject: 'world', title: 'Geography shapes destiny', level: 1, minutes: 4,
    summary: 'Rivers, mountains, coasts and chokepoints: why places develop the way they do.',
    body: `Geography doesn't determine history, but it sets the board.

## Rivers and farmland
Civilizations arose where **rivers** gave water, silt and transport: the Nile, Tigris–Euphrates, Indus, Yellow River. Today the **North European Plain**, the **US Midwest** and the **Indo-Gangetic plain** feed billions.

## Mountains, deserts and oceans
- Mountains and deserts divide peoples and slow armies (the Himalayas, the Sahara).
- **Oceans** protected the US, Britain and Japan from invasion and encouraged sea power.
- **Islands and peninsulas** (Greece, Japan, Indonesia) often turn people toward trade.

## Coasts and ports
Countries with many natural harbors and navigable rivers (Western Europe, the US) trade cheaply. Landlocked countries (Bolivia, Ethiopia, Kazakhstan) depend on neighbors for access to the sea.

## Chokepoints that move the world
About 90% of world trade goes by sea; a handful of narrow passages matter hugely:
- **Strait of Hormuz:** a big share of the world's oil.
- **Suez Canal** and **Bab-el-Mandeb:** link Europe and Asia.
- **Strait of Malacca:** between the Indian and Pacific oceans; busiest shipping route to East Asia.
- **Panama Canal:** links the Atlantic and Pacific.
- **Bosporus:** Black Sea access for Russia and Ukraine.

! When a chokepoint closes or is threatened, prices and politics shift worldwide.

## Climate and resources
Climate and energy shape settlement: the Sahel's drought belt, oil under the Gulf, and the rare-earth minerals of China, Congo and Chile steer alliances and conflicts.

## Time zones, borders, and languages
Many borders follow rivers and mountains; others were drawn by colonial powers across ethnic lines, which is a source of continuing tension in parts of Africa and the Middle East. Learn a map, and the news starts to make sense.`,
    quiz: [
      ['Geography lesson', 1, 'Which narrow strait at the mouth of the Persian Gulf carries a large share of the world’s seaborne oil?', 'Strait of Hormuz', ['Strait of Gibraltar', 'Bering Strait', 'Strait of Dover'], 'Between Iran and Oman.', 'The Persian Gulf’s outlet.'],
      ['Geography lesson', 1, 'The Panama Canal connects', 'the Atlantic and Pacific oceans', ['the Mediterranean and Red Seas', 'the Black and Caspian Seas', 'the Baltic and North Seas'], 'Central America.', 'It shortens routes between coasts.'],
      ['Geography lesson', 1, 'Early civilizations clustered along rivers mainly because rivers supplied', 'water, fertile silt and transport', ['mountains', 'defense from the sea', 'iron ore'], 'Think of the Nile.', 'Farming surpluses support cities.'],
      ['Geography lesson', 1, 'The Strait of Malacca is important because it', 'links the Indian Ocean to the Pacific for East Asian trade', ['borders the Arctic', 'connects the Mediterranean and the Atlantic', 'lies in the Caribbean'], 'Singapore sits at its end.', 'A huge fraction of Asia’s trade passes through it.'],
    ],
  }),
]
