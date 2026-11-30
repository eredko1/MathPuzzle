import { lesson } from '../types'

export const moreStemLessons = [
  lesson({
    id: 'math-vectors', subject: 'math', title: 'Vectors, dot products and cross products', level: 2, minutes: 3,
    summary: 'Direction plus size, and the two ways of multiplying vectors.',
    body: `A **vector** has both a **magnitude** (length) and a **direction**: velocity, force and displacement are vectors; mass and temperature are plain numbers (**scalars**).

## Adding and scaling
Add vectors tip to tail; add components one by one. Multiplying by a number stretches or flips the arrow.

## The dot product: "how much do they agree?"
$$\\mathbf{a}\\cdot\\mathbf{b} = |\\mathbf{a}||\\mathbf{b}|\\cos\\theta$$

- The result is a **number**.
- It is **zero** when the vectors are **perpendicular**, positive when they point roughly the same way, negative when roughly opposite.
- Use it for **projections** (how much of a force acts along a ramp) and for **work**: $W = \\mathbf{F}\\cdot\\mathbf{d}$.

## The cross product: "what is perpendicular to both?"
$$|\\mathbf{a}\\times\\mathbf{b}| = |\\mathbf{a}||\\mathbf{b}|\\sin\\theta$$

- The result is a **vector** perpendicular to both, whose direction follows the **right-hand rule**.
- Its length is the **area of the parallelogram** the two vectors span.
- It is **zero** for parallel vectors, and $\\mathbf{a}\\times\\mathbf{b} = -\\mathbf{b}\\times\\mathbf{a}$.
- Use it for **torque** ($\\boldsymbol\\tau = \\mathbf{r}\\times\\mathbf{F}$), magnetic force ($\\mathbf{F} = q\\mathbf{v}\\times\\mathbf{B}$) and surface normals.

! Dot product tests perpendicularity; cross product measures how far from parallel.

## Gradient, in one line
The **gradient** $\\nabla f$ points in the direction of steepest increase of a function and is perpendicular to its level curves. Machine learning is mostly "walk downhill along the negative gradient."`,
    quiz: [
      ['Vectors lesson', 2, 'The dot product of two perpendicular vectors is', 'zero', ['one', 'the product of their lengths', 'undefined'], 'cos 90° = 0.', 'The dot product measures alignment.'],
      ['Vectors lesson', 2, 'The cross product of two vectors is', 'a vector perpendicular to both', ['a single number measuring their alignment', 'a vector parallel to the longer one', 'always zero for vectors in a plane'], 'Right-hand rule.', 'Its length is the area of the parallelogram they span.'],
      ['Vectors lesson', 2, 'Torque is computed as', 'the cross product of position and force', ['the dot product of position and force vectors', 'the sum of position and force', 'the gradient of the force field'], 'r × F.', 'It points along the axis of rotation.'],
      ['Vectors lesson', 2, 'The gradient of a function points', 'in the direction of steepest increase', ['along the level curve', 'toward the nearest minimum', 'in the direction of zero change'], 'Uphill.', 'It is perpendicular to the level curves.'],
      ['Vectors lesson', 3, 'A force of (10, 5) N moves a block by (4, 0) m. The work done is', '40 J', ['50 J', '20 J', '0 J'], 'Dot product of force and displacement.', 'W = 10×4 + 5×0 = 40 J. Only the force component along the motion does work.'],
    ],
  }),
  lesson({
    id: 'math-series', subject: 'math', title: 'Sequences, series and convergence', level: 3, minutes: 3,
    summary: 'When does an infinite sum settle down? Geometric series, p-series and the tests to remember.',
    body: `An **infinite series** adds endless terms. Surprisingly, some add to a finite number.

## Geometric series
$$a + ar + ar^2 + \\cdots = \\frac{a}{1-r}\\quad\\text{when }|r|<1$$

It converges only if the ratio's size is less than 1. Half + quarter + eighth + ... = 1.

## The first thing to check
If the terms **don't shrink to zero**, the series **diverges**. (The converse is false: terms shrinking to zero does not guarantee convergence.)

! The harmonic series $1 + \\tfrac12 + \\tfrac13 + \\cdots$ has terms going to zero, yet it **diverges**, though extremely slowly.

## Tests to remember
- **p-series** $\\sum 1/n^p$: converges if $p>1$, diverges if $p\\le 1$.
- **Ratio test:** look at $|a_{n+1}/a_n|$ in the limit. Less than 1: converges; more than 1: diverges. Great for factorials and exponentials.
- **Comparison test:** a series smaller than a convergent one converges; larger than a divergent one diverges.
- **Alternating series test:** if terms alternate in sign and shrink to zero, it converges.
- **Absolute vs. conditional:** if $\\sum|a_n|$ converges the series is *absolutely* convergent. The alternating harmonic series converges only *conditionally*.

## Power series and Taylor series
A **power series** $\\sum c_n (x-a)^n$ converges within a **radius of convergence**. A **Taylor series** rebuilds a function from its derivatives at a point:

$$e^x = 1 + x + \\frac{x^2}{2!} + \\frac{x^3}{3!} + \\cdots$$

Near a point, the first few terms are a great approximation. That is how calculators compute sines and exponentials.`,
    quiz: [
      ['Series lesson', 3, 'A geometric series converges when', 'the ratio’s absolute value is less than 1', ['the ratio is greater than 1', 'the first term is small enough, whatever the ratio', 'the ratio is negative'], '|r| < 1.', 'The sum is a/(1 − r).'],
      ['Series lesson', 3, 'The harmonic series 1 + 1/2 + 1/3 + … is', 'divergent, though its terms shrink to zero', ['convergent to a sum near 2', 'convergent to a sum near e', 'convergent, since its terms vanish'], 'A p-series with p = 1.', 'Terms go to zero but too slowly. The sum grows without bound, like ln n.'],
      ['Series lesson', 3, 'The series of 1/n² converges because it is a p-series with', 'p greater than 1', ['p less than 1', 'p equal to 1', 'alternating signs'], 'p = 2.', 'p-series converge exactly when p > 1.'],
      ['Series lesson', 3, 'The ratio test is especially handy for series containing', 'factorials or exponentials', ['only square roots of n', 'only logarithms of n', 'only constant terms'], 'Ratios cancel nicely.', 'It compares successive terms.'],
      ['Series lesson', 3, 'The series $1 + \\tfrac{1}{3} + \\tfrac{1}{9} + \\tfrac{1}{27} + \\cdots$ sums to', '$\\tfrac{3}{2}$', ['$\\tfrac{4}{3}$', '$2$', 'infinity'], 'a/(1 − r) with r = 1/3.', '$1 \\div (1 - \\tfrac13) = 1 \\div \\tfrac23 = \\tfrac32$.'],
    ],
  }),
  lesson({
    id: 'math-diffeq', subject: 'math', title: 'Differential equations: modeling change', level: 3, minutes: 4,
    summary: 'Growth, decay, oscillation and damping: the equations behind physics, biology and engineering.',
    body: `A **differential equation** relates a quantity to its own rate of change. Whenever "how fast it changes depends on how much there is," you get one.

## Exponential growth and decay
$$\\frac{dy}{dt} = ky \\quad\\Longrightarrow\\quad y = y_0 e^{kt}$$

$k>0$: growth (populations, compound interest). $k<0$: decay (radioactivity, cooling toward room temperature, drug clearance). The **half-life** is the time to halve, independent of the starting amount.

## Separable equations
If you can move all the $y$'s to one side and all the $x$'s to the other, integrate both sides.

## The spring-mass-damper
$$m\\ddot{x} + c\\dot{x} + kx = 0$$

The behavior depends on how much damping there is:
- **Underdamped:** oscillates with shrinking amplitude (a car bouncing a few times).
- **Critically damped:** returns to rest as fast as possible without overshoot (a good door closer).
- **Overdamped:** slow, sluggish return.
- **No damping:** oscillation forever at the natural frequency $\\omega_0=\\sqrt{k/m}$.

! The same equation describes an RLC circuit and a car's suspension. Mass-inductance, damper-resistor, spring-capacitor.

## Solutions are exponentials
Try $x = e^{rt}$. You get the **characteristic equation**; its roots tell you everything: real negative roots mean decay, complex roots mean oscillation, a positive real part means the solution **blows up**.

## Why it matters
Control systems, population dynamics, epidemics, heat flow and finance are all differential equations. Most real ones can't be solved by hand, so engineers simulate them numerically.`,
    quiz: [
      ['Differential equations lesson', 3, 'The equation dy/dt = ky has solutions that are', 'exponential in time', ['linear in time', 'sinusoidal in time, like a swinging pendulum', 'constant in time'], 'Rate proportional to amount.', 'y = y₀eᵏᵗ.'],
      ['Differential equations lesson', 3, 'A critically damped system', 'returns to rest fastest without overshooting', ['oscillates forever at one frequency', 'never returns to equilibrium', 'grows without bound'], 'The sweet spot for a door closer.', 'It sits between underdamped and overdamped.'],
      ['Differential equations lesson', 3, 'Characteristic roots that are complex with negative real part give', 'decaying oscillations', ['pure exponential growth', 'steady motion forever', 'a straight line'], 'The imaginary part is the frequency.', 'The real part sets the decay.'],
      ['Differential equations lesson', 3, 'A radioactive substance’s half-life', 'is the same however much you start with', ['doubles with each half-life that passes', 'grows with the size of the sample', 'shrinks as the sample ages'], 'Exponential decay.', 'Each half-life halves what remains.'],
      ['Differential equations lesson', 3, 'A system has characteristic roots +0.5 and −2. Over time its solution', 'blows up, because of the positive root', ['decays, because the larger root is negative', 'oscillates, because the roots differ', 'settles, because the roots average negative'], 'Any one growing mode wins in the end.', 'The term e^(0.5t) grows without limit and dominates the decaying one.'],
    ],
  }),
  lesson({
    id: 'phys-waves', subject: 'physics', title: 'Waves, sound and light', level: 1, minutes: 4,
    summary: 'Wavelength, frequency, interference, the Doppler effect and what makes a lens work.',
    body: `A **wave** carries energy without carrying matter. Ripples move across a pond but the water mostly bobs up and down.

## Anatomy
- **Wavelength** $\\lambda$: distance between crests. **Frequency** $f$: crests per second. **Speed:** $v = f\\lambda$.
- **Amplitude**: the height, which sets the energy (loudness for sound, brightness for light).
- **Transverse** waves (light, ropes) wiggle across the direction of travel; **longitudinal** waves (sound) compress and stretch along it.

## What waves do
- **Reflection:** bouncing back (echoes, mirrors).
- **Refraction:** bending when the speed changes, such as light entering glass or water. This is how lenses focus light.
- **Diffraction:** spreading around edges and through gaps.
- **Interference:** waves add. Crest meets crest: **constructive**; crest meets trough: **destructive**. Noise-canceling headphones use destructive interference on purpose.

! Sound needs a medium and cannot travel through a vacuum; light needs none.

## Sound
Pitch comes from frequency, loudness from amplitude. Sound moves faster in solids than liquids than air. The **Doppler effect**: a source moving toward you sounds higher-pitched; moving away, lower. Light shows a related shift for moving sources, though distant galaxies look redder mostly because space itself expands, which is not a simple Doppler effect.

## Light
Light is an electromagnetic wave. In order of increasing frequency: radio, microwaves, infrared, visible (red to violet), ultraviolet, X-rays, gamma rays. **Polarization**, which sunglasses use to cut glare, is evidence that light is transverse.

## Lenses and mirrors
A **converging** lens (convex) focuses parallel light to a point: magnifiers, cameras, your eye's lens. A **diverging** lens (concave) spreads it: used to correct nearsightedness.`,
    quiz: [
      ['Waves lesson', 1, 'Noise-canceling headphones rely on', 'destructive interference', ['constructive interference', 'diffraction around the ear', 'the Doppler effect'], 'Crest meets trough.', 'A mirror-image wave cancels the noise.'],
      ['Waves lesson', 1, 'Sound waves are', 'longitudinal and need a medium', ['transverse and need no medium', 'electromagnetic and need no medium', 'longitudinal and cross a vacuum'], 'Compressions and rarefactions.', 'No air, no sound.'],
      ['Waves lesson', 1, 'An ambulance siren sounds higher in pitch while it', 'approaches you', ['moves away from you', 'stands still beside you', 'passes through a tunnel'], 'Doppler effect.', 'Waves are compressed in front of a moving source.'],
      ['Waves lesson', 1, 'Which has the highest frequency?', 'gamma rays', ['radio waves', 'visible light', 'microwaves'], 'The most energetic photons.', 'Order: radio, microwave, IR, visible, UV, X-ray, gamma.'],
      ['Waves lesson', 3, 'A 440 Hz note travels at 340 m/s. Its wavelength is closest to', '0.77 m', ['1.3 m', '0.39 m', '150 m'], 'λ = v/f.', '340 ÷ 440 ≈ 0.77 m. Multiplying by f instead gives the wrong 150,000.'],
    ],
  }),
  lesson({
    id: 'chem-organic', subject: 'chem', title: 'Organic chemistry: the chemistry of carbon', level: 2, minutes: 4,
    summary: 'Why carbon is special, hydrocarbons, functional groups, isomers and a few key reactions.',
    body: `**Organic chemistry** studies compounds built on carbon. Carbon forms **four bonds**, bonds strongly to itself and to H, O, N and halogens, and builds chains, rings and branches. That versatility gives millions of compounds, and all of life.

## Hydrocarbons
- **Alkanes:** single bonds only (methane, ethane, propane). "Saturated."
- **Alkenes:** at least one C=C double bond (ethene). **Alkynes:** a C≡C triple bond (ethyne).
- **Aromatics:** ring structures with delocalized electrons, like **benzene**, unusually stable.

Names come from chain length: meth-, eth-, prop-, but-, pent-, hex-... (1 to 6 carbons).

## Functional groups decide behavior
- **Alcohol** (–OH): ethanol. Polar, hydrogen-bonds.
- **Carboxylic acid** (–COOH): acetic acid in vinegar. Weakly acidic.
- **Amine** (–NH₂): basic; found in amino acids.
- **Ester** (–COO–): fruity smells and fats.
- **Aldehyde / ketone** (C=O): formaldehyde, acetone.
- **Ether** (C–O–C): diethyl ether.
- **Amide**: the linkage that holds proteins together.

! A molecule's reactivity and properties come mostly from its functional group, not its carbon backbone.

## Isomers
Same formula, different structure, different properties. Butane and isobutane share C₄H₁₀ but boil at different temperatures.

## Reactions you will meet
- **Combustion:** hydrocarbon + oxygen gives CO₂ and water, releasing energy.
- **Addition:** across a double bond (making margarine by adding H₂ to unsaturated oils).
- **Substitution:** swapping one group for another.
- **Esterification:** acid + alcohol gives ester + water.
- **Polymerization:** monomers link into long chains: polyethylene, nylon, DNA and proteins are all polymers.`,
    quiz: [
      ['Organic lesson', 2, 'How many bonds does a carbon atom normally form?', 'four', ['two', 'three', 'six'], 'Group 14.', 'That tetravalence is why carbon builds such large molecules.'],
      ['Organic lesson', 2, 'The functional group –COOH is a', 'carboxylic acid', ['alcohol', 'amine, the –NH₂ group in amino acids', 'ketone'], 'Found in vinegar.', 'It donates H⁺ weakly.'],
      ['Organic lesson', 2, 'Isomers are molecules that', 'share a formula but differ in structure', ['differ in formula but share a structure', 'contain no carbon at all', 'always have identical properties'], 'Same atoms, different arrangement.', 'Butane and isobutane are both C₄H₁₀ yet boil at different temperatures.'],
      ['Organic lesson', 2, 'Adding hydrogen across a C=C double bond is', 'an addition reaction', ['a combustion reaction', 'a substitution reaction', 'an esterification reaction'], 'Unsaturated becomes saturated.', 'It is how liquid oils are hardened.'],
      ['Organic lesson', 3, 'Burning propane, C₃H₈, with enough oxygen balances as C₃H₈ + ? O₂ → 3 CO₂ + 4 H₂O. The number of O₂ is', '5', ['3', '4', '7'], 'Count oxygen atoms on the right.', '3 × 2 + 4 = 10 oxygen atoms, so 5 O₂.'],
    ],
  }),
  lesson({
    id: 'chem-energy', subject: 'chem', title: 'Energy in chemical reactions', level: 2, minutes: 3,
    summary: 'Bond breaking and making, exothermic vs. endothermic, activation energy and entropy.',
    body: `Every reaction breaks some bonds and makes others.

- **Breaking** bonds **costs** energy. **Making** bonds **releases** energy.
- If more energy is released making bonds than was spent breaking them, the reaction is **exothermic**: heat flows out (combustion, hand warmers). If more is spent than released, it is **endothermic**: it absorbs heat (instant cold packs, photosynthesis).

## Enthalpy
The heat change at constant pressure is the **enthalpy change**, $\\Delta H$: negative for exothermic, positive for endothermic. **Hess's law** says the total $\\Delta H$ of a reaction is the same whether it happens in one step or several, which lets chemists add known reactions to get unknown ones.

## Activation energy and catalysts
Even favorable reactions need a push over an **energy barrier**, the **activation energy**. That is why a match must be struck and why fuels don't burst into flame by themselves.

! A **catalyst** lowers the barrier, so the reaction goes faster, but doesn't change $\\Delta H$ or the final equilibrium.

## Temperature and rate
Raising the temperature makes more collisions energetic enough to react, so rates climb steeply: a rule of thumb is that many reactions roughly double in rate for every 10 °C rise.

## Spontaneity: enthalpy and entropy
Reactions tend to favor **lower energy** and **higher entropy** (more disorder). **Gibbs free energy** combines them:

$$\\Delta G = \\Delta H - T\\Delta S$$

A reaction is spontaneous when $\\Delta G < 0$. An endothermic reaction can still be spontaneous if entropy increases enough, especially at high temperature (ice melting above 0 °C). Spontaneous does not mean fast: diamond turning into graphite is spontaneous but takes geological time.`,
    quiz: [
      ['Reaction energy lesson', 2, 'An exothermic reaction', 'releases heat to the surroundings', ['absorbs heat from the surroundings', 'shows no energy change at all', 'needs no activation energy'], 'Think of a hand warmer.', 'ΔH is negative.'],
      ['Reaction energy lesson', 2, 'A catalyst works by', 'lowering the activation energy', ['raising the temperature', 'making ΔH more negative', 'shifting the equilibrium'], 'It provides an easier path.', 'It speeds both directions equally.'],
      ['Reaction energy lesson', 2, 'A reaction is spontaneous when', 'ΔG is negative', ['ΔG is positive', 'ΔH is zero', 'the reaction is fast'], 'ΔG = ΔH − TΔS.', 'Spontaneous does not mean fast.'],
      ['Reaction energy lesson', 2, 'Hess’s law says the total enthalpy change of a reaction', 'is the same whatever route it takes', ['depends on which catalyst is used', 'depends on how many steps the route has', 'is always zero overall'], 'Enthalpy is a state function.', 'Chemists add known reactions to get unknown ones.'],
      ['Reaction energy lesson', 3, 'A reaction has ΔH = +10 kJ/mol and ΔS = +50 J/(mol·K). It becomes spontaneous above about', '200 K', ['20 K', '500 K', '0 K'], 'Set ΔG = 0 and solve for T.', 'T = ΔH/ΔS = 10,000 ÷ 50 = 200 K. Mind the kJ versus J.'],
    ],
  }),
  lesson({
    id: 'bio-cell-energy', subject: 'bio', title: 'Cells and energy: photosynthesis and respiration', level: 1, minutes: 3,
    summary: 'How the Sun’s energy ends up as ATP, and why plants and animals are two halves of one cycle.',
    body: `Every living cell needs a steady supply of energy, and the currency is **ATP**.

## Photosynthesis
In the **chloroplasts** of plants and algae, light energy is turned into chemical energy:

$$6\\,\\text{CO}_2 + 6\\,\\text{H}_2\\text{O} + \\text{light} \\to \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\,\\text{O}_2$$

- **Light reactions** (thylakoid membranes): chlorophyll absorbs light, splits water, **releases oxygen** and makes ATP and NADPH.
- **Calvin cycle** (stroma): uses that ATP and NADPH to fix CO₂ into sugar.
- Chlorophyll absorbs red and blue light and reflects green, so leaves look green.

## Cellular respiration
In the **mitochondria**, cells extract energy from glucose using oxygen:

$$\\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\,\\text{O}_2 \\to 6\\,\\text{CO}_2 + 6\\,\\text{H}_2\\text{O} + \\text{ATP}$$

1. **Glycolysis** (cytoplasm): glucose splits into pyruvate, a small ATP gain, no oxygen needed.
2. **Krebs cycle** (mitochondrial matrix): strips electrons off carbon, releasing CO₂.
3. **Electron transport chain** (inner membrane): uses those electrons and oxygen to make most of the ATP (about 30 to 32 per glucose). Oxygen is the final electron acceptor.

Without oxygen, cells use **fermentation**: a quick, low-yield backup (lactic acid in muscles, alcohol in yeast).

! Photosynthesis and respiration are nearly mirror images: the products of one are the inputs of the other.

## The bigger picture
Almost all ecosystems run on photosynthesis. Energy flows one way through food chains (with only about 10% passing to the next level) while matter, such as carbon, cycles.`,
    quiz: [
      ['Cell energy lesson', 1, 'Most ATP in cellular respiration is made in the', 'electron transport chain', ['Calvin cycle in the chloroplast stroma', 'cell nucleus', 'glycolysis, in the cytoplasm'], 'Inner mitochondrial membrane.', 'Oxygen is the final electron acceptor.'],
      ['Cell energy lesson', 1, 'The oxygen released during photosynthesis comes from', 'water', ['carbon dioxide', 'glucose', 'chlorophyll'], 'The light reactions split it.', 'CO₂ ends up in sugar, not O₂.'],
      ['Cell energy lesson', 1, 'Without oxygen, muscle cells keep making a little ATP from glycolysis by following it with', 'fermentation', ['the Calvin cycle', 'the Krebs cycle', 'the light reactions'], 'It recycles the carrier glycolysis needs.', 'Fermentation regenerates NAD⁺ so glycolysis can continue; lactic acid builds up in tired muscles.'],
      ['Cell energy lesson', 1, 'Leaves look green because chlorophyll', 'reflects green light and absorbs red and blue', ['absorbs green light and reflects red and blue instead', 'makes a green sugar', 'glows green under light'], 'Color is what is not absorbed.', 'Green is reflected.'],
      ['Cell energy lesson', 3, 'Aerobic respiration yields about 30 ATP per glucose; fermentation yields 2. A sprinter’s muscles use fermentation briefly because it', 'makes ATP quickly without needing oxygen delivery', ['makes more ATP from each glucose', 'wastes less of the glucose energy', 'avoids the need for glycolysis'], 'Speed against yield.', 'Fermentation gives about 15 times less ATP per glucose, but it works the moment demand spikes.'],
    ],
  }),
  lesson({
    id: 'bio-genetics', subject: 'bio', title: 'Genetics: from Mendel to CRISPR', level: 2, minutes: 4,
    summary: 'Alleles, dominance, inheritance patterns, and how we now edit genes.',
    body: `**Gregor Mendel** crossed pea plants in the 1860s and found that heredity is carried by discrete units: what we now call **genes**.

## Vocabulary
- **Allele:** a version of a gene. You inherit one from each parent.
- **Genotype:** the alleles you carry (**homozygous** AA or aa, **heterozygous** Aa). **Phenotype:** the trait you show.
- **Dominant** alleles mask **recessive** ones in heterozygotes.

## Mendel's laws
- **Segregation:** the two alleles for a gene separate when gametes form.
- **Independent assortment:** genes on different chromosomes are inherited independently (so a dihybrid cross gives the classic **9:3:3:1** ratio).

A **Punnett square** predicts the odds. Aa × Aa gives about **3 dominant : 1 recessive** in the offspring (1 AA : 2 Aa : 1 aa).

## Beyond simple dominance
- **Incomplete dominance:** a blend (red × white gives pink).
- **Codominance:** both show (AB blood type).
- **Sex-linked traits:** genes on the X chromosome, so males (XY) show recessive X-linked conditions like red-green color blindness more often.
- **Polygenic traits:** many genes, plus environment, shape height and skin color.

! Genes are not destiny: environment and chance shape how traits show up.

## Molecular genetics today
- **DNA sequencing** reads genomes; the Human Genome Project announced a working draft in 2000 and 2001 and declared the sequence essentially complete in 2003.
- **PCR** copies tiny DNA samples; **gel electrophoresis** sorts fragments by size, as in DNA fingerprinting.
- **CRISPR–Cas9** uses a guide RNA to lead an enzyme to a precise DNA spot and cut it, allowing targeted edits. It is already used in therapies (for example, sickle-cell disease) and raises serious ethical questions about editing embryos.`,
    quiz: [
      ['Genetics lesson', 2, 'A cross of two heterozygotes (Aa × Aa) gives a phenotype ratio of about', '3 dominant : 1 recessive', ['1 dominant : 1 recessive', '1 : 2 : 1 across phenotypes', '9 : 3 : 3 : 1'], 'Punnett square.', 'Genotypes split 1 AA : 2 Aa : 1 aa; AA and Aa look dominant.'],
      ['Genetics lesson', 2, 'A heterozygous individual has', 'two different alleles of a gene', ['two identical alleles of a gene', 'no copy of the gene at all', 'three alleles of a gene'], 'Aa.', 'The dominant allele determines the phenotype.'],
      ['Genetics lesson', 2, 'Red-green color blindness is commoner in males because the gene is', 'on the X chromosome', ['on the Y chromosome', 'in mitochondrial DNA', 'a dominant allele'], 'Males have one X.', 'A single recessive allele shows in XY individuals.'],
      ['Genetics lesson', 2, 'CRISPR–Cas9 lets scientists', 'cut DNA at a targeted spot', ['read the proteins in a cell', 'grow new cells from nothing', 'sort DNA fragments by size'], 'Guide RNA plus enzyme.', 'This enables precise gene edits. Sorting fragments is gel electrophoresis.'],
      ['Genetics lesson', 3, 'Two healthy parents are both carriers (Cc) for a recessive disease. A healthy child of theirs is a carrier with probability', '2/3', ['1/2', '1/4', '3/4'], 'Remove the affected cc outcome first.', 'Of the four equal outcomes CC, Cc, Cc, cc, three are healthy and two of those are Cc: 2/3.'],
    ],
  }),
  lesson({
    id: 'cs-recursion', subject: 'cs', title: 'Recursion: functions that call themselves', level: 2, minutes: 3,
    summary: 'Base case, recursive case, the call stack, and when recursion beats loops.',
    body: `A **recursive** function solves a problem by solving a smaller version of the same problem.

\`\`\`c
int factorial(int n) {
    if (n <= 1) return 1;        // base case
    return n * factorial(n - 1); // recursive case
}
\`\`\`

## Two required parts
1. **Base case:** a version simple enough to answer directly. Without it the function never stops.
2. **Recursive case:** reduce the problem and call yourself, getting **closer to the base case** every time.

! Missing or unreachable base case means infinite recursion and a **stack overflow**.

## The call stack
Each call gets its own frame holding its variables. Calls pile up until the base case returns, then results unwind back. For \`factorial(4)\` the stack goes 4 → 3 → 2 → 1 and unwinds with 1, 2, 6, 24.

## Classic examples
- **Factorial** and **Fibonacci**. The naive Fibonacci recomputes the same values over and over, so it takes exponential time. Remembering results (**memoization**) fixes that.
- **Binary search**: check the middle, then recurse on half.
- **Merge sort**: split, sort each half recursively, merge.
- **Tree traversal** and **directory walking**: structures that contain smaller copies of themselves are naturally recursive.
- **Towers of Hanoi**: moving $n$ disks takes $2^n-1$ moves.

## Recursion vs. loops
Anything recursive can be written as a loop (sometimes with your own stack). Recursion reads better for trees and divide-and-conquer; loops are cheaper for simple repetition because they use no extra stack.`,
    quiz: [
      ['Recursion lesson', 2, 'Every correct recursive function needs', 'a base case that stops the recursion', ['a global counter that tracks the depth of the calls', 'a loop wrapped around the call', 'at least two parameters'], 'Where does it end?', 'Otherwise it recurses forever.'],
      ['Recursion lesson', 2, 'Infinite recursion typically ends in', 'a stack overflow', ['a faster program', 'a compile warning only', 'an empty result'], 'Frames keep piling up.', 'The call stack runs out of memory.'],
      ['Recursion lesson', 2, 'For factorial(n), the recursive case works by calling', 'factorial(n - 1)', ['factorial(n)', 'factorial(n + 1)', 'factorial(0) once'], 'It must approach the base case.', 'n! = n × (n − 1)!'],
      ['Recursion lesson', 2, 'Naive recursive Fibonacci is slow because it', 'recomputes the same subproblems over and over', ['uses too many local variables in every call frame', 'has no base case to stop it', 'loops forever on large n'], 'Memoization fixes this.', 'The work grows exponentially.'],
      ['Recursion lesson', 3, 'Towers of Hanoi needs $2^n - 1$ moves. Adding one disk to a 10-disk puzzle roughly', 'doubles the moves', ['adds one move', 'adds ten moves', 'squares the moves'], 'Compare $2^{n+1}-1$ with $2^n-1$.', '1,023 moves become 2,047, which is $2 \\times 1023 + 1$.'],
    ],
  }),
  lesson({
    id: 'cs-internet', subject: 'cs', title: 'How the internet works', level: 1, minutes: 3,
    summary: 'IP addresses, packets, DNS, HTTP and HTTPS, in plain language.',
    body: `The internet is a global network of networks that agree on shared rules (**protocols**).

## Packets and addresses
Data is cut into small **packets**, each stamped with the sender and receiver's **IP address**. Routers pass packets hop by hop toward the destination, and the pieces may take different paths and are reassembled at the end. That design is why the internet survives broken links.

- **IPv4** addresses look like 192.168.0.1 (about 4.3 billion exist, and they ran short); **IPv6** has a vastly larger space.

## Layers
- **TCP** makes delivery **reliable**: numbering packets, resending lost ones, putting them in order. **UDP** is faster but with no guarantees, so it suits video calls and games.
- **HTTP** is the language browsers and servers use to request and send web pages.

## Names to numbers: DNS
People remember names; computers use numbers. **DNS** (the Domain Name System) is the internet's phone book: it turns \`example.com\` into an IP address.

## What happens when you open a web page
1. Your browser asks DNS for the server's IP address.
2. It opens a TCP connection and, for secure sites, sets up **TLS** encryption.
3. It sends an HTTP request; the server replies with HTML, CSS and JavaScript.
4. The browser renders the page, fetching images and scripts as needed.

! **HTTPS** means HTTP over TLS: the connection is encrypted and the server is verified, so eavesdroppers on the same Wi-Fi can't read it.

## Other ideas
- **Wi-Fi** is just the last wireless hop to your router; most data crosses **fiber** cables, including undersea ones.
- **The cloud** means someone else's data centers.
- A **firewall** filters traffic; a **VPN** tunnels your traffic through another server.`,
    quiz: [
      ['Internet lesson', 1, 'DNS is best described as', 'a system turning domain names into IP addresses', ['an encryption protocol for web traffic', 'a type of cable under the ocean', 'a way of rendering web pages'], 'The internet’s phone book.', 'example.com becomes a number.'],
      ['Internet lesson', 1, 'Data on the internet travels as', 'small packets reassembled at the destination', ['one continuous stream along a single fixed path to the server', 'radio signals bounced off satellites', 'compressed images sent whole'], 'Routers forward each piece.', 'That makes the network robust.'],
      ['Internet lesson', 1, 'Compared with UDP, TCP', 'guarantees reliable, ordered delivery', ['is faster because it skips the delivery checks', 'cannot resend lost data', 'is meant only for email'], 'Retransmits lost packets.', 'UDP suits video calls and games.'],
      ['Internet lesson', 1, 'HTTPS differs from HTTP because it', 'encrypts the connection and verifies the server', ['always loads pages faster because it compresses them', 'needs no server to respond', 'works only while offline'], 'The S is for secure.', 'It uses TLS.'],
      ['Internet lesson', 3, 'A video call stutters when a packet is lost. A game or call tolerates the occasional gap, so it typically prefers', 'UDP, accepting an occasional gap over a delay', ['TCP, resending until every lost packet finally arrives', 'DNS, so the names resolve faster', 'HTTPS, so the packets arrive in order'], 'Late data is useless in real time.', 'Retransmitting an old packet would arrive too late to matter; UDP simply moves on.'],
    ],
  }),
  lesson({
    id: 'mat-polymers', subject: 'materials', title: 'Polymers, ceramics and composites', level: 1, minutes: 4,
    summary: 'The three big families beyond metals, and why combining them is so powerful.',
    body: `Besides metals, engineers choose from three big families.

## Polymers: long chains
A **polymer** is a long chain of repeating units (**monomers**). Properties depend on chain length, branching and how chains are linked.
- **Thermoplastics** (polyethylene, PVC, polystyrene, nylon): chains are separate; heat softens them so they can be **remelted and recycled**.
- **Thermosets** (epoxy, vulcanized rubber, Bakelite): chains are **cross-linked** into a permanent network; heat does not soften them, it chars them.
- **Elastomers** (rubber): lightly cross-linked, so they stretch and spring back.
- Polymers are light, cheap and corrosion-resistant but **softer and weaker** than metals and soften at modest temperatures. The **glass transition** is the temperature where a polymer shifts from hard and glassy to soft and rubbery.

## Ceramics: hard and brittle
Ceramics are compounds of metals with oxygen, nitrogen or carbon (alumina, silicon carbide, porcelain, glass). Atoms are held by strong ionic and covalent bonds, so ceramics are **hard, stiff, heat-resistant and chemically inert**, but **brittle**: with no easy dislocation motion, a tiny crack can run straight through. They are far stronger in compression than tension.

## Composites: the best of both
A **composite** combines two materials to get properties neither has alone.
- **Fiberglass** and **carbon fiber** composites: strong, stiff fibers in a polymer matrix, giving an excellent strength-to-weight ratio for aircraft, bicycles and wind turbines.
- **Reinforced concrete**: concrete (strong in compression) plus steel bars (strong in tension).
- **Wood** is a natural composite of cellulose fibers in lignin.

! Selecting a material is a balancing act: strength, stiffness, weight, cost, temperature, corrosion and manufacturability all matter.`,
    quiz: [
      ['Polymers lesson', 1, 'Thermosets differ from thermoplastics because they', 'are cross-linked and cannot be remelted', ['melt easily and can be recycled', 'are always softer and weaker', 'contain no carbon at all'], 'Epoxy and vulcanized rubber.', 'Heat chars them instead of softening them.'],
      ['Polymers lesson', 1, 'Ceramics are typically', 'hard, heat-resistant and brittle', ['soft, ductile and low-melting', 'good conductors of electricity', 'lighter than most polymers and very flexible'], 'Think of a dropped plate.', 'Strong ionic and covalent bonds, but cracks spread.'],
      ['Polymers lesson', 1, 'Reinforced concrete works as a composite because', 'steel carries tension while concrete carries compression', ['the steel replaces the cement entirely', 'both materials are equally strong in tension', 'a polymer binds them together'], 'Complementary strengths.', 'Concrete alone is weak when stretched.'],
      ['Polymers lesson', 1, 'The glass transition temperature of a polymer is where it', 'turns from hard and glassy to soft and rubbery', ['melts completely into a runny liquid', 'turns into a ceramic on cooling', 'starts to burn in air'], 'Not the same as melting.', 'Many plastics are used below it.'],
      ['Polymers lesson', 3, 'Carbon-fiber composite along its fibers has about 60% fiber (230 GPa) and 40% epoxy (3 GPa) by volume. Its stiffness in that direction is about', '139 GPa', ['117 GPa', '230 GPa', '2 GPa'], 'Weight each material’s stiffness by its volume share.', '0.6 × 230 + 0.4 × 3 = 139.2 GPa (rule of mixtures along the fibers). The stiff fiber dominates.'],
    ],
  }),
  lesson({
    id: 'mat-semiconductors', subject: 'materials', title: 'Semiconductors and how chips work', level: 2, minutes: 4,
    summary: 'Band gaps, doping, p–n junctions and transistors: the materials science behind computing.',
    body: `Electrons in a solid occupy **energy bands**. Whether a material conducts depends on the **band gap**, the energy gap between the filled **valence band** and the empty **conduction band**.

- **Metals:** bands overlap, so electrons move freely.
- **Insulators:** a large gap (like glass or diamond).
- **Semiconductors:** a small gap (silicon about 1.1 eV), so conductivity can be controlled.

## Doping
Pure silicon barely conducts at room temperature. Adding tiny amounts of other elements (**doping**) changes that dramatically:
- **n-type:** add a Group 15 atom (phosphorus) with an extra electron, giving mobile negative carriers.
- **p-type:** add a Group 13 atom (boron) with one fewer electron, creating "holes" that act like positive carriers.

! Unlike metals, a semiconductor conducts **better when heated**, because more electrons jump the gap.

## The p–n junction
Join p-type and n-type silicon and charges rearrange to form a barrier. Current flows easily one way and hardly at all the other: a **diode**. This makes **LEDs** (electrons dropping across the gap emit light, with the color set by the gap), **solar cells** (light kicks electrons across the gap) and **rectifiers**.

## The transistor
A **transistor** is a tiny switch controlled by a voltage. In a MOSFET, a voltage on the gate creates a conducting channel between source and drain. Billions of them on a chip make logic and memory. Making chips involves growing ultra-pure crystals, **photolithography** to print patterns with light, and etching and depositing layers at nanometer scales.

## Beyond silicon
Gallium arsenide and gallium nitride handle light emission and high power better; silicon carbide is used in electric-vehicle power electronics.`,
    quiz: [
      ['Semiconductors lesson', 2, 'Doping silicon with phosphorus makes it', 'n-type, with extra mobile electrons', ['p-type, with mobile holes', 'an insulator with no carriers', 'a metal with a sea of free electrons everywhere'], 'Group 15 has one extra valence electron.', 'Boron makes p-type.'],
      ['Semiconductors lesson', 2, 'The color of an LED is mainly set by the semiconductor’s', 'band gap', ['physical size', 'resistance alone', 'melting point'], 'Photon energy equals the gap.', 'Bigger gap, bluer light.'],
      ['Semiconductors lesson', 2, 'A p–n junction acts as a', 'diode, conducting mainly in one direction', ['mirror reflecting current back', 'battery storing charge for later', 'insulator in both directions'], 'One-way valve for current.', 'It is the basis for LEDs and solar cells.'],
      ['Semiconductors lesson', 2, 'As temperature rises, a semiconductor’s conductivity usually', 'increases', ['decreases, as a metal’s does', 'stays fixed', 'drops to zero'], 'More electrons cross the gap.', 'Metals behave the opposite way.'],
      ['Semiconductors lesson', 3, 'A semiconductor has a 1.9 eV band gap. Using λ (nm) ≈ 1240 ÷ E (eV), its LED emits', 'red light near 650 nm', ['blue light near 450 nm', 'infrared near 1,200 nm', 'ultraviolet near 300 nm'], 'Photon energy is about the gap.', '1240 ÷ 1.9 ≈ 650 nm. Silicon at 1.1 eV would sit at 1,100 nm, in the infrared.'],
    ],
  }),
]
