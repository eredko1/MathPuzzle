// Concept tables for math, physics and chemistry: laws, equations, people, compounds, shapes, techniques, phenomena.
// All recognition questions: "what is this called / what does it say / who found it", never arithmetic.
import type { Gen, Level, Rng, Spec } from '../types'
import { M, pick, shuffle } from '../util'

const g = (level: Level, topic: string, make: (rng: Rng) => Spec): Gen => ({ level, topic, make })
const take = <T,>(rng: Rng, list: T[], not: (x: T) => boolean, n: number) => shuffle(rng, list.filter(x => !not(x))).slice(0, n)
const cap = (s: string) => s[0].toUpperCase() + s.slice(1)
/** A real nudge: besides the topic hint, short answers get their first letter. */
const nudge = (hint: string, answer: string) => {
  const words = answer.replace(/^(the|a|an) /i, '').split(' ')
  return answer.length <= 26 && words.length <= 3 && /^[A-Za-z]/.test(words[0]) ? `${hint ? hint + ' ' : ''}It is ${words.length === 1 ? 'one word' : `${words.length} words`} starting with “${words[0][0].toUpperCase()}”.`.trim() : hint
}
type Row = [string, string, Level?]

function twoWay(topic: string, rows: Row[], fwd: (a: string) => string, rev: (b: string) => string, hf: string, hr: string): Gen[] {
  return ([1, 2, 3] as Level[]).flatMap(level => {
    const pool = rows.filter(r => (r[2] ?? 2) === level)
    if (pool.length < 3) return []
    const uniq = pool.filter(r => rows.filter(x => x[1] === r[1]).length === 1)
    return [
      g(level, topic, rng => {
        const [a, b] = pick(rng, pool)
        return { topic, prompt: fwd(a), correct: b, wrong: [...new Set(take(rng, rows, r => r[1] === b, rows.length).map(r => r[1]))].slice(0, 5), notes: Object.fromEntries(rows.map(r => [r[1], `That goes with ${r[0]}, not ${a}.`])), hint: nudge(hf, b), explanation: `${cap(a)}: ${b}.` }
      }),
      ...(uniq.length >= 3
        ? [
            g(level, topic, rng => {
              const [a, b] = pick(rng, uniq)
              return { topic, prompt: rev(b), correct: a, wrong: [...new Set(take(rng, rows, r => r[0] === a || r[1] === b, rows.length).map(r => r[0]))].slice(0, 5), notes: Object.fromEntries(rows.map(r => [r[0], `${cap(r[0])} goes with: ${r[1]}.`])), hint: nudge(hr, a), explanation: `${cap(a)}: ${b}.` }
            }),
          ]
        : []),
    ]
  })
}

/** name ↔ LaTeX formula. */
function formulas(topic: string, rows: Row[]): Gen[] {
  return ([1, 2, 3] as Level[]).flatMap(level => {
    const pool = rows.filter(r => (r[2] ?? 2) === level)
    if (pool.length < 2) return []
    return [
      g(level, topic, rng => {
        const [name, tex] = pick(rng, pool)
        return { topic, prompt: `Which expression is ${name}?`, correct: M(tex), wrong: take(rng, rows, r => r[1] === tex, 4).map(r => M(r[1])), hint: 'Recall its shape and the symbols involved.', explanation: `${cap(name)}: ${M(tex)}.` }
      }),
      g(level, topic, rng => {
        const [name, tex] = pick(rng, pool)
        return { topic, prompt: `Which law, quantity or result does this expression state? ${M(tex)}`, correct: name, wrong: take(rng, rows, r => r[0] === name, 5).map(r => r[0]), hint: 'Think about where you have seen it.', explanation: `${M(tex)} is ${name}.` }
      }),
    ]
  })
}

// ============================================================ PHYSICS
const PHYS_EQ: Row[] = [
  ['Newton’s second law', 'F = ma', 1], ['Newton’s law of gravitation', 'F = G\\dfrac{m_1 m_2}{r^2}', 1], ['kinetic energy', 'KE = \\tfrac12 mv^2', 1], ['Ohm’s law', 'V = IR', 1], ['mass–energy equivalence', 'E = mc^2', 1],
  ['momentum', 'p = mv', 1], ['Hooke’s law', 'F = -kx', 2], ['Coulomb’s law', 'F = k\\dfrac{q_1 q_2}{r^2}', 2], ['the ideal gas law', 'PV = nRT', 2], ['the wave speed relation', 'v = f\\lambda', 2],
  ['Snell’s law', 'n_1\\sin\\theta_1 = n_2\\sin\\theta_2', 2], ['the photon energy relation', 'E = hf', 2], ['the first law of thermodynamics', '\\Delta U = Q - W', 2], ['the lens equation', '\\dfrac1f = \\dfrac1{d_o} + \\dfrac1{d_i}', 2],
  ['electrical power', 'P = IV', 2], ['centripetal acceleration', 'a = \\dfrac{v^2}{r}', 2], ['the de Broglie wavelength', '\\lambda = \\dfrac{h}{p}', 3], ['the Heisenberg uncertainty principle', '\\Delta x\\,\\Delta p \\ge \\dfrac{\\hbar}{2}', 3],
  ['Faraday’s law of induction', '\\varepsilon = -\\dfrac{d\\Phi}{dt}', 3], ['Gauss’s law for electricity', '\\oint \\mathbf{E}\\cdot d\\mathbf{A} = \\dfrac{Q}{\\varepsilon_0}', 3], ['Ampère’s law (static)', '\\oint \\mathbf{B}\\cdot d\\mathbf{l} = \\mu_0 I', 3],
  ['the Lorentz force', 'F = q(\\mathbf{E} + \\mathbf{v}\\times\\mathbf{B})', 3], ['Bernoulli’s equation', 'P + \\tfrac12\\rho v^2 + \\rho g h = \\text{const}', 3], ['relativistic time dilation', '\\Delta t = \\gamma\\,\\Delta t_0', 3],
  ['the Carnot efficiency', '\\eta = 1 - \\dfrac{T_c}{T_h}', 3], ['angular momentum', 'L = I\\omega', 3], ['torque', '\\boldsymbol{\\tau} = \\mathbf{r}\\times\\mathbf{F}', 3],
]
const PHYSICISTS: Row[] = [
  ['Galileo Galilei', 'founding experimental mechanics and observing Jupiter’s moons', 1], ['Isaac Newton', 'the laws of motion and universal gravitation', 1], ['Albert Einstein', 'special and general relativity', 1],
  ['Michael Faraday', 'discovering electromagnetic induction', 2], ['James Clerk Maxwell', 'unifying electricity, magnetism and light in four equations', 2], ['Niels Bohr', 'a quantized model of the hydrogen atom', 2],
  ['Max Planck', 'proposing that energy is emitted in quanta', 2], ['Erwin Schrödinger', 'the wave equation of quantum mechanics', 2], ['Werner Heisenberg', 'the uncertainty principle', 2], ['Ernest Rutherford', 'showing atoms have a dense nucleus', 2],
  ['Marie Curie', 'pioneering research on radioactivity', 1], ['Heinrich Hertz', 'demonstrating the existence of radio waves', 3], ['Johannes Kepler', 'the laws of planetary motion', 2], ['Georg Ohm', 'the relation between voltage, current and resistance', 3],
  ['James Prescott Joule', 'the mechanical equivalent of heat', 3], ['Sadi Carnot', 'the theoretical limit of heat-engine efficiency', 3], ['Ludwig Boltzmann', 'statistical mechanics and the statistical meaning of entropy', 3],
  ['Paul Dirac', 'relativistic quantum theory and predicting antimatter', 3], ['Richard Feynman', 'quantum electrodynamics and Feynman diagrams', 2], ['Emmy Noether', 'linking symmetries to conservation laws', 3],
  ['Hans Christian Ørsted', 'discovering that electric currents create magnetic fields', 3], ['Christiaan Huygens', 'the wave theory of light and the pendulum clock', 3], ['Enrico Fermi', 'building the first nuclear reactor', 3], ['Nikola Tesla', 'alternating-current power systems', 2],
]
const PHENOMENA: Row[] = [
  ['Why is the daytime sky blue?', 'air molecules scatter short (blue) wavelengths more strongly (Rayleigh scattering)', 1], ['Why are sunsets red?', 'light travels through more atmosphere, scattering away the blue', 1],
  ['Why does ice float on water?', 'ice is less dense than liquid water because hydrogen bonds hold molecules in an open lattice', 1], ['Why do tides occur?', 'the Moon’s (and Sun’s) gravity pulls unequally across the Earth', 1],
  ['Why do satellites stay in orbit?', 'they are in continuous free fall with enough sideways speed to keep missing the Earth', 2], ['Why does metal feel colder than wood at the same temperature?', 'metal conducts heat away from your hand faster', 2],
  ['Why do microwaves heat food?', 'water molecules absorb microwave energy and rotate, which becomes heat', 2], ['Why does thunder arrive after lightning?', 'sound travels far slower than light', 1],
  ['Why does a skater spin faster when pulling in her arms?', 'angular momentum is conserved, so a smaller moment of inertia means a higher spin rate', 2], ['Why does a magnet lose its strength when heated strongly?', 'thermal motion disrupts the alignment of its magnetic domains (above the Curie temperature)', 3],
  ['Why do noise-canceling headphones work?', 'they emit sound waves out of phase with noise, causing destructive interference', 2], ['Why do galaxies appear redshifted?', 'the expansion of space stretches light on its way to us', 3],
  ['Why does a ball bounce lower each time?', 'some mechanical energy is converted to heat and sound at each bounce', 1], ['Why does an airplane wing generate lift?', 'it deflects air downward and creates a pressure difference between its surfaces', 2],
  ['Why does a superconductor levitate a magnet?', 'it expels magnetic fields (the Meissner effect) below its critical temperature', 3], ['Why does the Moon always show nearly the same face to Earth?', 'tidal locking has made its rotation period equal its orbital period', 3],
]
const physics: Gen[] = [
  ...formulas('Physics equations', PHYS_EQ),
  ...twoWay('Physicists', PHYSICISTS, a => `What is ${a} best known for?`, b => `Who is best known for ${b}?`, 'Recall the era and field.', 'Match the achievement to the scientist.'),
  ...twoWay('Everyday physics', PHENOMENA, a => a, b => `Which everyday question is answered by this explanation: ${b}?`, 'Think about the physical principle.', 'Match the principle to the phenomenon.'),
]

// ============================================================ CHEMISTRY
const COMPOUNDS: Row[] = [
  ['water', 'H₂O', 1], ['carbon dioxide', 'CO₂', 1], ['table salt (sodium chloride)', 'NaCl', 1], ['ammonia', 'NH₃', 1], ['methane', 'CH₄', 1], ['oxygen gas', 'O₂', 1], ['hydrochloric acid', 'HCl', 1],
  ['sulfuric acid', 'H₂SO₄', 2], ['nitric acid', 'HNO₃', 2], ['baking soda (sodium bicarbonate)', 'NaHCO₃', 2], ['lye (sodium hydroxide)', 'NaOH', 2], ['glucose', 'C₆H₁₂O₆', 2], ['ethanol', 'C₂H₅OH', 2],
  ['hydrogen peroxide', 'H₂O₂', 2], ['ozone', 'O₃', 2], ['chalk or limestone (calcium carbonate)', 'CaCO₃', 2], ['vinegar’s acid (acetic acid)', 'CH₃COOH', 2], ['propane', 'C₃H₈', 2], ['carbon monoxide', 'CO', 1],
  ['laughing gas (nitrous oxide)', 'N₂O', 3], ['table sugar (sucrose)', 'C₁₂H₂₂O₁₁', 3], ['Epsom salt (magnesium sulfate)', 'MgSO₄', 3], ['quartz (silicon dioxide)', 'SiO₂', 3], ['rust (iron(III) oxide)', 'Fe₂O₃', 3],
  ['slaked lime (calcium hydroxide)', 'Ca(OH)₂', 3], ['ammonium nitrate', 'NH₄NO₃', 3], ['benzene', 'C₆H₆', 3], ['potassium permanganate', 'KMnO₄', 3], ['acetone', 'C₃H₆O', 3],
]
const SHAPES: Row[] = [
  ['CO₂', 'linear', 1], ['H₂O', 'bent', 1], ['CH₄', 'tetrahedral', 1], ['NH₃', 'trigonal pyramidal', 2], ['BF₃', 'trigonal planar', 2], ['SO₂', 'bent', 2], ['CCl₄', 'tetrahedral', 2],
  ['HCl', 'linear', 1], ['SF₆', 'octahedral', 3], ['PCl₅', 'trigonal bipyramidal', 3], ['XeF₄', 'square planar', 3], ['ClF₃', 'T-shaped', 3], ['BeCl₂', 'linear', 2], ['O₃', 'bent', 2], ['PCl₃', 'trigonal pyramidal', 3],
]
const SHAPE_NAMES = ['linear', 'bent', 'trigonal planar', 'tetrahedral', 'trigonal pyramidal', 'octahedral', 'trigonal bipyramidal', 'square planar', 'T-shaped']
const CHEM_LAWS: Row[] = [
  ['Boyle’s law', 'at constant temperature, a gas’s pressure and volume are inversely proportional', 1], ['Charles’s law', 'at constant pressure, a gas’s volume is proportional to its absolute temperature', 2],
  ['Avogadro’s law', 'equal volumes of gases at the same temperature and pressure hold equal numbers of molecules', 2], ['Dalton’s law of partial pressures', 'the total pressure is the sum of each gas’s partial pressure', 2],
  ['Le Châtelier’s principle', 'a system at equilibrium shifts to counteract an imposed change', 1], ['Hess’s law', 'the total enthalpy change is the same regardless of the path', 2],
  ['Raoult’s law', 'a solution’s vapor pressure is proportional to the mole fraction of the solvent', 3], ['the law of definite proportions', 'a compound always contains the same elements in the same mass ratio', 2],
  ['Graham’s law', 'lighter gases effuse faster, with rate inversely proportional to the square root of molar mass', 3], ['Henry’s law', 'a gas’s solubility in a liquid is proportional to its partial pressure above it', 3],
  ['the Aufbau principle', 'electrons fill the lowest-energy available orbitals first', 2], ['the conservation of mass', 'matter is neither created nor destroyed in a chemical reaction', 1],
]
const CHEMISTS: Row[] = [
  ['Antoine Lavoisier', 'establishing the conservation of mass', 1], ['John Dalton', 'modern atomic theory', 1], ['Dmitri Mendeleev', 'the periodic table', 1], ['Marie Curie', 'discovering polonium and radium', 1], ['Ernest Rutherford', 'the nuclear model of the atom', 2],
  ['J. J. Thomson', 'discovering the electron', 2], ['Linus Pauling', 'the nature of the chemical bond and electronegativity', 2], ['Robert Boyle', 'the pressure–volume law for gases', 2], ['Fritz Haber', 'industrial ammonia synthesis', 3],
  ['Rosalind Franklin', 'X-ray diffraction images of DNA', 2], ['Svante Arrhenius', 'the ionization theory of acids and bases', 3], ['Henry Moseley', 'ordering the elements by atomic number', 3], ['Dorothy Hodgkin', 'crystal structures of penicillin and vitamin B12', 3],
  ['Friedrich Wöhler', 'synthesizing urea and undermining vitalism', 3], ['Alfred Nobel', 'inventing dynamite', 2],
]
const LAB: Row[] = [
  ['Distillation', 'separating liquids by their boiling points', 1], ['Chromatography', 'separating a mixture by how its components move through a medium', 1], ['Titration', 'finding a solution’s concentration by reacting it with a known one', 1],
  ['Spectrophotometry', 'measuring how much light a sample absorbs', 2], ['Mass spectrometry', 'measuring mass-to-charge ratios of ions to identify molecules', 2], ['NMR spectroscopy', 'probing molecular structure through nuclear spin', 2],
  ['Infrared spectroscopy', 'identifying functional groups by their bond vibrations', 2], ['Recrystallization', 'purifying a solid by dissolving it and letting crystals re-form', 2], ['X-ray crystallography', 'determining three-dimensional atomic structure from diffraction patterns', 3],
  ['Calorimetry', 'measuring the heat released or absorbed in a process', 2], ['Filtration', 'separating a solid from a liquid', 1],
]
const GROUPS: Row[] = [
  ['an alcohol', '–OH', 1], ['a carboxylic acid', '–COOH', 1], ['an amine', '–NH₂', 2], ['an aldehyde', '–CHO', 2], ['a ketone', 'C=O inside a carbon chain', 2], ['an ester', '–COO– (R–COO–R′)', 3],
  ['an ether', 'R–O–R′', 3], ['an amide', '–CONH₂', 3], ['an alkene', 'a C=C double bond', 2], ['an alkyne', 'a C≡C triple bond', 2], ['a thiol', '–SH', 3], ['a nitrile', '–C≡N', 3],
]
const chem: Gen[] = [
  ...twoWay('Compounds', COMPOUNDS, a => `What is the chemical formula of ${a}?`, b => `Which compound has the formula ${b}?`, 'Recall the elements and counts.', 'Match the formula to the substance.'),
  ...([1, 2, 3] as Level[]).map(level =>
    g(level, 'Molecular shapes', rng => {
      const pool = SHAPES.filter(s => (s[2] ?? 2) === level)
      const [mol, shape] = pick(rng, pool.length ? pool : SHAPES)
      return { topic: 'Molecular shapes', prompt: `What is the molecular shape of ${mol} (VSEPR theory)?`, correct: shape, wrong: SHAPE_NAMES.filter(s => s !== shape).slice(0, 6), hint: 'Count bonding pairs and lone pairs around the central atom.', explanation: `${mol} is ${shape}.` }
    }),
  ),
  ...twoWay('Chemistry laws', CHEM_LAWS, a => `What does ${a} state?`, b => `Which law says that ${b}?`, 'Recall the relationship between the variables.', 'Match the statement to the law.'),
  ...twoWay('Chemists', CHEMISTS, a => `What is ${a} best known for?`, b => `Who is best known for ${b}?`, 'Recall the era and discovery.', 'Match the achievement to the scientist.'),
  ...twoWay('Lab techniques', LAB, a => `What is ${a.toLowerCase()} used for?`, b => `Which laboratory technique is used for ${b}?`, 'Think about what the technique measures or separates.', 'Match the purpose to the technique.'),
  ...([1, 2, 3] as Level[]).flatMap(level => {
    const pool = GROUPS.filter(r => r[2] === level)
    if (pool.length < 3) return []
    return [
      g(level, 'Functional groups', rng => {
        const [name, struct] = pick(rng, pool)
        return { topic: 'Functional groups', prompt: `Which structural feature defines ${name}?`, correct: struct, wrong: take(rng, GROUPS, r => r[1] === struct, 5).map(r => r[1]), hint: 'Recall the characteristic atoms.', explanation: `${cap(name)} contains ${struct}.` }
      }),
      g(level, 'Functional groups', rng => {
        const [name, struct] = pick(rng, pool)
        return { topic: 'Functional groups', prompt: `The group ${struct} is characteristic of which class of compounds?`, correct: name, wrong: take(rng, GROUPS, r => r[0] === name, 5).map(r => r[0]), hint: 'Match the notation to the family.', explanation: `${struct} is found in ${name}.` }
      }),
    ]
  }),
]

// ============================================================ MATH
const FORMULAS: Row[] = [
  ['the Pythagorean theorem', 'a^2 + b^2 = c^2', 1], ['the area of a circle', 'A = \\pi r^2', 1], ['the circumference of a circle', 'C = 2\\pi r', 1], ['the slope between two points', 'm = \\dfrac{y_2 - y_1}{x_2 - x_1}', 1],
  ['the quadratic formula', 'x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}', 1], ['the distance formula', 'd = \\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2}', 2], ['the volume of a sphere', 'V = \\tfrac43\\pi r^3', 2],
  ['the Pythagorean identity', '\\sin^2\\theta + \\cos^2\\theta = 1', 2], ['the law of cosines', 'c^2 = a^2 + b^2 - 2ab\\cos C', 2], ['the law of sines', '\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B}', 2],
  ['the product rule', '(uv)\' = u\'v + uv\'', 2], ['the quotient rule', '\\left(\\dfrac uv\\right)\' = \\dfrac{u\'v - uv\'}{v^2}', 2], ['integration by parts', '\\int u\\,dv = uv - \\int v\\,du', 2],
  ['the sum of an infinite geometric series', '\\sum_{n=0}^{\\infty} ar^n = \\dfrac{a}{1-r}', 2], ['Euler’s formula', 'e^{i\\theta} = \\cos\\theta + i\\sin\\theta', 3], ['the double-angle formula for sine', '\\sin 2\\theta = 2\\sin\\theta\\cos\\theta', 3],
  ['the binomial theorem', '(x+y)^n = \\sum_{k=0}^{n}\\binom nk x^{n-k}y^k', 3], ['the fundamental theorem of calculus', '\\int_a^b f\'(x)\\,dx = f(b) - f(a)', 3], ['Bayes’ theorem', 'P(A\\mid B) = \\dfrac{P(B\\mid A)P(A)}{P(B)}', 3],
  ['a Taylor series about a', 'f(x) = \\sum_{n=0}^{\\infty}\\dfrac{f^{(n)}(a)}{n!}(x-a)^n', 3], ['the derivative of eˣ', '\\dfrac{d}{dx}e^x = e^x', 1], ['the derivative of sin x', '\\dfrac{d}{dx}\\sin x = \\cos x', 1],
]
const THEOREMS: Row[] = [
  ['the Pythagorean theorem', 'in a right triangle, the squares of the legs sum to the square of the hypotenuse', 1], ['the fundamental theorem of arithmetic', 'every integer greater than 1 factors uniquely into primes', 2],
  ['the fundamental theorem of algebra', 'every nonconstant polynomial has a root in the complex numbers', 2], ['the intermediate value theorem', 'a continuous function on an interval takes every value between its endpoint values', 2],
  ['the mean value theorem', 'somewhere between two points the instantaneous rate equals the average rate', 2], ['the pigeonhole principle', 'if more items are put into fewer boxes, some box holds at least two', 1],
  ['Euclid’s theorem on primes', 'there are infinitely many prime numbers', 2], ['Gödel’s incompleteness theorems', 'any consistent formal system rich enough for arithmetic has true statements it cannot prove', 3],
  ['Cantor’s diagonal argument', 'the real numbers cannot be listed: they are an uncountable infinity larger than the integers', 3], ['the four color theorem', 'any map can be colored with four colors so no neighbors match', 3],
  ['Fermat’s Last Theorem', 'no positive integers satisfy aⁿ + bⁿ = cⁿ for n greater than 2', 3], ['the central limit theorem', 'averages of many independent samples tend toward a normal distribution', 2],
  ['L’Hôpital’s rule', 'a limit of the form 0/0 or ∞/∞ can be found from the ratio of derivatives', 2], ['the triangle inequality', 'the direct path between two points is never longer than a detour', 1],
  ['Stokes’ theorem', 'the circulation around a surface’s boundary equals the flux of the curl through the surface', 3], ['the law of large numbers', 'sample averages converge to the expected value as samples grow', 2],
]
const MATHEMATICIANS: Row[] = [
  ['Euclid', 'the Elements, the foundation of axiomatic geometry', 1], ['Archimedes', 'the method of exhaustion and the principle of buoyancy', 2], ['Al-Khwarizmi', 'systematic algebra, from whose name the word “algorithm” derives', 2],
  ['Fibonacci', 'bringing Hindu–Arabic numerals to Europe and the famous sequence', 2], ['René Descartes', 'coordinate geometry', 1], ['Blaise Pascal', 'early probability theory and Pascal’s triangle', 2], ['Isaac Newton and Gottfried Leibniz', 'independently developing calculus', 1],
  ['Leonhard Euler', 'extraordinary output across analysis, number theory and graph theory', 2], ['Carl Friedrich Gauss', 'contributions to number theory, statistics and geometry', 2], ['Bernhard Riemann', 'Riemannian geometry and a famous conjecture about primes', 3],
  ['Georg Cantor', 'set theory and the hierarchy of infinities', 3], ['David Hilbert', 'a famous list of 23 problems posed in 1900', 3], ['Kurt Gödel', 'the incompleteness theorems', 3], ['Alan Turing', 'formalizing computation and breaking Enigma', 2],
  ['Srinivasa Ramanujan', 'astonishing results on infinite series from limited formal training', 3], ['Emmy Noether', 'abstract algebra and the link between symmetry and conservation laws', 3], ['Joseph Fourier', 'representing functions as sums of sines and cosines', 3],
  ['Claude Shannon', 'founding information theory', 3], ['John von Neumann', 'game theory and the stored-program computer architecture', 3], ['Pierre-Simon Laplace', 'the Laplace transform and celestial mechanics', 3],
]
const SYMBOLS: Row[] = [
  ['∇', 'the gradient (del) operator', 2], ['∂', 'a partial derivative', 2], ['∮', 'an integral around a closed loop', 3], ['Σ', 'a sum', 1], ['Π', 'a product', 2], ['∞', 'infinity', 1], ['∈', 'is an element of', 1],
  ['∀', 'for all', 2], ['∃', 'there exists', 2], ['⊂', 'is a subset of', 2], ['∪', 'set union', 1], ['∩', 'set intersection', 1], ['≈', 'is approximately equal to', 1], ['∝', 'is proportional to', 2],
  ['ℝ', 'the set of real numbers', 1], ['ℤ', 'the set of integers', 1], ['ℂ', 'the set of complex numbers', 2], ['∅', 'the empty set', 1], ['⇒', 'implies', 1], ['⇔', 'if and only if', 2], ['⊥', 'is perpendicular to', 1], ['∥', 'is parallel to', 1],
]
const math: Gen[] = [
  ...formulas('Key formulas', FORMULAS),
  ...twoWay('Theorems', THEOREMS, a => `What does ${a.toLowerCase().startsWith('the ') ? a : a} say?`, b => `Which theorem or principle says that ${b}?`, 'Recall the statement in plain words.', 'Match the statement to its name.'),
  ...twoWay('Mathematicians', MATHEMATICIANS, a => `What is ${a} best known for?`, b => `Who is best known for ${b}?`, 'Recall the era.', 'Match the achievement to the mathematician.'),
  ...twoWay('Notation', SYMBOLS, a => `What does the symbol “${a}” mean in mathematics?`, b => `Which symbol means ${b}?`, 'Recall the notation.', 'Match the meaning to the symbol.'),
]

export const conceptGens: Record<'math' | 'physics' | 'chem', Gen[]> = { math, physics, chem }
