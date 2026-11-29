// A second wave of scenarios for the thinnest subjects (materials, economics, government), with slot variety.
import type { Gen, Subject } from '../types'
import { scenarioGens, type Concept } from './forms'

const MAT: Concept[] = [
  { name: 'Thermal expansion mismatch', level: 2, hint: 'Two materials, two different responses to heat.', why: 'materials expand by different amounts when heated, creating stress where they are joined.', templates: ['A glass lid cracks when it is bolted to a metal pot and heated on a stove.', 'A ceramic coating on the {metal} part flakes off after repeated heating and cooling cycles.'] },
  { name: 'Stress concentration', level: 2, hint: 'Geometry magnifies the load.', why: 'sharp corners and holes concentrate stress far above the average, starting cracks.', templates: ['The {metal} bracket repeatedly fails at a sharp inside corner while the rest of the part is untouched.', 'A square window in an aircraft skin cracks at its corners; the redesigned windows are rounded.'] },
  { name: 'Passivation', level: 2, hint: 'A thin self-healing skin.', why: 'a thin, tough oxide film forms on the surface and protects the metal beneath.', templates: ['Aluminum in air quickly develops an invisible layer that stops further corrosion, and the layer re-forms if scratched.'] },
  { name: 'Sintering', level: 3, hint: 'Powder turned solid without melting.', why: 'particles bond by atomic diffusion at high temperature below the melting point.', templates: ['A pressed block of ceramic powder is heated in a furnace below its melting temperature and comes out as a dense, strong part.'] },
  { name: 'The glass transition', level: 2, hint: 'Hard and brittle to soft and rubbery.', why: 'a polymer changes from a rigid glassy state to a soft rubbery state over a narrow temperature range.', templates: ['A plastic ruler is rigid at room temperature, but when warmed gently it becomes soft and bendable without melting.'] },
  { name: 'Composite reinforcement', level: 1, hint: 'Strong fibers in a weaker matrix.', why: 'strong fibers carry load while the matrix holds them together and transfers stress.', templates: ['A bicycle frame made of woven fibers in a plastic resin is far stronger and lighter than the resin alone.'] },
  { name: 'Elastic versus plastic deformation', level: 1, hint: 'Does it spring back?', why: 'elastic deformation is recovered on unloading; plastic deformation is permanent.', templates: ['A steel ruler flexes slightly and returns flat, but when bent too far it stays kinked.'] },
  { name: 'Solid-solution strengthening', level: 3, hint: 'Foreign atoms in the lattice.', why: 'dissolved atoms of a different size distort the lattice and impede dislocations.', templates: ['Adding a small amount of zinc to copper makes brass noticeably harder and stronger than pure copper.'] },
  { name: 'Quenching and tempering', level: 3, hint: 'Hard first, tough later.', why: 'rapid cooling makes a hard brittle structure; reheating relieves brittleness.', templates: ['A steel blade is cooled rapidly to make it hard, found too brittle, then reheated at a moderate temperature to make it tougher.'] },
  { name: 'Thermal conductivity', level: 1, hint: 'How fast heat travels through.', why: 'materials differ widely in how quickly they conduct heat.', templates: ['A metal spoon in hot soup quickly becomes too hot to hold, while a wooden spoon stays comfortable.'] },
]
const MAT_SLOTS = { metal: ['aluminum', 'steel', 'titanium', 'copper'] }

const ECON: Concept[] = [
  { name: 'Price elasticity of demand', level: 2, hint: 'How sensitive are buyers to price?', why: 'quantity demanded responds strongly (elastic) or weakly (inelastic) to a price change.', templates: ['When a {firm} raises the price of a necessity like insulin, sales barely move; when it raises the price of a luxury, sales fall sharply.'] },
  { name: 'Economies of scale', level: 1, hint: 'Bigger and cheaper per unit.', why: 'average cost per unit falls as output grows.', templates: ['A {firm} doubles its factory output and finds each unit now costs noticeably less to produce.'] },
  { name: 'A natural monopoly', level: 2, hint: 'One firm is the efficient number.', why: 'very high fixed costs make a single provider cheaper than several.', templates: ['Building a second set of water pipes under every street would waste money, so a single regulated provider serves the whole city.'] },
  { name: 'Sticky prices', level: 3, hint: 'Prices adjust slowly.', why: 'prices don’t adjust instantly, so demand shocks affect output and jobs in the short run.', templates: ['After demand falls, restaurants keep menu prices the same for months and instead cut staff hours.'] },
  { name: 'The multiplier effect', level: 3, hint: 'Spending becomes income.', why: 'an initial boost to spending is re-spent several times, raising total output by more.', templates: ['A new factory brings workers who spend wages locally, creating work for shops whose staff then spend more again.'] },
  { name: 'Network effects', level: 2, hint: 'More users, more value.', why: 'each user raises the product’s value to others.', templates: ['A {firm}’s payment app becomes the default simply because everyone you know already uses it.'] },
  { name: 'A positive externality', level: 1, hint: 'Others benefit for free.', why: 'benefits spill over to people who didn’t pay, so the good is underprovided.', templates: ['Your neighbor’s vaccination protects you too, though you paid nothing for it.'] },
  { name: 'Price discrimination', level: 3, hint: 'Same product, different price by customer.', why: 'sellers charge different prices to groups with different willingness to pay.', templates: ['An airline sells the same seat to leisure travelers months early at a low fare and to business travelers late at a much higher fare.'] },
  { name: 'Comparative statics: a supply shock', level: 2, hint: 'Supply shifts.', why: 'a fall in supply raises the equilibrium price and lowers the quantity.', templates: ['A drought destroys much of the coffee harvest; prices rise and less coffee is sold.'] },
  { name: 'The paradox of thrift', level: 3, hint: 'A virtue for one is a vice for all.', why: 'if everyone saves more in a downturn, total demand and incomes fall, leaving savings no higher.', templates: ['In a recession, every household cuts spending to save more; sales drop, layoffs rise, and total savings end up no larger.'] },
]
const ECON_SLOTS = { firm: ['firm', 'company', 'startup', 'brand'] }

const GOV: Concept[] = [
  { name: 'Separation of powers', level: 1, hint: 'Different hands hold different powers.', why: 'lawmaking, enforcing and judging are placed in different institutions.', templates: ['One body writes the laws, another carries them out, and a third decides disputes, so no one group controls everything.'] },
  { name: 'The rule of law', level: 1, hint: 'No one is above it.', why: 'everyone, including officials, is bound by the same public laws.', templates: ['A court orders a government minister to obey the same regulation that applies to every citizen.'] },
  { name: 'Federal versus unitary design', level: 2, hint: 'Where does ultimate authority sit?', why: 'federal systems share power constitutionally; unitary states concentrate it in the center.', templates: ['A national government can abolish or reshape regional councils by ordinary law, because regions hold only the powers it delegates.'] },
  { name: 'A coalition government', level: 2, hint: 'No one party has a majority.', why: 'several parties join forces to command a majority in parliament.', templates: ['After the election, no party holds a majority, so three parties negotiate a joint program and share cabinet posts.'] },
  { name: 'The median voter theorem', level: 3, hint: 'Candidates drift toward the middle.', why: 'in two-party races, candidates converge on the preferences of the median voter.', templates: ['Two candidates in a winner-take-all race both soften their positions to appeal to centrists.'] },
  { name: 'Logrolling', level: 3, hint: 'You back mine, I’ll back yours.', why: 'legislators trade votes on unrelated bills so each gets something.', templates: ['A legislator from a farm state votes for a city transit bill in exchange for support of a crop-subsidy bill.'] },
  { name: 'The filibuster', level: 2, hint: 'Talking to block.', why: 'extended debate can delay or block a vote in the Senate unless 60 senators end it.', templates: ['A senator speaks for hours to prevent a vote on a bill she opposes.'] },
  { name: 'Executive orders', level: 2, hint: 'The president acts without Congress.', why: 'presidents direct the executive branch through orders that have the force of law within it.', templates: ['A president directs federal agencies to change a procedure immediately, without waiting for Congress to pass a law.'] },
  { name: 'Devolution', level: 3, hint: 'Powers pass downward by law.', why: 'a central government transfers powers to regional bodies while keeping ultimate sovereignty.', templates: ['A national parliament creates elected regional assemblies and grants them control of health and education.'] },
  { name: 'A referendum', level: 1, hint: 'The voters decide directly.', why: 'citizens vote directly on a single question or law.', templates: ['The government asks all voters a yes-or-no question on whether to join an international union.'] },
]

export const moreForms: Partial<Record<Subject, Gen[]>> = {
  materials: scenarioGens({ topic: 'Materials scenarios', ask: 'Which phenomenon or concept is at work?', concepts: MAT, slots: MAT_SLOTS }),
  econ: scenarioGens({ topic: 'Economics scenarios', ask: 'Which idea best explains this?', concepts: ECON, slots: ECON_SLOTS }),
  gov: scenarioGens({ topic: 'Government scenarios', ask: 'Which idea best explains this?', concepts: GOV, slots: {} }),
}
