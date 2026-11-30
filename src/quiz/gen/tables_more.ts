// Second wave of fact tables (all recognition, no arithmetic): landmarks, food, art, music, experiments, alloys ...
import type { Gen, Subject } from '../types'
import { twoWay, type Row } from './tables'

// ======================================================= World cultures & geography
const LANDMARKS: Row[] = [
  ['Machu Picchu', 'Peru', 1], ['the Taj Mahal', 'India', 1], ['the Colosseum', 'Italy', 1], ['the Great Wall', 'China', 1], ['the Eiffel Tower', 'France', 1], ['the Pyramids of Giza', 'Egypt', 1],
  ['Christ the Redeemer', 'Brazil', 1], ['Mount Fuji', 'Japan', 1], ['the Parthenon', 'Greece', 1], ['Uluru (Ayers Rock)', 'Australia', 1],
  ['Petra', 'Jordan', 2], ['Angkor Wat', 'Cambodia', 2], ['the Sagrada Família', 'Spain', 2], ['Chichén Itzá', 'Mexico', 2], ['Hagia Sophia', 'Turkey', 2], ['Neuschwanstein Castle', 'Germany', 2],
  ['the Serengeti plains', 'Tanzania', 2], ['Mount Kilimanjaro', 'Tanzania', 2], ['Ha Long Bay', 'Vietnam', 2], ['the Petronas Towers', 'Malaysia', 2], ['the Burj Khalifa', 'the United Arab Emirates', 2],
  ['the Galápagos Islands', 'Ecuador', 2], ['the Kremlin', 'Russia', 2], ['Stonehenge', 'the United Kingdom', 2],
  ['Borobudur', 'Indonesia', 3], ['Bagan’s temples', 'Myanmar', 3], ['the moai of Easter Island', 'Chile', 3], ['Meteora’s cliff-top monasteries', 'Greece', 3], ['the rock-hewn churches of Lalibela', 'Ethiopia', 3],
  ['the fjord of Geirangerfjord', 'Norway', 3], ['Prague Castle', 'Czechia', 3], ['the village of Hallstatt', 'Austria', 3], ['Table Mountain', 'South Africa', 3],
]
const FEATURES: Row[] = [
  ['the Amazon River', 'South America', 1], ['the Nile', 'Africa', 1], ['Mount Everest', 'Asia', 1], ['the Sahara', 'Africa', 1], ['the Rocky Mountains', 'North America', 1], ['the Alps', 'Europe', 1], ['the Andes', 'South America', 1],
  ['Mont Blanc', 'Europe', 2], ['Denali (Mount McKinley)', 'North America', 2], ['the Gobi Desert', 'Asia', 2], ['the Atacama Desert', 'South America', 2], ['the Great Rift Valley', 'Africa', 2], ['the Mekong River', 'Asia', 2],
  ['the Danube', 'Europe', 2], ['the Mississippi River', 'North America', 2], ['the Congo River', 'Africa', 2], ['the Great Lakes', 'North America', 2], ['the Yangtze', 'Asia', 2], ['the Volga', 'Europe', 2],
  ['the Kalahari Desert', 'Africa', 3], ['Patagonia', 'South America', 3], ['Siberia', 'Asia', 3], ['Mount Elbrus', 'Europe', 3], ['Vinson Massif', 'Antarctica', 3], ['the Great Dividing Range', 'Oceania (Australia)', 3],
  ['Lake Titicaca', 'South America', 3], ['the Deccan Plateau', 'Asia', 3], ['the Pampas', 'South America', 3],
]
const RIVER_CITIES: Row[] = [
  ['the Seine', 'Paris', 1], ['the Thames', 'London', 1], ['the Tiber', 'Rome', 1], ['the Nile', 'Cairo', 1], ['the Spree', 'Berlin', 2], ['the Danube', 'Vienna', 2], ['the Moskva', 'Moscow', 2],
  ['the Vltava', 'Prague', 2], ['the Liffey', 'Dublin', 2], ['the Han River', 'Seoul', 2], ['the Yarra', 'Melbourne', 2], ['the Potomac', 'Washington, D.C.', 2], ['the Tigris', 'Baghdad', 2],
  ['the Arno', 'Florence', 3], ['the Neva', 'Saint Petersburg', 3], ['the Vistula', 'Warsaw', 3], ['the Huangpu', 'Shanghai', 3], ['the Chao Phraya', 'Bangkok', 3], ['the Amstel', 'Amsterdam', 3], ['the Guadalquivir', 'Seville', 3],
]
const DISHES: Row[] = [
  ['sushi', 'Japan', 1], ['paella', 'Spain', 1], ['pad thai', 'Thailand', 1], ['pizza Napoletana', 'Italy', 1], ['croissants', 'France', 1], ['tacos al pastor', 'Mexico', 1], ['kimchi', 'South Korea', 1],
  ['pho', 'Vietnam', 2], ['biryani', 'India', 2], ['moussaka', 'Greece', 2], ['goulash', 'Hungary', 2], ['pierogi', 'Poland', 2], ['poutine', 'Canada', 2], ['ceviche', 'Peru', 2], ['feijoada', 'Brazil', 2], ['fondue', 'Switzerland', 2],
  ['borscht', 'Ukraine', 2], ['empanadas', 'Argentina', 2],
  ['injera', 'Ethiopia', 3], ['tagine', 'Morocco', 3], ['smørrebrød', 'Denmark', 3], ['Wiener schnitzel', 'Austria', 3], ['haggis', 'Scotland', 3], ['rendang', 'Indonesia', 3], ['pastel de nata', 'Portugal', 3], ['bibimbap', 'South Korea', 3],
]
const GREETINGS: Row[] = [
  ['“Bonjour”', 'French', 1], ['“Hola”', 'Spanish', 1], ['“Ciao”', 'Italian', 1], ['“Guten Tag”', 'German', 1], ['“Konnichiwa”', 'Japanese', 1], ['“Ni hao”', 'Mandarin Chinese', 1], ['“Namaste”', 'Hindi', 1],
  ['“Annyeong”', 'Korean', 2], ['“Shalom”', 'Hebrew', 2], ['“Merhaba”', 'Turkish', 2], ['“Privet”', 'Russian', 2], ['“Olá”', 'Portuguese', 2], ['“Kalimera”', 'Greek', 2], ['“Jambo”', 'Swahili', 2], ['“Aloha”', 'Hawaiian', 2],
  ['“Sawubona”', 'Zulu', 3], ['“Sawasdee”', 'Thai', 3], ['“Xin chào”', 'Vietnamese', 3], ['“Dzień dobry”', 'Polish', 3], ['“Kia ora”', 'Māori', 3], ['“Hej”', 'Swedish', 3], ['“Selamat pagi”', 'Indonesian', 3],
]
const CULTURE_WORDS: Row[] = [
  ['hygge', 'cozy, comfortable contentment (Denmark)', 1], ['kintsugi', 'repairing broken pottery with gold, honoring its history (Japan)', 1], ['ikigai', 'a reason for being (Japan)', 1], ['ubuntu', '“I am because we are”: shared humanity (southern Africa)', 1],
  ['wabi-sabi', 'beauty in imperfection and impermanence (Japan)', 2], ['saudade', 'a deep longing for something or someone absent (Portuguese-speaking world)', 2], ['fika', 'a coffee-and-pastry break taken with others (Sweden)', 2],
  ['lagom', 'just the right amount, neither too much nor too little (Sweden)', 2], ['guanxi', 'networks of personal relationships and mutual obligation (China)', 2], ['omotenashi', 'wholehearted, anticipatory hospitality (Japan)', 2], ['kaizen', 'continuous small improvement (Japan)', 2],
  ['sisu', 'determined grit in the face of adversity (Finland)', 3], ['wasta', 'using personal connections to get things done (Arab world)', 3], ['jeitinho', 'a creative, informal way around a problem (Brazil)', 3], ['sobremesa', 'lingering at the table in conversation after a meal (Spain)', 3],
  ['gezelligheid', 'convivial, cozy togetherness (the Netherlands)', 3], ['jugaad', 'frugal, improvised problem-solving (India)', 3], ['pura vida', 'a relaxed “pure life” outlook (Costa Rica)', 3], ['ohana', 'family, broadly and inclusively defined (Hawaii)', 3], ['tatemae', 'the public face one shows, versus private feelings (Japan)', 3],
]
const FESTIVALS: Row[] = [
  ['Diwali, the festival of lights', 'India', 1], ['Oktoberfest', 'Germany', 1], ['Carnival’s samba-school parades', 'Brazil', 1], ['Día de Muertos (Day of the Dead)', 'Mexico', 1], ['the running of the bulls in Pamplona', 'Spain', 1],
  ['Songkran water festival', 'Thailand', 2], ['Hanami cherry-blossom viewing', 'Japan', 2], ['Naadam', 'Mongolia', 2], ['St. Patrick’s Day', 'Ireland', 2], ['Bastille Day', 'France', 2], ['Chuseok harvest festival', 'South Korea', 2],
  ['Tết', 'Vietnam', 2], ['Hogmanay', 'Scotland', 3], ['Inti Raymi', 'Peru', 3], ['Obon', 'Japan', 3], ['La Tomatina', 'Spain', 3], ['Up Helly Aa', 'the Shetland Islands (Scotland)', 3], ['Timkat', 'Ethiopia', 3],
]

// ======================================================= Economics
const ECON_MORE: Row[] = [
  ['perfect competition', 'many sellers of identical products who must accept the market price', 1], ['loss aversion', 'losses hurt more than equal-sized gains please', 1], ['the sunk-cost fallacy', 'continuing something because of past, unrecoverable investment', 1],
  ['the tragedy of the commons', 'a shared resource overused because no one owns it', 1], ['a nudge', 'designing choices to steer people without forbidding options', 1], ['the prisoner’s dilemma', 'a game in which each side does better defecting, yet both end up worse off', 1], ['the CPI', 'the price of a typical basket of consumer goods over time', 1],
  ['monopolistic competition', 'many firms selling differentiated products', 2], ['anchoring', 'leaning too heavily on the first number encountered', 2], ['the endowment effect', 'valuing something more simply because you own it', 2], ['herd behavior', 'people copying what the crowd is doing', 2],
  ['a network effect', 'a product becoming more valuable as more people use it', 2], ['the unemployment rate', 'the share of the labor force that is jobless and looking for work', 2], ['the trade balance', 'exports minus imports', 2], ['a barrier to entry', 'anything that makes it hard for new firms to join a market', 2],
  ['marginal cost', 'the added cost of producing one more unit', 2], ['a Giffen good', 'a rare good for which demand rises when its price rises', 3], ['monopsony', 'a market with a single buyer', 3], ['a Nash equilibrium', 'a state where no player gains by changing strategy alone', 3],
  ['Goodhart’s law', 'when a measure becomes a target, it ceases to be a good measure', 3], ['the Phillips curve', 'a proposed short-run trade-off between inflation and unemployment', 3], ['hyperinflation', 'extremely rapid price increases, often above 50 percent a month', 3], ['liquidity', 'how easily an asset can be turned into cash without losing value', 2],
  ['the Laffer curve', 'the idea that very high tax rates can reduce total tax revenue', 3], ['purchasing power parity', 'the idea that exchange rates adjust so that a basket of goods costs the same everywhere', 3],
]
const ECON_HISTORY: Row[] = [
  ['the Great Depression (from 1929)', 'a stock-market crash followed by a decade-long worldwide slump', 1], ['the 2008 financial crisis', 'a housing-bubble collapse that froze credit and caused a global recession', 1], ['the dot-com bubble', 'a late-1990s surge in internet stocks that crashed in 2000', 1],
  ['the Bretton Woods conference (1944)', 'created the IMF, the World Bank and a dollar-centered currency system', 2], ['1970s stagflation', 'high inflation and high unemployment at the same time', 2], ['the 1973 oil embargo', 'an Arab-led oil export cut that sent prices soaring', 2],
  ['the introduction of the euro', 'a single currency launched in 1999 for the first group of EU countries', 2], ['tulip mania', 'a 1630s Dutch speculative bubble in tulip bulbs', 2], ['the New Deal', 'a set of 1930s relief, recovery and reform programs led by Franklin Roosevelt', 1],
  ['the Marshall Plan', 'a US aid program that helped rebuild Western Europe after World War II', 1], ['the South Sea Bubble', 'a 1720 British stock mania and crash', 3], ['the Asian financial crisis (1997)', 'currency collapses that began in Thailand and spread across East Asia', 3],
  ['the founding of the Dutch East India Company', 'an early joint-stock company that issued tradable shares', 3], ['China’s economic reforms (from 1978)', 'market opening led by Deng Xiaoping that fueled decades of rapid growth', 2], ['the Great Recession’s Eurozone debt crisis', 'sovereign-debt stress in Greece and other euro members after 2009', 3], ['the Plaza Accord (1985)', 'an agreement to weaken the US dollar against the yen and mark', 3],
]

// ======================================================= Government
const POWERS: Row[] = [
  ['declares war', 'Congress as a whole', 1], ['serves as commander in chief of the armed forces', 'the President', 1], ['interprets the laws and the Constitution', 'the federal courts, led by the Supreme Court', 1], ['can veto a bill', 'the President', 1],
  ['approves treaties by a two-thirds vote', 'the Senate alone', 2], ['confirms federal judges and cabinet members', 'the Senate alone', 2], ['impeaches federal officials', 'the House of Representatives alone', 2], ['holds the trial after an impeachment', 'the Senate alone', 2],
  ['originates revenue bills', 'the House of Representatives alone', 3], ['can grant pardons for federal crimes', 'the President', 2], ['borrows money and sets taxes', 'Congress as a whole', 2], ['can strike down a law as unconstitutional', 'the federal courts, led by the Supreme Court', 2],
  ['can override a presidential veto', 'Congress, by two-thirds of both chambers', 3], ['negotiates treaties with other countries', 'the President', 3], ['runs most schools, police and local elections', 'the states and local governments', 3], ['can propose a constitutional amendment (usual route)', 'two-thirds of both houses of Congress', 3],
]
const LEGISLATURES: Row[] = [
  ['the United States', 'Congress', 1], ['the United Kingdom', 'the Parliament at Westminster (Commons and Lords)', 1], ['Japan', 'the National Diet', 2], ['Germany', 'the Bundestag', 2], ['Israel', 'the Knesset', 2], ['Russia', 'the State Duma (lower house)', 2],
  ['India', 'the Lok Sabha (lower house)', 2], ['France', 'the National Assembly (lower house)', 2], ['Sweden', 'the Riksdag', 3], ['Poland', 'the Sejm (lower house)', 3], ['Ireland', 'the Dáil', 3], ['Norway', 'the Storting', 3],
  ['Iran', 'the Majlis (Islamic Consultative Assembly)', 3], ['Spain', 'the Cortes Generales', 3], ['Brazil', 'the National Congress', 1], ['China', 'the National People’s Congress', 2], ['Canada', 'the Parliament of Canada (House of Commons and Senate)', 1],
]
const DOCUMENTS: Row[] = [
  ['the Magna Carta (1215)', 'limited the English king’s power under the law', 1], ['the Declaration of Independence', 'announced the American colonies’ separation from Britain', 1], ['the Federalist Papers', 'essays urging ratification of the US Constitution', 2],
  ['the Articles of Confederation', 'the first US constitution, with a weak central government', 2], ['the Emancipation Proclamation', 'declared enslaved people in rebel states free in 1863', 1], ['the Gettysburg Address', 'Lincoln’s brief speech redefining the war as a struggle for equality and self-government', 2],
  ['the Treaty of Westphalia (1648)', 'helped establish the principle of state sovereignty', 3], ['the Treaty of Versailles (1919)', 'ended World War I and imposed reparations on Germany', 2], ['the Universal Declaration of Human Rights', 'a 1948 UN statement of basic rights for all people', 2],
  ['the Monroe Doctrine', 'warned European powers against new colonization in the Americas', 2], ['the Truman Doctrine', 'pledged US support to countries resisting communist takeover', 3], ['the Treaty of Rome (1957)', 'founded the European Economic Community', 3], ['the Maastricht Treaty (1992)', 'created the European Union and set the path to the euro', 3],
  ['the Geneva Conventions', 'rules for humane treatment of the wounded, prisoners and civilians in war', 2], ['the Paris Agreement (2015)', 'a global pact to limit warming by cutting greenhouse-gas emissions', 2], ['the Bill of Rights', 'the first ten amendments protecting individual liberties', 1],
  ['the Treaty of Tordesillas (1494)', 'divided newly found lands between Spain and Portugal', 3], ['the Camp David Accords (1978)', 'a peace framework between Egypt and Israel', 3], ['the Good Friday Agreement (1998)', 'a peace settlement for Northern Ireland', 3],
]

// ======================================================= History
const EMPIRES: Row[] = [
  ['the Roman Empire', 'law, roads and rule over the Mediterranean world', 1], ['the Mongol Empire', 'sweeping conquests across Eurasia under Genghis Khan and his heirs', 1], ['the Ottoman Empire', 'a long-lived empire centered on Constantinople that ended in 1922', 1],
  ['the British Empire', 'the “empire on which the sun never sets”', 1], ['the Aztec Empire', 'a capital at Tenochtitlan in the valley of Mexico', 2], ['the Inca Empire', 'an Andean realm centered on Cusco, with a vast road network', 2], ['the Mughal Empire', 'rule over much of India and the building of the Taj Mahal', 2],
  ['the Byzantine Empire', 'the eastern Roman state that lasted until 1453', 2], ['the Han dynasty', 'a Chinese golden age that opened the Silk Road', 2], ['the Persian (Achaemenid) Empire', 'a vast, tolerant realm founded by Cyrus the Great', 2],
  ['the Mali Empire', 'West African wealth from gold and salt under Mansa Musa', 3], ['the Songhai Empire', 'a West African empire with Timbuktu as a center of learning', 3], ['the Maurya Empire', 'unified most of India under Ashoka', 3], ['the Qing dynasty', 'China’s last imperial dynasty, ending in 1912', 3],
  ['the Austro-Hungarian Empire', 'a Habsburg realm that broke apart after World War I', 3], ['the Carolingian Empire', 'Charlemagne’s Frankish realm in western Europe', 3],
]
const INVENTIONS: Row[] = [
  ['the telephone', 'Alexander Graham Bell', 1], ['the practical electric light bulb', 'Thomas Edison', 1], ['the first powered airplane flight', 'the Wright brothers', 1], ['the World Wide Web', 'Tim Berners-Lee', 1], ['the smallpox vaccine', 'Edward Jenner', 2],
  ['penicillin', 'Alexander Fleming', 1], ['the polio vaccine', 'Jonas Salk', 2], ['dynamite', 'Alfred Nobel', 2], ['the improved steam engine', 'James Watt', 2], ['the radio (wireless telegraphy)', 'Guglielmo Marconi', 2], ['the telegraph and its code', 'Samuel Morse', 2],
  ['the assembly-line automobile', 'Henry Ford', 2], ['the periodic table', 'Dmitri Mendeleev', 2], ['evolution by natural selection', 'Charles Darwin', 1], ['the laws of motion and gravitation', 'Isaac Newton', 1], ['heliocentric astronomy with the telescope', 'Galileo Galilei', 2],
  ['the cotton gin', 'Eli Whitney', 3], ['the pasteurization process', 'Louis Pasteur', 3], ['the first programmable computer design (Analytical Engine)', 'Charles Babbage', 3], ['the first computer algorithm', 'Ada Lovelace', 3], ['the safety lamp for miners and the dynamo principle', 'Michael Faraday', 3], ['the discovery of X-rays', 'Wilhelm Röntgen', 3],
]
const WARS: Row[] = [
  ['the Peloponnesian War', 'Athens versus Sparta', 1], ['the Punic Wars', 'Rome versus Carthage', 1], ['the Hundred Years’ War', 'England versus France, 1337 to 1453', 2], ['the Thirty Years’ War', 'a devastating religious and political war in central Europe, ended by the Peace of Westphalia', 3],
  ['the Napoleonic Wars', 'France under Napoleon against shifting coalitions of European powers', 1], ['the Opium Wars', 'Britain against Qing China over the drug trade, opening Chinese ports', 2], ['the Franco-Prussian War', 'a war that led to German unification in 1871', 3],
  ['the Crimean War', 'Russia against an alliance of Britain, France and the Ottomans', 3], ['the Spanish–American War', 'a 1898 US victory that brought the Philippines, Guam and Puerto Rico', 2], ['the Korean War', 'a conflict that left the peninsula divided near the 38th parallel', 1],
  ['the Vietnam War', 'a Cold War conflict in which the US backed South Vietnam against the communist North', 1], ['the Six-Day War (1967)', 'a rapid Israeli victory over Egypt, Jordan and Syria', 3], ['the War of the Roses', 'English dynastic wars between the houses of Lancaster and York', 3],
  ['the Russo-Japanese War', 'a 1904–05 war in which Japan defeated Russia', 3], ['the American Civil War', 'a war over secession and slavery that preserved the Union', 1], ['the Mexican–American War', 'a war in which Mexico ceded California and much of the Southwest', 2],
]

// ======================================================= Classics & humanities
const PAINTINGS: Row[] = [
  ['the Mona Lisa', 'Leonardo da Vinci', 1], ['The Starry Night', 'Vincent van Gogh', 1], ['Guernica', 'Pablo Picasso', 1], ['the Sistine Chapel ceiling', 'Michelangelo', 1], ['The Scream', 'Edvard Munch', 2],
  ['The Persistence of Memory', 'Salvador Dalí', 2], ['The Birth of Venus', 'Sandro Botticelli', 2], ['Girl with a Pearl Earring', 'Johannes Vermeer', 2], ['The Great Wave off Kanagawa', 'Hokusai', 2], ['Water Lilies', 'Claude Monet', 2],
  ['The Kiss (1907–08)', 'Gustav Klimt', 2], ['The Thinker', 'Auguste Rodin', 2], ['Campbell’s Soup Cans', 'Andy Warhol', 2], ['The Night Watch', 'Rembrandt', 3], ['American Gothic', 'Grant Wood', 3], ['Las Meninas', 'Diego Velázquez', 3],
  ['The Garden of Earthly Delights', 'Hieronymus Bosch', 3], ['Liberty Leading the People', 'Eugène Delacroix', 3], ['Nighthawks', 'Edward Hopper', 3], ['Fountain (a signed urinal)', 'Marcel Duchamp', 3],
]
const MUSIC: Row[] = [
  ['Symphony No. 5 (“da-da-da-dum”)', 'Ludwig van Beethoven', 1], ['The Four Seasons', 'Antonio Vivaldi', 1], ['Swan Lake', 'Pyotr Tchaikovsky', 1], ['The Magic Flute', 'Wolfgang Amadeus Mozart', 2], ['the Brandenburg Concertos', 'Johann Sebastian Bach', 2],
  ['Boléro', 'Maurice Ravel', 2], ['Clair de Lune', 'Claude Debussy', 2], ['Messiah', 'George Frideric Handel', 2], ['Rhapsody in Blue', 'George Gershwin', 2], ['The Blue Danube', 'Johann Strauss II', 2], ['Carmen', 'Georges Bizet', 2],
  ['The Rite of Spring', 'Igor Stravinsky', 3], ['The Planets', 'Gustav Holst', 3], ['Peer Gynt', 'Edvard Grieg', 3], ['Pictures at an Exhibition', 'Modest Mussorgsky', 3], ['the New World Symphony', 'Antonín Dvořák', 3], ['Appalachian Spring', 'Aaron Copland', 3],
  ['The Nutcracker', 'Pyotr Tchaikovsky', 1],
]
const MOVEMENTS: Row[] = [
  ['the Renaissance', 'a revival of classical learning and lifelike realism, beginning in Italy', 1], ['Impressionism', 'capturing fleeting light and everyday scenes in loose brushstrokes', 1], ['Cubism', 'showing a subject from many viewpoints at once in geometric fragments', 1],
  ['Surrealism', 'dreamlike imagery drawn from the unconscious', 1], ['Baroque', 'dramatic, ornate work with strong contrasts of light and shadow', 2], ['Romanticism', 'emotion, nature and individualism over reason and order', 2], ['Realism', 'ordinary life shown without idealization', 2],
  ['Pop art', 'popular culture and mass-produced imagery as subject matter', 2], ['Gothic architecture', 'pointed arches, ribbed vaults and flying buttresses', 2], ['Neoclassicism', 'a return to Greek and Roman ideals of order and restraint', 2],
  ['abstract expressionism', 'spontaneous, gestural abstraction on huge canvases', 3], ['Dada', 'absurdist, anti-establishment art born in the shock of World War I', 3], ['Art Nouveau', 'flowing, organic lines inspired by plants and nature', 3], ['the Bauhaus', 'a German school uniting art, craft and functional design', 3],
  ['minimalism', 'stripping art down to essential forms and materials', 3], ['Post-Impressionism', 'bold, personal color and structure (Van Gogh, Cézanne, Gauguin)', 3],
]
const GODS: Row[] = [
  ['Odin', 'chief of the Norse gods, tied to wisdom and war', 1], ['Thor', 'the Norse god of thunder who wields the hammer Mjölnir', 1], ['Ra', 'the Egyptian sun god', 1], ['Anubis', 'the jackal-headed Egyptian god of embalming', 2],
  ['Osiris', 'the Egyptian god of the afterlife and rebirth', 2], ['Isis', 'the Egyptian goddess of magic and motherhood', 2], ['Loki', 'the Norse trickster god', 2], ['Quetzalcoatl', 'the feathered serpent god of Aztec tradition', 2],
  ['Vishnu', 'the Hindu preserver of the universe', 2], ['Shiva', 'the Hindu destroyer and transformer', 2], ['Brahma', 'the Hindu creator', 3], ['Ganesha', 'the elephant-headed Hindu remover of obstacles', 1], ['Amaterasu', 'the Japanese sun goddess', 3],
  ['Freya', 'the Norse goddess of love and fertility', 3], ['Valhalla', 'the hall of slain warriors in Norse myth', 3], ['Tezcatlipoca', 'the “smoking mirror” god of night in Aztec religion', 3], ['Marduk', 'the chief god of Babylon', 3],
]
const RELIGION: Row[] = [
  ['the Torah', 'the five books of Moses, central to Judaism', 1], ['the Quran', 'the central text of Islam, revealed to Muhammad', 1], ['the Five Pillars', 'Islam’s core practices: faith, prayer, charity, fasting and pilgrimage', 1], ['Ramadan', 'the Muslim month of fasting from dawn to sunset', 1],
  ['the Hajj', 'the pilgrimage to Mecca', 2], ['Passover', 'the Jewish festival recalling the Exodus from Egypt', 2], ['Yom Kippur', 'the Jewish Day of Atonement', 2], ['Easter', 'the Christian celebration of the Resurrection', 1], ['Vesak', 'the Buddhist celebration of the Buddha’s birth, enlightenment and death', 3],
  ['the Guru Granth Sahib', 'the holy scripture of Sikhism', 2], ['the Vedas', 'the oldest sacred texts of Hinduism', 2], ['the Eightfold Path', 'the Buddhist path to end suffering', 2], ['dharma', 'in Hindu thought, duty and the right way of living', 2], ['nirvana', 'in Buddhism, liberation from the cycle of rebirth and suffering', 2],
  ['the Sabbath', 'a weekly day of rest and worship', 2], ['the Talmud', 'rabbinic discussions of Jewish law and tradition', 3], ['the Sermon on the Mount', 'Jesus’s teaching that includes the Beatitudes', 3], ['the Dhammapada', 'a collection of Buddha’s sayings', 3], ['the Upanishads', 'philosophical texts exploring the self (atman) and ultimate reality (Brahman)', 3],
]
const LINES: Row[] = [
  ['“Call me Ishmael.”', 'Moby-Dick', 1], ['“It was the best of times, it was the worst of times.”', 'A Tale of Two Cities, by Charles Dickens', 1], ['“To be, or not to be, that is the question.”', 'Hamlet', 1],
  ['“It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.”', 'Pride and Prejudice', 1], ['“In the beginning God created the heaven and the earth.”', 'Genesis, the first book of the Bible', 1],
  ['“Two roads diverged in a yellow wood.”', 'Robert Frost, “The Road Not Taken”', 2], ['“Do not go gentle into that good night.”', 'Dylan Thomas', 2], ['“Because I could not stop for Death, he kindly stopped for me.”', 'Emily Dickinson', 2],
  ['“Quoth the Raven, ‘Nevermore.’”', 'Edgar Allan Poe, “The Raven”', 2], ['“Tyger Tyger, burning bright.”', 'William Blake, “The Tyger”', 2], ['“All happy families are alike; each unhappy family is unhappy in its own way.”', 'Anna Karenina, by Leo Tolstoy', 2],
  ['“I wandered lonely as a cloud.”', 'William Wordsworth', 2], ['“Midway upon the journey of our life I found myself within a dark wood.”', 'The Divine Comedy', 3], ['“Of arms and the man I sing.”', 'the Aeneid', 3], ['“Sing, goddess, the anger of Peleus’ son Achilles.”', 'the Iliad', 3],
  ['“Tell me, O Muse, of the man of many ways.”', 'the Odyssey', 3], ['“The past is a foreign country; they do things differently there.”', 'The Go-Between, by L. P. Hartley', 3], ['“I sing the body electric.”', 'Walt Whitman', 3],
]

// ======================================================= Materials science
const ALLOYS: Row[] = [
  ['brass', 'copper and zinc', 1], ['bronze', 'copper and tin', 1], ['steel', 'iron with a small amount of carbon', 1], ['stainless steel', 'iron with chromium (and often nickel)', 1], ['traditional solder', 'tin and lead', 2],
  ['sterling silver', 'silver with a little copper', 2], ['cast iron', 'iron with roughly 2 to 4 percent carbon', 2], ['nichrome', 'nickel and chromium, the classic heating-element wire', 3], ['pewter', 'mostly tin with small amounts of antimony and copper', 3], ['duralumin', 'aluminum with copper (and magnesium)', 3],
  ['18-karat gold', 'about 75 percent gold with other metals', 2], ['amalgam', 'mercury alloyed with another metal', 3], ['Invar', 'iron and nickel, with very low thermal expansion', 3], ['Inconel', 'a nickel-based superalloy used in jet engines and turbines', 3], ['white gold', 'gold alloyed with white metals such as palladium or nickel', 2],
]
const MATERIALS_USES: Row[] = [
  ['Kevlar', 'a strong aramid fiber used in body armor', 1], ['Teflon (PTFE)', 'a slippery polymer used for non-stick coatings', 1], ['polyethylene', 'the most common plastic, used in bags and bottles', 1], ['PVC', 'a rigid plastic used for pipes and window frames', 1],
  ['carbon fiber', 'a stiff, light reinforcement for aircraft and bicycles', 1], ['silicon', 'the semiconductor behind most computer chips', 1], ['concrete', 'a cement-based composite, strong when squeezed but needing steel bars to resist stretching', 2, ['glass', 'diamond', 'a ferroelectric ceramic']], ['glass', 'an amorphous solid without long-range atomic order', 2], ['titanium', 'light, strong and corrosion-resistant, used in aircraft and implants', 2],
  ['nylon', 'a strong synthetic polymer used for fibers and gears', 2], ['graphene', 'a single atomic layer of carbon, strong and highly conductive', 2], ['diamond', 'the hardest natural material, a covalent network of carbon', 2], ['nitinol', 'a shape-memory alloy that returns to its shape when heated', 3],
  ['a superconductor', 'a material with zero electrical resistance below a critical temperature', 3], ['a piezoelectric crystal', 'a material that generates voltage when squeezed', 3], ['aerogel', 'an extremely light, porous solid and superb insulator', 3], ['a shape-memory polymer', 'a plastic that can recover a programmed shape with heat', 3], ['a ferroelectric ceramic', 'a ceramic with a switchable built-in electric polarization', 3],
]

// ======================================================= Physics
const EXPERIMENTS: Row[] = [
  ['Rutherford’s gold-foil experiment', 'showed that atoms have a tiny, dense, positive nucleus', 1], ['Young’s double-slit experiment', 'showed that light behaves as a wave', 1], ['the Michelson–Morley experiment', 'found no ether wind, supporting a constant speed of light', 1],
  ['Galileo’s falling-bodies experiments', 'showed that objects fall at the same rate when air resistance is negligible', 1], ['Oersted’s compass experiment', 'showed that an electric current creates a magnetic field', 2], ['Faraday’s induction experiments', 'showed that changing magnetic fields induce electric current', 2],
  ['Millikan’s oil-drop experiment', 'showed that electric charge comes in discrete units', 2], ['the Cavendish torsion-balance experiment', 'measured the strength of gravity between lead spheres, giving the Earth’s density', 2], ['Eddington’s 1919 eclipse expedition', 'showed that starlight bends around the Sun as general relativity predicts', 2],
  ['Hertz’s spark-gap experiments', 'produced and detected electromagnetic waves', 2], ['the Foucault pendulum', 'demonstrated the rotation of the Earth', 2], ['the Davisson–Germer experiment', 'showed that electrons diffract like waves', 3], ['the Stern–Gerlach experiment', 'showed that electron spin is quantized', 3],
  ['Compton scattering', 'showed that photons carry momentum', 3], ['the Pound–Rebka experiment', 'measured gravitational redshift of light', 3], ['Joule’s paddle-wheel experiment', 'showed that mechanical work converts into a definite amount of heat', 3], ['Hubble’s galaxy observations', 'showed that distant galaxies recede, so the universe is expanding', 1],
  ['Penzias and Wilson’s antenna', 'detected the cosmic microwave background', 2], ['LIGO’s 2015 detection', 'observed gravitational waves from merging black holes', 1], ['the Large Hadron Collider’s 2012 result', 'found a particle consistent with the Higgs boson', 2],
]
const LAWS: Row[] = [
  ['the Doppler effect', 'a change in observed frequency from relative motion of source and observer', 1], ['Archimedes’ principle', 'a buoyant force equal to the weight of the fluid displaced', 1], ['Bernoulli’s principle', 'faster-moving fluid has lower pressure', 1], ['Hooke’s law', 'a spring’s force is proportional to its stretch', 1],
  ['Snell’s law', 'how light bends when it crosses between media', 2], ['Pascal’s principle', 'pressure applied to a confined fluid is transmitted undiminished', 2], ['Lenz’s law', 'an induced current opposes the change that produced it', 2], ['Brownian motion', 'the random jiggling of small particles from molecular collisions', 2],
  ['the Coriolis effect', 'the apparent deflection of moving objects in a rotating frame', 2], ['the Magnus effect', 'a spinning ball curving because of unequal air pressure', 2], ['total internal reflection', 'light entirely reflected at a boundary, as in optical fibers', 2], ['the Pauli exclusion principle', 'no two identical fermions can share the same quantum state', 3],
  ['Kepler’s third law', 'a planet’s orbital period grows with the size of its orbit, in a fixed power relation', 3], ['the Hall effect', 'a voltage across a current-carrying conductor in a magnetic field', 3], ['the Meissner effect', 'a superconductor expelling magnetic fields', 3], ['the Casimir effect', 'a tiny force between close metal plates from vacuum fluctuations', 3],
  ['the Zeeman effect', 'splitting of spectral lines in a magnetic field', 3], ['the Joule–Thomson effect', 'a gas changing temperature as it expands through a valve', 3], ['Stokes’ law', 'drag on a small sphere moving slowly through a viscous fluid', 3], ['the Bohr model', 'electrons in atoms occupy discrete energy levels', 2],
]
const COSMOS: Row[] = [
  ['a light-year', 'the distance light travels in one year', 1], ['a black hole', 'a region where gravity is so strong that not even light escapes', 1], ['a supernova', 'the explosion of a massive star at the end of its life', 1], ['the Big Bang', 'the hot, dense beginning of the expanding universe about 13.8 billion years ago', 1],
  ['a white dwarf', 'the dense remnant core of a Sun-like star', 2], ['a neutron star', 'the ultra-dense collapsed core of a massive star', 2], ['dark matter', 'unseen matter inferred from its gravitational effects', 2], ['dark energy', 'the unexplained cause of the accelerating expansion of the universe', 2],
  ['the cosmic microwave background', 'the faint afterglow of the early universe', 2], ['an exoplanet', 'a planet orbiting a star other than the Sun', 2], ['a pulsar', 'a rotating neutron star that beams out regular pulses', 3], ['a quasar', 'an extremely luminous galactic core powered by a supermassive black hole', 3],
  ['the main sequence', 'the long stable phase when a star fuses hydrogen in its core', 3], ['the habitable zone', 'the range of distances from a star where liquid water could exist on a planet', 2], ['the event horizon', 'the boundary around a black hole beyond which nothing can return', 3], ['the Kuiper belt', 'a region of icy bodies beyond Neptune, home to Pluto', 3],
  ['the Milky Way', 'our barred spiral galaxy', 1], ['redshift', 'the stretching of light to longer wavelengths from recession or expansion', 3], ['the heliosphere', 'the bubble of space shaped by the Sun’s wind', 3], ['a red giant', 'a swollen, cooler star that has exhausted core hydrogen', 2],
]
const PARTICLES: Row[] = [
  ['the electron', 'a light, negatively charged particle found around atomic nuclei', 1], ['the proton', 'a positively charged nucleon', 1], ['the neutron', 'an electrically neutral nucleon', 1], ['the photon', 'the quantum of light and carrier of the electromagnetic force', 1],
  ['the positron', 'the antimatter partner of the electron', 2], ['the neutrino', 'a nearly massless neutral particle that rarely interacts', 2], ['the quark', 'a fundamental building block of protons and neutrons', 2], ['the gluon', 'the carrier of the strong force between quarks', 2],
  ['the Higgs boson', 'an excitation of the field that gives particles mass', 2], ['the muon', 'a heavier, short-lived cousin of the electron', 3], ['the W and Z bosons', 'carriers of the weak force', 3], ['the graviton', 'the hypothetical carrier of gravity', 3],
  ['the strong force', 'the interaction that binds quarks and holds nuclei together', 2], ['the weak force', 'the interaction responsible for beta decay', 3], ['the electromagnetic force', 'the interaction between electric charges', 1], ['gravity', 'the weakest fundamental force, always attractive and long-range', 1],
  ['an antiparticle', 'a particle with the same mass but opposite charge', 3], ['a lepton', 'a fundamental particle, like the electron, that feels no strong force', 3], ['a hadron', 'a particle made of quarks, such as a proton', 3], ['a boson', 'a particle with integer spin that carries a force', 3],
]

// ======================================================= Chemistry
const CHEM_VOCAB: Row[] = [
  ['combustion', 'a fuel reacting with oxygen and releasing heat and light', 1], ['neutralization', 'an acid and a base reacting to form water and a salt', 1], ['oxidation–reduction (redox)', 'a reaction that transfers electrons between species', 1], ['precipitation', 'two solutions combining to form an insoluble solid', 1],
  ['decomposition', 'one compound breaking down into simpler substances', 2], ['synthesis', 'simpler substances combining into one compound', 2], ['single replacement', 'one element displacing another in a compound', 2], ['double replacement', 'the ions of two compounds swapping partners', 2],
  ['polymerization', 'small monomers joining into long chains', 2], ['hydrolysis', 'splitting a molecule by reaction with water', 3], ['esterification', 'an acid and an alcohol combining to give an ester and water', 3], ['fermentation', 'microbes converting sugars to alcohol or acids without oxygen', 2],
  ['the alkali metals', 'the very reactive Group 1 metals that form +1 ions', 1], ['the halogens', 'the reactive Group 17 nonmetals that form −1 ions', 1], ['the noble gases', 'the unreactive Group 18 elements with full outer shells', 1], ['the alkaline earth metals', 'the reactive Group 2 metals that form +2 ions', 2],
  ['the transition metals', 'd-block metals with variable oxidation states and colorful compounds', 2], ['the metalloids', 'elements with properties between metals and nonmetals, like silicon', 2], ['the lanthanides', 'the f-block row often called the rare-earth elements', 3], ['the actinides', 'the heavy, radioactive f-block row that includes uranium', 3],
  ['the chalcogens', 'the Group 16 elements, including oxygen and sulfur', 3], ['an isotope', 'atoms of one element with different numbers of neutrons', 1], ['an ion', 'an atom or molecule with a net electric charge', 1], ['a catalyst', 'a substance that speeds a reaction without being used up', 1],
  ['an exothermic reaction', 'a reaction that releases heat to its surroundings', 1], ['an endothermic reaction', 'a reaction that absorbs heat from its surroundings', 2], ['a covalent bond', 'a bond formed by sharing electrons', 1], ['an ionic bond', 'a bond formed by electrostatic attraction between oppositely charged ions', 1],
]
const EVERYDAY_CHEM: Row[] = [
  ['salt melts ice on roads', 'dissolved salt lowers the freezing point of water', 1], ['bread dough rises', 'yeast produces carbon dioxide gas', 1], ['iron rusts', 'iron reacts with oxygen and water (oxidation)', 1], ['baking soda fizzes in vinegar', 'an acid–base reaction releases carbon dioxide', 1],
  ['ice floats on liquid water', 'hydrogen bonding makes ice less dense than the liquid', 1], ['soap removes grease', 'soap molecules have a polar head and a nonpolar tail that surround oil', 2], ['a cut apple turns brown', 'enzymes help oxygen react with compounds in the fruit', 2],
  ['bleach whitens clothes', 'bleach oxidizes and breaks down colored molecules', 2], ['a pressure cooker cooks food faster', 'higher pressure raises the boiling point of water', 2], ['fireworks come in different colors', 'different metal ions emit different wavelengths when excited', 2],
  ['copper roofs turn green over time', 'a surface layer forms as copper reacts with air and moisture', 2], ['a glow stick glows', 'a chemical reaction releases energy as light', 2], ['antifreeze protects a car engine', 'the additive lowers the freezing point and raises the boiling point of the coolant', 3],
  ['diamond and graphite differ though both are pure carbon', 'their atoms are bonded in different structures', 3], ['helium balloons rise', 'helium is less dense than air', 1], ['onions make you cry', 'a sulfur-containing compound released from cut onions irritates the eyes', 3], ['chlorine is added to swimming pools', 'chlorine oxidizes and kills bacteria', 2],
  ['vinegar can remove limescale', 'the acid reacts with calcium carbonate', 3], ['a battery produces electricity', 'a spontaneous redox reaction drives electrons through a circuit', 2], ['hot tea dissolves sugar faster than iced tea', 'higher temperature speeds dissolving and molecular motion', 3],
]

const mk = (topic: string, rows: Row[], f: (a: string) => string, r: (b: string) => string, hf: string, hr: string): Gen[] => twoWay(topic, rows, (a) => f(a), (_, b) => r(b), hf, hr)

export const moreTableGens: Record<'world' | 'econ' | 'gov' | 'history' | 'humanities' | 'materials' | 'physics' | 'chem', Gen[]> = {
  world: [
    ...mk('Landmarks', LANDMARKS, a => `Which country is home to ${a}?`, b => `Which famous landmark is found in ${b}?`, 'Picture where on the map it sits.', 'Think of the country’s best-known sights.'),
    ...mk('Geographic features', FEATURES, a => `On which continent would you find ${a}?`, b => `Which feature is found in ${b}?`, 'Picture the world map.', 'Think of the continent’s geography.'),
    ...mk('Rivers and cities', RIVER_CITIES, a => `Which major city sits on ${a}?`, b => `Which river runs through ${b}?`, 'Recall the city’s river.', 'Recall the city’s river.'),
    ...mk('Food and cuisine', DISHES, a => `Which country is most famous for ${a}?`, b => `Which dish is most associated with ${b}?`, 'Think of the cuisine’s home.', 'Think of the national cuisine.'),
    ...mk('Greetings', GREETINGS, a => `Which language does ${a} come from?`, b => `Which greeting is used in ${b}?`, 'Think of where you would hear this greeting.', 'Recall how that language says hello.'),
    ...mk('Cultural concepts', CULTURE_WORDS, a => `The word “${a}” describes which idea?`, b => `Which cultural concept means ${b}?`, 'Think of the culture the word comes from.', 'Match the meaning to the word.'),
    ...mk('Festivals', FESTIVALS, a => `Which country is most associated with ${a}?`, b => `Which festival or tradition is most associated with ${b}?`, 'Think of the culture and calendar.', 'Think of the country’s signature celebrations.'),
  ],
  econ: [
    ...mk('More economic concepts', ECON_MORE, a => `In economics, what is ${a}?`, b => `Which concept is described as ${b}?`, 'Recall the textbook definition.', 'Match the definition to the term.'),
    ...mk('Economic history', ECON_HISTORY, a => `Which of these best describes ${a}?`, b => `Which event or program matches this description: ${b}?`, 'Recall the era and what happened.', 'Match the description to the event.'),
  ],
  gov: [
    ...mk('Branch powers', POWERS, a => `In the US system, who ${a}?`, b => `Which of these powers belongs to ${b}?`, 'Recall the Constitution’s division of powers.', 'Recall which branch holds the power.').map(g => g),
    ...mk('Legislatures', LEGISLATURES, a => `What is the national legislature of ${a} called?`, b => `Which country’s legislature is ${b}?`, 'Recall the country’s parliament.', 'Recall the country’s parliament.'),
    ...mk('Documents and doctrines', DOCUMENTS, a => `Which of these best describes ${a}?`, b => `Which document or agreement matches this description: ${b}?`, 'Recall the era it came from.', 'Match the description to the document.'),
  ],
  history: [
    ...mk('Empires', EMPIRES, a => `Which of these best describes ${a}?`, b => `Which empire matches this description: ${b}?`, 'Recall its era and region.', 'Match the description to the empire.'),
    ...mk('Inventions and discoveries', INVENTIONS, a => `Who is credited with ${a}?`, b => `Which invention or discovery is credited to ${b}?`, 'Recall the era.', 'Match the person to their achievement.'),
    ...mk('Wars and conflicts', WARS, a => `Which of these best describes ${a}?`, b => `Which war matches this description: ${b}?`, 'Recall the era and the sides.', 'Match the description to the war.'),
  ],
  humanities: [
    ...mk('Art', PAINTINGS, a => `Who created ${a}?`, b => `${b} created which work?`, 'Think of the style and era.', 'Think of the artist’s best-known work.'),
    ...mk('Music', MUSIC, a => `Who composed ${a}?`, b => `${b} composed which work?`, 'Think of the era and style.', 'Think of the composer’s best-known work.'),
    ...mk('Art movements', MOVEMENTS, a => `What is ${a} known for?`, b => `Which movement is known for ${b}?`, 'Recall the artists and the era.', 'Match the style to the movement.'),
    ...mk('Gods and myths of the world', GODS, a => `Who or what is ${a}?`, b => `Which of these is ${b.replace(/^(the|a|an) /, m => m)}?`, 'Recall the culture it belongs to.', 'Match the description to the myth.'),
    ...mk('World religions', RELIGION, a => `Which of these best describes ${a}?`, b => `Which of these matches this description: ${b}?`, 'Recall the tradition it belongs to.', 'Match the description to the term.'),
    ...mk('Famous lines', LINES, a => `What is the source of the line ${a}?`, b => `Which famous line comes from ${b}?`, 'Recall the opening or famous passage.', 'Recall the work’s best-known line.'),
  ],
  materials: [
    ...mk('Alloys', ALLOYS, a => `What is ${a} made of?`, b => `Which alloy is made of ${b}?`, 'Recall the base metal and the additions.', 'Match the composition to the alloy.'),
    ...mk('Materials in use', MATERIALS_USES, a => `What is ${a} known for?`, b => (/^an? (material|plastic|ceramic|crystal|solid|polymer|alloy|shape)/.test(b) ? `Which of these is ${b}?` : `Which material is ${b}?`), 'Recall its signature property.', 'Match the description to the material.'),
  ],
  physics: [
    ...mk('Famous experiments', EXPERIMENTS, a => `Which of these describes the result of ${a}?`, b => `Which experiment ${b}?`, 'Recall the era and the question being asked.', 'Match the result to the experiment.'),
    ...mk('Laws and effects', LAWS, a => `What does ${a} describe?`, b => `Which law or effect describes ${b}?`, 'Recall the phenomenon.', 'Match the description to the name.'),
    ...mk('Astronomy and cosmology', COSMOS, a => `What is ${a}?`, b => `Which term describes ${b}?`, 'Recall the astronomy definition.', 'Match the description to the term.'),
    ...mk('Particles and forces', PARTICLES, a => `Which of these best describes ${a}?`, b => `Which term describes ${b}?`, 'Recall the standard-model picture.', 'Match the description to the particle or force.'),
  ],
  chem: [
    ...mk('Reactions and families', CHEM_VOCAB, a => `Which of these best describes ${a}?`, b => `Which term describes ${b}?`, 'Recall the chemistry definition.', 'Match the description to the term.'),
    ...mk('Everyday chemistry', EVERYDAY_CHEM, a => `What explains the fact that ${a}?`, b => `Which everyday observation is explained by this: ${b}?`, 'Think about what molecules are doing.', 'Think about the chemistry behind the observation.'),
  ],
}

export const MORE_SUBJECTS: Subject[] = ['world', 'econ', 'gov', 'history', 'humanities', 'materials', 'physics', 'chem']
