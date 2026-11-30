// Scenario / group / sequence questions for the original subjects: reasoning about situations, not label recall.
import type { Gen, Subject } from '../types'
import { groupGens, scenarioGens, sequenceGens, type Concept, type Group, type Sequence } from './forms'

const ASK = 'Which idea best explains this?'

// ---------------------------------------------------------------- Economics
const ECON: Concept[] = [
  { name: 'Opportunity cost', level: 1, hint: 'What did the choice give up?', why: 'the real cost of a choice is the best alternative you forgo.', templates: ['{person} spends a free Saturday building a side project instead of picking up a paid shift; the lost pay is the real price of the project.', 'A city turns an empty lot into a parking garage, giving up the park that could have gone there.'] },
  { name: 'Comparative advantage', level: 1, hint: 'Think about who gives up least.', why: 'each side specializes in what it gives up least to make, and both gain from trading.', templates: ['{country} is better than its neighbor at making both wine and cloth, yet both countries end up richer when {country} makes mainly wine and trades for cloth.'] },
  { name: 'A negative externality', level: 1, hint: 'Someone else pays.', why: 'costs fall on third parties who did not choose the transaction.', templates: ['A factory’s smoke makes nearby residents ill, but those costs appear nowhere in the price of its products.'] },
  { name: 'A price ceiling causing a shortage', level: 1, hint: 'The price is held below the market level.', why: 'a legal maximum below equilibrium makes quantity demanded exceed quantity supplied.', templates: ['{country} caps apartment rents well below market levels, and soon far more people want apartments than landlords will offer.'] },
  { name: 'Moral hazard', level: 2, hint: 'Protection changes behavior.', why: 'being insured against loss makes people take more risk because someone else bears the cost.', templates: ['After a bank learns the government will rescue it if it fails, it starts making much riskier loans.', 'Drivers with full insurance coverage start parking in riskier places and checking locks less often.'] },
  { name: 'Adverse selection', level: 2, hint: 'Hidden information attracts the wrong crowd.', why: 'the people most likely to need coverage are the most eager to buy it, which distorts the market.', templates: ['When a health insurer raises prices, its healthiest customers leave and the pool left behind is sicker, forcing yet another price rise.'] },
  { name: 'The free-rider problem', level: 2, hint: 'Benefit without paying.', why: 'people enjoy a shared good without contributing, so it is underprovided.', templates: ['Everyone in the neighborhood enjoys the new streetlight, but nobody volunteers to chip in for it.'] },
  { name: 'The tragedy of the commons', level: 2, hint: 'Nobody owns it, everybody uses it.', why: 'users of a shared resource each take more than is sustainable.', templates: ['Fishing boats each take as many fish as they can from an open sea, and the fish stock collapses.'] },
  { name: 'Diminishing marginal utility', level: 2, hint: 'The tenth slice is less exciting than the first.', why: 'each extra unit adds less satisfaction than the one before.', templates: ['{person} loves the first slice of pizza, likes the second, and barely wants the fourth.'] },
  { name: 'Crowding out', level: 3, hint: 'Public borrowing competes with private borrowing.', why: 'government borrowing raises interest rates and reduces private investment.', templates: ['When {country} borrows heavily to fund spending, interest rates climb and businesses postpone their own investments.'] },
  { name: 'Stagflation', level: 3, hint: 'Two bad things together.', why: 'it combines high inflation with high unemployment and weak growth, which demand-side policy struggles to fix.', templates: ['{country} sees prices rising 10 percent a year while unemployment climbs and output shrinks.'] },
  { name: 'The Dutch disease', level: 3, hint: 'A boom elsewhere hurts the rest.', why: 'a resource boom strengthens the currency and makes other exports uncompetitive.', templates: ['After {country} discovers vast natural gas reserves, its currency soars and its manufacturers can no longer sell abroad.'] },
]
const ECON_SLOTS = { person: ['Maya', 'Daniel', 'Priya', 'Tomás', 'Aiko'], country: ['Portugal', 'Chile', 'Vietnam', 'Norway', 'Kenya', 'Poland'] }

// ---------------------------------------------------------------- Physics
const PHYS: Concept[] = [
  { name: 'Conservation of angular momentum', level: 1, hint: 'Pulling something in makes it faster.', why: 'with no outside torque, shrinking the radius increases the spin rate.', templates: ['A figure skater spinning slowly pulls her arms tight against her body and suddenly spins much faster.'] },
  { name: 'Newton’s third law', level: 1, hint: 'Forces come in pairs.', why: 'when one object pushes on another, the other pushes back equally in the opposite direction.', templates: ['A swimmer pushes the pool wall backward with her feet and glides forward.', 'A rocket expels gas downward and rises.'] },
  { name: 'Inertia', level: 1, hint: 'Objects resist changes in motion.', why: 'a body keeps its state of motion unless a net force acts.', templates: ['When a bus brakes suddenly, standing passengers lurch forward.'] },
  { name: 'The Doppler effect', level: 1, hint: 'Relative motion changes the pitch.', why: 'waves from an approaching source bunch up (higher pitch) and from a receding one spread out (lower).', templates: ['The siren of a passing ambulance sounds higher as it approaches and lower as it drives away.'] },
  { name: 'Total internal reflection', level: 2, hint: 'Light that cannot leave.', why: 'beyond the critical angle, light inside a denser medium reflects entirely and stays trapped.', templates: ['Light entering one end of a thin glass fiber follows its bends and exits at the far end, even around curves.'] },
  { name: 'Resonance', level: 2, hint: 'Pushing at the natural rhythm.', why: 'a driving force matched to a system’s natural frequency builds large oscillations.', templates: ['Marching soldiers cross a bridge in step, and the bridge begins swaying dangerously.', 'A singer shatters a wine glass by holding exactly the glass’s natural note.'] },
  { name: 'Conservation of momentum', level: 2, hint: 'Think of the system, not either part.', why: 'with no external force, total momentum before and after a collision is the same.', templates: ['A small cart collides with and sticks to a larger stationary one; the combined cart moves off more slowly than the first alone.'] },
  { name: 'Electromagnetic induction', level: 2, hint: 'Changing magnetic field.', why: 'a changing magnetic flux through a loop induces a voltage.', templates: ['Moving a magnet in and out of a coil of wire makes a lamp connected to the coil flicker on and off.'] },
  { name: 'The photoelectric effect', level: 3, hint: 'Frequency, not brightness, matters.', why: 'electrons are ejected only by photons above a threshold energy, regardless of intensity.', templates: ['Dim ultraviolet light ejects electrons from a metal, but extremely bright red light ejects none.'] },
  { name: 'Entropy increase', level: 3, hint: 'Which direction does time flow?', why: 'isolated systems evolve toward the more probable, more disordered state.', templates: ['A drop of ink spreads through a glass of water and never gathers itself back into a drop.'] },
  { name: 'Time dilation', level: 3, hint: 'Fast clocks run slow.', why: 'a moving clock ticks slower as seen by a stationary observer.', templates: ['Short-lived cosmic-ray particles survive long enough to reach the ground because their internal clocks run slow relative to us.'] },
  { name: 'The Coriolis effect', level: 3, hint: 'The frame itself is spinning.', why: 'in a rotating frame moving objects appear deflected.', templates: ['Long-range artillery shells and large weather systems curve sideways as they travel across the rotating Earth.'] },
]

// ---------------------------------------------------------------- Biology
const BIO: Concept[] = [
  { name: 'Natural selection', level: 1, hint: 'Who leaves more offspring?', why: 'individuals with traits suited to the environment leave more offspring, shifting the population.', templates: ['After repeated antibiotic treatment, most surviving bacteria in a hospital are resistant strains.', 'On a windswept island, long-winged insects blow into the sea while short-winged ones survive and breed, so wings shrink over generations.'] },
  { name: 'Homeostasis', level: 1, hint: 'Keeping steady.', why: 'negative feedback keeps internal conditions within a narrow range.', templates: ['When body temperature rises, you sweat and your skin flushes, bringing temperature back to normal.'] },
  { name: 'Osmosis', level: 1, hint: 'Water follows solute.', why: 'water moves across a membrane toward the side with the higher solute concentration.', templates: ['A slug sprinkled with salt shrivels as water leaves its cells.', 'Fresh lettuce left in salty water goes limp.'] },
  { name: 'Symbiosis (mutualism)', level: 1, hint: 'Both win.', why: 'both species benefit from the relationship.', templates: ['Bees get nectar from flowers while the flowers get pollinated.'] },
  { name: 'Negative feedback', level: 2, hint: 'The output shuts off the input.', why: 'the response reduces the stimulus that triggered it.', templates: ['When blood sugar rises after a meal, insulin is released and blood sugar then drops, which in turn lowers insulin release.'] },
  { name: 'Genetic drift', level: 2, hint: 'Chance in small groups.', why: 'random sampling changes allele frequencies, strongest in small populations.', templates: ['A hurricane kills most of an island’s lizards at random; the survivors happen to carry a rare color allele that becomes common.'] },
  { name: 'Convergent evolution', level: 2, hint: 'Same solution, different ancestors.', why: 'unrelated lineages evolve similar traits under similar pressures.', templates: ['Sharks and dolphins have similar streamlined bodies though one is a fish and the other a mammal.'] },
  { name: 'Epigenetic regulation', level: 3, hint: 'Same genes, different switches.', why: 'chemical marks change which genes are active without changing the DNA sequence.', templates: ['Identical twins with the same DNA develop different disease risks as their gene-activity patterns drift apart over the years.'] },
  { name: 'The founder effect', level: 3, hint: 'A few settlers.', why: 'a small group founds a new population carrying only part of the original gene pool.', templates: ['A few dozen settlers establish an isolated island community in which a rare genetic disorder is far more common than on the mainland.'] },
  { name: 'Competitive exclusion', level: 3, hint: 'Same niche, one winner.', why: 'two species competing for the same limiting resource cannot coexist stably.', templates: ['Two similar seed-eating birds share an island and one eventually disappears from it because they use the same food.'] },
]

// ---------------------------------------------------------------- Materials
const MAT: Concept[] = [
  { name: 'Fatigue failure', level: 1, hint: 'Repeated stress, not one big load.', why: 'cyclic loading far below yield grows cracks until sudden fracture.', templates: ['An aircraft part that has survived thousands of ordinary flights suddenly cracks, though no flight exceeded its design load.', 'A paperclip bent back and forth breaks after a few cycles.'] },
  { name: 'Creep', level: 2, hint: 'Slow flow at constant load and high temperature.', why: 'materials deform slowly and permanently under steady stress at high temperature.', templates: ['Turbine blades in a jet engine slowly lengthen over thousands of hours of heat and load, though the stress never changes.'] },
  { name: 'Brittle fracture', level: 1, hint: 'No warning.', why: 'the material breaks with little plastic deformation as cracks run quickly.', templates: ['A glass plate is dropped and shatters without bending first.'] },
  { name: 'Work hardening', level: 2, hint: 'Deformation makes metal stronger.', why: 'plastic deformation multiplies dislocations that block one another.', templates: ['A copper wire becomes stiffer and harder to bend after being pulled through a die several times.'] },
  { name: 'Galvanic corrosion', level: 2, hint: 'Two different metals.', why: 'in contact in an electrolyte, the more active metal corrodes faster.', templates: ['An aluminum rivet in a steel plate on a boat corrodes much faster than either metal does alone.'] },
  { name: 'Annealing', level: 2, hint: 'Heat to relax.', why: 'heating lets defects rearrange, relieving stress and restoring ductility.', templates: ['A cold-worked brass part that has become too hard to shape is heated and cooled slowly, and it is soft again.'] },
  { name: 'The ductile-to-brittle transition', level: 3, hint: 'Temperature changes how it breaks.', why: 'some metals switch from ductile to brittle fracture below a transition temperature.', templates: ['A steel ship hull that was tough in warm water cracks apart in freezing seas.'] },
  { name: 'Precipitation hardening', level: 3, hint: 'Tiny particles as obstacles.', why: 'fine second-phase particles block dislocations and raise strength.', templates: ['An aluminum alloy is heated, quenched, then aged at a moderate temperature; it ends up several times stronger.'] },
  { name: 'The Hall–Petch effect', level: 3, hint: 'Boundaries are obstacles.', why: 'smaller grains mean more boundaries to block dislocations, so strength rises.', templates: ['Two samples of the same alloy differ only in grain size; the finer-grained one is noticeably stronger.'] },
]

// ---------------------------------------------------------------- Computer science
const CS_SLOTS = { data: ['a list of customer orders', 'a phone book', 'a stream of sensor readings', 'the pages of a website', 'a set of usernames'] }
const CS: Concept[] = [
  { name: 'A stack (LIFO)', level: 1, hint: 'Last in, first out.', why: 'the most recent item is handled first, like undo or the call stack.', templates: ['A text editor must undo edits, always reversing the most recent change first.', 'A compiler checks that every opening bracket is closed by the most recently opened one.'] },
  { name: 'A queue (FIFO)', level: 1, hint: 'First come, first served.', why: 'items are processed in the order they arrived.', templates: ['A print server handles jobs strictly in the order they were submitted.'] },
  { name: 'A hash table', level: 1, hint: 'Direct jump by key.', why: 'it maps keys to locations for near-constant-time lookup.', templates: ['A login system must check whether a username exists among millions in a split second.'] },
  { name: 'Binary search', level: 2, hint: 'Halve it each time.', why: 'on sorted data each comparison discards half the remaining items.', templates: ['Finding a name in a million-entry sorted list takes about twenty comparisons by checking the middle and discarding half each step.'] },
  { name: 'Recursion', level: 2, hint: 'A smaller copy of the same problem.', why: 'the problem is solved by solving smaller instances of itself until a base case.', templates: ['A program lists every file in a folder by listing each subfolder the same way, until there are no more subfolders.'] },
  { name: 'Memoization', level: 2, hint: 'Remember the answers.', why: 'storing results of subproblems avoids recomputing them.', templates: ['A recursive function computing Fibonacci numbers is slow until it caches each result, after which it runs almost instantly.'] },
  { name: 'A race condition', level: 3, hint: 'It depends on timing.', why: 'the outcome depends on the unpredictable order in which concurrent operations run.', templates: ['Two threads read a shared counter at the same time, each adds one, and the final count is only one higher instead of two.'] },
  { name: 'A deadlock', level: 3, hint: 'Each waits for the other.', why: 'processes hold resources while waiting for resources held by each other, so none can proceed.', templates: ['Process A holds lock 1 and waits for lock 2, while process B holds lock 2 and waits for lock 1; both freeze.'] },
  { name: 'A memory leak', level: 2, hint: 'Allocated but never returned.', why: 'memory that is no longer needed is never released, so usage grows over time.', templates: ['A long-running server’s memory use climbs steadily every day until it crashes, because it never frees temporary buffers.'] },
  { name: 'Dynamic programming', level: 3, hint: 'Overlapping subproblems, solved once.', why: 'it builds up an answer from stored solutions to overlapping subproblems.', templates: ['A program finds the cheapest route through a grid by storing the best cost to reach each cell rather than exploring every path again.'] },
]

// ---------------------------------------------------------------- Government
const GOV: Concept[] = [
  { name: 'Checks and balances', level: 1, hint: 'One branch restrains another.', why: 'each branch can limit the others, preventing concentration of power.', templates: ['A president vetoes a bill, and Congress later overrides the veto with a two-thirds vote.'] },
  { name: 'Federalism', level: 1, hint: 'Two levels of government share power.', why: 'authority is divided between national and regional governments.', templates: ['A state legalizes something that remains restricted under national law in other states, because that policy area belongs to the states.'] },
  { name: 'Judicial review', level: 1, hint: 'Courts check the law.', why: 'courts can strike down laws that conflict with the constitution.', templates: ['A court declares a recently passed law invalid because it violates the constitution.'] },
  { name: 'Gerrymandering', level: 2, hint: 'Lines drawn for advantage.', why: 'district boundaries are drawn to favor a party.', templates: ['A district stretches in a strange shape across the state to pack one party’s voters into as few seats as possible.'] },
  { name: 'A vote of no confidence', level: 2, hint: 'The legislature can end the government.', why: 'in parliamentary systems the legislature can remove the executive by losing confidence.', templates: ['The prime minister loses a crucial vote in parliament and must resign or call an election.'] },
  { name: 'Proportional representation', level: 2, hint: 'Seats follow vote share.', why: 'parties win seats in proportion to votes, encouraging multi-party systems.', templates: ['A party winning 12 percent of the national vote receives roughly 12 percent of the seats in the legislature.'] },
  { name: 'The Duverger effect', level: 3, hint: 'Why two parties dominate.', why: 'winner-take-all single-member districts tend to produce two major parties.', templates: ['In a country where each district elects one winner by plurality, voters abandon small parties for fear of wasting their vote.'] },
  { name: 'Soft power', level: 3, hint: 'Attraction over coercion.', why: 'influence through culture, values and diplomacy rather than force.', templates: ['A country’s films, universities, music and food make people worldwide want to study, work and align with it.'] },
  { name: 'The security dilemma', level: 3, hint: 'Defense looks like offense.', why: 'one state’s defensive build-up makes its neighbors feel less secure, prompting a spiral.', templates: ['Country A strengthens its border forces for defense; Country B reads it as a threat and arms in return, leaving both less secure.'] },
]

// ---------------------------------------------------------------- History
const HIST: Concept[] = [
  { name: 'The Columbian Exchange', level: 1, hint: 'Crops, animals and diseases crossing the Atlantic.', why: 'contact after 1492 moved plants, animals, diseases and people between hemispheres.', templates: ['Potatoes from the Andes feed Europe’s growing population, while smallpox from Europe devastates Indigenous peoples of the Americas.'] },
  { name: 'The Enlightenment', level: 1, hint: 'Reason and natural rights.', why: 'it stressed reason, natural rights and skepticism of inherited authority.', templates: ['Thinkers argue that governments exist by consent of the governed and that rights are not granted by kings.'] },
  { name: 'Industrialization', level: 1, hint: 'Machines, factories, cities.', why: 'mechanized production moved work into factories and drew people into cities.', templates: ['Villagers leave farms for textile mills powered by steam engines, and cities swell with crowded housing.'] },
  { name: 'Decolonization', level: 2, hint: 'Empires ending.', why: 'colonies gained independence from European powers, especially after 1945.', templates: ['Between the late 1940s and 1970s, dozens of colonies across Asia and Africa become independent states.'] },
  { name: 'Containment', level: 2, hint: 'Stopping the spread, not rolling it back.', why: 'US Cold War policy aimed to prevent the spread of communism to new countries.', templates: ['The United States funds Greece and Turkey and rebuilds Western Europe to keep them from falling to Soviet influence.'] },
  { name: 'The Pax Romana', level: 2, hint: 'A long peace under one empire.', why: 'roughly two centuries of relative peace and trade within the Roman Empire.', templates: ['Roads, one currency and legions keep the Mediterranean world relatively safe for trade for about two centuries.'] },
  { name: 'Mercantilism', level: 2, hint: 'Wealth as stored gold, colonies as suppliers.', why: 'states sought exports over imports and used colonies as sources of raw materials and markets.', templates: ['A European kingdom requires its colonies to sell raw materials only to the homeland and buy only its manufactured goods.'] },
  { name: 'The Treaty of Versailles’ legacy', level: 3, hint: 'A peace that sowed the next war.', why: 'harsh terms and reparations fueled German resentment that extremists later exploited.', templates: ['A defeated nation is blamed, disarmed and required to pay huge reparations; a decade later extremists win support by promising to undo the humiliation.'] },
  { name: 'The Axial Age', level: 3, hint: 'Separate cultures, similar leaps.', why: 'around 800 to 200 BCE, Confucius, the Buddha, the Hebrew prophets and Greek philosophers reshaped ethics and thought.', templates: ['Within a few centuries, thinkers in China, India, Persia, Israel and Greece independently pose new questions about conduct and the cosmos.'] },
]

// ---------------------------------------------------------------- Humanities
const HUM: Concept[] = [
  { name: 'Utilitarianism', level: 1, hint: 'The greatest good for the greatest number.', why: 'actions are right if they produce the most overall well-being.', templates: ['A planner chooses the policy that will benefit the most people even though a few will be worse off.'] },
  { name: 'Kant’s categorical imperative', level: 2, hint: 'Could everyone do this?', why: 'act only on rules you could will to become universal laws, treating people as ends.', templates: ['{person} refuses to lie even to protect a friend’s feelings, reasoning that a world where everyone lied would make trust impossible.'] },
  { name: 'Virtue ethics', level: 2, hint: 'Character, not rules or outcomes.', why: 'the good life comes from cultivating virtues like courage and honesty through habit.', templates: ['Asked what to do, {person} asks instead, “What would a courageous, honest and fair person do?”'] },
  { name: 'Stoicism', level: 1, hint: 'Control what you can.', why: 'it urges focusing on what is within your control and accepting the rest calmly.', templates: ['Stuck in a traffic jam, {person} reminds themself that the delay is beyond their control while their reaction is not.'] },
  { name: 'Existentialism', level: 2, hint: 'Existence before essence.', why: 'we are free and must create our own meaning through choices.', templates: ['A character realizes no outside authority will tell her what her life is for, and decides she must choose her own purpose.'] },
  { name: 'The tragic flaw (hamartia)', level: 2, hint: 'A noble person undone by a trait.', why: 'a trait of the hero contributes to his downfall.', templates: ['A king of great stature is destroyed by his own pride and refusal to heed warnings.'] },
  { name: 'Irony', level: 1, hint: 'The gap between expectation and reality.', why: 'there is a contrast between what is said or expected and what actually happens.', templates: ['A fire station burns down.', 'A traffic-safety campaign director is cited for speeding.'] },
  { name: 'The social contract', level: 3, hint: 'Authority from agreement.', why: 'people give up some freedoms to government in exchange for security and order.', templates: ['Thinkers argue that rulers are legitimate only because citizens consent to be governed in return for protection of their rights.'] },
]
const PEOPLE_SLOTS = { person: ['Maya', 'Daniel', 'Priya', 'Tomás', 'Aiko'] }

// ---------------------------------------------------------------- Math
const MATH: Concept[] = [
  { name: 'The chain rule', level: 2, hint: 'A function inside a function.', why: 'derivatives of composite functions multiply the outer rate by the inner rate.', templates: ['To differentiate sin of (x squared), take the derivative of sine at the inner value and multiply by the derivative of the inside.'] },
  { name: 'Integration by parts', level: 2, hint: 'A product of unlike functions.', why: 'it reverses the product rule, trading one integral for an easier one.', templates: ['To integrate x times e to the x, set one factor aside to differentiate and the other to integrate, then combine.'] },
  { name: 'The pigeonhole principle', level: 2, hint: 'More items than boxes.', why: 'if more items than containers, at least one container holds two.', templates: ['In any group of 13 people, at least two were born in the same month.'] },
  { name: 'Proof by contradiction', level: 2, hint: 'Assume the opposite.', why: 'assuming the claim false leads to an impossibility, so the claim must be true.', templates: ['To show the square root of 2 is irrational, suppose it equals a fraction in lowest terms and show both parts would then be even.'] },
  { name: 'The central limit theorem', level: 3, hint: 'Averages tend to look bell-shaped.', why: 'sample means approach a normal distribution regardless of the underlying distribution.', templates: ['Even though individual dice rolls are uniform, the average of 100 rolls clusters in a bell shape around 3.5.'] },
  { name: 'Eigenvectors', level: 3, hint: 'Directions that are only stretched.', why: 'a matrix scales these directions without turning them.', templates: ['Applying a transformation to a drawing, most arrows rotate, but a few arrows keep pointing the same way and only get longer or shorter.'] },
  { name: 'Bayes’ theorem', level: 3, hint: 'Update beliefs with evidence.', why: 'the posterior depends on the prior and the likelihood of evidence.', templates: ['A medical test for a rare disease is 95 percent accurate, but most positive results are still false because the disease is so uncommon.'] },
  { name: 'The mean value theorem', level: 3, hint: 'Somewhere the instantaneous matches the average.', why: 'a differentiable function must have a point where its slope equals the average slope.', templates: ['If a car averages 60 mph over a trip, at some instant its speedometer read exactly 60.'] },
]

// ---------------------------------------------------------------- Chemistry
const CHEM: Concept[] = [
  { name: 'Le Châtelier’s principle', level: 2, hint: 'A system pushes back.', why: 'a system at equilibrium shifts to counteract an imposed change.', templates: ['Removing a product as soon as it forms causes more reactant to convert, pulling the reaction forward.'] },
  { name: 'Hydrogen bonding', level: 1, hint: 'Why water is unusual.', why: 'attractions between H bonded to N, O or F and lone pairs raise boiling points and make ice float.', templates: ['Water boils at a far higher temperature than hydrogen sulfide, a heavier molecule of similar shape.'] },
  { name: 'Electronegativity difference', level: 2, hint: 'Who pulls electrons harder?', why: 'unequal sharing of electrons creates polar bonds.', templates: ['In hydrogen fluoride the shared electrons spend more time near fluorine, giving the molecule a positive and negative end.'] },
  { name: 'Catalysis', level: 1, hint: 'Faster without being used up.', why: 'a catalyst lowers the activation energy and is regenerated.', templates: ['A car’s exhaust converter speeds the conversion of harmful gases into harmless ones without being consumed.'] },
  { name: 'A buffer', level: 2, hint: 'Resists pH change.', why: 'a weak acid and its conjugate base neutralize small additions of acid or base.', templates: ['Adding a little acid to blood barely changes its pH because carbonic acid and bicarbonate neutralize it.'] },
  { name: 'Chirality', level: 3, hint: 'Mirror images that don’t superimpose.', why: 'a carbon with four different groups has a non-superimposable mirror image, and the two forms can act differently.', templates: ['Two forms of the same drug molecule are mirror images; one treats a condition while the other is inactive or harmful.'] },
  { name: 'Resonance', level: 3, hint: 'Several valid pictures, one real molecule.', why: 'the true structure is a hybrid of several Lewis structures, with delocalized electrons.', templates: ['All the carbon–carbon bonds in benzene are the same length, between that of a single and a double bond.'] },
]

// ---------------------------------------------------------------- World cultures
const WORLD: Concept[] = [
  { name: 'High-context communication', level: 2, hint: 'What is not said matters.', why: 'much of the meaning sits in context, tone and relationship, not in the words.', templates: ['Your counterpart in Tokyo says “that would be difficult” and changes the subject; the team understands it as a polite no.'] },
  { name: 'Low-context communication', level: 2, hint: 'Say it plainly.', why: 'meaning is carried by explicit words, so directness is respectful.', templates: ['A Dutch colleague tells you flatly that your proposal has three flaws, and expects you to respond with equal directness; no offense is meant.'] },
  { name: 'High power distance', level: 2, hint: 'Hierarchy is accepted.', why: 'people expect and accept an unequal distribution of power.', templates: ['In a meeting, junior staff wait for the most senior person to speak and rarely contradict the boss in public.'] },
  { name: 'Guanxi', level: 2, hint: 'Relationships first.', why: 'personal networks of trust and obligation open doors in business.', templates: ['Weeks of dinners and introductions come before your Chinese partner is willing to discuss contract terms.'] },
  { name: 'Polychronic time', level: 2, hint: 'Schedules are flexible.', why: 'people see time as flexible, with relationships taking priority over rigid schedules.', templates: ['Your meeting in Cairo starts forty minutes late, several conversations overlap, and nobody finds it unusual.'] },
  { name: 'Saving face', level: 2, hint: 'Avoid public embarrassment.', why: 'public criticism or open disagreement can cause lasting loss of standing, so it is avoided.', templates: ['A manager in Seoul gives critical feedback privately and indirectly, never in front of the team.'] },
  { name: 'Collectivism', level: 2, hint: 'The group comes first.', why: 'group goals and loyalty outweigh individual aims.', templates: ['A job candidate in Manila describes her accomplishments mostly as the team’s, and considers her family’s opinion central to accepting an offer.'] },
  { name: 'Individualism', level: 1, hint: 'Personal achievement is prized.', why: 'personal independence and achievement are valued above group conformity.', templates: ['A candidate in Chicago proudly lists her individual accomplishments and expects to negotiate her own offer.'] },
  { name: 'Monochronic time', level: 2, hint: 'One thing at a time, on time.', why: 'time is linear and scheduled; punctuality signals respect.', templates: ['In Zurich, arriving five minutes late to a meeting without notice is considered discourteous.'] },
  { name: 'Uncertainty avoidance', level: 3, hint: 'Rules and clarity reduce anxiety.', why: 'strong preference for detailed rules and predictability over ambiguity.', templates: ['A team in Athens wants every contract clause specified in advance and is uncomfortable with open-ended “we’ll figure it out” plans.'] },
]
const WORLD_GROUPS: Group[] = [
  { topic: 'Cross-cultural frameworks', label: 'Hofstede’s cultural dimensions', level: 2, members: ['power distance', 'individualism versus collectivism', 'uncertainty avoidance', 'long-term versus short-term orientation', 'masculinity versus femininity', 'indulgence versus restraint'], decoys: ['religious devotion', 'literacy rate', 'time zone', 'currency strength'] },
  { topic: 'Cross-cultural frameworks', label: 'the traits typical of a high-context culture (Hall)', level: 3, members: ['reliance on shared understanding', 'importance of nonverbal cues', 'value on long-term relationships', 'agreements resting on trust more than on detailed contracts'], decoys: ['preference for written contracts only', 'directness above all', 'strict punctuality', 'minimal personal contact'], note: 'In Edward Hall’s terms, high-context communication leaves much of the meaning in the setting and the relationship rather than in the words.' },
]

// ---------------------------------------------------------------- Groups and sequences for the original subjects
const GROUPS: Record<string, Group[]> = {
  physics: [
    { topic: 'Physics frameworks', label: 'Maxwell’s four equations in words', level: 3, members: ['Gauss’s law for electricity', 'Gauss’s law for magnetism', 'Faraday’s law of induction', 'the Ampère–Maxwell law'], decoys: ['Ohm’s law', 'Coulomb’s law as a fifth equation', 'Newton’s second law', 'Snell’s law'] },
    { topic: 'Physics frameworks', label: 'the four fundamental forces', level: 1, members: ['gravity', 'electromagnetism', 'the strong force', 'the weak force'], decoys: ['friction', 'tension', 'centrifugal force', 'magnetism as a separate force'] },
    { topic: 'Physics frameworks', label: 'the main ideas in the laws of thermodynamics', level: 2, members: ['energy is conserved', 'entropy of an isolated system never decreases', 'temperature is defined by thermal equilibrium', 'absolute zero cannot be reached in finite steps'], decoys: ['heat always flows from cold to hot', 'efficiency can reach 100 percent', 'entropy always decreases', 'work can be created from nothing'] },
  ],
  chem: [
    { topic: 'Chemistry frameworks', label: 'the types of intermolecular forces', level: 2, members: ['London dispersion forces', 'dipole–dipole attractions', 'hydrogen bonding'], decoys: ['covalent bonding between atoms', 'metallic bonding', 'nuclear forces', 'gravitational pull'] },
    { topic: 'Chemistry frameworks', label: 'the states of matter in the classic list', level: 1, members: ['solid', 'liquid', 'gas', 'plasma'], decoys: ['vapor-fluid', 'ash', 'colloid-only', 'ether'] },
  ],
  bio: [
    { topic: 'Biology frameworks', label: 'the phases of mitosis', level: 2, members: ['prophase', 'metaphase', 'anaphase', 'telophase'], decoys: ['interkinesis', 'synapsis', 'glycolysis', 'translation'] },
    { topic: 'Biology frameworks', label: 'the four types of biological macromolecules', level: 1, members: ['carbohydrates', 'lipids', 'proteins', 'nucleic acids'], decoys: ['minerals', 'vitamins', 'water', 'salts'] },
  ],
  cs: [
    { topic: 'CS frameworks', label: 'the four pillars of object-oriented programming', level: 2, members: ['encapsulation', 'abstraction', 'inheritance', 'polymorphism'], decoys: ['recursion', 'compilation', 'serialization', 'iteration'] },
    { topic: 'CS frameworks', label: 'the usual comparison sorts with O(n log n) typical time', level: 3, members: ['merge sort', 'heap sort', 'quicksort (on average)'], decoys: ['bubble sort', 'insertion sort', 'selection sort', 'counting sort on tiny ranges'] },
  ],
  gov: [
    { topic: 'Government frameworks', label: 'the freedoms in the First Amendment', level: 1, members: ['speech', 'religion', 'press', 'assembly', 'petition'], decoys: ['bearing arms', 'a speedy trial', 'unreasonable searches', 'voting'] },
    { topic: 'Government frameworks', label: 'the permanent members of the UN Security Council', level: 2, members: ['the United States', 'the United Kingdom', 'France', 'Russia', 'China'], decoys: ['Germany', 'Japan', 'India', 'Brazil'] },
  ],
  history: [
    { topic: 'History frameworks', label: 'the Allied powers’ “Big Three” leaders at Yalta in 1945', level: 2, members: ['Franklin D. Roosevelt', 'Winston Churchill', 'Joseph Stalin'], decoys: ['Harry Truman', 'Charles de Gaulle', 'Neville Chamberlain', 'Clement Attlee'] },
    { topic: 'History frameworks', label: 'the five “pillars” of Islam', level: 1, members: ['declaration of faith', 'prayer', 'charity', 'fasting in Ramadan', 'pilgrimage to Mecca'], decoys: ['monastic vows', 'tithing of land', 'ritual sacrifice daily', 'pilgrimage to Jerusalem'] },
  ],
  humanities: [
    { topic: 'Humanities frameworks', label: 'the Greek tragedians whose plays survive', level: 2, members: ['Aeschylus', 'Sophocles', 'Euripides'], decoys: ['Aristophanes', 'Homer', 'Virgil', 'Menander'], note: 'Aristophanes wrote comedies.' },
    { topic: 'Humanities frameworks', label: 'the traditional Greek ideal virtues in Plato’s Republic', level: 3, members: ['wisdom', 'courage', 'moderation', 'justice'], decoys: ['charity', 'faith', 'humility', 'ambition'] },
  ],
  math: [
    { topic: 'Math frameworks', label: 'the standard conic sections', level: 2, members: ['circle', 'ellipse', 'parabola', 'hyperbola'], decoys: ['spiral', 'cycloid', 'lemniscate', 'catenary'] },
    { topic: 'Math frameworks', label: 'the axioms a vector space requires of its addition and scaling', level: 3, members: ['closure under addition', 'closure under scalar multiplication', 'a zero vector', 'additive inverses'], decoys: ['multiplication of two vectors giving a vector', 'a length defined for every vector', 'a basis of unit vectors', 'commutative scalars only'] },
  ],
  econ: [
    { topic: 'Economics frameworks', label: 'the functions of money', level: 1, members: ['medium of exchange', 'unit of account', 'store of value'], decoys: ['source of production', 'guarantee of employment', 'measure of happiness', 'creator of scarcity'] },
    { topic: 'Economics frameworks', label: 'the factors of production', level: 1, members: ['land', 'labor', 'capital', 'entrepreneurship'], decoys: ['marketing', 'inflation', 'tariffs', 'consumption'] },
  ],
  materials: [
    { topic: 'Materials frameworks', label: 'the main classes of engineering materials', level: 1, members: ['metals', 'ceramics', 'polymers', 'composites'], decoys: ['liquids', 'gases', 'plasmas', 'isotopes'] },
  ],
}
const SEQS: Record<string, Sequence[]> = {
  bio: [
    { topic: 'Biology frameworks', label: 'the phases of mitosis', level: 2, items: ['prophase', 'metaphase', 'anaphase', 'telophase'], extra: ['synapsis', 'crossing over'] },
    { topic: 'Biology frameworks', label: 'the central dogma of molecular biology', level: 1, items: ['DNA', 'RNA', 'protein'], extra: ['lipid', 'sugar', 'cholesterol'] },
  ],
  physics: [
    { topic: 'Physics frameworks', label: 'the electromagnetic spectrum from lowest to highest frequency', level: 1, items: ['radio waves', 'microwaves', 'infrared', 'visible light', 'ultraviolet', 'X-rays', 'gamma rays'] },
    { topic: 'Physics frameworks', label: 'the life of a Sun-like star', level: 2, items: ['nebula', 'main sequence', 'red giant', 'planetary nebula', 'white dwarf'], extra: ['supernova'] },
  ],
  history: [
    { topic: 'History frameworks', label: 'the order of these American conflicts', level: 2, items: ['the American Revolution', 'the War of 1812', 'the Mexican–American War', 'the Civil War', 'the Spanish–American War', 'World War I'] },
    { topic: 'History frameworks', label: 'these ancient and medieval empires in order of their rise', level: 3, items: ['the Persian Empire', 'the Roman Empire', 'the Byzantine Empire', 'the Mongol Empire', 'the Ottoman Empire'] },
  ],
  chem: [
    { topic: 'Chemistry frameworks', label: 'the phase changes as matter is heated', level: 1, items: ['solid', 'melting', 'liquid', 'boiling', 'gas'], extra: ['condensation'] },
    { topic: 'Chemistry frameworks', label: 'increasing acidity on the pH scale', level: 1, items: ['bleach', 'baking soda solution', 'pure water', 'black coffee', 'vinegar', 'lemon juice'] },
  ],
  cs: [
    { topic: 'CS frameworks', label: 'the stages from source code to a running C program', level: 2, items: ['preprocessing', 'compilation', 'assembly', 'linking', 'loading'], extra: ['debugging'] },
  ],
  gov: [
    { topic: 'Government frameworks', label: 'how a bill becomes a US law', level: 1, items: ['introduced in a chamber', 'committee review', 'floor vote', 'passes the other chamber', 'presidential action'], extra: ['judicial review'] },
  ],
}

export const coreForms: Partial<Record<Subject, Gen[]>> = {
  econ: [...scenarioGens({ topic: 'Economics scenarios', ask: ASK, concepts: ECON, slots: ECON_SLOTS }), ...groupGens(GROUPS.econ)],
  physics: [...scenarioGens({ topic: 'Physics scenarios', ask: ASK, concepts: PHYS, slots: {} }), ...groupGens(GROUPS.physics), ...sequenceGens(SEQS.physics)],
  bio: [...scenarioGens({ topic: 'Biology scenarios', ask: ASK, concepts: BIO, slots: {} }), ...groupGens(GROUPS.bio), ...sequenceGens(SEQS.bio)],
  materials: [...scenarioGens({ topic: 'Materials scenarios', ask: 'Which phenomenon is at work?', concepts: MAT, slots: {} }), ...groupGens(GROUPS.materials)],
  cs: [...scenarioGens({ topic: 'CS scenarios', ask: 'Which concept applies?', concepts: CS, slots: CS_SLOTS }), ...groupGens(GROUPS.cs), ...sequenceGens(SEQS.cs)],
  gov: [...scenarioGens({ topic: 'Government scenarios', ask: ASK, concepts: GOV, slots: {} }), ...groupGens(GROUPS.gov), ...sequenceGens(SEQS.gov)],
  history: [...scenarioGens({ topic: 'History scenarios', ask: 'Which historical idea or process is this?', concepts: HIST, slots: {} }), ...groupGens(GROUPS.history), ...sequenceGens(SEQS.history)],
  humanities: [...scenarioGens({ topic: 'Humanities scenarios', ask: 'Which idea does this illustrate?', concepts: HUM, slots: PEOPLE_SLOTS }), ...groupGens(GROUPS.humanities)],
  math: [...scenarioGens({ topic: 'Math scenarios', ask: 'Which idea or technique applies?', concepts: MATH, slots: {} }), ...groupGens(GROUPS.math)],
  chem: [...scenarioGens({ topic: 'Chemistry scenarios', ask: ASK, concepts: CHEM, slots: {} }), ...groupGens(GROUPS.chem), ...sequenceGens(SEQS.chem)],
  world: [...scenarioGens({ topic: 'Cross-cultural scenarios', ask: 'Which cultural concept best explains this?', concepts: WORLD, slots: {} }), ...groupGens(WORLD_GROUPS)],
}
