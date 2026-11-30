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
      ['Supply and demand lesson', 1, 'A city freezes apartment rents below the market-clearing level. Over the following years the most likely result is', 'more people wanting apartments than landlords supply', ['a surplus of vacant apartments at the capped rent', 'better-kept buildings as landlords compete for tenants', 'no change, because rents were already fixed by lease'], 'Compare quantity demanded with quantity supplied at the capped price.', 'A price ceiling below equilibrium creates a shortage: demand rises, supply falls, and rationing happens some other way.'],
      ['Supply and demand lesson', 1, 'Incomes rise and the good in question is a normal good. Its demand curve', 'shifts right: more is bought at every price', ['moves along the same curve to a higher price', 'shifts left as buyers trade down to substitutes', 'stays put, because only a price change moves demand'], 'Income is not the good’s own price.', 'Only the good’s own price moves you along a curve; income shifts the curve. For an inferior good the shift would go the other way.'],
      ['Supply and demand lesson', 2, 'Which good most likely has the most elastic demand?', 'one cereal brand with five near-identical rivals', ['insulin for a diabetic patient', 'gasoline for a commuter this week', 'the only pharmacy for fifty miles'], 'Ask how easily the buyer can walk away.', 'Close substitutes make buyers sensitive to price; necessities and monopolies make them insensitive.'],
      ['Supply and demand lesson', 3, 'A tax is placed on a good whose buyers have no substitutes but whose sellers can easily move to other products. Who bears most of the tax?', 'the buyers, because they are the less elastic side', ['the sellers, because the law collects the tax from them', 'both sides equally, whatever the elasticity', 'neither side, because the quantity traded just falls'], 'Who has the easier exit?', 'The side that can walk away avoids the tax; the side that cannot absorbs it, whoever writes the check.'],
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
- **Exchange rates:** the price of one currency in another; they move with trade, interest rates and expectations (more in the trade lesson).
- **Long-run growth** comes from capital, labor, and above all **productivity**: technology, education and institutions.

**Keynes** argued demand can fall short and governments should step in; **Hayek** and **Friedman** stressed markets, prices and the limits of intervention. Both shaped today's debates.`,
    quiz: [
      ['Macroeconomics lesson', 2, 'Inflation is running well above the central bank’s target. The bank most likely', 'raises interest rates to cool borrowing and spending', ['cuts rates to make loans cheaper', 'buys bonds to expand its balance sheet', 'asks the treasury to raise public spending'], 'Which lever cools an overheating economy?', 'Higher rates make credit costlier, which slows demand and price growth. The other moves stimulate.'],
      ['Macroeconomics lesson', 2, 'A country’s GDP grows 3 percent in a year in which its population grows 4 percent. Real GDP per person', 'falls, because output per head declined', ['rises, because total output rose', 'stays flat, because the two changes cancel exactly', 'cannot be judged without knowing the inflation rate'], 'Living standards are about output per person.', 'Per-person output grows by roughly 3 minus 4, about minus 1 percent. Inflation is already removed in “real” GDP.'],
      ['Macroeconomics lesson', 2, 'A government with 30 trillion dollars of debt runs a 1 trillion dollar deficit this year. At year end its debt is about', '31 trillion dollars, because deficits add to the stock', ['30 trillion dollars, because a deficit is only a flow', '29 trillion dollars, because deficits reduce the debt', '1 trillion dollars, because the deficit replaces the old total'], 'Flow versus stock.', 'The debt is the accumulation of past deficits less surpluses, so this year’s deficit is added.'],
      ['Macroeconomics lesson', 3, 'In a deep recession with interest rates already near zero, a Keynesian would most likely favor', 'deficit spending to replace missing private demand', ['raising taxes at once to balance the budget', 'tightening the money supply to bring prices down', 'raising interest rates to restore business confidence'], 'Who spends when everyone else is cutting back?', 'Keynes argued that demand can fall short, and when monetary policy is exhausted the government can fill the gap.'],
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
      ['US Constitution lesson', 1, 'The Constitution never says in so many words that courts may strike down laws. That power, judicial review, was established by', 'the Court itself, in Marbury v. Madison (1803)', ['the Tenth Amendment, ratified in 1791', 'a clause of the Judiciary Act of 1789', 'the Federalist Papers, which are binding law'], 'It was claimed, not granted.', 'Chief Justice Marshall reasoned that a court must prefer the Constitution to a conflicting statute.'],
      ['US Constitution lesson', 1, 'The president vetoes a bill. For it to become law anyway, Congress needs', 'two-thirds of both the House and the Senate', ['a simple majority of both chambers a second time', 'two-thirds of the Senate alone, as it confirms judges', 'approval by three-fourths of the states'], 'A high bar on purpose.', 'An override needs two-thirds of each chamber, so a veto usually holds unless support is broad.'],
      ['US Constitution lesson', 2, 'Wyoming and California each have two senators. This is best explained by', 'the 1787 compromise: equal states in the Senate, population in the House', ['the 17th Amendment, which equalized state power', 'a rule that senators represent land area', 'a rule that each state pays equal federal taxes'], 'Think of big-state versus small-state fears at the convention.', 'The Great Compromise let small states accept a House based on population by giving every state equal weight in the Senate.'],
      ['US Constitution lesson', 3, 'A state law conflicts with a valid federal law on the same subject. Which prevails, and why?', 'the federal law, under the Supremacy Clause', ['the state law, under the Tenth Amendment', 'whichever was passed more recently', 'neither, until the Senate rules on it'], 'Article VI.', 'The Tenth Amendment reserves only powers not given to the federal government; where valid federal law applies, it is supreme.'],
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
      ['Systems of government lesson', 2, 'A leader who loses the support of the legislature can be forced out within days, with no election needed. This is characteristic of', 'a parliamentary system', ['a presidential system with fixed terms', 'a unitary system, whatever the executive', 'a federal system, whatever the executive'], 'Who needs whose confidence?', 'In parliamentary systems the government must keep the legislature’s confidence; presidents serve fixed terms.'],
      ['Systems of government lesson', 2, 'Germany and Japan both have prime ministers. Structurally, what sets Germany apart?', 'it is federal, with power shared with the Länder', ['it is a monarchy with a ceremonial king', 'it is semi-presidential with a directly elected president', 'it is unitary, with all power held in Berlin'], 'Think of the Länder.', 'Japan is unitary and has an emperor; Germany divides power between federal and state governments.'],
      ['Systems of government lesson', 2, 'A party wins 12 percent of the national vote and receives about 12 percent of the seats. The electoral system is most likely', 'proportional representation', ['first-past-the-post in single-member districts', 'ranked-choice voting in single-member districts', 'winner-take-all by region'], 'Seats follow votes.', 'Proportional systems translate vote share into seats, which supports many parties and coalitions.'],
      ['Systems of government lesson', 3, 'Under first-past-the-post, a new party wins 15 percent of the vote in every district but comes first nowhere. Its seat share will be', 'close to zero, which pushes voters back to the big parties', ['about 15 percent, matching its vote share', 'a few seats as compensation for its votes', 'one seat for each region it contested'], 'Only the top vote-getter in a district wins.', 'This is Duverger’s logic: votes for a likely loser look wasted, so the system tends toward two major parties.'],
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
The only successful large-scale slave uprising: begun under **Toussaint Louverture**, who was seized by the French in 1802 and died in a French prison in 1803. **Jean-Jacques Dessalines** finished the war and declared independence on 1 January 1804, creating the first independent Black republic. It shook the slave-holding world.

## Latin American independence (1810s–1820s)
With Spain weakened by Napoleon, leaders such as **Simón Bolívar** and **José de San Martín** won independence across South America.

! The pattern: ideas + a financial crisis + a weakened ruler = revolution. And revolutions often bring dictatorship or war before stability.

## Legacy
Constitutions, citizen rights, nationalism, and the later abolition of slavery all grew from this era, and so did the backlash and the tensions we still argue about.`,
    quiz: [
      ['Revolutions lesson', 2, 'A thinker argues that governments rule only by consent and that people may overthrow one that violates their natural rights. His ideas echo in the Declaration of Independence. He is', 'John Locke', ['Thomas Hobbes', 'Voltaire', 'Montesquieu'], 'Life, liberty, property.', 'Hobbes defended a powerful sovereign, Voltaire attacked intolerance and Montesquieu separated powers; Locke supplied the consent-and-resistance argument.'],
      ['Revolutions lesson', 2, 'Haiti declared independence on 1 January 1804 under', 'Jean-Jacques Dessalines, after Toussaint was captured', ['Toussaint Louverture, who led the revolt to final victory', 'Napoleon Bonaparte, who granted the colony freedom', 'Simón Bolívar, who arrived from Venezuela'], 'Toussaint died in a French prison in 1803.', 'Napoleon sent troops to restore slavery; Dessalines led the fighting that expelled them and proclaimed the republic.'],
      ['Revolutions lesson', 2, 'Spanish American independence movements took off after 1808 largely because', 'Napoleon’s takeover of Spain left the crown weak and its authority contested', ['Napoleon offered the colonies independence in exchange for trade', 'Spain moved its capital to Mexico City', 'Spanish troops left to fight in Haiti'], 'Who was the legitimate ruler?', 'With the king captive, colonial elites formed their own juntas, and Bolívar and San Martín turned them into independence wars.'],
      ['Revolutions lesson', 3, 'Why did Napoleon rise out of the French Revolution?', 'chaos and war created a demand for order that a victorious general could supply', ['the 1791 Constitution made the army head of state', 'royalists restored Louis XVI and named Napoleon regent', 'the Enlightenment had argued for strong emperors'], 'The lesson’s pattern: revolutions often bring dictatorship or war before stability.', 'After the Terror and years of instability, Napoleon’s 1799 coup promised stability, and his code and conquests spread revolutionary ideas.'],
    ],
  }),
  lesson({
    id: 'hist-20th', subject: 'history', title: 'The twentieth century in outline', level: 2, minutes: 5,
    summary: 'One chain reaction: WWI, Versailles, the Depression, WWII, the Cold War and decolonization, each planting the next.',
    body: `The twentieth century reads best as one long chain reaction. Each "solution" to one crisis planted the next.

## 1914 to 1919: a war and a bad peace
A shooting in Sarajevo met locked alliances (the separate lesson on WWI causes has the details). Four years of trench war killed roughly nine to ten million soldiers and toppled the German, Austro-Hungarian, Russian and Ottoman empires. The **Treaty of Versailles** (1919) made Germany accept blame and pay reparations. The economist John Maynard Keynes quit the British delegation and wrote that the peace would breed ruin; the French marshal Foch reportedly called it "an armistice for twenty years." Meanwhile the 1917 revolution created the first communist state, the seed of the later Cold War.

## The 1920s and 1930s: the peace comes apart
Postwar turmoil and fear of revolution brought **Mussolini** to power in Italy in **1922**. In Germany, the 1923 hyperinflation wiped out savings: a loaf of bread cost hundreds of billions of marks. Then the **Great Depression** (1929 onward) hit a Germany that lived on American loans. Unemployment reached roughly one worker in three, and in 1933 **Hitler** became chancellor. So: Italian fascism came from postwar turmoil; the Depression is what helped the Nazis.

## 1939 to 1945: the second war and a new order
Germany invaded Poland in 1939. The war killed some 70 million people, including six million Jews murdered in the **Holocaust**, and ended after the atomic bombs of August 1945. The victors had learned from Versailles: instead of punishing the defeated they rebuilt them (the **Marshall Plan**), and they built institutions, the **UN**, the **IMF** and the **World Bank**, to keep trade and diplomacy alive.

! The thread: WWI left a grievance and a weak peace, the Depression armed the extremists, WWII followed, and the victors' rivalry became the next conflict.

## 1947 to 1991: the Cold War
The US and USSR emerged as superpowers. Nuclear weapons made direct war unthinkable, so rivalry moved to proxy wars (Korea, Vietnam, Afghanistan) and technology races. Sputnik (1957) alarmed America into funding science, and a Pentagon agency's research network became the ancestor of the internet. The Berlin Wall fell in 1989 and the USSR dissolved in 1991.

## Decolonization
Britain and France emerged from WWII broke, and both superpowers officially opposed old empires. India became independent in 1947; most of Africa followed between 1957 (Ghana) and the mid-1970s. Colonial borders, drawn with little local input, still shape politics there.

## 1978 onward: opening up
Deng Xiaoping's reforms opened China from 1978. Containerized shipping, which Malcom McLean pioneered in 1956, made moving goods cheap, and the end of the Cold War made the world one market. Today's supply chains, and their fragility, are the echo.`,
    quiz: [
      ['20th century lesson', 2, 'Mussolini took power in 1922, seven years before the Great Depression. The Depression best explains', 'the Nazi seizure of power in Germany in 1933', ['the rise of Italian fascism', 'the outbreak of World War I', 'the Russian Revolution of 1917'], 'Check the dates.', 'Italian fascism grew out of postwar turmoil; mass unemployment and the collapse of American loans helped the Nazis.'],
      ['20th century lesson', 2, 'After World War II the US rebuilt Western Europe and Japan instead of punishing them. This was largely a reaction to', 'the failure of Versailles and fear of Soviet influence', ['the collapse of the League of Nations in 1920', 'a UN Security Council resolution in 1945', 'the Cuban Missile Crisis of 1962'], 'What had happened after the last peace?', 'The Marshall Plan aimed to avoid another resentful, impoverished Europe and to keep it out of Soviet hands.'],
      ['20th century lesson', 2, 'Nuclear weapons made direct war between the US and USSR too dangerous, so the Cold War mostly played out as', 'proxy wars and technology races, such as Korea, Vietnam and Sputnik', ['declared naval wars between the two navies', 'open trade between the two blocs', 'a decades-long formal alliance against Germany'], 'Mutually assured destruction.', 'The superpowers fought through allies and competed in space and science rather than face one another.'],
      ['20th century lesson', 3, 'Why did decolonization accelerate after 1945?', 'European states were bankrupt and the new superpowers opposed old empires', ['empires were transferred to the United Nations', 'the Depression had ended colonial trade', 'Germany had already liberated most colonies'], 'Who could still afford an empire?', 'Britain and France were drained by two wars, and both Washington and Moscow supported independence movements.'],
    ],
  }),
  lesson({
    id: 'hist-ancient', subject: 'history', title: 'Ancient foundations: Greece, Rome and beyond', level: 1, minutes: 4,
    summary: 'Why writing, law, democracy, republic and empire appeared where they did, and what each handed down.',
    body: `Ancient history is a chain of causes. Geography and farming created surpluses; surpluses created states; states needed tools, and the tools outlived them.

## Rivers, surplus and the first paperwork
The first cities rose in river valleys (**Mesopotamia**, **Egypt**, the **Indus**, the **Yellow River**) because silt and water produced more grain than farmers could eat. A surplus has to be counted, stored and taxed, and that is why the earliest writing, in Sumerian Uruk, is mostly accounts of grain and livestock, not poetry. **Hammurabi's** law code (about 1750 BCE) followed: once strangers trade, you need rules that outlast the king's mood.

## Greece: fragmentation as a laboratory
Mountains and sea split Greece into competing city-states (*poleis*). Rivalry bred experiment. After reforms in 508 BCE, **Athens** developed direct democracy: male citizens voted on laws themselves, while women, slaves and foreigners were excluded. The Persian invasions (Marathon, 490; Salamis, 480) gave the Greeks a common identity, and the Peloponnesian War showed democracy's weakness under pressure. Athens also tried Socrates and put him to death in 399 BCE. **Alexander the Great** then spread Greek culture to India: the Hellenistic world, with libraries such as Alexandria.

## Rome: from republic to empire
Rome's republic split power on purpose: two consuls elected yearly, a Senate, written law (the Twelve Tables). That design strained as conquest made generals richer than the state. Julius Caesar crossed the Rubicon in 49 BCE, civil wars followed, and **Augustus** became the first emperor in 27 BCE. The result was the **Pax Romana**: roads, aqueducts, concrete, a common law and Latin. The Western half fell in 476 CE; the Eastern (Byzantium) lasted until 1453.

! Greece gave the West its questions; Rome gave it its institutions, law and engineering.

## Elsewhere, at the same time
**Persia** ran a vast, tolerant empire. **Han China** built a bureaucratic state and the **Silk Road** to Rome, and paper came from Han China. The **Axial Age** (about 800 to 200 BCE) produced Confucius, the Buddha, the Hebrew prophets and the Greek philosophers within a few centuries.

## Echoes
- "Idiot" comes from the Greek *idiotes*, a private person who stayed out of public life.
- The US Senate, "republic" and much of the legal vocabulary of the West come from Rome; the founders studied Rome's collapse as a warning.`,
    quiz: [
      ['Ancient history lesson', 1, 'Why did the earliest writing appear in Mesopotamia?', 'farming surpluses had to be counted and recorded', ['kings wanted to publish poetry for the public', 'sailors needed charts to cross the Mediterranean', 'priests needed to copy philosophy'], 'The first tablets are about grain.', 'Early cuneiform records mostly list grain, livestock and rations: writing began as accounting.'],
      ['Ancient history lesson', 1, 'Athenian democracy was direct. Which description is right?', 'citizens voted on laws themselves, but women, slaves and foreigners could not', ['citizens elected representatives to pass the laws', 'a council of hereditary nobles voted for everyone', 'one elected ruler governed for life with advisers'], 'Who counted as a citizen?', 'Citizens attended the assembly in person; only a minority of residents were citizens.'],
      ['Ancient history lesson', 2, 'Rome’s republic gave way to an empire under Augustus. What best explains the shift?', 'a city-state’s institutions strained under a huge empire and powerful generals', ['the Senate voted itself out of existence to avoid taxes', 'a foreign invasion forced Rome to adopt a monarchy', 'Greek philosophers persuaded Rome to abolish elections'], 'Think of Caesar and the Rubicon.', 'Conquest made commanders loyal to their armies, and civil wars ended with one man holding power.'],
      ['Ancient history lesson', 3, 'In Athens an *idiotes* was a private person uninvolved in public affairs. Given Athenian civic values, the word probably carried', 'a note of criticism, because citizens were expected to take part', ['praise, because privacy was the highest virtue', 'no judgment, since it was a legal category only', 'a reference to foreigners without citizenship'], 'What did a democracy demand of its citizens?', 'In a direct democracy, staying out of public life looked like shirking a duty, which is how the word drifted toward our “idiot.”'],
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
      ['Homer lesson', 1, 'The Iliad is not the story of the whole Trojan War. It covers', 'a few weeks in the tenth year, centered on Achilles’ rage', ['the first year of the war, centered on Helen’s abduction', 'Odysseus’ ten-year voyage home to Ithaca', 'the building of the wooden horse and the fall of Troy'], 'The first line names its subject.', 'The poem ends with Hector’s funeral; the horse and the fall of Troy come from other tellings.'],
      ['Homer lesson', 1, 'Odysseus’ idea of the Trojan Horse shows the quality Greeks called', 'metis, cunning intelligence', ['kleos, fame won in battle', 'xenia, generosity to guests', 'hubris, defiance of the gods'], 'Brains over brawn.', 'Where Achilles is strength and fury, Odysseus survives by cleverness and disguise.'],
      ['Homer lesson', 2, 'In the Odyssey, the suitors who abuse Odysseus’ household as guests are punished. This reflects the Greek value of', 'xenia, the sacred duty of hospitality to strangers', ['kleos, undying fame', 'hamartia, a tragic flaw', 'nostos, the voyage home'], 'Guest and host owe each other.', 'Zeus protected strangers, so abusing a guest or host brought divine punishment.'],
      ['Homer lesson', 3, 'At the end of the Iliad, Achilles returns Hector’s body to Priam. What does the scene say about war?', 'enemies can share grief, and glory does not erase mortality', ['victory justifies any treatment of the enemy dead', 'the gods punish every warrior who kills', 'friendship between Greeks and Trojans ended the war'], 'Two men weep for different losses.', 'The poem’s climax is compassion, not triumph: Achilles sees his own father in Priam.'],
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
      ['Greek philosophy lesson', 2, 'Prisoners chained in a cave see only shadows and take them for reality. Plato used this to argue that', 'the senses show us shadows of unchanging Forms', ['knowledge comes only from observation and experiment', 'pleasure is the highest good', 'we should suspend judgment about everything'], 'Which philosopher doubted the physical world?', 'The cave contrasts the changing world with the eternal Forms; Aristotle, Epicurus and the Skeptics disagreed in different ways.'],
      ['Greek philosophy lesson', 2, 'Aristotle puts courage between cowardice and recklessness. Applying his idea, generosity is', 'a mean between stinginess and waste, found by practice and judgment', ['best at the maximum, since more virtue is always better', 'whatever the law requires, no more and no less', 'a private feeling that cannot be right or wrong'], 'Virtue as the mean between extremes.', 'For Aristotle virtues are habits that hit the right amount for the situation, not the maximum.'],
      ['Greek philosophy lesson', 2, 'Socrates’ habit of questioning people about their beliefs aimed to', 'expose contradictions and false certainty', ['teach fixed doctrines by lecture', 'win public office by debate', 'prove that the gods exist'], 'He wrote nothing.', 'The Socratic method uses questions to test beliefs and reveal what people do not really know.'],
      ['Greek philosophy lesson', 3, 'Your project is cancelled in a reorg you could not influence. The Stoic response is to', 'focus on your own judgments and next actions, and accept the rest', ['resist until the decision reverses, since virtue is persistence', 'doubt that the reorg really happened', 'seek pleasure to compensate for the loss'], 'Control what you can.', 'Stoics divide the world into what is up to us (judgments, actions) and what is not (outcomes, other people).'],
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
      ['Eastern traditions lesson', 2, 'A society held together by ritual, filial piety and a ruler who leads by moral example reflects', 'Confucian ethics', ['Daoist naturalism', 'Buddhist non-self', 'the Gita’s karma yoga'], 'Ren, li and xiao.', 'Confucius wanted harmony built on virtue and proper conduct rather than force.'],
      ['Eastern traditions lesson', 2, 'A manager removes obstacles and lets the team find its own way, like water finding its course. This echoes', 'wu wei, acting in harmony without forcing', ['li, strict observance of ritual', 'dukkha, the truth that life involves suffering', 'dharma, a duty fixed by birth'], 'Water wears away stone.', 'Wu wei is effortless action that works with the grain of things.'],
      ['Eastern traditions lesson', 2, 'Which statement about the Four Noble Truths is right?', 'suffering arises from craving, and the Eightfold Path leads to its end', ['suffering is an illusion, so no path is needed', 'suffering is punishment from the gods, ended by sacrifice', 'craving is good, since it motivates the path'], 'Diagnosis, cause, cure.', 'The Buddha treats suffering as real, traces it to craving, and prescribes a practical path.'],
      ['Eastern traditions lesson', 3, 'Arjuna hesitates to fight his own kin. Applied to a leader facing a hard but necessary decision, Krishna’s advice is to', 'do the duty well and let go of attachment to the outcome', ['avoid acting until the result is certain', 'choose whichever option maximizes personal reward', 'abandon the duty, since kin come first'], 'Karma yoga.', 'Act fully, without clinging to results; paralysis is a failure of duty too.'],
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

## Oh yeah
- The same sentence can be rude or respectful: in low-context cultures a vague answer feels evasive; in high-context ones a flat "no" feels like an attack.
- Hofstede's dimensions came from surveys of **IBM employees** in dozens of countries (1960s and 70s). They describe population tendencies, not any one colleague.

! Rule of thumb for travel and global teams: **observe first, ask second, adapt gradually**, and assume good intent when something seems rude.`,
    quiz: [
      ['Culture lesson', 2, 'A Japanese partner says "that would be difficult." In a high-context culture this most likely means', 'a polite no that avoids open refusal', ['a genuine request for more technical detail', 'a hint that a small discount would close the deal', 'an invitation to repeat the offer more firmly'], 'Listen for what is not said.', 'High-context speakers protect relationships by signaling refusal indirectly.'],
      ['Culture lesson', 2, 'Hofstede’s power-distance dimension measures', 'how readily people accept that power is unequally distributed', ['how far apart managers and staff sit in the office', 'the income gap between the richest and poorest', 'how much people trust strangers'], 'It is about attitudes toward authority.', 'High power distance means hierarchy is expected and rarely challenged.'],
      ['Culture lesson', 2, 'A German manager attends a Brazilian meeting that starts 30 minutes late and opens with long side conversations. The best reading is', 'a polychronic norm where relationships come before the agenda', ['deliberate disrespect, so she should leave', 'poor management that should be escalated', 'a sign the deal has already been cancelled'], 'Monochronic versus polychronic.', 'In polychronic cultures building rapport is the real work; the schedule is flexible.'],
      ['Culture lesson', 3, 'Hofstede’s scores came from IBM employee surveys. What does that imply for using them on one colleague?', 'treat them as tendencies for a population, not predictions about a person', ['they are exact for everyone who buys IBM products', 'they are valid only inside IBM and nowhere else', 'they prove that cultural stereotypes are accurate'], 'Averages hide individuals.', 'Cultural dimensions are statistical tendencies; individuals vary widely within every country.'],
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
Climate and energy shape settlement: the Sahel's drought belt, oil under the Gulf, and minerals such as rare earths (mined and processed mostly in China), cobalt (Congo) and lithium and copper (Chile) steer alliances and conflicts.

## Oh yeah
- In March 2021 one grounded container ship, the Ever Given, blocked the Suez Canal for about six days. Roughly an eighth of world trade uses the canal, so the ripple reached shelves across Europe.
- Much of Russia's coastline freezes for months, which is why warm-water ports (Sevastopol, access through the Bosporus) have mattered to Russian strategy for centuries.

## Borders and languages
Many borders follow rivers and mountains; others were drawn by colonial powers across ethnic lines, which is a source of continuing tension in parts of Africa and the Middle East. Learn a map, and the news starts to make sense.`,
    quiz: [
      ['Geography lesson', 1, 'About 90 percent of world trade moves by sea. Which chokepoint, between Iran and Oman, matters most for oil?', 'the Strait of Hormuz', ['the Strait of Gibraltar', 'the Bosporus', 'the Bab-el-Mandeb'], 'The outlet of the Persian Gulf.', 'A large share of seaborne oil exits the Gulf through Hormuz.'],
      ['Geography lesson', 1, 'A single grounded ship blocked the Suez Canal for six days in 2021. Why did it disrupt global supply?', 'the canal is a shortcut for a large share of Asia–Europe trade', ['it is the only route between the Atlantic and Pacific', 'it supplies most of the world’s grain', 'it is the only way into the Persian Gulf'], 'Imagine the alternative route.', 'Without Suez, ships go around Africa, adding roughly ten days or more.'],
      ['Geography lesson', 2, 'Landlocked countries such as Bolivia and Ethiopia tend to face higher trade costs mainly because', 'goods must cross a neighbor’s territory and ports to reach the sea', ['their citizens prefer inland trade', 'ships cannot carry goods made inland', 'mountains block every road in landlocked states'], 'Who controls the exit?', 'They depend on a neighbor’s roads, ports and politics, which adds cost and risk.'],
      ['Geography lesson', 3, 'Russia has the largest area on Earth but much of its coast freezes for months. A lasting strategic priority follows:', 'securing warm-water ports and control over exits like the Bosporus', ['securing access to the Panama Canal for Pacific trade', 'moving its cities to the Arctic coast to shorten routes', 'abandoning naval trade and relying on rivers alone'], 'Ports that stay open all year.', 'Warm-water access explains Russia’s long interest in the Black Sea and its straits.'],
    ],
  }),
]
