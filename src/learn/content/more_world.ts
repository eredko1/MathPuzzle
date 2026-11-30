import { lesson } from '../types'

export const moreWorldLessons = [
  lesson({
    id: 'econ-behavioral', subject: 'econ', title: 'Behavioral economics and game theory', level: 2, minutes: 4,
    summary: 'How real people decide, and how strategy works when your best move depends on theirs.',
    body: `Classical economics imagines perfectly rational decision-makers. **Behavioral economics** (Kahneman, Tversky, Thaler) shows how real minds differ, in predictable ways.

## Common quirks
- **Loss aversion:** a loss hurts about twice as much as an equal gain pleases. That is why people hold losing stocks too long.
- **Anchoring:** the first number you see sways your estimate, which is why list prices and "was \\$100, now \\$60" work.
- **Sunk-cost fallacy:** finishing a bad movie or project "because I've already spent so much."
- **Endowment effect:** you value what you own more than you'd pay for it.
- **Present bias:** we overweight today versus later, which is why saving is hard and defaults matter.
- **Herd behavior** and **confirmation bias** drive bubbles and echo chambers.

! A **nudge** changes the default or the framing without banning options. Automatic enrollment in retirement plans lifts savings enormously.

## Game theory: strategy when others respond
A **game** has players, choices and payoffs that depend on everyone's choices.

**The prisoner's dilemma:** two suspects each do better by betraying the other, whatever the other does, yet both end up worse than if they had cooperated. It explains arms races, price wars and overfishing.

A **Nash equilibrium** is a set of strategies where nobody can gain by changing their own choice alone. In the prisoner's dilemma, both defecting is the equilibrium.

## Escaping the dilemma
- **Repeated play:** when we meet again, cooperation can pay (the strategy **tit-for-tat** does well).
- **Reputation, contracts, regulation** and **norms** change the payoffs.

## The tragedy of the commons
A shared resource (a pasture, a fishery, the atmosphere) is overused because each user gains the full benefit but shares the cost. Solutions: property rights, quotas, taxes, or community rules, which **Elinor Ostrom** showed can work.

Understanding these patterns helps with negotiations, pricing, product design and policy.`,
    quiz: [
      ['Behavioral economics lesson', 2, 'An investor holds a stock down 40 percent, hoping to “get back to even,” while selling winners early. This best illustrates', 'loss aversion: realizing a loss hurts more than an equal gain pleases', ['the endowment effect: valuing what you own more', 'present bias: overweighting today against later', 'herd behavior: copying what others do'], 'Which feeling is being avoided?', 'People will gamble to avoid locking in a loss, which is why losers get held too long.'],
      ['Behavioral economics lesson', 2, 'Employees are enrolled in a retirement plan automatically and can opt out. Participation jumps. This is an example of', 'a nudge: changing the default without banning any option', ['a mandate: opting out is illegal', 'a subsidy: the employer adds money to every account', 'anchoring: the first number sets the saving rate'], 'Freedom to choose stays.', 'Defaults work because of inertia and present bias, not because anyone is forced.'],
      ['Behavioral economics lesson', 2, 'A shared fishery collapses even though every fisher knows overfishing hurts everyone. Why?', 'each fisher gets the full gain from extra fish but shares the cost', ['fishers cannot do basic arithmetic', 'fish have no value when they are shared', 'governments always ban fishing too late'], 'Who pays for the last fish?', 'This is the tragedy of the commons; Ostrom showed that quotas, property rights or community rules can solve it.'],
      ['Behavioral economics lesson', 3, 'You hold a non-refundable 80 dollar conference ticket. Today the talks look useless, and a client meeting that conflicts would earn you 300 dollars. You should', 'attend the client meeting, because the 80 dollars is gone either way', ['attend the conference to get your money’s worth', 'split the day so neither is wasted', 'ask for a refund first, since the price decides'], 'What changes with each choice?', 'The ticket cost is sunk. Only the future gain, 300 dollars versus a useless day, differs between the options.'],
    ],
  }),
  lesson({
    id: 'econ-trade', subject: 'econ', title: 'Trade, money and globalization', level: 2, minutes: 4,
    summary: 'Why countries trade, who wins and loses, how exchange rates and money work.',
    body: `Trade is voluntary exchange across borders. It raises total welfare, but not everyone gains equally.

## Why trade?
- **Comparative advantage:** each country focuses on what it gives up least to produce, then trades. Even a country best at everything gains by specializing.
- **Economies of scale** and **variety:** bigger markets mean cheaper goods and more choice.
- **Competition and knowledge:** open markets push firms to improve and spread technology.

## Winners and losers
Consumers gain lower prices; export industries gain customers; but workers in industries that face import competition can lose jobs. Economists favor **adjustment support** (retraining, safety nets) so gains are shared.

## Barriers to trade
- **Tariffs** (taxes on imports), **quotas** (limits) and **subsidies** protect some producers but raise prices for buyers and invite retaliation.
- The **World Trade Organization** sets and polices rules; regional deals such as the **EU single market** and **USMCA** lower barriers among members.

! Supply chains are global: a smartphone's parts may cross a dozen borders before it reaches you, which brings efficiency and fragility.

## Money across borders
- An **exchange rate** is the price of one currency in another. A **stronger** currency makes imports cheaper and exports pricier; a **weaker** one does the opposite.
- **Floating** rates move with supply and demand; **pegged** rates are fixed by policy. Eurozone countries share one currency and one central bank.
- The **trade balance** is exports minus imports. A deficit is financed by capital flowing in, so it is not simply "losing."
- The **US dollar** is the main **reserve currency**, used for most global trade and as a store of value.

## Development
Many countries grew by exporting manufactured goods (Japan, South Korea, China). Others rely on commodities, which are volatile. Institutions, education, and political stability matter as much as resources.`,
    quiz: [
      ['Trade lesson', 2, 'A tariff on imported steel most directly', 'raises the price domestic buyers pay and protects domestic steelmakers', ['lowers steel prices by increasing competition', 'raises prices only for foreign consumers', 'penalizes exporters, who pay the tariff abroad'], 'Who actually pays at the border?', 'Tariffs are taxes on imports; domestic buyers pay more, and producers shielded from competition benefit.'],
      ['Trade lesson', 2, 'A country’s currency strengthens sharply against its trading partners. Its exporters will most likely', 'find their goods pricier abroad and lose some sales', ['find their goods cheaper abroad and gain sales', 'be unaffected, because contracts use local currency', 'gain, because imported inputs cost more'], 'Price in the buyer’s currency.', 'A stronger currency raises the foreign-currency price of exports and cheapens imports.'],
      ['Trade lesson', 2, 'A country runs a trade deficit year after year. Which statement is most accurate?', 'it is matched by capital flowing in, so it is not simply “losing”', ['it means the country gets poorer every year', 'it proves the currency must be pegged', 'it means exports are banned in key sectors'], 'Balance of payments must balance.', 'A deficit in goods is financed by foreigners buying assets or lending; whether that is healthy depends on what the money is used for.'],
      ['Trade lesson', 3, 'In one day Country A can make 10 cars or 20 tons of steel; Country B can make 2 cars or 8 tons. Gains from trade call for', 'A making cars and B steel: a car costs A 2 tons but B 4 tons', ['A making both, since it is better at everything', 'B making cars, since its steel is scarce', 'no trade, since A is better at both goods'], 'Compare opportunity costs, not outputs.', 'A has an absolute advantage in both, but its opportunity cost of cars is lower, so specialization raises total output.'],
    ],
  }),
  lesson({
    id: 'gov-elections', subject: 'gov', title: 'Elections, parties and voting', level: 1, minutes: 4,
    summary: 'How Americans choose leaders, and what changes when you change the rules.',
    body: `## How the US elects a president
Americans vote in each state, but the president is formally chosen by the **Electoral College**: 538 electors, with a state's number equal to its House seats plus two senators. A candidate needs **270**. In almost every state the winner of the popular vote gets all the electors, so candidates focus on **swing states**. A candidate can win the presidency while losing the national popular vote, as happened in 2000 and 2016.

## Congress and primaries
- All 435 House seats are elected every **2 years**; senators serve **6-year** terms, with a third up every two years.
- **Primaries** and caucuses pick each party's nominees. Most states use **single-member districts** where the top vote-getter wins.
- **Gerrymandering** is drawing district lines to favor a party. **Redistricting** follows each census (every 10 years).

## Parties
The US is dominated by two parties. **Duverger's law** says plurality-winner systems tend to produce two major parties, because voting for a third party can "waste" your vote. Many democracies use **proportional representation** instead, which supports many parties and **coalition governments**.

## Other voting systems
- **Ranked-choice voting:** rank candidates; the least popular are eliminated and their votes transferred until someone has a majority. (Used in Maine and Alaska, and in Australia.)
- **Mixed systems** (Germany): half the seats by district, half by party list.

! The rules of the game shape outcomes as much as voters' preferences do.

## Participation
Turnout is shaped by registration rules, convenience (early and mail voting) and civic habits. Compulsory voting (Australia) yields very high turnout. **Voting rights** expanded through the 15th, 19th, 24th and 26th Amendments and the **Voting Rights Act of 1965**.

## Money and media
Campaign finance, **super PACs** and the information environment affect who runs and who wins. The **Citizens United** decision (2010) allowed unlimited independent political spending by corporations and unions.`,
    quiz: [
      ['Elections lesson', 1, 'A candidate wins the national popular vote but loses the presidency. This can happen because', 'electors are awarded state by state, usually winner-take-all', ['the Senate certifies the winner', 'primaries decide the nominee before voters do', 'the Supreme Court recounts national totals'], '2000 and 2016.', 'Electoral votes follow state results, so a candidate can pile up wasted votes in states they win or lose big.'],
      ['Elections lesson', 1, 'A party redraws district lines after the census so its opponents’ voters are packed into a few districts. This is', 'gerrymandering', ['a caucus', 'a super PAC', 'compulsory voting'], 'Lines on a map.', 'Packing and cracking voters lets a party win more seats than its votes would suggest.'],
      ['Elections lesson', 2, 'Why might a voter who prefers a third party vote for a major party instead?', 'under plurality rules, a vote for a likely loser feels wasted', ['third parties are banned in most states', 'major parties have fewer candidates', 'ranked-choice voting forces the choice'], 'Duverger’s law.', 'Plurality-winner systems push voters and candidates toward two parties.'],
      ['Elections lesson', 3, 'Ranked-choice voting: X has 40 percent of first choices, Y 35, Z 25. Z is eliminated; 80 percent of Z’s voters rank Y next and the rest rank X. Who wins?', 'Y, who reaches 55 percent after transfers', ['X, who had the most first choices', 'Z, whose voters decide the winner', 'nobody, since a runoff election is required'], 'Transfer Z’s ballots.', 'Y gets 35 plus 20 equals 55 percent; X gets 40 plus 5 equals 45.'],
    ],
  }),
  lesson({
    id: 'gov-intl', subject: 'gov', title: 'How nations deal with each other', level: 2, minutes: 4,
    summary: 'Realism, liberalism, deterrence, alliances and the institutions of global politics.',
    body: `**International relations** asks why states cooperate and fight, in a world with no world government.

## Anarchy, not chaos
There is no authority above states ("anarchy" in the technical sense). Countries rely on their own strength, alliances and agreed rules.

## Main schools of thought
- **Realism** (Thucydides, Machiavelli, Hobbes, Kissinger): states pursue **power and security**. Alliances shift to balance threats. Morality takes a back seat.
- **Liberalism:** trade, democracy and institutions can build cooperation. Democracies rarely fight each other (the **democratic peace**), and trade raises the cost of war.
- **Constructivism:** ideas, identities and norms shape what states want. Interests aren't fixed.

## Key concepts
- **Sovereignty:** a state's supreme authority within its borders (the **Peace of Westphalia**, 1648).
- **Balance of power:** states counter a rising power by arming or allying.
- **Deterrence:** discouraging attack by threatening unacceptable retaliation; **mutually assured destruction** kept the Cold War from going nuclear.
- **Security dilemma:** steps one state takes to feel safe make others feel less safe, fueling arms races.
- **Hard power** (force, money) and **soft power** (culture, appeal, diplomacy).

## Tools of statecraft
Diplomacy, treaties, **sanctions**, aid, trade deals, intelligence, and military force.

## Institutions
- The **UN** (1945): the Security Council has five permanent members with vetoes (US, UK, France, Russia, China).
- **NATO** (1949): collective defense. **EU:** economic and political union. **WTO, IMF, World Bank:** economic rules and finance.
- **Regional bodies**: African Union, ASEAN, Mercosur, Arab League.

! Today's big issues, from climate change to pandemics to cyberspace, don't respect borders and force cooperation among rivals.

Also note a rising multipolar world: the US, China, the EU, India and others each shape the rules in different regions.`,
    quiz: [
      ['International relations lesson', 2, 'Two neighbors each add troops to feel safe, and each reads the other’s buildup as a threat. This is', 'the security dilemma', ['deterrence', 'soft power', 'the balance of power'], 'Defensive moves look offensive.', 'Each state’s attempt to be safe makes the other feel less safe, which fuels arms races.'],
      ['International relations lesson', 2, 'Which statement matches the realist view of alliances?', 'states join to balance threats, not because they share values', ['states join mainly to spread democracy', 'alliances make armies unnecessary', 'alliances arise from shared culture alone'], 'Power and security first.', 'Realists see alliances as shifting tools for balancing power.'],
      ['International relations lesson', 2, 'Mutually assured destruction kept the Cold War from going nuclear because', 'any first strike would bring devastating retaliation', ['both sides had already destroyed their weapons', 'the Security Council could veto any launch', 'each side fully trusted the other’s intentions'], 'The logic of deterrence.', 'An attack must cost the attacker more than it gains.'],
      ['International relations lesson', 3, 'A rising power builds a large navy and its neighbors form an alliance. Which concept explains this?', 'balancing: states counter a rising power by arming or allying', ['the democratic peace: neighbors avoid war', 'soft power: culture attracts partners', 'sovereignty: borders were fixed in 1648'], 'Think Thucydides.', 'Realist theory predicts alliances form against whoever grows too strong.'],
    ],
  }),
  lesson({
    id: 'hist-medieval', subject: 'history', title: 'The medieval world and the Silk Roads', level: 2, minutes: 5,
    summary: 'Islamic Golden Age, feudal Europe, the Mongols, the Black Death and trade across Eurasia.',
    body: `Between about 500 and 1500 CE, the world was more connected than most people assume.

## Europe after Rome
Without a central empire, western Europe became **feudal**: lords granted land to vassals in exchange for loyalty and service, and peasants (serfs) worked the land. The **Catholic Church** held enormous influence. **Charlemagne** briefly united much of western Europe around 800. The **Crusades** (from 1095) brought contact with the Islamic world.

## The Islamic Golden Age
After Muhammad (d. 632), Islam spread from Spain to Central Asia. Under the **Abbasid** caliphate, Baghdad's **House of Wisdom** translated Greek knowledge and advanced mathematics (**al-Khwarizmi**, whose name gives us *algorithm*; algebra from *al-jabr*), medicine (**Ibn Sina**), optics (**Ibn al-Haytham**) and astronomy. Europe received much of this knowledge back through Spain and Sicily.

## Byzantium, China and India
The **Byzantine Empire** preserved Roman law and Greek learning. **Han**-era China had already invented paper; **Tang** and **Song** China added printing (woodblock, then movable type), gunpowder and, under the Song, the compass, with some of the world's largest cities. **Mansa Musa** of Mali made West Africa famous for gold.

## The Mongols
**Genghis Khan** united the steppe peoples around 1206 and his heirs ruled the largest contiguous land empire ever. The **Pax Mongolica** made Eurasian trade safer: **Marco Polo** traveled the **Silk Roads**.

! The same trade routes that carried silk, spices and ideas also carried the **Black Death** (1347 onward), which killed perhaps a third of Europe and reshaped labor and society.

## The Americas
The **Maya**, **Aztec** and **Inca** built sophisticated states with cities, calendars, agriculture (maize, potatoes) and road networks, unconnected to Eurasia until 1492.

## Why this period matters
Ideas moved along trade routes: numerals, paper, printing, medicine and religions. By 1500 the stage was set for the Renaissance, the Reformation, and oceanic exploration.`,
    quiz: [
      ['Medieval lesson', 2, 'What was the lasting effect of Baghdad’s House of Wisdom and its translation movement?', 'Greek, Persian and Indian knowledge was preserved, extended and later reached Europe', ['Greek replaced Arabic as the language of science', 'pagan texts were destroyed to purify learning', 'its work stayed unknown outside Baghdad until the 1800s'], 'Ideas travelled with trade.', 'Europe received much of this learning back through Spain and Sicily.'],
      ['Medieval lesson', 2, 'The Black Death reached Europe in the 1340s mainly via', 'trade routes, the same ones that carried silk and spices', ['a volcanic dust cloud from a Roman-era eruption', 'Viking raids on the English coast', 'Crusader fleets returning from Jerusalem'], 'Connection has a cost.', 'Plague traveled along Eurasian trade networks and killed perhaps a third of Europeans.'],
      ['Medieval lesson', 2, 'The word “algorithm” comes from the name of', 'al-Khwarizmi, a scholar in Baghdad', ['Euclid, the Greek geometer', 'Ibn Sina, the physician', 'Archimedes of Syracuse'], 'His book also gave us algebra.', 'His name, Latinized as Algoritmi, became our word for a step-by-step procedure.'],
      ['Medieval lesson', 3, 'Why did a plague that killed about a third of Europeans raise the wages of surviving workers?', 'labor became scarce while land stayed, giving peasants bargaining power', ['kings legislated higher pay at once', 'the Church redistributed land to the poor', 'trade stopped, so landlords paid in silver'], 'Think supply and demand for labor.', 'With fewer workers and the same land, lords competed for labor, weakening serfdom.'],
    ],
  }),
  lesson({
    id: 'hist-early-modern', subject: 'history', title: 'Renaissance, Reformation and the scientific revolution', level: 2, minutes: 5,
    summary: 'How Europe’s rebirth in art, religion and science reshaped the modern world.',
    body: `Between roughly 1350 and 1700, three connected movements changed Europe, and then the world.

## The Renaissance ("rebirth")
Beginning in Italian city-states such as **Florence**, wealthy patrons (the **Medici**) funded artists and scholars who revived Greek and Roman learning. **Humanism** stressed human potential and the study of classical texts.
- Art: **Leonardo da Vinci**, **Michelangelo**, **Raphael**: realism, perspective and anatomy.
- Writers: **Dante**, **Petrarch**, **Machiavelli**, later **Shakespeare** in England.
- **Gutenberg's printing press** (c. 1450) made books cheap and spread ideas faster than ever.

## The Age of Exploration
Portuguese and Spanish sailors sought sea routes to Asia: **Columbus** (1492), **Vasco da Gama** (to India, 1498), **Magellan's** expedition (first circumnavigation, 1519 to 1522). The **Columbian Exchange** moved crops, animals, diseases and people across the Atlantic, devastating Indigenous populations and starting the transatlantic slave trade.

## The Reformation
In 1517, **Martin Luther** challenged Church practices such as selling indulgences (his **Ninety-five Theses**). With the printing press, Protestantism spread. Religious wars followed, including the **Thirty Years' War**, and Europe became religiously divided; **John Calvin**, the **Church of England** and the **Counter-Reformation** added to the story.

## The Scientific Revolution
- **Copernicus** proposed a Sun-centered solar system; **Galileo** used the telescope to support it; **Kepler** found the laws of planetary motion; **Newton** unified earth and sky with the laws of motion and gravity.
- **Francis Bacon** and **Descartes** championed the scientific method and reason.

! The through-line: questioning authority, checking evidence, and spreading knowledge by print.

## The Enlightenment (1700s)
Reason, natural rights and skepticism of tradition led to new ideas of government, setting the stage for the age of revolutions.`,
    quiz: [
      ['Early modern lesson', 2, 'Why did the printing press matter so much for the Reformation?', 'it spread Luther’s ideas across Europe in weeks, beyond Church control', ['it made Latin the only language of religion', 'it was invented by the Church to defend indulgences', 'it forced Luther to write in secret code'], 'Speed and reach.', 'Pamphlets in everyday languages let reformers reach readers faster than authorities could respond.'],
      ['Early modern lesson', 2, 'Which Columbian Exchange item most clearly helped feed Europe’s growing population?', 'potatoes and maize from the Americas', ['wheat carried from Europe to the Americas', 'horses taken across the Atlantic', 'smallpox and measles'], 'Which direction did the crop travel?', 'New World crops yielded more calories per acre, while Old World diseases devastated Indigenous Americans.'],
      ['Early modern lesson', 2, 'Luther’s Ninety-five Theses (1517) attacked', 'the sale of indulgences and other Church practices', ['the divine right of kings', 'the use of Latin in universities', 'the Crusades to the Holy Land'], 'Selling forgiveness.', 'The protest grew into the Protestant Reformation and decades of religious war.'],
      ['Early modern lesson', 3, 'Copernicus placed the Sun at the center, Galileo’s telescope supported it, Kepler fitted the orbits and Newton explained why. What does this chain show?', 'science advanced by testing claims against evidence and building on predecessors', ['it was one genius working with no predecessors', 'it rejected observation in favor of Aristotle', 'it was directed by the Church to defend doctrine'], 'Each step used the one before.', 'The revolution was cumulative: observation, mathematics and theory reinforcing one another.'],
    ],
  }),
  lesson({
    id: 'hist-industrial', subject: 'history', title: 'Industrialization, empire and slavery', level: 2, minutes: 5,
    summary: 'How machines, colonies and forced labor made the modern economy, and the struggles over each.',
    body: `## The Industrial Revolution (from about 1760)
It began in **Britain** with a combination of coal and iron, capital, trade networks and innovation. **James Watt's** improved steam engine powered factories, mines and then railroads and steamships. Textile mills transformed work from the household to the **factory**: wages, long hours, child labor and crowded cities followed, and later unions, labor laws and public health reforms.

- **Second industrial revolution** (late 1800s): steel, electricity, chemicals, the telephone and the automobile.
- Living standards eventually rose dramatically, but unevenly and after long struggle.

## Empire and colonialism
Industrial powers sought raw materials and markets. During the **"Scramble for Africa"** (1880s) European states divided the continent at the **Berlin Conference** (1884 to 1885) with almost no African input. **Britain** ruled India (the "jewel in the crown"); the **Opium Wars** forced open China. Colonial borders and economies, often built around extracting a few commodities, still shape the politics of many countries.

## Slavery
European colonies in the Americas relied on enslaved Africans: roughly **12 million** people were forced across the Atlantic. Slavery was central to sugar, tobacco and cotton economies, including the American South, whose cotton fed British mills. Britain abolished the slave trade in 1807 and slavery in its empire in 1833; Haiti's revolution (1804), abolition movements and the **US Civil War** (1861 to 1865) ended slavery in the Americas, with **Brazil** the last to abolish it, in 1888.

! Prosperity and exploitation grew together: the same global system created both wealth and enormous human suffering.

## Responses
Nationalism, socialism and communism (**Marx** and **Engels**), liberalism, women's suffrage and anti-colonial movements all emerged as answers to the new industrial and imperial order. These produced the decolonization wave after 1945.`,
    quiz: [
      ['Industrial lesson', 2, 'Why did the Industrial Revolution begin in Britain?', 'coal and iron, capital, trade networks and a culture of tinkering came together', ['it had the largest population in Europe', 'it was the only country with railways', 'its empire banned competing factories'], 'A combination, not one cause.', 'Cheap energy, accessible capital and markets made mechanization pay off first there.'],
      ['Industrial lesson', 2, 'The Berlin Conference of 1884 to 1885', 'set rules for dividing Africa among European powers with no African voice', ['ended the Opium Wars with China', 'created the first Pan-African government', 'abolished the Atlantic slave trade'], 'The Scramble for Africa.', 'The borders drawn there still shape politics today.'],
      ['Industrial lesson', 2, 'The last country in the Americas to abolish slavery was', 'Brazil, in 1888', ['the United States, in 1865', 'Haiti, in 1804', 'Britain, whose colonies ended it in 1833'], 'Later than the US Civil War.', 'Brazil’s abolition came more than two decades after the US.'],
      ['Industrial lesson', 3, 'American cotton from the slave South fed British mills. This shows that', 'British industrial growth was tied to slave labor in the Americas', ['slavery and industry were unrelated economies', 'Britain depended only on its own cotton', 'the US Civil War had no effect on British mills'], 'Follow the raw material.', 'Prosperity and exploitation grew together; the Civil War even caused a cotton shortage in Lancashire.'],
    ],
  }),
  lesson({
    id: 'hum-shakespeare', subject: 'humanities', title: 'Shakespeare and the tragic hero', level: 1, minutes: 4,
    summary: 'The great plays, their big questions, and why they still feel alive.',
    body: `**William Shakespeare** (1564 to 1616) wrote about 37 plays and 154 sonnets. He wrote for the **Globe Theatre** in London, where all classes watched together, and he coined or popularized many English words and phrases.

## The tragedies
- **Hamlet:** a prince must avenge his father's murder but is paralyzed by doubt. *"To be, or not to be."* Themes: action vs. thought, madness, corruption.
- **Macbeth:** a general kills the king to fulfill a witches' prophecy, and is consumed by guilt and ambition. *"Out, damned spot!"*
- **Othello:** a Moor is manipulated by Iago into jealous rage and kills his innocent wife, Desdemona.
- **King Lear:** an aging king divides his kingdom based on flattery and loses everything.
- **Romeo and Juliet:** young lovers from feuding families die, ending the feud too late.

## The comedies and histories
- **A Midsummer Night's Dream, Twelfth Night, Much Ado About Nothing, As You Like It:** mistaken identities, disguises and weddings. *Much Ado* gave us Beatrice and Benedick's witty rivalry.
- **The Tempest:** a wizard on an island, often read as Shakespeare's farewell.
- **Histories** (Henry IV, Henry V, Richard III) dramatize English kingship.

## The tragic hero
Drawing on Aristotle's *Poetics*, a **tragic hero** is a person of high standing brought down by a **tragic flaw** (*hamartia*): ambition, jealousy, indecision, pride. The audience feels **catharsis**, pity and fear released, because the fall is both caused by the character and larger than they are.

! Shakespeare's characters are unforgettable because they argue with themselves out loud, in the soliloquy.

## Language
He mostly wrote in **iambic pentameter** (ten syllables, five stresses: da-DUM, da-DUM...), mixing verse for nobles and prose for commoners, and used wordplay, metaphor and puns. A **sonnet** has 14 lines.`,
    quiz: [
      ['Shakespeare lesson', 1, 'Hamlet knows his uncle murdered his father yet keeps delaying. The play uses the delay to explore', 'the gap between thinking and acting', ['the dangers of ambition', 'jealousy and manipulation', 'the cost of flattery'], 'Which other plays cover the other themes?', 'Ambition belongs to Macbeth, jealousy to Othello and flattery to King Lear.'],
      ['Shakespeare lesson', 1, 'A villain stokes the hero’s jealousy until he kills his innocent wife. This tragedy is', 'Othello', ['Macbeth', 'King Lear', 'Hamlet'], 'Iago.', 'Iago manipulates Othello into believing Desdemona is unfaithful.'],
      ['Shakespeare lesson', 2, 'In Aristotle’s terms, a tragic flaw (hamartia) is', 'a trait of the hero that helps bring about the fall', ['a mistake in the plot’s structure', 'a villain’s secret scheme', 'a comic subplot'], 'Ambition, jealousy, indecision, pride.', 'The fall is caused by the character and yet larger than them, which produces catharsis.'],
      ['Shakespeare lesson', 3, 'Macbeth kills Duncan and is consumed by guilt. Which Aristotelian pattern does this fit?', 'a high-status hero undone by his own flaw, ambition', ['a comic hero rewarded for cunning', 'an innocent victim destroyed by fate alone', 'a villain punished for nothing in himself'], 'Who causes the fall?', 'Macbeth’s ambition drives him to act and leads him to ruin.'],
    ],
  }),
  lesson({
    id: 'hum-art', subject: 'humanities', title: 'Art history in a nutshell', level: 1, minutes: 4,
    summary: 'Every movement reacts against the one before: how to read art as an argument across time.',
    body: `Art history is mostly an argument. Each movement is a reaction to the last, and once you ask "what is this against?" a painting becomes readable.

## Before perspective
**Egyptian** art stayed stylized for about three thousand years because its job was to keep order for the afterlife, not to record a moment. **Greek** sculpture made the body ideal and balanced (*contrapposto*, weight on one leg). **Medieval** art, Byzantine icons and Gothic stained glass, treated the picture as a window to heaven: flat gold backgrounds, light as spirit.

## Renaissance: against flatness
Around 1415 **Brunelleschi** demonstrated **linear perspective**; **Masaccio** used it in the *Holy Trinity* (about 1427). **Leonardo** dissected corpses to get anatomy right. Painters now wanted a window onto the real world, with depth, weight and light.

## Baroque and Neoclassicism: drama, then discipline
**Baroque** (Caravaggio, Rembrandt, Bernini) reacted against Renaissance calm with theater, strong shadow and motion, in part to move believers during the Counter-Reformation. **Neoclassicism** (David) then reacted against frivolous Rococo with clean lines and civic virtue, and **Romanticism** (Turner, Delacroix, Goya) reacted against Enlightenment reason and the factory with storms, passion and the sublime.

## 1839: the camera changes the question
Once **photography** could record a scene exactly, painters stopped competing. The **Impressionists** painted light and fleeting moments. The name came from a critic mocking Monet's *Impression, Sunrise* (1872); rejected by the official Salon, they held their own show in 1874. **Post-Impressionists** answered back: Cézanne wanted solid structure, Van Gogh raw feeling.

! Ask of any artwork: what is it showing, how, and what is it reacting against?

## Modern art: breaking the rules
- **Cubism** (Picasso, Braque, from about 1907) showed objects from several viewpoints at once.
- **Dada and Surrealism** answered the horror of World War I and the faith in reason; Duchamp signed a urinal, *Fountain* (1917), and asked what counts as art.
- **Abstract Expressionism** (Pollock, Rothko), in postwar New York, made paint itself the subject.
- **Pop Art** (Warhol's Campbell's soup cans, 1962) reacted against that solemnity by embracing advertising.

## Beyond Europe
Japanese woodblock prints (Hokusai's *The Great Wave*) flooded Paris in the 1800s and shaped Monet and Van Gogh. African masks helped push Picasso toward Cubism. **Islamic** art built meaning from geometry and calligraphy rather than images.

## Architecture
The same arguments run in buildings: Gothic cathedrals reached for light; **Bauhaus** said form follows function; steel frames and elevators made the skyscraper possible.`,
    quiz: [
      ['Art history lesson', 1, 'Renaissance painters such as Masaccio reacted against flat medieval images by using', 'linear perspective to create depth', ['gold backgrounds to suggest heaven', 'bold flat color to deny depth', 'dripped paint to show motion'], 'Window onto the real world.', 'Perspective, anatomy and light let painters imitate space convincingly.'],
      ['Art history lesson', 2, 'Photography arrived in 1839 and could record a scene exactly. Impressionists responded by', 'painting light and fleeting moments rather than exact detail', ['painting even more detailed portraits', 'returning to medieval gold icons', 'giving up color for black and white'], 'What can a painter do that a camera then could not?', 'With realism handed to the camera, painters explored perception and light.'],
      ['Art history lesson', 2, 'Cubism broke from single-viewpoint painting by', 'showing an object from several angles at once', ['using only classical proportion', 'painting scenes from dreams', 'enlarging everyday brands'], 'Picasso and Braque.', 'It rebuilt the picture from multiple views rather than one fixed eye.'],
      ['Art history lesson', 3, 'Warhol painted Campbell’s soup cans in 1962. Pop Art was largely a reaction against', 'the solemn, personal emotion of Abstract Expressionism', ['the realism of the Renaissance', 'the geometry of Cubism', 'the light studies of Impressionism'], 'The previous New York movement.', 'Pop embraced mass culture and advertising where Pollock and Rothko sought inward feeling.'],
    ],
  }),
  lesson({
    id: 'world-east-asia', subject: 'world', title: 'East Asia: China, Japan and Korea', level: 1, minutes: 4,
    summary: 'Shared roots, distinct paths, and what to know before you visit or do business.',
    body: `China, Japan and Korea share Confucian values, Buddhism and Chinese characters, yet each is distinct.

## China
- Civilization for more than 4,000 years; the **Han**, **Tang**, **Song**, **Ming** and **Qing** dynasties; the **Silk Road**, paper, printing, gunpowder and the compass.
- Modern history: the **1911** revolution, the **People's Republic** in 1949 under Mao, and reform and opening from **1978** under Deng Xiaoping. Today it is the world's second-largest economy and a manufacturing hub.
- Languages: **Mandarin** is standard; **Cantonese** and many others are spoken. Writing is shared across spoken varieties.
- Culture: family, face (*mianzi*), relationships (*guanxi*), tea, and festivals such as **Lunar New Year**.

## Japan
- Islands with an emperor and, for centuries, **samurai** and **shoguns**; closed to most foreigners until the 1850s. The **Meiji Restoration** (1868) modernized quickly; after **World War II**, Japan became an economic powerhouse.
- Culture: Shinto and Buddhism, **omotenashi** (hospitality), punctuality, group harmony, craftsmanship, **anime**, cuisine (sushi, ramen), and quiet public manners.
- Business: consensus building (*nemawashi*), formal business cards (*meishi*) and indirect communication.

## Korea
- A long history of kingdoms (**Joseon** dynasty), the **Hangul** alphabet created in the 1440s under King Sejong, and a **divided peninsula** since 1945 and the Korean War. **South Korea** industrialized rapidly ("the Miracle on the Han River") and now leads in electronics, shipbuilding and pop culture (**K-pop**, K-dramas).
- Culture: respect for elders, honorific speech, kimchi, and communal dining.

## Oh yeah
- **Hangul** is a rare writing system with a known inventor and a design logic: King Sejong's scholars shaped the consonant letters after the mouth and tongue positions that make the sounds.
- Toyota's "five whys" root-cause habit and *kaizen* (continuous improvement) come from Japanese manufacturing; the quality lesson in this app uses them.

! Etiquette: bow in Japan, remove shoes indoors across the region, give and receive cards and gifts with both hands, avoid sticking chopsticks upright in rice.

## Why it matters
Together East Asia produces a huge share of the world's electronics and ships, and its demographic shifts (aging, low birth rates) are among the most closely watched in the world.`,
    quiz: [
      ['East Asia lesson', 1, 'Hangul, the Korean alphabet, is unusual because', 'it was designed deliberately by King Sejong’s scholars in the 1440s', ['it evolved from Egyptian hieroglyphs over centuries', 'it was imported unchanged from Japan', 'it was invented by Mao to raise literacy'], 'A designed script.', 'Its letters follow the shape of the mouth, which makes it easy to learn.'],
      ['East Asia lesson', 1, 'Japan modernized quickly after', 'the Meiji Restoration of 1868, which ended the shogunate', ['the Opium Wars of the 1840s', 'the Korean War of 1950', 'the fall of the Tang dynasty in 907'], 'The end of the shogunate.', 'Meiji leaders adopted Western technology and institutions at speed.'],
      ['East Asia lesson', 2, 'China’s “reform and opening” began in', '1978 under Deng Xiaoping', ['1949 under Mao', '1911 under Sun Yat-sen', '1989 under Gorbachev'], 'Market opening.', 'It fueled decades of growth.'],
      ['East Asia lesson', 3, 'A Japanese colleague nods throughout your pitch and then says nothing. The most likely meaning is', 'she is listening, not agreeing; consensus is built beforehand through nemawashi', ['full agreement, since nodding means yes', 'boredom, so you should end the pitch', 'a refusal, since silence always means no'], 'Listening and agreeing are not the same.', 'In consensus cultures, decisions form in advance conversations; a meeting is where they are confirmed.'],
    ],
  }),
  lesson({
    id: 'world-middle-east-africa', subject: 'world', title: 'The Middle East and Africa', level: 2, minutes: 5,
    summary: 'Cradles of civilization, crossroads of trade, and the diversity behind the headlines.',
    body: `## The Middle East
The region is the birthplace of writing, cities and the three Abrahamic faiths.
- **Peoples and languages:** Arabs (Arabic), Persians (Persian/Farsi, in Iran), Turks (Turkish), Kurds, Jews (Hebrew in Israel), and many minorities. **Arab does not equal Muslim** and **Muslim does not equal Arab**: Iran, Turkey and Indonesia (the largest Muslim-majority country) are not Arab.
- **Religion:** Islam (mostly **Sunni**, with **Shia** majorities in Iran, Iraq and Bahrain), Christianity, Judaism, Druze and others.
- **History:** Mesopotamia and Egypt; the Persian Empire; the Islamic caliphates; the **Ottoman Empire** until 1922, then colonial-era borders drawn by Britain and France.
- **Economy:** oil and gas in the Gulf (Saudi Arabia, UAE, Qatar), diversifying into finance, logistics and tourism (Dubai); the **Strait of Hormuz** and the **Suez Canal** are critical to world trade.
- **Culture:** hospitality, coffee and tea rituals, family ties, bargaining in the souk.

## Africa
A continent of **54 countries**, more than 2,000 languages and the world's youngest population.
- **History:** early humans, **Egypt** and **Nubia**, the **Aksum** empire, great West African states (**Ghana**, **Mali**, **Songhai**), the Swahili coast and **Great Zimbabwe**. The slave trades and then European colonization (1880s to 1960s) reshaped it; most countries gained independence between **1957** (Ghana) and **1975**.
- **Today:** **Nigeria** (largest population), **Ethiopia**, **Egypt**, **South Africa** (the most industrialized economy, with 11 official languages). Fast-growing cities (Lagos, Nairobi, Kinshasa), mobile payments (**M-Pesa**), a booming music and film scene (Afrobeats, Nollywood).
- **Geography:** the Sahara, the Sahel, the Congo basin, the Rift Valley, and the **Nile**, the longest river.

## Oh yeah
- Africa is far bigger than most maps suggest: the United States, China and India together would fit inside it.
- **Ethiopia** was never colonized (apart from a brief Italian occupation, 1936 to 1941), has its own calendar with 13 months, and is about seven to eight years "behind" the Gregorian one.

! Treat both regions as diverse, not monolithic: "Africa" and "the Middle East" are labels covering dozens of distinct countries and cultures.

## Travelers' notes
Dress modestly in many places, ask before photographing people, and learn greetings: *salaam* (Arabic) or *jambo* (Swahili) go a long way.`,
    quiz: [
      ['Middle East & Africa lesson', 2, 'Which statement is correct?', 'Not all Muslims are Arabs, and not all Arabs are Muslim', ['All Arabs are Muslim, and all Muslims are Arab', 'Iran is an Arab country with a Persian minority', 'Indonesia has the world’s largest Arab population'], 'Indonesia has the largest Muslim population.', 'Persians, Turks and Indonesians are Muslim but not Arab.'],
      ['Middle East & Africa lesson', 2, 'Which African country has the largest population?', 'Nigeria', ['Ethiopia', 'Egypt', 'South Africa'], 'West Africa.', 'Lagos is among the largest cities on the continent.'],
      ['Middle East & Africa lesson', 2, 'Many borders in the Middle East and Africa cut across ethnic groups because', 'colonial powers drew them to suit their own interests', ['rivers and mountains always set them', 'the UN assigned them in 1945', 'local kingdoms agreed them in Berlin'], 'Who held the pen?', 'Boundaries drawn with little local input still shape politics today.'],
      ['Middle East & Africa lesson', 3, 'Mobile money such as M-Pesa spread in Kenya faster than bank branches because', 'many people had phones but no bank accounts, so it filled a gap', ['Kenya banned physical banks in 2007', 'the government subsidized every handset', 'it paid higher interest than banks'], 'Which was scarcer, phones or branches?', 'Leapfrogging works where the old infrastructure is missing.'],
    ],
  }),
  lesson({
    id: 'world-latam', subject: 'world', title: 'Latin America and the Caribbean', level: 2, minutes: 4,
    summary: 'Indigenous civilizations, colonial legacies, independence and today’s vibrant cultures.',
    body: `Latin America stretches from Mexico through Central and South America and the Caribbean, with about 650 million people.

## Before Columbus
Great civilizations rose long before Europeans arrived: the **Maya** (writing, astronomy, the zero concept, city-states in southern Mexico and Central America), the **Aztec** (Tenochtitlan, where Mexico City now stands) and the **Inca** (the Andes, Machu Picchu, a vast road network, and knotted-cord records called *quipu*).

## Conquest and colonization
Spain and Portugal conquered the region after 1492: **Cortés** toppled the Aztecs (1521), **Pizarro** the Inca (1532). Disease devastated Indigenous populations; silver mines enriched Spain; millions of enslaved Africans were brought, especially to **Brazil** and the Caribbean. The result is a **blend of Indigenous, African and European** heritage in language, religion, food and music.

## Independence
Inspired by the American and French revolutions and spurred by Napoleon's invasion of Spain, leaders such as **Simón Bolívar** and **José de San Martín** won independence across Spanish America in the 1810s and 1820s. **Brazil** became independent in 1822, peacefully, as an empire first. Haiti led the way in 1804.

## Modern themes
- **Languages:** Spanish nearly everywhere; **Portuguese** in Brazil; Indigenous languages (Quechua, Guaraní, Nahuatl) still widely spoken.
- **Politics:** cycles of dictatorship and democracy; the **Cuban Revolution** (1959); today mostly democracies.
- **Economy:** commodities (copper, lithium, soy, oil, coffee), big informal economies, and inequality among the highest in the world.
- **Culture:** football, **salsa, samba, tango**, **Carnival**, **Día de Muertos**, magical-realist literature (García Márquez, Borges), muralists (Rivera, Kahlo).

## Oh yeah
- **Brazil** became independent peacefully because the Portuguese royal court had fled Napoleon to Rio de Janeiro in 1807 and 1808, making Brazil the seat of the empire; the king's son then declared independence in 1822.
- **Mexico City** sits on the drained bed of the lake that held Tenochtitlan, and the soft ground makes parts of the city sink.

! Cultural note: personal relationships (*personalismo*) and warmth matter in business; punctuality is often more relaxed than in northern Europe.

## Geography
The **Andes**, the **Amazon** rainforest (the world's largest), the **Atacama** desert, **Patagonia**, and the **Panama Canal** linking the oceans.`,
    quiz: [
      ['Latin America lesson', 2, 'The Inca ran a large empire without a writing system. They kept records with', 'quipu, knotted cords', ['cuneiform tablets', 'bark-paper codices', 'carved stone calendars'], 'Strings and knots.', 'Specialists read the cords to track goods and people.'],
      ['Latin America lesson', 2, 'Brazil became independent peacefully in 1822, largely because', 'the Portuguese court had moved there to escape Napoleon', ['Britain forced Portugal to free it in 1810', 'Portugal sold it to its prince for gold', 'Brazil won a long war against Portuguese troops'], 'The king lived in Rio.', 'Brazil was already the empire’s seat; independence under a prince was a smooth step.'],
      ['Latin America lesson', 2, 'Bolívar and San Martín won independence in the 1810s and 1820s helped by', 'Spain’s weakness after Napoleon’s invasion', ['a decisive US army', 'Portuguese naval support', 'a Spanish revolution abolishing its empire'], 'Who was ruling Spain?', 'With the crown contested, colonial elites seized the moment.'],
      ['Latin America lesson', 3, 'Why does Latin America blend Indigenous, African and European heritage?', 'conquest, forced migration of enslaved Africans and centuries of mixing', ['equal peaceful migration from Europe', 'one colonial power imposing a single culture', 'trade across the Pacific alone'], 'Three populations met under colonial rule.', 'Language, religion, food and music all show the blend.'],
    ],
  }),
]
