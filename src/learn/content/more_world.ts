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
      ['Behavioral economics lesson', 2, 'Loss aversion means', 'losses feel worse than equal gains feel good', ['people avoid all risk', 'people love losing', 'prices never change'], 'Roughly twice as strong.', 'It drives many decisions about holding and selling.'],
      ['Behavioral economics lesson', 2, 'A nudge is', 'a change in framing or defaults that steers choices without banning options', ['a legal ban', 'a tax only', 'a subsidy only'], 'Automatic enrollment.', 'Choice stays free.'],
      ['Behavioral economics lesson', 2, 'In a prisoner’s dilemma both players', 'do worse by each following their own best response', ['always cooperate and win', 'have no choices', 'receive identical rewards no matter what'], 'Defection dominates.', 'Cooperation would help both but is unstable.'],
      ['Behavioral economics lesson', 2, 'The sunk-cost fallacy is', 'letting past, unrecoverable spending drive future decisions', ['ignoring all costs', 'overvaluing future gains', 'a type of tax'], 'Money already gone.', 'Only future costs and benefits should matter.'],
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
      ['Trade lesson', 2, 'The main reason economists give for gains from trade is', 'comparative advantage', ['absolute advantage only', 'tariffs', 'currency pegs'], 'Opportunity cost.', 'Specialization raises total output.'],
      ['Trade lesson', 2, 'A tariff is', 'a tax on imported goods', ['a limit on exports', 'a payment to exporters', 'a currency peg'], 'It raises prices for domestic buyers.', 'It protects some producers.'],
      ['Trade lesson', 2, 'When a country’s currency strengthens, its exports become', 'more expensive for foreign buyers', ['cheaper for foreign buyers', 'free', 'unaffected'], 'Exchange-rate effect.', 'Imports become cheaper.'],
      ['Trade lesson', 2, 'The main global reserve currency is', 'the US dollar', ['the yen', 'the Swiss franc', 'the pound sterling'], 'Used in most global trade.', 'The euro is the second most important.'],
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
      ['Elections lesson', 1, 'How many electoral votes does a presidential candidate need to win?', '270', ['218', '300', '435'], 'A majority of 538.', 'The number of electors is 538 in total.'],
      ['Elections lesson', 1, 'Gerrymandering is', 'drawing district boundaries to favor one party', ['voting twice', 'counting ballots by hand', 'rigging a vote count'], 'Lines on a map.', 'It happens after each census.'],
      ['Elections lesson', 1, 'Duverger’s law says plurality-winner elections tend to produce', 'two major parties', ['many equal parties', 'no parties', 'a single party'], 'Wasted-vote logic.', 'Proportional systems support more parties.'],
      ['Elections lesson', 1, 'In ranked-choice voting', 'voters rank candidates and the weakest are eliminated in rounds', ['voters pick one name only', 'the oldest candidate wins', 'there is no counting'], 'Transfers to next choices.', 'It aims for a majority winner.'],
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
      ['International relations lesson', 2, 'Realists argue that states are chiefly motivated by', 'power and security', ['global charity', 'trade agreements only', 'moral principles'], 'Think Machiavelli and Hobbes.', 'Alliances are about balancing threats.'],
      ['International relations lesson', 2, 'The security dilemma describes', 'one state’s defensive moves making others feel less secure', ['a lack of weapons', 'a UN procedure', 'a trade dispute'], 'Arms races follow.', 'Intentions are hard to read.'],
      ['International relations lesson', 2, 'Which of these has veto power on the UN Security Council?', 'France', ['Germany', 'Japan', 'India'], 'Five permanent members.', 'The US, UK, France, Russia and China.'],
      ['International relations lesson', 2, 'Deterrence works by', 'threatening unacceptable retaliation', ['offering aid', 'building walls only', 'signing trade deals'], 'Cold War nuclear logic.', 'An attack must cost more than it gains.'],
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
The **Byzantine Empire** preserved Roman law and Greek learning. **Tang** and **Song** China led the world in technology: paper, printing, gunpowder, the compass, and large cities. **Mansa Musa** of Mali made West Africa famous for gold.

## The Mongols
**Genghis Khan** united the steppe peoples around 1206 and his heirs ruled the largest contiguous land empire ever. The **Pax Mongolica** made Eurasian trade safer: **Marco Polo** traveled the **Silk Roads**.

! The same trade routes that carried silk, spices and ideas also carried the **Black Death** (1347 onward), which killed perhaps a third of Europe and reshaped labor and society.

## The Americas
The **Maya**, **Aztec** and **Inca** built sophisticated states with cities, calendars, agriculture (maize, potatoes) and road networks, unconnected to Eurasia until 1492.

## Why this period matters
Ideas moved along trade routes: numerals, paper, printing, medicine and religions. By 1500 the stage was set for the Renaissance, the Reformation, and oceanic exploration.`,
    quiz: [
      ['Medieval lesson', 2, 'The House of Wisdom, a center of translation and science, was in', 'Baghdad', ['Rome', 'Cairo', 'Constantinople'], 'Abbasid caliphate.', 'It helped preserve and extend Greek and Indian knowledge.'],
      ['Medieval lesson', 2, 'The Black Death reached Europe along', 'trade routes in the 1340s', ['a volcanic cloud in 1000', 'Viking ships in 800', 'Roman roads in 100'], 'The same routes that carried silk.', 'It killed roughly a third of Europeans.'],
      ['Medieval lesson', 2, 'Feudalism was a system in which', 'land was granted in exchange for loyalty and service', ['everyone owned land equally', 'kings paid wages', 'markets set all prices'], 'Lords, vassals and serfs.', 'It dominated medieval western Europe.'],
      ['Medieval lesson', 2, 'The word “algorithm” comes from the name of', 'al-Khwarizmi', ['Euclid', 'Ibn Sina', 'Archimedes'], 'A scholar in Baghdad.', 'His book also gave us the word algebra.'],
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
      ['Early modern lesson', 2, 'Humanism in the Renaissance emphasized', 'human potential and the study of classical texts', ['strict feudal duty', 'rejection of all learning', 'only religious art'], 'Revival of Greece and Rome.', 'It shaped art and education.'],
      ['Early modern lesson', 2, 'Martin Luther’s Ninety-five Theses (1517) began', 'the Protestant Reformation', ['the French Revolution', 'the Crusades', 'the Renaissance'], 'Challenge to indulgences.', 'The printing press spread his ideas.'],
      ['Early modern lesson', 2, 'The Columbian Exchange was', 'the transfer of crops, animals, diseases and people between the hemispheres', ['a trade treaty', 'a banking system', 'a type of ship'], 'It reshaped diets and populations.', 'Many Indigenous people died of Old World diseases.'],
      ['Early modern lesson', 2, 'Which scientist unified terrestrial and celestial motion with a law of gravitation?', 'Isaac Newton', ['Galileo Galilei', 'Nicolaus Copernicus', 'Francis Bacon'], 'Principia, 1687.', 'Apples and planets obey the same law.'],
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
      ['Industrial lesson', 2, 'The Industrial Revolution began in', 'Britain', ['France', 'Japan', 'the United States'], 'Coal, iron and steam.', 'Textiles led the way.'],
      ['Industrial lesson', 2, 'The Berlin Conference of 1884 to 1885 was used by European powers to', 'divide Africa among themselves', ['abolish slavery', 'end the Opium Wars', 'unify Germany'], 'The Scramble for Africa.', 'African leaders were not consulted.'],
      ['Industrial lesson', 2, 'The last country in the Americas to abolish slavery was', 'Brazil', ['Haiti', 'the United States', 'Britain'], 'Abolition came in 1888.', 'The US ended slavery in 1865.'],
      ['Industrial lesson', 2, 'The Industrial Revolution shifted work from households to', 'factories', ['farms only', 'monasteries', 'guild halls'], 'Mechanized production.', 'It reshaped cities and society.'],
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
      ['Shakespeare lesson', 1, 'In Hamlet, the prince’s central struggle is', 'turning thought into action in avenging his father', ['a love triangle', 'winning a war', 'finding treasure'], 'Delay and doubt.', 'His indecision is his flaw.'],
      ['Shakespeare lesson', 1, 'Which play features a wizard on an island?', 'The Tempest', ['Macbeth', 'Othello', 'Twelfth Night'], 'Prospero.', 'Often read as Shakespeare’s farewell.'],
      ['Shakespeare lesson', 1, 'A tragic flaw is', 'a trait that contributes to the hero’s downfall', ['a plot error', 'a comic device', 'a type of poem'], 'Hamartia.', 'Ambition in Macbeth, jealousy in Othello.'],
      ['Shakespeare lesson', 1, 'Most of Shakespeare’s verse is in', 'iambic pentameter', ['free verse', 'haiku', 'limericks'], 'Ten syllables, five beats.', 'A sonnet has 14 lines.'],
    ],
  }),
  lesson({
    id: 'hum-art', subject: 'humanities', title: 'Art history in a nutshell', level: 1, minutes: 4,
    summary: 'From cave paintings to modernism: how to look at art and place it in time.',
    body: `Art is how cultures show what they value, fear and imagine. A quick tour:

## Ancient and classical
- **Egypt:** formal, symbolic, built to last into the afterlife (pyramids, tomb paintings).
- **Greece:** idealized, balanced human forms (the Parthenon, *contrapposto* sculpture).
- **Rome:** realistic portraits, concrete, arches and domes (the Pantheon).

## Medieval
- **Byzantine** icons and mosaics; **Romanesque** and **Gothic** cathedrals with pointed arches, flying buttresses and stained glass built to raise the eyes toward heaven.

## Renaissance (1400s to 1500s)
Linear **perspective**, anatomy and realism: Leonardo's *Mona Lisa*, Michelangelo's *David* and Sistine ceiling, Raphael's *School of Athens*, Botticelli's *Birth of Venus*.

## Baroque to Romanticism
- **Baroque:** drama, movement, light and shadow (Caravaggio, Rembrandt, Bernini).
- **Rococo** to **Neoclassicism** to **Romanticism**: emotion, nature and the sublime (Turner, Delacroix, Goya).

## Modern art
- **Realism** and **Impressionism** (Monet, Renoir): capturing light and modern life.
- **Post-Impressionism** (Van Gogh, Cézanne, Gauguin): color and structure as expression.
- **Cubism** (Picasso, Braque), **Surrealism** (Dalí, Magritte), **Abstract Expressionism** (Pollock, Rothko), **Pop Art** (Warhol): breaking with realism and asking what art is.

## Beyond Europe
- **Japanese** woodblock prints (Hokusai's *The Great Wave*) inspired Impressionists.
- **Islamic** art uses geometry, calligraphy and arabesque patterns.
- **African** masks and sculpture influenced Picasso; **Indigenous Australian**, **Mesoamerican** and **Chinese** brush painting each have deep traditions.

! A good question when looking at any artwork: *What is it showing? How? And what was the world like when it was made?*

## Architecture
Form follows culture: Greek temples, Roman arches, Gothic cathedrals, **Bauhaus** functionalism, and modern skyscrapers made possible by steel and elevators.`,
    quiz: [
      ['Art history lesson', 1, 'Linear perspective was a major innovation of the', 'Renaissance', ['Gothic era', 'Byzantine era', 'Dada movement'], 'Depth on a flat surface.', 'Brunelleschi and Alberti developed it.'],
      ['Art history lesson', 1, 'Gothic cathedrals are known for', 'pointed arches, flying buttresses and stained glass', ['flat roofs', 'concrete domes', 'glass skyscrapers'], 'Reaching for heaven.', 'Notre-Dame is a famous example.'],
      ['Art history lesson', 1, 'Hokusai’s The Great Wave is an example of', 'a Japanese woodblock print', ['Baroque oil painting', 'a Greek sculpture', 'an Egyptian mural'], 'Ukiyo-e.', 'It influenced European artists.'],
      ['Art history lesson', 1, 'Cubism was pioneered by', 'Picasso and Braque', ['Monet and Renoir', 'Dalí and Magritte', 'Warhol and Lichtenstein'], 'Multiple viewpoints at once.', 'It broke with realistic depiction.'],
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

! Etiquette: bow in Japan, remove shoes indoors across the region, give and receive cards and gifts with both hands, avoid sticking chopsticks upright in rice.

## Why it matters
Together East Asia produces a huge share of the world's electronics and ships, and its demographic shifts (aging, low birth rates) are among the most closely watched in the world.`,
    quiz: [
      ['East Asia lesson', 1, 'The Korean alphabet, Hangul, was created under', 'King Sejong', ['Genghis Khan', 'Emperor Meiji', 'Mao Zedong'], 'The 1440s.', 'It was designed to be easy to learn.'],
      ['East Asia lesson', 1, 'Japan’s rapid modernization began with the', 'Meiji Restoration of 1868', ['Opium Wars', 'Tang dynasty', 'Korean War'], 'The end of the shogunate.', 'It adopted Western technology.'],
      ['East Asia lesson', 1, 'China’s “reform and opening” began in', '1978 under Deng Xiaoping', ['1949 under Mao', '1911 under Sun Yat-sen', '1989 under Gorbachev'], 'Market opening.', 'It fueled decades of growth.'],
      ['East Asia lesson', 1, 'In many East Asian settings, a polite way to hand someone a business card is', 'with both hands', ['by tossing it', 'with the left hand only', 'by leaving it on the table'], 'A gesture of respect.', 'Study the card before putting it away.'],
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
- **Today:** **Nigeria** (largest population), **Ethiopia**, **Egypt**, **South Africa** (largest industrial economy, with 11 official languages). Fast-growing cities (Lagos, Nairobi, Kinshasa), mobile payments (**M-Pesa**), a booming music and film scene (Afrobeats, Nollywood).
- **Geography:** the Sahara, the Sahel, the Congo basin, the Rift Valley, and the **Nile**, the longest river.

! Treat both regions as diverse, not monolithic: "Africa" and "the Middle East" are labels covering dozens of distinct countries and cultures.

## Travelers' notes
Dress modestly in many places, ask before photographing people, and learn greetings: *salaam* (Arabic) or *jambo* (Swahili) go a long way.`,
    quiz: [
      ['Middle East & Africa lesson', 2, 'Which statement is correct?', 'Not all Muslims are Arabs, and not all Arabs are Muslim', ['All Arabs are Muslim', 'All Muslims are Arab', 'Iran is an Arab country'], 'Indonesia has the largest Muslim population.', 'Persians and Turks are not Arab.'],
      ['Middle East & Africa lesson', 2, 'Which African country has the largest population?', 'Nigeria', ['Egypt', 'South Africa', 'Kenya'], 'West Africa.', 'Lagos is among the largest cities on the continent.'],
      ['Middle East & Africa lesson', 2, 'The Ottoman Empire’s collapse in the 1920s was followed by', 'new borders drawn largely by Britain and France', ['immediate unification of the region', 'a single Arab state', 'Persian rule'], 'Mandates after World War I.', 'Those borders still shape politics.'],
      ['Middle East & Africa lesson', 2, 'M-Pesa is an example of', 'African innovation in mobile payments', ['a Gulf oil company', 'an ancient kingdom', 'a Nile dam'], 'Started in Kenya.', 'Mobile money reaches people without bank accounts.'],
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

! Cultural note: personal relationships (*personalismo*) and warmth matter in business; punctuality is often more relaxed than in northern Europe.

## Geography
The **Andes**, the **Amazon** rainforest (the world's largest), the **Atacama** desert, **Patagonia**, and the **Panama Canal** linking the oceans.`,
    quiz: [
      ['Latin America lesson', 2, 'The Aztec capital Tenochtitlan lay where today’s', 'Mexico City stands', ['Lima stands', 'Havana stands', 'Bogotá stands'], 'Built on a lake.', 'Cortés conquered it in 1521.'],
      ['Latin America lesson', 2, 'The only country in Latin America where Portuguese is the main language is', 'Brazil', ['Argentina', 'Chile', 'Mexico'], 'Colonized by Portugal.', 'It is also the largest country in the region.'],
      ['Latin America lesson', 2, 'Which leader is known as “the Liberator” of northern South America?', 'Simón Bolívar', ['Hernán Cortés', 'Francisco Pizarro', 'Fidel Castro'], 'Born in Caracas.', 'He helped free Venezuela, Colombia, Ecuador and more.'],
      ['Latin America lesson', 2, 'The Inca recorded information using', 'knotted cords called quipu', ['cuneiform tablets', 'hieroglyphs', 'printed books'], 'Strings and knots.', 'They had no written alphabet.'],
    ],
  }),
]
